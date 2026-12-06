# Volumes and Matrices
### The determinant, signed volume, matrices and the cross product, from three rules
*Part 2 of 2. An explainer for the second half of Chapter 1, "Vectors and matrices", of Peter D. Lax & Maria Shea Terrell, Multivariable Calculus with Applications (Springer UTM, 2017): §1.6–1.9, book pp. 33–62 (PDF pp. 42–71). Part 1, "Arrows and Angles", covers §1.1–1.5.*

An animated reveal.js explainer with ElevenLabs voiceover, in the same simplified Polylog style as the earlier explainers.
- **It is standalone.** It makes no callbacks to Part 1 or to any other video. The vector facts it needs are restated in a short recap (S1), on screen.
- **It explains the material without pointing at its source.** The screen and the VO never say "the book", "the chapter", "the authors", "Part 1", "the last video", "Theorem 1.x", "Example 1.x", "Problem 1.x" or "Figure 1.x". Section tags like *[§1.6]* in this outline are production notes only. Named results (the Intermediate Value Theorem) are named, never numbered.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~19 min by storyboard estimates (11 sections, 31 storyboard frames, 19:20 of frame time). Narration usually comes in shorter. |
| **Assumed audience** | Someone who has done single-variable calculus and basic trigonometry, and has met vectors and the dot product (S1 restates everything used). No determinants or matrices are assumed. |
| **Thesis** | One question has exactly one answer: which function of n vectors is linear in each, vanishes when two are equal, and gives 1 on the unit vectors? The answer is the determinant. Its sign records orientation, and it turns out to be signed volume. Linear functions become matrices, whose columns record where the unit vectors go. For square matrices, invertibility, independent columns and a nonzero determinant are the same thing. The cross product falls out of the determinant, and with it areas, volumes and flux. |
| **One-line answer** | The determinant is the one function that is multilinear, alternating and normalised. It equals `n!` times the signed volume of a simplex. A linear map is a matrix whose columns are `F(Eⱼ)`, and `det[U V W] = U · (V × W)` defines the cross product. |

**Terminology (say each once, when it first appears):**
- From the recap: **vector**, **linear combination**, **independent/dependent**, **unit vectors** E₁, …, Eₙ, **linear function**, **dot product**, **orthogonal**, **unit vector**.
- **Multilinear:** linear in each of several vectors.
- **Determinant** `det(V₁, …, Vₙ)`; **permutation**; **signature** `s(p) = ±1`; **orientation** (positive or negative); **deformation**.
- **Simplex** (a triangle, a tetrahedron, …); **parallelepiped**; **signed volume**.
- **Matrix** (k × n), **matrix product**, **identity matrix** Iₙ, **inverse** M⁻¹.
- **Hyperplane**; **normal vector**.
- **Cross product** `V × W`; **flux** (volumetric flow rate).

### Visual language
- **Canvas:** near-black background (`#16181d`), flat pastel shapes, rounded cards, a faint coordinate grid. Numbers and formulas are set in JetBrains Mono.
- **Colour code, fixed for the whole video:**
  - ⬜ **Paper white/grey:** plain numbers, coordinates, axes, the grid
  - 🟦 **Blue:** vectors, both as arrows and as points
  - 🟧 **Amber:** scalars and coefficients
  - 🩵 **Teal:** measurement: dot products, normals, distances, right-angle marks
  - 🟪 **Lilac:** linear functions and matrices (the "machines")
  - 🟨 **Gold:** the determinant and **positive** orientation or volume
  - 🟥 **Red:** **negative** orientation, dependence (a collapse), and failure
  - ✅ **Green ✓:** a checked answer, and the takeaway banner
- **Motion rules:**
  - One new idea per beat.
  - Formulas morph in place; never cut.
  - Every definition is followed at once by a worked instance with real numbers.
  - Never more than ~3 lines of formal definition on screen at once.
  - Above three dimensions, show the numbers and the algebra, never a fake picture.

### Recurring motifs
1. **The Linear Machine.** A lilac box with an input slot and an output slot. Feed it E₁, …, Eₙ and its outputs are written on its side. Those outputs decide everything it does.
   - It is restated in the recap (S1), and returns for matrices (S6) and for the cross product (S9).
2. **The Three Rules card.** A gold card with three rules:
   - (i) *linear in each vector*
   - (ii) *two equal vectors give 0*
   - (iii) *det(E₁, …, Eₙ) = 1*
   - It is built in S2. Its consequences (*a swap flips the sign*, *dependent gives 0*, *independent gives non-zero*) hang under it as tags, and it returns in S5 when signed volume turns out to obey the same three rules.
3. **The Signed Box.** A parallelogram (or, in 3-D, a parallelepiped) on two (or three) arrows, filled gold when the ordered list is positively oriented and red when it is negative.
   - Swapping two edges flips the colour, and the det value is shown inside the box.
4. **The Expansion Tree.** Expanding a determinant column by column branches into one term per choice of unit vectors. Branches with a repeated unit vector die (rule ii), and the survivors are the permutations.

### Running examples (all from the chapter; arithmetic checked by hand)
- **The hero tetrahedron:** vertices `0, (1, 1, 3), (2, 4, 1), (5, 2, 2)`. Its det is `1·6 − 2·(−4) + 5·(−11) = −41`, so its signed volume is `−41/6` and the parallelepiped's is `−41`. It is set up in the cold open and paid off in S5.
- **Signatures:** `s(312) = +1` (two swaps); `s(15342) = −1` (one swap).
- **2 × 2 determinant:** columns `(2, −2)` and `(5, 1)`: `2·1 − (−2)·5 = 12`.
- **3 × 3 determinant:** rows `(0, 1, 2)`, `(5, 6, 7)`, `(−1, 3, 2)`: `0 − 1·(10 + 7) + 2·(15 + 6) = 25`.
- **Parallelogram area:** corners `(0, 0), (1, 3), (2, 1), (3, 4)`: `|1·1 − 3·2| = 5`. *(Pause beat, S5.)*
- **Matrix times vector:** `[[1, 2], [3, 4]]` times `(−1, 1)` gives `(1, 1)`.
- **Order matters:** with `K = [[1, 2], [3, 4]]` and `L = [[1, −1], [−3, 4]]`, `KL = [[−5, 7], [−9, 13]]` but `LK = [[−2, −2], [9, 10]]`.
- **A plane from a point and a normal:** `U = (1, 2, 3)`, `N = (2, 6, −3)`: `2(x − 1) + 6(y − 2) − 3(z − 3) = 0`, or `z = −5/3 + (2/3)x + 2y`.
- **Cross products of the axes:** `i × j = k`, `j × k = i`, `k × i = j`.
- **Flux through a triangle:** fluid velocity `U = (1, 1, −2)`.
  - (a) `V = (2, 2, −4) = 2U`: the flux is 0, because the flow runs along the triangle.
  - (b) `V = (1, 0, 0)`, `W = (3, 2, 1)`: `V × W = (0, −1, 2)`, `U · (V × W) = −5`, so the flux through the triangle is `−5/2`.
- **A plane through three points** *(added; not from the chapter)*: through `E₁, E₂, E₃`, `N = (−1, 1, 0) × (−1, 0, 1) = (1, 1, 1)`, so the plane is `x + y + z = 1`.

---

## S0. Cold open (~50 s)

**S0.1: A volume with a sign in it**
- A tetrahedron spins in, with one corner at the origin and the others at `(1, 1, 3)`, `(2, 4, 1)`, `(5, 2, 2)`.
- A `?` hovers over it: *volume?*
- Beside it, three columns of numbers drop into a 3 × 3 grid, and a gold machine prints `−41/6`.
  - VO: "Here's a volume, from nine numbers and one formula. The answer comes out negative, and that minus sign means something. By the end, you'll know where the formula comes from and what the sign is telling you."

---

## S1. What we need about vectors (~1.5 min) *[recap of §1.1–1.5; needed because the video is standalone]*

**S1.1: Lists, combinations, independence**
- A vector is a list `(v₁, …, vₙ)`; ℝⁿ is all of them. Add and scale entry by entry.
- Linear combinations; independent means only the trivial combination gives 0.
- Two facts on one card:
  - *n + 1 vectors in ℝⁿ are always dependent*
  - *n independent vectors in ℝⁿ reach every vector, in exactly one way*
- E₁, …, Eₙ, the unit vectors: `(v₁, …, vₙ) = v₁E₁ + … + vₙEₙ`.

**S1.2: Linear functions and the dot product**
- The **Linear Machine**: linear means `ℓ(cU) = cℓ(U)` and `ℓ(U + V) = ℓ(U) + ℓ(V)`. Feeding it the unit vectors decides everything: `ℓ(U) = c₁u₁ + … + cₙuₙ = C · U`.
- The dot product `U · V = u₁v₁ + … + uₙvₙ`; `U · U = ‖U‖²`; orthogonal means `U · V = 0`.
- Fewer than n vectors always have a unit vector N perpendicular to all of them.
  - VO: "Three things carry this whole video. Vectors combine. Linear functions are decided by the unit vectors. And the dot product tells us when things are perpendicular."

---

## S2. The determinant: three rules (~2 min) *[§1.6]*

**S2.1: Three rules**
- The **Three Rules** card is built:
  - (i) *linear in each vector*
  - (ii) *two equal vectors give 0*
  - (iii) *det(E₁, …, Eₙ) = 1*
  - VO: "Before any formula, here's what we want: a number from n vectors that's linear in each one, that's zero when two of them are the same, and that's one on the unit vectors."

**S2.2: Three consequences**
- **A swap flips the sign.** Expand `0 = det(U + V, U + V)` into four terms. Two of them vanish, which leaves `det(U, V) = −det(V, U)`.
- **Dependent gives 0.** Write V₁ as a combination of the others and expand. Every term has a repeated vector, so every term is 0.
- **Independent gives non-zero.** Write each Eᵢ in terms of the Vⱼ and expand `det(E₁, …, Eₙ) = 1`. It comes out as a multiple of `det(V₁, …, Vₙ)`, which therefore can't be 0.
- These hang under the card as tags.

---

## S3. The determinant: the formula (~2 min) *[§1.6]*

**S3.1: The rules force a formula**
- Write each column as a combination of the unit vectors and expand by linearity, one column at a time. The **Expansion Tree** grows.
- Terms with a repeated Eₖ die by rule (ii). Only **permutations** of E₁, …, Eₙ survive, and each of those is ±1 by swaps and rule (iii).
- The **signature**:
  - `s(p) = (−1)^(number of swaps)`, defined cleanly by comparing `∏(x_{pᵢ} − x_{pⱼ})` with `∏(xᵢ − xⱼ)`.
  - One swap flips one more factor than it flips back, so its signature is −1.
  - `s(312) = +1` (two swaps); `s(15342) = −1` (one swap).
- The formula: `det = Σₚ s(p) v_{p₁1} v_{p₂2} ⋯ v_{pₙn}`, one term per permutation.
- It satisfies all three rules. So the rules and the formula pin down the same, single function.

**S3.2: Small cases**
- 2 × 2: `v₁₁v₂₂ − v₂₁v₁₂`. Demo: columns (2, −2), (5, 1) give 12.
- 3 × 3: six terms, then expansion along the first row. Demo: 25.
- Matrix notation: `M = [V₁ V₂ ⋯ Vₙ]`, `det M`.

---

## S4. Orientation (~1.5 min) *[§1.6]*

**S4.1: The sign of the determinant**
- An independent ordered list is **positively oriented** when det > 0 and negatively when det < 0.
- E₁, …, Eₙ is positive. E₁, …, −Eₙ is negative.
- **Signed Box** in 2-D: (E₁, E₂) is gold; swap them and it turns red.

**S4.2: You can't wiggle across**
- Two arrows deform continuously (a "deformation") while staying independent. The det meter moves but never hits 0, so by the Intermediate Value Theorem its sign never changes.
- Result card: *every positive list can be deformed into E₁, …, Eₙ; every negative one into E₁, …, −Eₙ*. Only the 2-D case is animated; the proof is caption only.
  - VO: "So there are exactly two kinds of ordered frames, and you can't slide one into the other without flattening it on the way. That's what the sign is recording."

---

## S5. Signed volume (~2.5 min) *[§1.7]*

**S5.1: Simplices**
- Points `c₁V₁ + … + cₖVₖ` with all cᵢ ≥ 0 and their sum at most 1.
- Pictures: a triangle in ℝ², a solid tetrahedron in ℝ³, and a triangle standing in ℝ³.
- Faces: drop one vertex.
- Volume = (volume of a face) × (distance to the opposite vertex) ÷ n. This generalises "½ base × height" and "⅓ base × height".
- **Signed volume** S: the volume, with a minus sign when the ordered list is negatively oriented.

**S5.2: It obeys the Three Rules**
- The **Three Rules** card returns, and signed volume is checked against it:
  - (i) signed distance from a hyperplane is linear (reflecting a point flips its sign), so S is linear in each vector;
  - (ii) two equal edges flatten the simplex, so S = 0;
  - (iii) the unit simplex has volume 1/n!, so `n! S(E₁, …, Eₙ) = 1`.
- The rules pin down one function, so `n! S = det`, that is `S(V₁, …, Vₙ) = det(V₁, …, Vₙ) / n!`.
  - VO: "Volume, with its sign, follows the same three rules. And only one function does. So signed volume *is* the determinant, divided by n factorial."
- The argument is sketched, not proved line by line; caption it *argument sketched*.

**S5.3: The payoff**
- The cold-open tetrahedron returns: `det = 1·6 − 2·(−4) + 5·(−11) = −41`, so S = −41/6. The **Signed Box** goes red: this ordering of the corners is negatively oriented.
- The parallelepiped on the same three edges: −41.
- Triangle area in 2-D: `½|u₁v₂ − u₂v₁|`.

**S5.4: Pause beat**
- *Your turn:* the area of the parallelogram with corners `(0, 0), (1, 3), (2, 1), (3, 4)`? A 4 s countdown ring.
- Answer: `|1·1 − 3·2| = 5`.

---

## S6. Linear functions are matrices (~2.5 min) *[§1.8]*

**S6.1: From ℝⁿ to ℝᵏ**
- The **Linear Machine** now outputs vectors. Feed it E₁, …, Eₙ and it outputs columns M₁, …, Mₙ. Then `F(V) = v₁M₁ + … + vₙMₙ`.
- Stack the columns into a k × n **matrix**: column j is F(Eⱼ).
- **MV**: the i-th entry is row i dotted with V. Demo: `[[1, 2], [3, 4]](−1, 1) = (1, 1)`.
  - VO: "Write down where the unit vectors go, side by side, and you've written down the whole function."

**S6.2: An algebra of machines**
- cF, F + G and G ∘ F are all linear, which gives cM, M + N and the **product** NM.
- The (i, j) entry of NM is row i of N dotted with column j of M. A row and a column light up together.
- `KL ≠ LK`: both products appear side by side. Matrix multiplication is not commutative, because doing G then F is not doing F then G.
- Iₙ, the identity: `IₙV = V`.

---

## S7. Square matrices and inverses (~1.5 min) *[§1.8]*

**S7.1: One-to-one exactly when onto**
- Result card, for an n × n matrix M: *if MV = 0 only for V = 0, then every W is MU for some U, and the converse holds too*.
  - The **Linear Machine** shows it: MV = 0 only for V = 0 means the columns ME₁, …, MEₙ are independent, and n independent vectors reach everything.
- Then F has an inverse, which is linear too, and its matrix is **M⁻¹**.
- Two facts on a card: `det(AB) = det A · det B`, and `det(M⁻¹) = 1 / det M`.
- A connection, drawn from what came before: invertible ⇔ independent columns ⇔ det ≠ 0.
  - VO: "For a square matrix, three questions have the same answer. Can you undo it? Are its columns independent? Is its determinant nonzero?"

---

## S8. Lines, planes and hyperplanes (~1.5 min) *[§1.9]*

**S8.1: Two ways to describe a plane**
- `U + cV` is a line; `U + sV₁ + tV₂` is a plane. The same formulas work in any dimension.
- Normal form: `N · (X − U) = 0`.
- Demo: `U = (1, 2, 3)`, `N = (2, 6, −3)`, giving `z = −5/3 + (2/3)x + 2y`. The plane tilts into place with the teal normal arrow standing on it.
- Hyperplanes in ℝⁿ: a point and a normal.
- Distance from V to the hyperplane: `N · (V − U)` for a unit N, which is the projection of V − U onto N.

---

## S9. The cross product (~2.5 min) *[§1.9]*

**S9.1: Born from a determinant**
- Fix V and W. Then `U ↦ det[U V W]` is linear in U, so the **Linear Machine** says it is a dot with some vector. That vector is named **V × W**: `det[U V W] = U · (V × W)`.
- The formula: `(v₂w₃ − v₃w₂, v₃w₁ − v₁w₃, v₁w₂ − v₂w₁)`. Mnemonic: the "determinant" with a top row `i, j, k`.
- `i × j = k`, `j × k = i`, `k × i = j`.

**S9.2: Properties, free from the determinant**
- V × W is orthogonal to V and to W: put U = V and two columns are equal, so the det is 0.
- `W × V = −V × W`: a swap flips the sign.
- The tetrahedron 0, U, V, W has signed volume `⅙ U · (V × W)`.

**S9.3: One volume, two areas, a flux**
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

## S10. Outro (~50 s)

**S10.1: One move, everywhere**
- The **Linear Machine** cycles through its appearances:
  - linear function → *dot with C*
  - linear map → *matrix with columns F(Eⱼ)*
  - three rules → *the determinant*
  - `det[· V W]` → *V × W*
  - VO: "Over and over, the same move: decide what happens to the unit vectors, and linearity does the rest."

**S10.2: Close**
- The cold-open tetrahedron reappears with `−41/6`, next to the title card *Volumes and Matrices*.
  - VO: "Three rules forced one function. It measures volume, it knows which way a frame is turned, and it hands us the cross product for free."

---

## Appendix A: Accuracy notes and production flags
- [ ] **Spelling.** The source writes "parallelopiped". On screen, use the standard "parallelepiped".
- [ ] **Signed volume (S5.2)** is an argument sketch in the source too: it relies on an inductive definition of n-volume and on signed distance being linear. Show it as a sketch, caption it *argument sketched*, and let the 2-D and 3-D numbers carry the weight.
- [ ] **Deformation result (S4.2)** is an outline in the source. Animate 2-D only and caption the general statement.
- [ ] **The "independent ⇔ det ≠ 0 ⇔ invertible" line (S7.1)** is a connection assembled from three results (the determinant's two consequences and the square-matrix result). It is correct, but it is not stated in one place in the source. Keep the wording as "three questions, one answer".
- [ ] **`det(AB) = det A det B` and `det(M⁻¹) = 1/det M`** are left to exercises in the source. State them; don't prove them.
- [ ] **Index convention.** In the determinant formula, `v_{kj}` is the k-th component of the j-th column. Keep that consistent on screen.
- [ ] **The recap (S1)** restates results without proof. Keep it to statements; no derivations.
- [ ] **The plane through `E₁, E₂, E₃`** (S9.3) is an added example; the source gives the method but no numbers. Arithmetic checked: `N = (1, 1, 1)`, `x + y + z = 1`.
- [ ] **Example and exercise material** (the parallelogram area) gets no source label on screen. Every running example's arithmetic has been checked by hand; see Running examples.

## Appendix B: Pronunciation lexicon (ElevenLabs)
| Term | Say |
|---|---|
| ℝ², ℝⁿ | "R two", "R n" |
| `U · V` | "U dot V" |
| `V × W` | "V cross W" |
| `Eⱼ` | "E j" |
| `det` | "the determinant of" |
| `M⁻¹` | "M inverse" |
| `n!` | "n factorial" |
| parallelepiped | "pair-uh-lel-uh-PIE-ped" |
| simplex, simplices | "SIM-plex", "SIM-pli-seez" |
| multilinear | "mul-tee-LIN-ee-er" |

**Narration rules:**
- Never read raw notation symbol by symbol; describe it.
- Never say "the book", "the chapter", "the authors", "part one", "the last video", "theorem 1.x", "example", "exercise", "problem 1.x" or "figure".
- Write numbers as they should be spoken ("minus forty-one sixths").
- Audio tags stay mild: no `[whispers]`, and add a neutral `[clear, steady voice]` reset after any strong tag.

## Appendix C: Build plan
```
volumes-and-matrices/
  OUTLINE.md
  storyboard/            # frames.js + draw.js (vector kit shared with arrows-and-angles)
  narration/main/        # one FNN.txt per frame, {cue} markers, audio tags
  deck/                  # scenes/fNN.js, lib/player.js, generated index.html
  tools/                 # tts.mjs, sfx.mjs, build-index.mjs, check-tags.mjs
```
- **Reuse:** the vector draw kit from Part 1 (grid, arrows, number cells, Linear Machine, 3-D projection), the player, the tools, the SFX set and the countdown ring.
- **New draw-kit pieces:**
  - matrix brackets with row and column highlighting
  - the Three Rules card with hanging tags
  - the Signed Box (parallelogram and parallelepiped, gold or red)
  - simplex drawings (triangle, tetrahedron)
  - the permutation Expansion Tree
  - a fluid-flow panel (streaming arrows through a triangle)
- Voice: Clyde on `eleven_v4` for the final render, with `eleven_v3` for test narration.

## Appendix D: Open decisions
- **Title.** "Volumes and Matrices" is the working title. Alternatives: "Three Rules, One Volume", "The Sign of the Volume".
- **The permutation formula (S3.1).** This is the most abstract beat. Option: show the 3 × 3 tree in full and only gesture at n.
- **Recap length (S1).** At 1.5 min it makes the video standalone. It could shrink to ~1 min by dropping the perpendicular-vector line and saying "a unit normal" when it is needed in S5.
- **Outro tease.** By default there is none. If one is wanted, keep it to "next, these vectors become the inputs and outputs of functions", without naming a chapter or a video.
