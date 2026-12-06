# Arrows and Angles
### Vectors: lists of numbers you can add, scale and measure, in any number of dimensions
*Part 1 of 2. An explainer for the first half of Chapter 1, "Vectors and matrices", of Peter D. Lax & Maria Shea Terrell, Multivariable Calculus with Applications (Springer UTM, 2017): §1.1–1.5, book pp. 1–33 (PDF pp. 10–42). Part 2, "Volumes and Matrices", covers §1.6–1.9.*

An animated reveal.js explainer with ElevenLabs voiceover, in the same simplified Polylog style as the earlier explainers.
- **It is standalone.** It makes no callbacks to Part 2 or to any other video. Everything it needs is introduced on screen.
- **It explains the material without pointing at its source.** The screen and the VO never say "the book", "the chapter", "the authors", "Part 2", "the next video", "Theorem 1.x", "Example 1.x", "Problem 1.x" or "Figure 1.x". Section tags like *[§1.2]* in this outline are production notes only. Named results (Cauchy–Schwarz, the triangle inequality, the Law of Cosines) are named, never numbered.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~17 min by storyboard estimates (10 sections, 30 storyboard frames, 17:20 of frame time). Narration usually comes in shorter. |
| **Assumed audience** | Someone who has done single-variable calculus and basic trigonometry. No linear algebra is assumed. |
| **Thesis** | A list of numbers is a vector. Scaling and adding give linear combinations. Asking whether a combination can vanish gives independence, which decides when a few vectors can reach every point. A linear function is pinned down by what it does to the unit vectors. The dot product gives length and angle, first in the plane, where we can draw it, then in any number of dimensions, where the dot product *defines* the angle and Cauchy–Schwarz is what makes that definition legal. |
| **One-line answer** | `U · V = ‖U‖‖V‖cos θ`. In the plane that is a fact about angles. In ℝⁿ it is the definition of the angle, and `|U · V| ≤ ‖U‖‖V‖` guarantees it makes sense. |

**Terminology (say each once, when it first appears):**
- **Vector:** an ordered list of numbers, `U = (u₁, …, uₙ)`. Its entries are its **components**. **ℝⁿ** is the set of all of them, "n-dimensional space". The **zero vector** is `0`.
- **Scalar:** an ordinary number, as opposed to a vector.
- **Linear combination** `aU + bV + …`; **span** (all combinations); **trivial** combination (all coefficients zero).
- **Linearly independent:** only the trivial combination gives `0`. **Dependent** otherwise.
- **Linear function:** `ℓ(cU) = cℓ(U)` and `ℓ(U + V) = ℓ(U) + ℓ(V)`. **Bilinear:** linear in each of two vectors.
- **Norm** `‖U‖`, the length. **Unit vector:** norm 1. **Dot product** `U · V`. **Orthogonal:** dot product 0. **Orthonormal set:** pairwise orthogonal unit vectors. **Standard basis** E₁, …, Eₙ.
- **k-dimensional plane** `U + t₁U₁ + … + tₖUₖ`; a **hyperplane** has k = n − 1.
- **Notation:** use the standard notation on screen, always with a plain-English subtitle the first time. Vectors are capital letters (U, V, W), numbers are lower case, and E₁, …, Eₙ are the unit vectors.

### Visual language
- **Canvas:** near-black background (`#16181d`), flat pastel shapes, rounded cards, a faint coordinate grid. Numbers and formulas are set in JetBrains Mono.
- **Colour code, fixed for the whole video:**
  - ⬜ **Paper white/grey:** plain numbers, coordinates, axes, the grid
  - 🟦 **Blue:** vectors, both as arrows and as points
  - 🟧 **Amber:** scalars and coefficients (the `a`, `b`, `c`, `t` in a combination)
  - 🩵 **Teal:** measurement: norms, dot products, angle arcs, right-angle marks
  - 🟪 **Lilac:** linear and bilinear functions (the "machines")
  - 🟥 **Red:** dependence (a collapse to a line or to zero), and failure
  - ✅ **Green ✓:** a checked answer, and the takeaway banner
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
   - In 3-D (S6), three vectors in one plane are the same collapse.
3. **The Linear Machine.** A lilac box with an input slot and an output slot.
   - Feed it E₁, E₂, …, Eₙ and its outputs are written on its side. Those outputs decide everything it does.
   - The same move proves `ℓ = px + qy` (S2), `ℓ = C · U` (S3) and the n-dimensional version (S6). A two-slot version is used for bilinear functions (S5).
4. **Clear a Component.** A row of number cells. "Subtract a multiple of one vector from another", and one cell drops to 0 with a click.
   - It is the engine of three proofs:
     - two independent vectors reach every point (S2)
     - n + 1 vectors in ℝⁿ are dependent (S6)
     - fewer than n vectors always have a common perpendicular (S8)
5. **Shrink to a Unit.** A vector slides along its line to length 1 (a teal tick at 1). This is how both dot-product inequalities are proved (S3, S7).

### Running examples (all from the chapter; arithmetic checked by hand)
- **The cold-open hook:** `(1, 1, 1, 1)` and `(1, 1, −1, −1)` in ℝ⁴. The dot product is `1 + 1 − 1 − 1 = 0`, so the angle is exactly 90°. Paid off in S7.3.
- **Sum:** `(3, 5) + (7, 2) = (10, 7)`, the fourth corner of a parallelogram.
- **Combination:** `(5, 3) = 4(1, 1) − (−1, 1)`.
- **Dependent pair:** `(1, 2)` and `(2, 4)`: `2(1, 2) − (2, 4) = 0`.
- **Dependent by choice:** `(k, −1)` and `(1, 3)` are dependent when `k = −1/3`. *(Pause beat, S2.)*
- **A linear function from two values:** `ℓ(1, 1) = 5`, `ℓ(−1, 1) = −1` gives `ℓ(x, y) = 3x + 2y`, that is `(3, 2) · (x, y)`.
- **Norms:** `‖(1, 2)‖ = √5`. `(√2/2, √2/2)` is a unit vector.
- **Angle:** `(1, 2)` and `(3, 1)`: the dot product is 5 and the norms are √5 and √10, so `cos θ = 1/√2` and θ = 45°. *(Pause beat, S4.)*
- **Bilinear pair:** the dot product is symmetric; `u₁v₂ − u₂v₁` is antisymmetric. On `E₁, E₂` it gives 1, and on `E₂, E₁` it gives −1.
- **Cauchy–Schwarz check:** `(1, 1, 0) · (0, 1, 1) = 1` and `(1, −1, 0) · (0, 1, 1) = −1`, both at most `√2 · √2 = 2` in size.
- **A combination in ℝ⁵:** `U = (3, 7, 6, 9, 4)`, `V = (2, 7, 0, 1, −5)`, `2U + 3V = (12, 35, 12, 21, −7)`.
- **Four in ℝ³ must depend:** `2E₁ + 4E₂ + 3E₃ − (2, 4, 3) = 0`.
- **Orthonormal set in ℝ⁴:** `Vⱼ = ½Qⱼ` with
  - `Q₁ = (1, 1, 1, 1)`
  - `Q₂ = (1, 1, −1, −1)`
  - `Q₃ = (1, −1, 1, −1)`
  - `Q₄ = (−1, 1, 1, −1)`
  - Then `(1, 2, 3, 4) = 5V₁ − 2V₂ − V₃ + 0V₄`, each coefficient being a dot product: 5, −2, −1, 0.

---

## S0. Cold open (~50 s)

**S0.1: Numbers that come in groups**
- A globe. A pin drops and shows two numbers (latitude, longitude). The pin lifts off the surface and gains a third (altitude).
- A box of gas shows density and temperature, then the proportions of oxygen and nitrogen: four numbers, five.
  - VO: "To pin down a place, or the state of a gas, one number is never enough. You need a list."

**S0.2: An angle you can't draw**
- Two lists of four numbers: `(1, 1, 1, 1)` and `(1, 1, −1, −1)`. A protractor drifts toward them and fades, because there is no 4-D picture to put it on.
- A `?` hangs over *angle?*, then a teal `90°` stamps in.
  - VO: "Here are two lists of four numbers. What's the angle between them? There's no picture to measure. But the answer is exactly ninety degrees, and by the end you'll see why that's not a figure of speech."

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
- Pause beat: *for which k are `(k, −1)` and `(1, 3)` dependent?* A 4 s countdown ring. Answer: one must be a multiple of the other, so `(k, −1) = −⅓(1, 3)` and k = −1/3.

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
- Two examples side by side:
  - the dot product, `u₁v₁ + u₂v₂`, is **symmetric**: swap the inputs and nothing changes
  - `u₁v₂ − u₂v₁` is **antisymmetric**: on `(E₁, E₂)` it gives 1, on `(E₂, E₁)` it gives −1
  - VO: "Some functions of two vectors don't care about order. Others flip sign when you swap them. That second kind notices which vector came first."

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
- The cold-open pair returns: `(1, 1, 1, 1) · (1, 1, −1, −1) = 0`, so cos θ = 0 and θ = 90°. The `90°` stamp lands again, now justified.
- The Law of Cosines in ℝⁿ, on a triangle 0, U, V.

---

## S8. Orthonormal sets (~1.5 min) *[§1.5]*

**S8.1: Perpendicular unit vectors**
- Definition: pairwise orthogonal, each of norm 1. The standard basis is one such set.
- The Q-vectors in ℝ⁴: `Q₂ · Q₃ = 1 − 1 − 1 + 1 = 0`, each has norm 2, and `Vⱼ = ½Qⱼ`. (Q₁ and Q₂ are the cold-open pair.)

**S8.2: There are always more**
- Result card: *fewer than n vectors in ℝⁿ always have a nonzero vector perpendicular to all of them*. The proof is an induction using **Clear a Component** on a system of equations; caption only.
- Building a set: pick V₁, find V₂ ⟂ V₁, find V₃ ⟂ both, and so on, then **Shrink to a Unit**.

**S8.3: Coordinates for free**
- Orthonormal vectors are independent: dot a dependence with Vᵢ and only cᵢ survives.
- `X = (V₁ · X)V₁ + … + (Vₙ · X)Vₙ`: each coefficient is just a dot product.
- Demo: `(1, 2, 3, 4) = 5V₁ − 2V₂ − V₃`. The four dot products tick in as 5, −2, −1, 0.
  - VO: "With an orthonormal set, finding coordinates needs no equations at all. One dot product each."

---

## S9. Outro (~40 s)

**S9.1: What a list of numbers can do**
- Three cards light in turn:
  - *add and scale* (combinations, independence)
  - *decided by the unit vectors* (linear functions)
  - *length and angle, in any dimension* (the dot product)
- The two 4-D lists from the cold open, with `90°` between them.
  - VO: "Lists of numbers, added and scaled. Functions decided by a handful of values. And one product that measures length and angle, even in dimensions we'll never see."
- The title card: *Arrows and Angles*.

---

## Appendix A: Accuracy notes and production flags
- [ ] **Rotating the axes (S4.1)** assumes a rotation preserves distance to the origin. Say so in the VO ("both sides are just the distance to the origin").
- [ ] **The angle in ℝⁿ (S7.3)** is a definition, not a theorem. Say "we define" on screen.
- [ ] **The perpendicular-vector result (S8.2)** is proved in the source by induction on a linear system. Show the statement and the build-a-set consequence only.
- [ ] **Symmetric vs antisymmetric (S5.1)** is from the exercises in the source, not the main text. It is correct, and it gets no source label.
- [ ] **Example and exercise material** (the 45° angle, k = −1/3) gets no source label on screen. Every running example's arithmetic has been checked by hand; see Running examples.

## Appendix B: Pronunciation lexicon (ElevenLabs)
| Term | Say |
|---|---|
| ℝ², ℝⁿ | "R two", "R n" |
| `U · V` | "U dot V" |
| `‖U‖` | "the norm of U" (or "the length of U") |
| `Eⱼ` | "E j" |
| `uⱼvₖ` | "u j times v k" |
| θ, ℓ | "theta", "ell" |
| Cauchy–Schwarz | "KOH-shee SHVARTS" |
| orthonormal | "or-tho-NOR-mal" |
| bilinear | "by-LIN-ee-er" |
| antisymmetric | "AN-tee-sih-MET-rik" |

**Narration rules:**
- Never read raw notation symbol by symbol; describe it.
- Never say "the book", "the chapter", "the authors", "part two", "the next video", "theorem 1.x", "example", "exercise", "problem 1.x" or "figure".
- Write numbers as they should be spoken ("minus one third").
- Audio tags stay mild: no `[whispers]`, and add a neutral `[clear, steady voice]` reset after any strong tag.

## Appendix C: Build plan
```
arrows-and-angles/
  OUTLINE.md
  storyboard/            # frames.js + draw.js (vector kit shared with volumes-and-matrices)
  narration/main/        # one FNN.txt per frame, {cue} markers, audio tags
  deck/                  # scenes/fNN.js, lib/player.js, generated index.html
  tools/                 # tts.mjs, sfx.mjs, build-index.mjs, check-tags.mjs
```
- **Reuse:** the player, build-index, TTS and tag-check tools, the SFX set, and the 4 s countdown ring (for the two pause beats).
- **New draw-kit pieces** (shared with Part 2):
  - coordinate grid with arrows, points, parallelograms, angle arcs and right-angle marks
  - a light oblique 3-D projection for ℝ³ scenes
  - the skewed grid (and its collapse to a line)
  - number-cell rows for vectors in ℝⁿ, with a "clear a component" zeroing animation
  - the Linear Machine box (one slot and two slots)
- Voice: Clyde on `eleven_v4` for the final render, with `eleven_v3` for test narration.

## Appendix D: Open decisions
- **Title.** "Arrows and Angles" is the working title. Alternatives: "Lists That Add Up", "The Angle You Can't Draw".
- **Proof depth.** S6.2 (n + 1 vectors are dependent) can become a result card only, saving ~40 s.
- **Outro tease.** By default there is none, so the video stands alone.
