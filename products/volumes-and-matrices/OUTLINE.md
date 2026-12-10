# Volumes and Matrices
### The determinant from three rules: signed volume, orientation, matrices and the cross product
*A remake outline for an explainer of Peter D. Lax & Maria Shea Terrell, Multivariable Calculus with Applications (Springer UTM, 2017; `material/Mult-calc-w-apps.pdf`), Chapter 1, "Vectors and matrices", sections §1.6–1.9: the determinant, signed volume, linear functions and their representation by matrices, and geometric applications (lines, planes, hyperplanes and the cross product). Book pp. 33–62, PDF pp. 42–71 (PDF page = book page + 9). Every number on screen is checked in Appendix A.*

A rendered video (Manim Community Edition 0.22.1, 1920×1080, 30 fps) of 31 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 31 files `F01.mp3` … `F31.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** The screen never says "the book", "the chapter", "section", "figure", "Part 1", "Part 2", "next video", or a Theorem, Example or Problem number. The voice is fixed and doesn't say them either. Named results are named: the Intermediate Value Theorem. The vector facts it needs are restated on screen in S1, never pointed at elsewhere.
- **No people** beyond what the recorded voice already names, which is none. No portraits, no dates, no citations.
- **Every number is exact** and checked by hand or by a short Python computation (Appendix A). Numbers rounded for display carry ≈. Pictures that are not in the source carry a small *for example* or *illustration* label.
- **The voiceover is fixed.** Same 31 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (*s2 (7.36 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "columns." (10.00 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after the audio, then a 0.3 s hold; no end holds beyond that).
- **One pause beat,** S5.4, found by the `<gap 4>` in its recorded voiceover. It has the 4-second countdown ring top-right, with a tick each second and a chime when it empties. During the gap only the ring moves, and nothing else sits in the top-right corner while it is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-2 · …*). The rules for those animations:
  - Each one shows the idea the narration is on at that moment: a factor walking out of a determinant's slot, the leaves of an expansion dying where a unit vector repeats, a frame deforming while its determinant refuses to reach 0, a cube carried onto a box whose volume is −41, fluid particles lighting up as they pass through a triangle. None is decoration.
  - At most one moving idea at a time, and it moves only while the narration is on it. Nothing moves while nothing is said.
  - **Plain diagram motion is the main language.** Where a slide uses a metaphor, it comes from **the workshop**: a test bench, a tape measure, parts cast in gold, pipes coupled end to end, pins on a board.
  - **No device is used twice** in this video, except the five recurring elements below and the callbacks named as callbacks: the two-facts card (born in S1.1, recalled in S7.1), the machine's rule `\ell(U) = C \cdot U` (born in S1.2, recalled in S9.1), and the order badges ① ② (born in S4.1, recalled in S5.1).
  - **Nothing repeats an earlier video's signature device.** From *Arrows and Angles* (its Appendix F): no plane folded onto a line, no term-by-term matching transform, no angle opening to 90°, no camera swinging edge-on, no race of pulses, and also no lanes, no surveyor's chain, no plumb line, no protractor, no lock on a slot and no two inputs trading slots. From `REMOTION_GUIDE.md` §11: no conveyor, no glow on outliers, no line-to-curve morph, no staircase, no stamp. "Stamp green / red" is never a slide's main idea: verdicts are small ✓ and ✗ marks beside a number. Gold and red fills carry a sign (positive or negative orientation), not a verdict.
- **Showpiece moves** (the Manim stand-in for the Remotion "heavy effects"): exactly five, each used once, for one meaning, on the slide where it means most:
  - **`Graph` with a tree layout** (S3-1): the Expansion Tree. det(V₁, V₂) splits into two branches, then four leaves; the two leaves that repeat a unit vector are removed, and the survivors are the orderings.
  - **`Matrix` taken apart** (S3-3): for each entry of the first row, its row and column are struck through and the 2 × 2 minor left over lifts out as its own `Matrix`, with signs +, −, +, and the pieces add to 25.
  - **A `ValueTracker` driving an `always_redraw` family** (S4-2): a frame of two vectors deforms, its parallelogram and a determinant gauge following; the needle dips and rises but never reaches 0, then the frame settles onto E₁, E₂, and a negative one onto E₁, −E₂.
  - **`ApplyMatrix` on a solid in a `ThreeDScene`** (S5-3): the unit cube is carried onto the parallelepiped on the three edges (1, 1, 3), (2, 4, 1), (5, 2, 2), and its volume 1 becomes the signed volume −41, the fill turning red.
  - **`PhaseFlow`** (S9-4): a cloud of fluid particles is carried through space by the velocity field U = (1, 1, −2), and each particle that passes through the triangle lights up at the moment it crosses: none when the flow runs along the triangle, and, for the other triangle, all of them crossing from the normal's side to the back, the flux −5/2.

  Everything else is plain Manim motion: `Create`, `Write`, `FadeIn`/`FadeOut`, `.animate`, `GrowArrow`, `GrowFromEdge`, `GrowFromCenter`, `Rotate`, `MoveAlongPath`, `ReplacementTransform`, `TransformFromCopy`, `Swap`, `LaggedStart`, `Indicate`, `Circumscribe`, and the rate functions. Matrices are drawn with `Matrix` throughout, but only S3-3 takes one apart. The 3-D slides (S0-1, S5-3, S8-1, S8-2, S9-2, S9-3, S9-4, S9-5, S10-2) use a fixed camera: **this video never moves the camera.** No other slide drives a figure from a tracker (labels that follow a moving point use a plain position updater), and no slide uses a matching transform. Showpiece parameters are unchecked at full size (Appendix C).
- **Labels:** anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A lists them.
- **Maths on screen:** 1/2 or `\tfrac12`, never ½; ⇒ and ⇔ (`\Rightarrow`, `\Leftrightarrow`), never ⟹ or ⟺; real subscripts and superscripts (`v_{11}`, `M^{-1}`, `\mathbb{R}^n` in `MathTex`); norms as `\|V \times W\|`, set by LaTeX, never a mono ‖ glyph; "parallelepiped", never the source's "parallelopiped".

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 14:50 of recorded speech (889.9 s over 31 frames), about **15:08** with ~0.6 s per scene for tails and gaps. 11 sections, 31 slides. |
| **Assumed audience** | Someone who has done single-variable calculus and basic trigonometry and has met vectors and the dot product (S1 restates everything used). No determinants or matrices are assumed. |
| **Thesis** | Ask for a number from n vectors that is linear in each, vanishes when two are equal, and gives 1 on the unit vectors. Those three rules force one formula, the determinant. Its sign is orientation, which no smooth motion can change without flattening the vectors, and divided by n! it is the signed volume of a simplex. A linear map is a matrix whose columns are where the unit vectors go; for square matrices, being undoable, having independent columns and having a nonzero determinant are one question. Fix two columns of a 3 × 3 determinant and what is left is a dot product with a new vector, the cross product, which gives normals, areas, volumes and flux. |
| **One-line answer** | The determinant is the one function that is multilinear, alternating and 1 on E₁, …, Eₙ. `S = det / n!`, so the hero tetrahedron has signed volume `−41/6`. A linear map is `V ↦ MV`, column j being F(Eⱼ). And `det[U V W] = U · (V × W)` defines the cross product. |

**Terminology (all already in the recorded voiceover; each gets a plain-English caption the first time):**
- From the recap: **vector**, **ℝⁿ**, **linear combination**, **independent / dependent**, the **trivial** combination, **unit vectors** E₁, …, Eₙ, **linear function**, **dot product**, **orthogonal / perpendicular**, **unit vector**.
- **Determinant** `det(V₁, …, Vₙ)`, `det M`; **linear in each vector** (multilinear); **permutation** (an ordering) and its **signature** `s(p) = ±1`; **matrix**.
- **Orientation**, positive or negative; **deformation** (moving smoothly while staying independent); the **Intermediate Value Theorem**.
- **Simplex** (triangle, tetrahedron), **face**, **signed volume** S, **parallelepiped**, **hyperplane**.
- **k × n matrix**, **matrix product**, **identity matrix** Iₙ, **inverse** M⁻¹.
- **Normal vector**; **cross product** `V × W`; **flux**.

### Notation on screen
- **Vectors are capital letters** (U, V, W, X, N, M₁, Eⱼ), numbers are lower case. In this video **vectors stand as columns**, because that is how they enter a determinant and a matrix. The k-th component of Vⱼ is `v_{kj}` (row first, column second), and the entry of M in row i and column j is `m_{ij}`, real subscripts in `MathTex`.
- **Formulas:** `\det(V_1, \dots, V_n)`; `\det(V_1, V_2) = v_{11}v_{22} - v_{21}v_{12}`; `\det = \sum_p s(p)\, v_{p_1 1} v_{p_2 2} \cdots v_{p_n n}`; `M = [V_1\ V_2\ \cdots\ V_n]`; `S(V_1, \dots, V_n) = \tfrac{1}{n!}\det(V_1, \dots, V_n)`; `F(V) = v_1M_1 + \dots + v_nM_n = MV`; `(NM)_{ij}` = row i of N · column j of M; `MM^{-1} = I_n = M^{-1}M`; `N \cdot (X - U) = 0`; distance `= N \cdot (V - U)` for a unit N; `\det[U\ V\ W] = U \cdot (V \times W)`; `V \times W = (v_2w_3 - v_3w_2,\ v_3w_1 - v_1w_3,\ v_1w_2 - v_2w_1)`.
- **Never more than ~3 lines of formal definition** on screen at once. Lists build one item at a time.
- **Above three dimensions, show the list of numbers and the algebra, never a fake picture.** The n-dimensional statements are shown with n = 2 or n = 3 pictures, each tagged *n = 2* or *n = 3*.

### Visual language
- **Ground and type:** near-black ground `#16181d`, warm ink `#ebe7e0`, dim ink `#8b919c`, hairline `#343a46`, grid lines `#262b34`, axes `#4a505c`. Prose in **Figtree**; numbers in cells and readouts in **JetBrains Mono**; maths in **`MathTex`** (LaTeX, TinyTeX). Noto Sans covers any symbol Figtree lacks (ℝ, ⇒, ⇔, ≠, ↦ in captions).
- **Colour code, kept from the deck** (`storyboard/draw.js`), as Manim colours:
  - **paper `#c9ced6`:** plain numbers, coordinates; **slate `#9aa3b5`:** grids, cards, unlit cells, things held fixed;
  - **blue `#6aa9ff`:** vectors, as arrows, points and columns;
  - **amber `#ffbf5e`:** scalars and coefficients (c, m, b, v₁₁ as weights), the countdown ring, a lit row or column;
  - **teal `#5fd3e0`:** measurement: dot products, normals, heights, distances, right-angle marks;
  - **lilac `#b39dff`:** linear functions and matrices as machines (the Linear Machine);
  - **gold `#e8c35a`:** the determinant, and **positive** orientation or volume (fills);
  - **red `#ff6b6b`:** **negative** orientation, dependence (a collapse to 0 or to a flat shape), and failure;
  - **green `#5fd99a`:** a checked answer (small ✓ only).
- **Motion:** one new idea per beat; formulas change in place, never cut; every definition is followed at once by a worked instance with real numbers.

### Recurring elements
1. **The chrome:** a section pill top-left (the section's name in Figtree on a slate pill with an opaque backing) and a segmented progress bar along the bottom, one segment per scene grouped by section (31 segments in 11 groups), the current one lit. Both are static within a scene.
2. **The countdown ring:** amber, 4 s, top-right, a tick per second and a chime when it empties. S5.4 only.
3. **The Three Rules card:** a gold-edged card, *three rules*: (i) *linear in each vector*, (ii) *two equal vectors give 0*, (iii) *1 on the unit vectors*. Built in S2.1; its consequences hang under it as tags in S2.2 and S2.3; its rules light as they are used in S3.1; it returns to be checked against signed volume in S5.2, and in miniature in S10.1. Its one action is **Light a Rule**.
4. **The Linear Machine:** a lilac rounded box with an input slot at the left and an output chute at the right; what it does to the unit vectors is written on its side. S1.2 (numbers out), S6.1 (columns out, the chute widened to a spout), S6.3 (two machines coupled), S7.2 (and its mirrored twin), S9.1 (a determinant becomes one), S10.1.
5. **The hero tetrahedron:** the tetrahedron with corners 0, (1, 1, 3), (2, 4, 1), (5, 2, 2), in a `ThreeDScene` at a fixed camera (φ ≈ 65°, θ ≈ −20°), slate until its sign is known, then red. S0.1 (the question), S5.3 (the answer, and the box round it), S10.2 (the close).

### Running examples (all arithmetic checked, Appendix A)
- **The hero tetrahedron:** corners 0, (1, 1, 3), (2, 4, 1), (5, 2, 2). Columns `M = [[1, 2, 5], [1, 4, 2], [3, 1, 2]]`; first-row expansion `1 · 6 − 2 · (−4) + 5 · (−11) = −41`; `S = −41/3! = −41/6`; the parallelepiped on the same edges has signed volume `−41`.
- **Recap columns** (*for example*, n = 4): `(1, 2, 0, 4) + (2, −1, 3, 1) = (3, 1, 3, 5)`, `2(1, 2, 0, 4) = (2, 4, 0, 8)`, `(3, 1, 3, 5) = 3E₁ + E₂ + 3E₃ + 5E₄`.
- **Signatures:** p = 312 flips 2 of the 3 factors of `(x₁ − x₂)(x₁ − x₃)(x₂ − x₃)`, so s(312) = +1; the single swap p = 321 flips all 3, so s = −1. `312 → 132 → 123`: two swaps, `s(312) = +1`; `15342 → 12345`: one swap, `s(15342) = −1`.
- **2 × 2:** columns (2, −2) and (5, 1): `2 · 1 − (−2) · 5 = 2 + 10 = 12`.
- **3 × 3:** rows (0, 1, 2), (5, 6, 7), (−1, 3, 2): `0 − 1 · (10 + 7) + 2 · (15 + 6) = 0 − 17 + 42 = 25`.
- **The deformation** (*illustration*): two vectors of length 2 at 14° + 50°t and 66° + 50°t − 37° sin(πt), det = 4 sin(52° − 37° sin πt), from 3.15 down to 1.04 and back.
- **Parallelogram (pause beat):** corners (0, 0), (1, 3), (2, 1), (3, 4); edges (1, 3) and (2, 1); `1 · 1 − 3 · 2 = −5`, area 5.
- **Columns of a map** (*for example*): F: ℝ² → ℝ³ with F(E₁) = (1, 0, 2), F(E₂) = (3, 1, −1).
- **Matrix times vector:** `[[1, 2], [3, 4]] (−1, 1) = (1, 1)`; `[[1, 2, 3], [4, 5, 6], [7, 8, 9]] (1, 1, −1) = (0, 3, 6)`.
- **Product:** `[[1, 3], [4, 5]] [[2, 1], [−1, 3]] = [[−1, 10], [3, 19]]`; entry (1, 1) is `1 · 2 + 3 · (−1) = −1`.
- **Order matters:** K = [[1, 2], [3, 4]], L = [[1, −1], [−3, 4]]: `KL = [[−5, 7], [−9, 13]]`, `LK = [[−2, −2], [9, 10]]`.
- **Plane from a point and a normal:** U = (1, 2, 3), N = (2, 6, −3): `2(x − 1) + 6(y − 2) − 3(z − 3) = 0`, i.e. `2x + 6y − 3z = 5`, `z = −5/3 + (2/3)x + 2y`.
- **Cross products of the axes:** `i × j = k`, `j × k = i`, `k × i = j`.
- **Flux:** U = (1, 1, −2). (a) V = 2U = (2, 2, −4), W = (3, 2, 1): `det[U 2U W] = 0`. (b) V = (1, 0, 0), W = (3, 2, 1): `V × W = (0, −1, 2)`, `U · (V × W) = 0 − 1 − 4 = −5`, flux through the triangle `−5/2`.
- **Plane through three points:** E₁, E₂, E₃: `N = (−1, 1, 0) × (−1, 0, 1) = (1, 1, 1)`, plane `x + y + z = 1`.

### Pause beat (4 s countdown ring)
1. **S5.4, a parallelogram's area.** What's the area of the parallelogram with corners (0, 0), (1, 3), (2, 1), (3, 4)? *(Its edges from the origin are (1, 3) and (2, 1). Their determinant is `1 · 1 − 3 · 2 = −5`, so the area is 5.)*

---

## S0. Cold open (~0.4 min)

**S0.1: A volume with a sign in it**
- A tetrahedron with one corner at the origin and the others at (1, 1, 3), (2, 4, 1) and (5, 2, 2). What is its volume?
- Write the three corners side by side as columns, feed them to one formula, and out comes −41/6.
- A negative volume. The minus sign means something: by the end, where the formula comes from and what the sign says.

*Voiceover (recorded, F01, 23.8 s; cues s1 5.84 · s2 7.36 · s3 10.84 · s4 15.16):*
> [curious] Here's a tetrahedron, with one corner at the origin and the other three at these points. {s1} What's its volume? {s2} Write the three corners side by side, as columns. {s3} Feed them to one formula, and out comes minus forty-one sixths. {s4} A negative volume. That minus sign means something. By the end, you'll know where the formula comes from, and what the sign is telling you.

*Animation, slide S0-1 · A volume with a sign in it*
- A `ThreeDScene` at a fixed camera; all text is fixed in frame. On "tetrahedron," (0.56 s) faint axes draw (`Create`), and on "origin" (2.96 s) a dot at 0. **The hero tetrahedron (recurring element 5, its debut):** on "three" (4.08 s) three blue edges grow from 0 to (1, 1, 3), (2, 4, 1) and (5, 2, 2) (`LaggedStart` of `Create`), each tip labelled with its coordinates; on "points." (4.88 s) the three far edges close and the faces fill slate.
- s1 (5.84 s): on "volume?" (6.48 s) a small *volume?* tag hangs over the solid.
- **The device: the corners lifted out of space into the columns of a grid.** s2 (7.36 s): an empty 3 × 3 bracket sets at the right. On "three" (7.84 s) the label (1, 1, 3) lifts off its corner and drops, turned upright, into the first column (`TransformFromCopy` onto the column's entries); on "side" (8.60 s) (2, 4, 1) drops into the second; on "columns." (10.00 s) (5, 2, 2) into the third.
- s3 (10.84 s): on "formula," (11.60 s) the grid slides into a gold box marked *det*. On "minus" (13.12 s) a slip slides out of the box's far side, its minus sign first; on "sixths." (14.24 s) the slip reads `-\tfrac{41}{6}`.
- s4 (15.16 s): on "negative" (15.44 s) the tetrahedron's faces tint red. On "sign" (17.68 s) a gold ring draws round the slip's minus sign (`Circumscribe`). On "formula" (21.00 s) the det box pulses once (`Indicate`), and on "sign" (22.56 s) the minus sign does.

---

## S1. What we need about vectors (~1.2 min) *[recap of §1.1–1.5, needed because the video is standalone]*

**S1.1: Lists, combinations, independence**
- A vector in ℝⁿ is a list of n numbers; we add and scale entry by entry.
- A linear combination adds up multiples of vectors. Vectors are independent if the only combination giving 0 is the trivial one.
- In ℝⁿ any n + 1 vectors are dependent, and n independent vectors reach every vector, in exactly one way.
- Every vector is a combination of the unit vectors: `(v₁, …, vₙ) = v₁E₁ + … + vₙEₙ`.

*Voiceover (recorded, F02, 37.7 s; cues s1 10.32 · s2 19.68 · s3 28.80):*
> First, the few facts about vectors we'll lean on. A vector in R n is a list of n numbers, and we add and scale them entry by entry. {s1} A linear combination adds up multiples of some vectors, and vectors are independent if the only combination that gives zero is the trivial one. {s2} In R n, any n plus one vectors are dependent, and n independent vectors reach every vector, in exactly one way. {s3} And every vector is a combination of the unit vectors: v one times E one, plus and so on, up to v n times E n.

*Animation, slide S1-1 · Lists, combinations, independence*
- On "vector" (3.84 s) `U = (1, 2, 0, 4)` sets as a column of four mono cells (*for example*, n = 4); on "list" (5.60 s) a `Brace` down its side, *n numbers*. On "add" (7.44 s) `V = (2, -1, 3, 1)` sets beside it with a +; on "scale" (7.92 s) a dim caption under them, `2U = (2, 4, 0, 8)`; on "entry." (9.28 s) the sum column fills row by row (`LaggedStart`), (3, 1, 3, 5).
- s1 (10.32 s): the columns shrink to the left. On "combination" (10.80 s) `aU + bV` writes, a and b amber. On "independent" (14.88 s) `aU + bV = 0 \;\Rightarrow\; a = b = 0` sets under it, tagged *independent*; on "trivial" (18.32 s) `a = b = 0` gets a slate box, *the trivial combination*.
- s2 (19.68 s): a slate card sets at the right, *two facts* (it returns in S7.1). On "plus" (21.56 s) its first line, *any n + 1 vectors in ℝⁿ are dependent*, with a tiny icon of three arrows in a plane (*n = 2*); on "independent" (24.48 s) the second, *n independent vectors reach every vector*; on "exactly" (27.04 s) the words *in exactly one way* underline.
- **The device: one-hot columns stacked like transparencies.** s3 (28.80 s): the card shrinks aside. On "unit" (31.04 s) four columns E₁ … E₄ set in a row, all 0s but one lit 1 each. On "v" (32.40 s) amber weights 3, 1, 3, 5 (the sum from before) drop above them, and each lit 1 turns into its weight. On "plus" (34.24 s) the four columns slide onto one spot, their 0 cells going transparent so that each lit cell shows through at its own height; on "E" (36.88 s) they settle as one column: `(3, 1, 3, 5) = 3E_1 + E_2 + 3E_3 + 5E_4`.

**S1.2: Linear functions, and the dot product**
- A function from vectors to numbers is linear if it respects scaling and adding: `ℓ(cU) = cℓ(U)`, `ℓ(U + V) = ℓ(U) + ℓ(V)`.
- Feed it the unit vectors and you know it everywhere: `ℓ(U) = c₁u₁ + … + cₙuₙ = C · U`, a dot product with a fixed vector C.
- `U · V = u₁v₁ + … + uₙvₙ`; `U · U = ‖U‖²`; U and V are orthogonal (perpendicular) when `U · V = 0`.
- Fewer than n vectors in ℝⁿ always have a unit vector perpendicular to all of them.

*Voiceover (recorded, F03, 35.0 s; cues s1 5.68 · s2 15.04 · s3 28.08):*
> A function from vectors to numbers is linear if it respects scaling and adding. {s1} Feed it the unit vectors, and you know it everywhere: it's c one u one, plus and so on, which is a dot product with a fixed vector C. {s2} The dot product multiplies matching entries and adds. A vector dotted with itself is its length squared, and two vectors are orthogonal, or perpendicular, when their dot product is zero. {s3} One last fact: fewer than n vectors in R n always have a unit vector perpendicular to all of them.

*Animation, slide S1-2 · Linear functions, and the dot product*
- **The Linear Machine (recurring element 4, its debut):** on "function" (0.36 s) the lilac box ℓ sets left of centre, slot at the left, chute at the right. On "scaling" (3.76 s) `\ell(cU) = c\,\ell(U)` sets above it; on "adding." (4.64 s) `\ell(U + V) = \ell(U) + \ell(V)`.
- **The device: the machine's side written as the unit vectors go through.** s1 (5.68 s): on "unit" (6.16 s) E₁ slides into the slot and the number c₁ drops from the chute and flies up onto the machine's side; E₂ and Eₙ follow quickly, writing c₂ and cₙ under it with a `\vdots`. On "c" (9.20 s) `\ell(U) = c_1u_1 + \dots + c_nu_n` writes, its c's flying in from the side. On "dot" (12.32 s) it continues `= C \cdot U`, and on "C." (14.08 s) the side's list gathers into one column, `C = (c_1, \dots, c_n)`. (This rule returns in S9.1.)
- s2 (15.04 s): the machine slides up-left and shrinks. On "multiplies" (15.92 s) `U \cdot V = u_1v_1 + \dots + u_nv_n` writes, and on "matching" (16.64 s) each product gets a teal underline. On "itself" (19.96 s) `U \cdot U = \|U\|^2`. On "orthogonal," (23.28 s) two arrows meet at a right angle (*illustration*), a teal right-angle mark between them; on "zero." (26.80 s) `U \cdot V = 0` beside them.
- s3 (28.08 s): on "fewer" (29.44 s) an oblique ℝ³ sketch sets at the right: two blue arrows and the slate plane patch they span (*n = 3, illustration*). On "perpendicular" (33.36 s) a teal unit vector N rises from the patch (`GrowArrow`), and on "them." (34.80 s) right-angle marks draw between N and both arrows.

---

## S2. The determinant: three rules (~1.3 min) *[§1.6]*

**S2.1: Three rules**
- Wanted: a number `det(V₁, …, Vₙ)` from n vectors in ℝⁿ, called the determinant.
- (i) It is linear in each vector, when the others are held fixed.
- (ii) It is zero when two of the vectors are the same.
- (iii) It is one on the unit vectors: `det(E₁, …, Eₙ) = 1`.

*Voiceover (recorded, F04, 20.5 s; cues s1 7.68 · s2 11.76 · s3 15.04):*
> Before any formula, here's what we want: a number from n vectors in R n, which we'll call the determinant. {s1} It should be linear in each vector, when the others are held fixed. {s2} It should be zero when two of the vectors are the same. {s3} And it should be one on the unit vectors. Three rules. Let's see what they force.

*Animation, slide S2-1 · Three rules*
- On "number" (3.20 s) `\det(V_1, \dots, V_n)` writes centre-left, the det gold and the Vⱼ blue; on "determinant." (6.44 s) the word *determinant* sets under it, and **the Three Rules card (recurring element 3, its debut)** sets top-right, empty, headed *three rules*.
- **The device: a test bench beside the card, one test per rule.** s1 (7.68 s): on "linear" (8.24 s) rule (i) writes on the card, and the bench shows `\det(cU + U', V, W)` (*n = 3*). On "each" (8.96 s) the amber c walks out of the first slot to the front of the bracket and the bracket splits in two: `= c\,\det(U, V, W) + \det(U', V, W)` (`TransformFromCopy`). On "others" (10.08 s) the V and W slots dim to slate, *held fixed*.
- s2 (11.76 s): on "zero" (12.24 s) rule (ii) writes on the card; the bench clears and shows `\det(\dots, V, \dots, V, \dots)`. On "two" (13.12 s) the two V's light red together, and on "same." (14.16 s) `= 0` sets, red.
- s3 (15.04 s): on "one" (15.84 s) rule (iii) writes on the card; the bench shows the 3 × 3 grid of E₁, E₂, E₃ as columns, and on "unit" (16.56 s) its diagonal 1s light gold one after another: `\det(E_1, E_2, E_3) = 1`. On "Three" (17.96 s) the card numbers its rules (i), (ii), (iii), and on "force." (19.96 s) the bench clears.

**S2.2: A swap flips the sign**
- `det(U + V, U + V) = 0`, by rule (ii).
- Expand by rule (i): `det(U, U) + det(U, V) + det(V, U) + det(V, V)`.
- Two of the terms have a repeated vector, so they are 0. What's left says `det(U, V) = −det(V, U)`: swapping two vectors flips the sign.

*Voiceover (recorded, F05, 23.9 s; cues s1 8.32 · s2 12.00 · s3 15.44):*
> First consequence. Put U plus V in two slots. Two equal vectors, so the determinant is zero. {s1} Now expand by linearity: four terms. {s2} Two of them have a repeated vector, so they're zero. {s3} What's left says that the determinant of U, V is minus the determinant of V, U. Swapping two vectors flips the sign.

*Animation, slide S2-2 · A swap flips the sign*
- The Three Rules card sits small at the top right. On "Put" (1.68 s) `\det(U + V,\; U + V)` writes at the centre, each U + V in its own slot. On "equal" (4.96 s) both slots flash together, and on "zero." (7.28 s) `= 0` sets as the card's rule (ii) lights.
- **The device: four pairing arcs, two of which snap.** s1 (8.32 s): on "expand" (8.64 s) four arcs draw one after another from the first slot's letters to the second slot's, U–U, U–V, V–U and V–V (`ArcBetweenPoints`, `Create`, lag 0.3), and the card's rule (i) lights. On "four" (10.72 s) each arc drops its term into a row below: `\det(U, U) + \det(U, V) + \det(V, U) + \det(V, V) = 0`.
- s2 (12.00 s): on "repeated" (12.80 s) the U–U and V–V arcs turn red; on "zero." (14.56 s) they snap (each splits at its top and the halves fall away), and their two terms shrink to red 0s and fade.
- s3 (15.44 s): on "left" (15.76 s) the row closes up: `\det(U, V) + \det(V, U) = 0`. On "minus" (18.72 s) the second term hops over the = sign on an arc (`path_arc`) and lands as `-\det(V, U)`. On "Swapping" (21.44 s) a tag hangs under the Three Rules card, *a swap flips the sign*, settling on "sign." (23.20 s).

**S2.3: Dependent gives zero; independent doesn't**
- Dependent: write one vector as a combination of the others and expand. Every term has a repeated vector, so the determinant is 0.
- Independent: every unit vector is a combination of them. Expanding `det(E₁, …, Eₙ) = 1` gives a multiple of `det(V₁, …, Vₙ)`, so that can't be 0.
- The determinant is zero exactly when the vectors are dependent.

*Voiceover (recorded, F06, 32.2 s; cues s1 7.24 · s2 13.12 · s3 19.36 · s4 28.40):*
> Second: if the vectors are dependent, the determinant is zero. Write one of them as a combination of the others, {s1} and expand. Every term has a repeated vector, so every term is zero. {s2} Third, the converse. If they're independent, every unit vector is a combination of them. {s3} Expand the determinant of the unit vectors, which is one, and it comes out as a multiple of the determinant of our vectors. So that can't be zero. {s4} The determinant is zero exactly when the vectors are dependent.

*Animation, slide S2-3 · Dependent gives zero; independent doesn't*
- The screen splits into two ledgers: red at the left, *dependent*, and gold at the right, *independent*. On "dependent," (1.84 s) the left heading sets, and on "zero." (3.76 s) `\det = 0` under it. On "combination" (5.84 s) `V_1 = m_2V_2 + m_3V_3` (*n = 3*), the m's amber.
- s1 (7.24 s): on "expand." (7.36 s) `\det(V_1, V_2, V_3) = m_2\det(V_2, V_2, V_3) + m_3\det(V_3, V_2, V_3)`. On "repeated" (9.52 s) the two equal vectors in each term underline red as a pair; on "zero." (12.00 s) each term collapses to a red 0, and the line ends `= 0`.
- **The device: every surviving term hands its determinant to one common factor.** s2 (13.12 s): on "converse." (14.00 s) the right heading sets (*n = 2*). On "unit" (16.96 s) `E_1 = b_{11}V_1 + b_{21}V_2` and on "combination" (17.92 s) `E_2 = b_{12}V_1 + b_{22}V_2`, the b's amber.
- s3 (19.36 s): on "Expand" (19.36 s) `\det(E_1, E_2)` opens into its four terms, and the two with a repeated V drop out quickly (as on the left); on "one," (22.24 s) `1 =` sets in front. On "multiple" (24.00 s) `\det(V_2, V_1)` turns into `-\det(V_1, V_2)`, and both terms slide their gold `\det(V_1, V_2)` out to one common factor: `1 = (b_{11}b_{22} - b_{21}b_{12})\,\det(V_1, V_2)`. On "can't" (27.04 s) `\det(V_1, V_2) \ne 0` boxes gold.
- s4 (28.40 s): on "exactly" (29.76 s) the two conclusions hang as tags under the Three Rules card, *dependent ⇒ 0* and *independent ⇒ ≠ 0*, and on "dependent." (31.28 s) they merge into one: *det = 0 ⇔ dependent*.

---

## S3. The determinant: the formula (~2.0 min) *[§1.6]*

**S3.1: The rules force a formula**
- Write each vector in terms of the unit vectors, `Vⱼ = v₁ⱼE₁ + v₂ⱼE₂`, and expand by linearity, one vector at a time.
- For two vectors: the first splits det(V₁, V₂) in two, the second splits each branch again, four leaves.
- A leaf that uses the same unit vector twice dies (rule ii). What survives uses each unit vector once, in some order, and is ±1 by swaps and rule (iii): `det(E₁, E₂) = 1`, `det(E₂, E₁) = −1`.
- So `det(V₁, V₂) = v₁₁v₂₂ − v₂₁v₁₂`. In general one leaf survives for every ordering of the unit vectors.

*Voiceover (recorded, F07, 41.0 s; cues s1 9.20 · s2 12.32 · s3 16.08 · s4 21.04):*
> Now the rules force a formula. Write each vector in terms of the unit vectors, and expand by linearity, one vector at a time. {s1} The first vector splits the determinant in two. {s2} The second splits each branch again: four leaves. {s3} Any leaf that uses the same unit vector twice dies, by rule two. {s4} What survives uses each unit vector once, in some order, and that's plus or minus one, by swaps and rule three. For two vectors, that leaves v one one times v two two, minus v two one times v one two. In general, one leaf survives for every ordering of the unit vectors.

*Animation, slide S3-1 · The rules force a formula*
- On "rules" (0.48 s) the Three Rules card sits small at the top right. On "Write" (2.40 s) `V_1 = v_{11}E_1 + v_{21}E_2` and `V_2 = v_{12}E_1 + v_{22}E_2` set at the left, the v's amber (*n = 2*). On "linearity," (6.16 s) the card's rule (i) lights.
- **`Graph` with a tree layout, the video's only one: the Expansion Tree.** On "time." (8.16 s) the root vertex `\det(V_1, V_2)` sets at the top. s1 (9.20 s): on "splits" (10.08 s) two children grow from it (`add_vertices`, then `add_edges`): `v_{11}\det(E_1, V_2)` and `v_{21}\det(E_2, V_2)`.
- s2 (12.32 s): on "splits" (12.96 s) each child grows two leaves, and on "four" (14.92 s) all four stand: `v_{11}v_{12}\det(E_1, E_1)`, `v_{11}v_{22}\det(E_1, E_2)`, `v_{21}v_{12}\det(E_2, E_1)`, `v_{21}v_{22}\det(E_2, E_2)`.
- s3 (16.08 s): on "same" (17.40 s) the repeated E's in the first and last leaves light red; on "dies," (18.96 s) their edges turn red and the two leaves are removed (`remove_vertices`, fading downward); on "two." (20.16 s) the card's rule (ii) lights.
- s4 (21.04 s): on "order," (24.24 s) the survivors' unit vectors light, E₁, E₂ and E₂, E₁. On "plus" (25.40 s) `\det(E_1, E_2) = 1` takes a gold +1; on "minus" (25.68 s) `\det(E_2, E_1) = -1` a red −1; on "three." (27.92 s) the card's rule (iii) lights. On "v" (30.80 s) the two leaves fold up into the root: `= v_{11}v_{22}`, then on "minus" (33.44 s) `- v_{21}v_{12}`. On "general," (36.88 s) a caption: *one leaf survives per ordering: 2 of the 4 here, n! of the nⁿ in general*.

**S3.2: The signature of a permutation**
- The sign of each surviving term is the signature s(p) of its ordering p (a permutation): compare `∏(x_{pᵢ} − x_{pⱼ})` with `∏(xᵢ − xⱼ)` over i < j. They are equal or opposite, and that sign is s(p).
- A single swap flips an odd number of factors, so its signature is −1. In general `s(p) = (−1)^(number of swaps)`.
- `312 → 132 → 123`: two swaps, s = +1. `15342 → 12345`: one swap, s = −1.
- `det(V₁, …, Vₙ) = Σₚ s(p) v_{p₁1} v_{p₂2} ⋯ v_{pₙn}`, a sum over permutations.

*Voiceover (recorded, F08, 43.0 s; cues s1 17.36 · s2 27.44 · s3 32.12 · s4 36.72):*
> The sign of each surviving term is the signature of its ordering, or permutation. Compare the product of all the differences x i minus x j with the same product after shuffling the indices. They're equal or opposite, and that sign is the signature. {s1} A single swap always flips an odd number of factors, so it has signature minus one. In general, the signature is minus one to the number of swaps. {s2} Three, one, two takes two swaps to sort, so plus one. {s3} One, five, three, four, two takes one swap, so minus one. {s4} And so the determinant is a sum over permutations, each product of entries carrying its signature.

*Animation, slide S3-2 · The signature of a permutation*
- On "signature" (2.40 s) `s(p) = \pm 1` writes at the top; on "permutation." (4.24 s) a dim caption, *permutation: an ordering of 1, …, n*.
- **The device: the factors re-indexed and tied back to their originals, the reversed ones red.** On "product" (6.24 s) a row of three factor tiles sets: `(x_1 - x_2)`, `(x_1 - x_3)`, `(x_2 - x_3)` (*n = 3*). On "shuffling" (11.44 s) a second row builds under it for p = 312: `(x_3 - x_1)`, `(x_3 - x_2)`, `(x_1 - x_2)`. On "equal" (13.56 s) a dashed connector joins each lower tile to the upper tile with the same two indices; on "opposite," (14.08 s) the two lower tiles whose order is reversed turn red. On "signature." (16.16 s) `s(312) = (-1)^2 = +1` sets at the right.
- s1 (17.36 s): the lower row rebuilds for a single swap, of 1 and 3 (p = 321): `(x_3 - x_2)`, `(x_3 - x_1)`, `(x_2 - x_1)`. On "flips" (18.80 s) the connectors redraw and all three tiles turn red; on "odd" (19.28 s) a counter reads *3 reversed: odd*; on "minus" (21.92 s) `s = -1`. On "swaps." (26.32 s) `s(p) = (-1)^{\text{number of swaps}}`.
- s2 (27.44 s): the tiles clear, and on "Three," (27.44 s) digit cells 3 1 2 set. On "two" (29.12 s) the 3 and the 1 trade places along arcs (`Swap`), giving 1 3 2, then the 3 and the 2, giving 1 2 3, an amber counter stepping 1, 2; on "plus" (30.88 s) `s(312) = +1`.
- s3 (32.12 s): on "One," (32.12 s) digit cells 1 5 3 4 2; on "one" (34.32 s) the 5 and the 2 trade places, giving 1 2 3 4 5, the counter at 1; on "minus" (35.44 s) `s(15342) = -1`.
- s4 (36.72 s): on "determinant" (37.28 s) `\det(V_1, \dots, V_n) =` writes; on "sum" (38.32 s) `\sum_p`; on "product" (40.48 s) `v_{p_1 1}\, v_{p_2 2} \cdots v_{p_n n}`; on "signature." (42.36 s) `s(p)` slides in after the sum, gold.

**S3.3: Two by two, three by three**
- Vectors side by side as columns make a matrix `M = [V₁ V₂ ⋯ Vₙ]`; `det M` is the determinant of its columns.
- 2 × 2: the product down one diagonal minus the product up the other, `v₁₁v₂₂ − v₂₁v₁₂`. Columns (2, −2) and (5, 1): `2 · 1 − (−2) · 5 = 2 + 10 = 12`.
- 3 × 3: six terms, grouped along the first row: each entry times the 2 × 2 determinant left when its row and column are crossed out, with signs +, −, +.
- Rows (0, 1, 2), (5, 6, 7), (−1, 3, 2): `0 − 17 + 42 = 25`.

*Voiceover (recorded, F09, 36.6 s; cues s1 7.68 · s2 19.60 · s3 30.88):*
> Write the vectors side by side as columns, and you have a matrix. Its determinant is the determinant of its columns. {s1} For two by two, it's the product down one diagonal, minus the product up the other. Columns two, minus two and five, one give two plus ten: twelve. {s2} Three by three has six terms, and they group neatly along the first row: each entry times the two-by-two determinant left when you cross out its row and column, with alternating signs. {s3} For this one, that's zero, minus seventeen, plus forty-two: twenty-five.

*Animation, slide S3-3 · Two by two, three by three*
- On "vectors" (0.40 s) three blue columns set side by side; on "matrix." (3.20 s) brackets close round them, `M = [V_1\ V_2\ \cdots\ V_n]`. On "columns." (6.64 s) `\det M = \det(V_1, \dots, V_n)`.
- s1 (7.68 s): a `Matrix` [[v₁₁, v₁₂], [v₂₁, v₂₂]] at the left. On "down" (9.68 s) a gold line draws down its main diagonal; on "up" (12.16 s) a red line up the other, and `v_{11}v_{22} - v_{21}v_{12}` sets under it. On "two," (13.92 s) the entries become the numbers, columns (2, −2) and (5, 1). On "two" (17.04 s) `2 \cdot 1 = 2` along the gold line; on "ten:" (17.68 s) `-(-2) \cdot 5 = +10` along the red; on "twelve." (18.48 s) `= 12`.
- **`Matrix` taken apart, the video's only one.** s2 (19.60 s): the 3 × 3 matrix [[0, 1, 2], [5, 6, 7], [−1, 3, 2]] sets at the right. On "six" (20.80 s) a dim note, *six terms, one per ordering*. On "first" (23.12 s) its first row lights amber. On "each" (24.24 s) its first entry, 0, is picked: its row and column are struck through with slate lines (`get_rows()[0]`, `get_columns()[0]`), and on "two-by-two" (25.44 s) the four entries left over lift out as their own small `Matrix` [[6, 7], [3, 2]], with `+\,0 \cdot` in front. On "alternating" (29.36 s) the next two entries do the same in quick turn: `-\,1 \cdot` [[5, 7], [−1, 2]] and `+\,2 \cdot` [[5, 6], [−1, 3]].
- s3 (30.88 s): on "zero," (32.24 s) the first term reads 0; on "minus" (32.88 s) the second minor collapses to `(10 + 7)` and its term to `-17`; on "plus" (34.12 s) the third to `2(15 + 6) = +42`; on "twenty-five." (35.52 s) `= 25`, with a small ✓.

---

## S4. Orientation (~1.1 min) *[§1.6]*

**S4.1: The sign of the determinant**
- For independent vectors the determinant isn't zero, so it has a sign, and the sign gives the ordered list an orientation: positive (det > 0) or negative (det < 0).
- E₁, then E₂, is positive: determinant 1. Listed the other way round, E₂, E₁, the determinant is −1: negative.
- In any dimension, E₁, …, Eₙ in order is positive, and flipping the last one, E₁, …, Eₙ₋₁, −Eₙ, is negative.

*Voiceover (recorded, F10, 25.6 s; cues s1 10.08 · s2 14.56 · s3 19.20):*
> For independent vectors, the determinant isn't zero, so it has a sign, and the sign gives the ordered list an orientation: positive or negative. {s1} E one, then E two, is positive: determinant one. {s2} List them the other way round, and the determinant is minus one: negative. {s3} In any dimension, the unit vectors in order are positive, and flipping the last one makes the list negative.

*Animation, slide S4-1 · The sign of the determinant*
- On "independent" (0.16 s) `\det \ne 0` writes top-left; on "sign," (4.16 s) it splits into `\det > 0` (gold) and `\det < 0` (red). On "positive" (8.44 s) the first is labelled *positively oriented*, and on "negative." (9.04 s) the second *negatively oriented*.
- **The device: an orientation sweep, a curved arrow from the vector listed first to the one listed second.** s1 (10.08 s): a small plane at the centre. On "one," (10.32 s) E₁ grows with an order badge ①; on "two," (11.52 s) E₂ with ②. On "positive:" (12.24 s) a curved arrow sweeps from ① to ② counterclockwise through the quarter turn between them, and the unit square fills gold; on "one." (13.76 s) `\det(E_1, E_2) = 1`.
- s2 (14.56 s): the arrows stay where they are. On "other" (15.12 s) only the badges trade, ① onto E₂ and ② onto E₁ (the badges return in S5.1). On "round," (15.44 s) the sweep redraws from the new ① to the new ②, now clockwise, and the square's fill turns red; on "minus" (17.12 s) `\det(E_2, E_1) = -1`.
- s3 (19.20 s): the plane shrinks to the left. On "dimension," (19.60 s) an oblique sketch of E₁, E₂, E₃ sets at the right with a gold sweep through them in order, and `(E_1, \dots, E_n)`, gold, beside it. On "flipping" (23.04 s) E₃ fades and `-E_3` fades in, pointing down, red, the sweep redrawing the other way round; on "negative." (24.88 s) `(E_1, \dots, E_{n-1}, -E_n)` sets in red.

**S4.2: You can't wiggle across**
- Let the vectors move smoothly, staying independent the whole time (a deformation). The determinant changes continuously, but it is never zero.
- To get from positive to negative it would have to pass through zero, which would mean flattening the vectors onto each other.
- So, by the Intermediate Value Theorem, the sign never changes.
- Conversely, every positive list can be smoothly deformed into E₁, …, Eₙ, and every negative one into E₁, …, −Eₙ. Exactly two kinds of ordered frames.

*Voiceover (recorded, F11, 41.1 s; cues s1 5.52 · s2 9.84 · s3 17.20 · s4 21.92):*
> Now let the vectors move, smoothly, staying independent the whole time. {s1} The determinant changes continuously, but it's never zero. {s2} To get from positive to negative, it would have to pass through zero, and that would mean flattening the vectors onto each other. {s3} So, by the Intermediate Value Theorem, the sign never changes. {s4} And it goes the other way too: every positive list can be smoothly deformed into the unit vectors, and every negative list into the unit vectors with the last one flipped. There are exactly two kinds of ordered frames, and you can't slide one into the other without flattening it on the way. That's what the sign records.

*Animation, slide S4-2 · You can't wiggle across*
- **`ValueTracker` + `always_redraw`, the video's only tracker.** At the left a small plane with a pair V₁(t), V₂(t) and their parallelogram, filled gold (*illustration*); at the right a determinant gauge, a vertical scale from −4 to 4 with a red line at 0 and a gold needle whose readout is a `DecimalNumber`. Everything is rebuilt each frame from one tracker t: both arrows have length 2, V₁ points at 14° + 50°t and V₂ at 66° + 50°t − 37° sin(πt), so det = 4 sin(52° − 37° sin πt).
- On "move," (1.12 s) the pair, the parallelogram and the gauge set at t = 0, det = 3.15. On "smoothly," (1.92 s) t runs 0 → 1 over 3.4 s: the pair turns 50° while V₂ swings in toward V₁ and out again, the parallelogram thins and fattens, and the needle dips to 1.04 and climbs back to 3.15.
- s1 (5.52 s): on "continuously," (6.80 s) a faint trace of the needle's path sets beside the gauge, a smooth curve; on "never" (8.40 s) the gap between its lowest point and the 0 line lights gold.
- s2 (9.84 s): on "negative," (11.04 s) a dashed red ghost of the curve carries on down into the negative half; on "pass" (12.48 s) the point where it would cross the 0 line flashes red. On "flattening" (14.80 s) a red ghost pair sets beside the real one, V₂ lying along V₁'s line and the parallelogram a flat red segment, *det = 0: dependent*, with a small ✗.
- s3 (17.20 s): the ghosts fade. On "Intermediate" (18.00 s) a caption under the gauge: *Intermediate Value Theorem: a continuous function can't change sign without passing through 0*; on "never" (20.40 s) *the sign never changes*.
- s4 (21.92 s): on "deformed" (25.92 s) t runs 1 → 2 over 2.0 s: the pair turns and shrinks onto E₁, E₂ (angles to 0° and 90°, lengths to 1), and the needle settles at 1. On "negative" (28.56 s) a red pair takes its place, V₁ at 30° and V₂ at −40°, length 1.5 (det ≈ −2.11), and t runs 2 → 3 over 2.4 s: it deforms onto E₁, −E₂ and the needle settles at −1, never crossing the line. On "kinds" (33.68 s) the gauge's halves are labelled *positive frames* and *negative frames*; on "flattening" (37.72 s) the 0 line between them thickens into a wall.

---

## S5. Signed volume (~2.2 min) *[§1.7]*

**S5.1: Simplices**
- A simplex: a corner at the origin and a few vectors V₁, …, Vₖ; all their combinations `c₁V₁ + … + cₖVₖ` with every cᵢ ≥ 0 and `c₁ + … + cₖ ≤ 1`.
- A triangle, a tetrahedron, or a triangle standing up in space.
- Drop one vertex and you get a face. Volume = (volume of a face) × (distance to the opposite vertex) ÷ n: 1/2 base × height for a triangle, 1/3 base × height for a tetrahedron.
- The signed volume S is that volume, with a minus sign when the list is negatively oriented.

*Voiceover (recorded, F12, 33.2 s; cues s1 9.44 · s2 14.00 · s3 28.00):*
> A simplex is what you get from a corner at the origin and a few vectors: all their combinations with nonnegative coefficients adding up to at most one. {s1} A triangle, a tetrahedron, or a triangle standing up in space. {s2} Drop one vertex, and you get a face. The volume is the volume of a face, times the distance to the opposite vertex, divided by n: that's half base times height for a triangle, and a third of base times height for a tetrahedron. {s3} And the signed volume is that volume, with a minus sign when the list is negatively oriented.

*Animation, slide S5-1 · Simplices*
- **The device: the simplex filled in by its own coefficients.** On "corner" (2.00 s) a dot at the origin of a small plane; on "vectors:" (3.52 s) V₁ = (1, 0) and V₂ = (0, 1) grow. On "combinations" (4.88 s) two amber readouts c₁ and c₂ set beside it. On "nonnegative" (5.84 s) dots begin to land at c₁V₁ + c₂V₂ for sampled pairs with both cᵢ ≥ 0 (a `LaggedStart` of 120 `FadeIn`s over 2.6 s, samples fixed by a seed); pairs with c₁ + c₂ > 1 land as faint red dots that vanish at once. On "one." (8.64 s) the dots have filled the triangle, and its edge draws: `c_1 + c_2 \le 1`.
- s1 (9.44 s): the filled triangle shrinks into the first of three panels. On "tetrahedron," (10.48 s) the second panel: the solid tetrahedron 0, E₁, E₂, E₃ (oblique sketch). On "standing" (12.24 s) the third: the triangle 0, (0, 1, 0), (0, 0, 1) standing in ℝ³.
- s2 (14.00 s): the tetrahedron panel grows to the centre. On "Drop" (14.00 s) its vertex E₃ dims; on "face." (15.84 s) the face 0, E₁, E₂ lights. On "distance" (19.36 s) a teal height drops from E₃ to the face's plane, with a right-angle mark. On "divided" (21.12 s) `\text{volume} = \tfrac{1}{n} \times \text{face} \times \text{distance}`. On "half" (22.96 s) the triangle panel pulses with `\tfrac12\,\text{base} \times \text{height}`; on "third" (25.44 s) the tetrahedron with `\tfrac13\,\text{base} \times \text{height}`.
- s3 (28.00 s): on "signed" (28.32 s) `S(V_1, \dots, V_n) = \pm\,\text{volume}` writes; on "minus" (30.40 s) its minus lights red. On "negatively" (31.84 s) the triangle panel's two edges take the order badges from S4.1 (callback), listed the other way round, and its fill turns red: *negatively oriented*.

**S5.2: Signed volume obeys the three rules**
- (i) The height is a signed distance from a hyperplane, which is linear, so signed volume is linear in each vector.
- (ii) Two equal edges flatten the simplex, so its volume is 0.
- (iii) The simplex on the unit vectors has volume 1/n!, so `n! S(E₁, …, Eₙ) = 1`.
- n! S obeys all three rules, and only one function does: `S = det / n!`.

*Voiceover (recorded, F13, 30.4 s; cues s1 3.44 · s2 10.64 · s3 15.04 · s4 24.32):*
> Now check signed volume against our three rules. {s1} The height is a signed distance from a hyperplane, which is linear, so signed volume is linear in each vector. {s2} Two equal edges flatten the simplex, so its volume is zero. {s3} And the simplex on the unit vectors has volume one over n factorial. So n factorial times signed volume obeys all three rules, {s4} and only one function does. Signed volume is the determinant, divided by n factorial.

*Animation, slide S5-2 · Signed volume obeys the three rules*
- On "check" (0.32 s) the Three Rules card (recurring element 3) slides to the centre-left; on "rules." (2.40 s) a column of three empty boxes sets beside it, headed `n!\,S`?
- **The device: the base line as a mirror, the signed height running straight through it.** s1 (3.44 s): at the right, a triangle 0, V₁, V₂ with its base along V₁, filled gold (*n = 2, illustration*). On "height" (3.68 s) a teal height from V₂'s tip down to the base line; on "signed" (4.32 s) a readout `s(V_2) = 1.5`. On "hyperplane," (5.44 s) the base line extends edge to edge, *hyperplane*. On "linear," (6.56 s) V₂'s tip slides straight down through the base line and out the other side (`.animate`, 2.4 s): the readout falls evenly through 0 to −1.5, and the fill turns red as the tip crosses. On "vector." (9.68 s) the first box takes a gold ✓.
- s2 (10.64 s): on "edges" (11.36 s) V₂ swings onto V₁; on "flatten" (11.84 s) the triangle collapses to a red segment, `S = 0`; on "zero." (14.08 s) the second ✓.
- s3 (15.04 s): on "unit" (16.08 s) the unit triangle 0, E₁, E₂ with area `\tfrac12 = \tfrac{1}{2!}` and the unit tetrahedron with volume `\tfrac16 = \tfrac{1}{3!}` set side by side; on "factorial." (18.40 s) `\tfrac{1}{n!}`. On "times" (21.04 s) `n!\,S(E_1, \dots, E_n) = 1`; on "rules," (23.52 s) the third ✓.
- s4 (24.32 s): on "only" (24.56 s) the card's three rules light together. On "determinant," (27.52 s) `n!\,S = \det` writes, gold, and on "factorial." (29.44 s) it settles as `S(V_1, \dots, V_n) = \tfrac{1}{n!}\det(V_1, \dots, V_n)`, with a dim *argument sketched* under it.

**S5.3: The payoff**
- Back to the tetrahedron, its three edge vectors as columns: `det = 1 · 6 − 2 · (−4) + 5 · (−11) = −41`.
- Divided by 3!, the signed volume is −41/6. The volume is 41/6; the minus sign says these corners, in this order, are negatively oriented.
- The box on the same three edges, a parallelepiped, has signed volume −41.
- In the plane the same idea gives a triangle's area: `1/2 |u₁v₂ − u₂v₁|`.

*Voiceover (recorded, F14, 41.0 s; cues s1 4.32 · s2 13.52 · s3 26.24 · s4 32.24):*
> Back to our tetrahedron, with its three edge vectors as columns. {s1} The determinant is one times six, minus two times minus four, plus five times minus eleven: minus forty-one. {s2} Divide by three factorial, and the signed volume is minus forty-one sixths. The volume is forty-one sixths; the minus sign says these corners, in this order, are negatively oriented. {s3} The box on the same three edges, a parallelepiped, has signed volume minus forty-one. {s4} And in the plane, the same idea gives the area of a triangle: half the absolute value of u one v two minus u two v one.

*Animation, slide S5-3 · The payoff*
- A `ThreeDScene` at the camera of S0.1. On "tetrahedron," (0.56 s) the hero tetrahedron (recurring element 5) fades back in, slate. On "columns." (3.28 s) its three corner labels drop into a `Matrix` fixed in frame at the left, columns (1, 1, 3), (2, 4, 1), (5, 2, 2).
- s1 (4.32 s): the first-row expansion, in plain form (S3.3 took a matrix apart; here only its numbers are written). On "one" (5.68 s) the entry 1 lights and `1 \cdot` writes, then 6 on "six," (6.32 s); on "minus" (7.12 s) `-\,2 \cdot`, then (−4) on "four," (8.56 s); on "plus" (9.40 s) `+\,5 \cdot`, then (−11) on "eleven:" (10.92 s). On "forty-one." (12.32 s) `= -41`, in red, in a gold box.
- s2 (13.52 s): on "Divide" (13.52 s) `S = \tfrac{1}{3!}\,(-41)`; on "sixths." (17.84 s) `= -\tfrac{41}{6}`. On "forty-one" (19.76 s) `\text{volume} = \tfrac{41}{6}`. On "negatively" (24.56 s) the tetrahedron's faces tint red, as in the cold open, now with a reason: *these corners, in this order: negative*.
- **`ApplyMatrix` on a solid, the video's only one.** s3 (26.24 s): on "box" (26.40 s) a gold unit cube on E₁, E₂, E₃ fades in at the origin, *volume 1* (*illustration*). On "same" (26.96 s) `ApplyMatrix(M, cube, about_point=origin)` runs over 2.2 s: the cube's three edges ride onto the tetrahedron's three edges and the cube becomes the parallelepiped round it, the tetrahedron one corner of the box. On "signed" (29.76 s) the box's fill turns from gold to red; on "forty-one." (31.04 s) the readout changes from *volume 1* to *signed volume −41*.
- s4 (32.24 s): the 3-D view dims to 30 %. On "plane," (32.64 s) a 2-D panel sets fixed in frame: the triangle 0, U, V. On "area" (34.56 s) it fills gold; on "half" (36.32 s) `\text{area} = \tfrac12\,|\ \ |` writes, the bars on "absolute" (36.72 s), and on "u" (37.92 s) `u_1v_2 - u_2v_1` fills them.

**S5.4: Pause: a parallelogram's area**
- What's the area of the parallelogram with corners (0, 0), (1, 3), (2, 1), (3, 4)?
- Its edges from the origin are (1, 3) and (2, 1). Their determinant is `1 · 1 − 3 · 2 = −5`.
- So the area is **5**.

*Voiceover (recorded, F15, 25.1 s; cues s1 7.92 · s2 12.67 · s3 23.23; gap 4.0 s at 8.67):*
> What's the area of the parallelogram with corners zero, zero; one, three; two, one; and three, four? {s1} Your turn. `<gap 4>` {s2} Its edges from the origin are one, three and two, one. Their determinant is one times one, minus three times two: minus five. {s3} So the area is five.

*Animation, slide S5-4 · Pause: a parallelogram's area*
- **The device: the corners pinned as they are read.** A small plane at the centre-left. On "zero," (3.04 s) a slate pin drops at (0, 0); on "one," (4.24 s) at (1, 3); on "two," (5.44 s) at (2, 1); on "three," (6.56 s) at (3, 4). On "four?" (7.04 s) the question card sets bottom-left: *Area of the parallelogram with corners (0, 0), (1, 3), (2, 1), (3, 4)?*
- s1 (7.92 s): on "turn." (8.08 s) the countdown ring (recurring element 2) sets top-right. **Pause:** from 8.67 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.
- s2 (12.67 s): the ring fades. On "edges" (13.11 s) the pins at (1, 3) and (2, 1) brighten; blue arrows grow from the origin to (1, 3) on "one," (14.67 s) and to (2, 1) on "two," (16.19 s). On "determinant" (17.59 s) their coordinates fly into a 2 × 2 determinant as its columns; on "one" (18.75 s) `1 \cdot 1`, on "minus" (19.95 s) `-\,3 \cdot 2`, and on "five." (22.19 s) `= -5`, red.
- s3 (23.23 s): on "area" (23.55 s) the parallelogram fills between the four pins, red for this order of edges; on "five." (24.59 s) `\text{area} = |-5| = 5`, with a small ✓.

---

## S6. Linear functions are matrices (~1.7 min) *[§1.8]*

**S6.1: Where the unit vectors go**
- A linear function F from ℝⁿ to ℝᵏ: the same two laws, but it outputs vectors. Same trick: feed it the unit vectors.
- E₁ comes out as some column M₁, E₂ as M₂, and so on.
- Stand the columns side by side: a k × n matrix, k rows and n columns. Column j is F(Eⱼ).
- `F(V) = v₁M₁ + … + vₙMₙ`: write down where the unit vectors go, and you've written down the whole function.

*Voiceover (recorded, F16, 30.9 s; cues s1 7.28 · s2 10.24 · s3 13.44 · s4 21.28):*
> Now let a linear function output vectors instead of numbers. Same trick: feed it the unit vectors. {s1} E one comes out as some column, M one. {s2} E two comes out as M two, and so on. {s3} Stand those columns side by side, and you have a rectangle of numbers: a matrix, with k rows and n columns. {s4} Then F of any V is v one M one, plus and so on. Write down where the unit vectors go, and you've written down the whole function.

*Animation, slide S6-1 · Where the unit vectors go*
- On "linear" (0.64 s) the Linear Machine (recurring element 4) sets at the left, labelled F; on "vectors" (2.08 s) its chute widens into a tall spout, and `F: \mathbb{R}^n \to \mathbb{R}^k` sets above it. On "feed" (5.28 s) E₁ waits at the slot.
- **The device: columns ejected from the spout and parked side by side.** s1 (7.28 s): on "E" (7.28 s) E₁ slides in; on "column," (8.72 s) a column of three cells drops from the spout, (1, 0, 2) (*for example*: n = 2, k = 3), and on "M" (9.28 s) it slides right into an open bracket, labelled `M_1 = F(E_1)`.
- s2 (10.24 s): on "two" (10.48 s) E₂ goes in; on "M" (11.52 s) (3, 1, −1) drops and parks beside the first, `M_2 = F(E_2)`; on "so" (12.40 s) a dim `\cdots` holds the place of more columns.
- s3 (13.44 s): on "Stand" (13.44 s) the bracket closes round the two columns; on "matrix," (17.84 s) the whole is labelled *matrix*, `M`. On "rows" (19.12 s) a `Brace` down its left side, *k rows*; on "columns." (20.16 s) a `Brace` along its top, *n columns*.
- s4 (21.28 s): on "V" (22.72 s) an input `V = (v_1, v_2)` arrives at the slot; on "v" (23.52 s) its entries fly out as amber weights onto the two columns: `F(V) = v_1M_1 + v_2M_2`. On "Write" (26.64 s) the parked columns pulse, and on "whole" (29.84 s) a caption sets: *where the unit vectors go is the whole function*.

**S6.2: Matrix times vector**
- Compute MV row by row: the i-th entry is the i-th row of M dotted with V.
- `[[1, 2], [3, 4]]` times (−1, 1): `(1, 2) · (−1, 1) = 1` and `(3, 4) · (−1, 1) = 1`, so MV = (1, 1).
- The same goes for any size: `[[1, 2, 3], [4, 5, 6], [7, 8, 9]] (1, 1, −1) = (0, 3, 6)`. Every linear function is multiplication by a matrix.

*Voiceover (recorded, F17, 21.6 s; cues s1 8.16 · s2 12.48 · s3 15.36):*
> In practice, you compute M times V row by row: the i-th entry is the i-th row of M, dotted with V. {s1} One, two dotted with minus one, one is one. {s2} Three, four dotted with it is also one. {s3} The same goes for any size. And so every linear function is just multiplication by a matrix.

*Animation, slide S6-2 · Matrix times vector*
- On "compute" (1.32 s) `M = [[1, 2], [3, 4]]` and `V = (-1, 1)` set as `Matrix` mobjects, with `MV = (\ ?\ ,\ ?\ )` after them. On "row" (2.72 s) the first row lights amber, and the second on "row:" (3.28 s). On "i-th" (4.32 s) `(MV)_i = (\text{row } i \text{ of } M) \cdot V` writes underneath.
- **The device: a row tips over to lie beside V.** s1 (8.16 s): on "One," (8.16 s) a copy of the first row lifts out and turns a quarter turn (`Rotate`, −90°) to stand as a column beside V, each entry level with its partner. On "minus" (9.92 s) the products `1 \cdot (-1)` and `2 \cdot 1` write between the pairs, teal; on "one." (11.76 s) they add to 1, which drops into the answer's first slot.
- s2 (12.48 s): on "Three," (12.48 s) the second row tips over the same way; on "also" (14.24 s) `3 \cdot (-1) + 4 \cdot 1`, and on "one." (14.64 s) the 1 drops into the second slot: `MV = (1, 1)`.
- s3 (15.36 s): on "size." (16.40 s) the 3 × 3 example sets at the right, its three rows tipping over in turn (`LaggedStart`) to give (0, 3, 6). On "linear" (18.16 s) a caption writes, ending on "matrix." (20.72 s): *every linear function is* `V \mapsto MV`.

**S6.3: An algebra of machines**
- Linear functions can be scaled, added and chained together, and the results are still linear.
- Scaling and adding work entry by entry on the matrices: cF has matrix cM, F + G has M + N.
- Chaining, F then G, has the matrix NM, whose (i, j) entry is row i of N dotted with column j of M.
- `[[1, 3], [4, 5]] [[2, 1], [−1, 3]] = [[−1, 10], [3, 19]]`: row (1, 3) dotted with column (2, −1) gives −1.

*Voiceover (recorded, F18, 28.0 s; cues s1 6.40 · s2 10.56 · s3 18.00 · s4 22.32):*
> Linear functions can be scaled, added and chained together, and the results are still linear. {s1} Scaling and adding work entry by entry on the matrices. {s2} Chaining is more interesting: do F, then G, and the matrix of the combination is the product N M, {s3} where each entry is a row of N dotted with a column of M. {s4} Row one, three, dotted with column two, minus one, gives minus one.

*Animation, slide S6-3 · An algebra of machines*
- On "scaled," (1.36 s) `cF`, on "added" (2.28 s) `F + G` and on "chained" (2.88 s) `G \circ F` write in a column at the left; on "linear." (5.36 s) each takes a small lilac *linear*.
- s1 (6.40 s): on "Scaling" (6.40 s) `cM` and on "adding" (7.12 s) `M + N` write beside the first two; on "entry" (7.92 s) one entry of each lights with its rule, `(cM)_{ij} = c\,m_{ij}` and `(M + N)_{ij} = m_{ij} + n_{ij}`.
- **The device: two machines coupled pipe to pipe and fused into one.** s2 (10.56 s): two Linear Machines (recurring element 4) set at the right, F with M on its side and G with N on its side. On "F," (12.88 s) an input arrow goes into F; on "G," (13.76 s) F's output runs along a short pipe into G's slot. On "combination" (15.20 s) the two boxes slide together and fuse into one box, `G \circ F`; on "N" (16.88 s) its side reads `NM`, N first.
- s3 (18.00 s): the fused box shrinks to the top right. On "row" (19.20 s) `N = [[1, 3], [4, 5]]` sets with its first row lit amber; on "column" (20.80 s) `M = [[2, 1], [-1, 3]]` sets beside it with its first column lit amber, and the two lit lines extend to cross over an empty 2 × 2 result grid, a crosshair on its (1, 1) cell.
- s4 (22.32 s): on "Row" (22.32 s) the row's 1 and 3 pulse; on "column" (24.56 s) the column's 2 and −1 pulse; on "gives" (26.56 s) `1 \cdot 2 + 3 \cdot (-1)` writes, and on "minus" (27.12 s) −1 drops into the crosshair cell, while 10, 3 and 19 fade in dim in the other cells (*the rest, the same way*).

**S6.4: Order matters**
- The order matters: `KL = [[−5, 7], [−9, 13]]` but `LK = [[−2, −2], [9, 10]]`, for K = [[1, 2], [3, 4]] and L = [[1, −1], [−3, 4]].
- Doing one function and then the other isn't the same as doing them the other way round.
- The identity matrix, ones down the diagonal, is the function that does nothing: `IₙV = V`.

*Voiceover (recorded, F19, 18.8 s; cues s1 3.36 · s2 5.52 · s3 13.44):*
> One warning: the order matters. {s1} K times L is this, {s2} but L times K is something else, because doing one function and then the other isn't the same as doing them the other way round. {s3} And the identity matrix, with ones down the diagonal, is the function that does nothing.

*Animation, slide S6-4 · Order matters*
- On "order" (1.52 s) K and L set as `Matrix` mobjects at the top.
- s1 (3.36 s): on "K" (3.36 s) `KL =` writes at the left, and on "this," (4.72 s) its result [[−5, 7], [−9, 13]].
- **The device: the two products laid over each other, cell by cell, and none agrees.** s2 (5.52 s): on "L" (5.76 s) `LK =` and its result [[−2, −2], [9, 10]] write at the right. On "else," (7.36 s) the LK grid slides across onto the KL grid, each cell now holding its pair side by side (−5 | −2, 7 | −2, −9 | 9, 13 | 10); on "because" (8.24 s) a red ≠ ticks into each of the four cells in turn. On "round." (12.48 s) the grids part again with `KL \ne LK` between them, red.
- s3 (13.44 s): the products clear. On "identity" (13.68 s) `I_3` sets as a 3 × 3 grid of 0s; on "ones" (15.20 s) its diagonal fills with 1s, top to bottom. On "function" (17.12 s) a column V slides through the grid and out the other side unchanged, and on "nothing." (18.16 s) `I_nV = V` writes.

---

## S7. Square matrices and inverses (~1.0 min) *[§1.8]*

**S7.1: One-to-one exactly when onto**
- For a square matrix M, two questions turn out to be the same: does only 0 go to 0, and does every vector come out of something? If one is true, so is the other.
- Why: if only 0 goes to 0, the columns of M are independent, because a relation `c₁ME₁ + … + cₙMEₙ = 0` would be `M(c₁E₁ + … + cₙEₙ) = 0`, M of a nonzero vector giving 0.
- And n independent vectors reach every vector. The argument runs the other way too.

*Voiceover (recorded, F20, 29.0 s; cues s1 4.24 · s2 6.72 · s3 12.40):*
> For square matrices, two questions turn out to be the same. {s1} Does only zero go to zero? {s2} And does every vector come out of something? If one is true, so is the other. {s3} Here's why. If only zero goes to zero, the columns of M are independent, because any relation among them would be M of a nonzero vector giving zero. And n independent vectors reach every vector. The argument runs the other way too.

*Animation, slide S7-1 · One-to-one exactly when onto*
- **The device: an arrow diagram between two blobs.** On "square" (0.24 s) two slate blobs, both labelled ℝⁿ, with M as a lilac arc between them; on "same." (3.20 s) each blob gets a dot 0 at its centre.
- s1 (4.24 s): on "only" (4.48 s) eight dots set in the left blob, each sending a thin arrow into the right blob (*illustration*); on "zero" (4.96 s) only the left 0's arrow lands on the right 0, which lights; on "zero?" (5.84 s) the card *only 0 ↦ 0?* sets above the left blob.
- s2 (6.72 s): on "every" (7.52 s) the right blob fills with target dots; on "something?" (8.80 s) each of them receives an arrow, and the card *every W = MU?* sets above the right blob. On "true," (10.40 s) a ⇔ draws between the two cards.
- s3 (12.40 s): the blobs shrink upward. On "columns" (16.24 s) the columns `ME_1, \dots, ME_n` set as blue arrows; on "independent," (17.20 s) a gold tag, *independent?* On "relation" (18.96 s) `c_1ME_1 + \dots + c_nME_n = 0` writes; on "M" (20.32 s) the c's slide inside one M bracket, `M(c_1E_1 + \dots + c_nE_n) = 0`; on "nonzero" (21.04 s) the bracket's input lights red: *only 0 goes to 0, so every c is 0*, and the tag loses its question mark. On "reach" (25.12 s) the two-facts card from S1.1 (callback) slides in and its second line lights, *n independent vectors reach every vector*; on "other" (28.00 s) the ⇔ between the cards pulses.

**S7.2: Inverses, and three questions with one answer**
- When that happens M can be undone: the inverse function is linear too, so it has a matrix, M⁻¹, with `MM⁻¹ = Iₙ = M⁻¹M`.
- Two facts about determinants: `det(AB) = det A · det B`, and `det(M⁻¹) = 1 / det M`.
- For a square matrix, three questions have the same answer: Can you undo it? Are its columns independent? Is its determinant nonzero?

*Voiceover (recorded, F21, 29.7 s; cues s1 9.28 · s2 24.00 · s3 25.36 · s4 27.44):*
> When that happens, M can be undone. It has an inverse function, which is linear too, so it has a matrix: M inverse. {s1} Two facts about determinants come along: the determinant of a product is the product of the determinants, and the determinant of the inverse is one over the determinant. So for a square matrix, three questions have the same answer. {s2} Can you undo it? {s3} Are its columns independent? {s4} Is its determinant nonzero?

*Animation, slide S7-2 · Inverses, and three questions with one answer*
- **The device: a machine undone by its mirror twin.** On "undone." (2.00 s) the Linear Machine M (recurring element 4) sets left of centre, and V passes through it, coming out as MV. On "inverse" (3.84 s) a second machine slides in mirrored, its chute facing back, labelled `M^{-1}`; MV goes into it and V comes out unchanged. On "linear" (5.04 s) the twin takes a small *linear* tag; on "matrix:" (6.64 s) the two boxes slide together and fuse into one plain box labelled `I_n`, and on "inverse." (8.00 s) `MM^{-1} = I_n = M^{-1}M` writes under it.
- s1 (9.28 s): a gold card sets at the right, *two facts*. On "product" (12.80 s) `\det(AB) = \det A\,\det B`; on "inverse" (16.72 s) `\det(M^{-1}) = 1/\det M`; on "determinant." (18.56 s) a dim note under them, *stated, not proved here*. On "three" (21.64 s) three empty question cards set in a row along the bottom, joined by ⇔.
- s2 (24.00 s): on "undo" (24.32 s) the first card fills, lilac: *Can you undo it?*
- s3 (25.36 s): on "columns" (25.76 s) the second, blue: *Are its columns independent?*
- s4 (27.44 s): on "determinant" (27.84 s) the third, gold: *Is det M ≠ 0?*; on "nonzero?" (28.64 s) both ⇔ signs light.

---

## S8. Lines, planes and hyperplanes (~1.1 min) *[§1.9]*

**S8.1: Lines and planes, by combinations**
- Start at a point U. Add any multiple of a direction V: the line `U + cV`.
- Add combinations of two independent directions: the plane `U + sV₁ + tV₂`.
- These formulas work in any number of dimensions.

*Voiceover (recorded, F22, 16.4 s; cues s1 5.36 · s2 9.28 · s3 13.44):*
> Lines and planes come straight from combinations. Start at a point U. {s1} Add any multiple of a direction V, and that's a line. {s2} Add combinations of two independent directions, and that's a plane. {s3} And these formulas work in any number of dimensions.

*Animation, slide S8-1 · Lines and planes, by combinations*
- A `ThreeDScene` at a fixed camera; formulas fixed in frame. On "Lines" (0.00 s) faint axes draw. On "point" (4.08 s) a blue dot U (*illustration*).
- **The device: a point slid along a line, then the line swept sideways into a plane.** s1 (5.36 s): on "multiple" (6.00 s) a direction arrow V grows from U; on "direction" (6.64 s) an amber dot rides from U along V and back through U the other way (`MoveAlongPath`), the line drawing behind it, and on "line." (8.32 s) it extends dashed to both ends, `U + cV`.
- s2 (9.28 s): V is relabelled V₁. On "two" (10.40 s) a second direction V₂ grows from U; on "directions," (11.40 s) the line slides out along V₂ and back the other way, leaving a copy at each step (`LaggedStart`), and on "plane." (12.48 s) the copies and their cross-lines fill a lattice patch: `U + sV_1 + tV_2`.
- s3 (13.44 s): on "formulas" (13.76 s) the two formulas set at the left; on "any" (14.84 s) U, V₁ and V₂ beside them turn into lists, `(u_1, \dots, u_n)`, and on "dimensions." (15.44 s) a caption: *in any number of dimensions*.

**S8.2: A plane from a point and a normal**
- In three dimensions a plane can also be given by one point U and a normal vector N, perpendicular to it: every X with `N · (X − U) = 0`.
- U = (1, 2, 3), N = (2, 6, −3): `2(x − 1) + 6(y − 2) − 3(z − 3) = 0`.
- Solved for z: `z = −5/3 + (2/3)x + 2y`. In ℝⁿ the same equation describes a hyperplane.

*Voiceover (recorded, F23, 35.4 s; cues s1 6.88 · s2 11.76 · s3 26.08):*
> In three dimensions, a plane can also be given by one point and a normal vector, perpendicular to it. {s1} The plane is every X for which N dot X minus U is zero. {s2} With U equal to one, two, three, and N equal to two, six, minus three, that's two times x minus one, plus six times y minus two, minus three times z minus three, equals zero. {s3} Solved for z, it's minus five thirds, plus two thirds x, plus two y. And in R n, the same equation describes a hyperplane.

*Animation, slide S8-2 · A plane from a point and a normal*
- A `ThreeDScene` at a fixed camera; the formulas are fixed in frame at the left. On "plane" (1.52 s) a slate plane patch fades in; on "point" (3.44 s) a dot U on it; on "normal" (4.24 s) a teal arrow N grows from U; on "perpendicular" (5.28 s) right-angle marks set where N meets two lines drawn in the patch.
- **The device: a probe X circling on the plane, X − U staying square to N.** s1 (6.88 s): on "every" (7.60 s) a dot X appears on the patch with the arrow X − U from U to it. On "X" (8.00 s) X sets off round a loop in the patch (`MoveAlongPath`, one lap in 2.6 s), X − U following by a plain position updater, and a teal right-angle mark between X − U and N rides along all the way. On "zero." (10.80 s) `N \cdot (X - U) = 0` writes.
- s2 (11.76 s): on "one," (12.80 s) U's label becomes `U = (1, 2, 3)`; on "two," (15.68 s) N's becomes `N = (2, 6, -3)`, the arrow drawn at 1/7 scale so that it fits (*drawn at 1/7*). The equation builds as it's read: on "two" (18.32 s) `2(x - 1)`, on "plus" (20.24 s) `+\,6(y - 2)`, on "minus" (22.64 s) `-\,3(z - 3)`, on "equals" (24.92 s) `= 0`.
- s3 (26.08 s): on "Solved" (26.08 s) the equation passes through `2x + 6y - 3z = 5` into its solved form: on "minus" (27.52 s) `z = -\tfrac53`, on "plus" (28.96 s) `+\,\tfrac23 x`, on "plus" (30.40 s) `+\,2y`. On "hyperplane." (34.68 s) a dim caption: *in ℝⁿ: a hyperplane*.

**S8.3: Distance to a hyperplane**
- The normal gives distances: the distance from a point V to the hyperplane through U is how far V − U reaches along the normal.
- That's ‖V − U‖ cos θ, and for a unit normal it's just `N · (V − U)`.

*Voiceover (recorded, F24, 16.6 s; cues s1 2.48 · s2 8.96):*
> And the normal gives distances. {s1} The distance from a point V to the hyperplane is how far V minus U reaches along the normal. {s2} That's the length of V minus U, times cosine theta, and for a unit normal it's just N dot V minus U.

*Animation, slide S8-3 · Distance to a hyperplane*
- A side view (*illustration*): the hyperplane through U as a horizontal slate line labelled *hyperplane*, U a dot on it. On "normal" (0.32 s) a teal unit normal N stands up at U; on "distances." (1.20 s) a dot V sets above the line and to the right.
- **The device: a tape measure run out along the normal.** s1 (2.48 s): on "point" (3.44 s) V lights; on "minus" (6.32 s) the arrow V − U draws from U to V. On "reaches" (7.20 s) a teal tape, a strip with tick marks, pulls out of U along N until its end is level with V (a dashed level line from V to the tape's end), and on "normal." (8.00 s) the tape's length is labelled *distance*.
- s2 (8.96 s): on "length" (9.36 s) a `Brace` along V − U, `\|V - U\|`; on "cosine" (11.36 s) the angle θ between N and V − U opens as a teal arc, and `\|V - U\|\cos\theta` sets beside the tape. On "unit" (13.20 s) N is labelled 1; on "dot" (15.04 s) the tape's label completes: `= N \cdot (V - U)`.

---

## S9. The cross product (~2.5 min) *[§1.9]*

**S9.1: Born from a determinant**
- Fix two vectors V and W in space and feed a third, U, into det[U V W]. That's linear in U.
- Like every linear function, it's a dot product with some fixed vector, called V × W: `det[U V W] = U · (V × W)`.
- Working it out: `V × W = (v₂w₃ − v₃w₂, v₃w₁ − v₁w₃, v₁w₂ − v₂w₁)`.
- For the unit vectors: `i × j = k`, `j × k = i`, `k × i = j`.

*Voiceover (recorded, F25, 37.7 s; cues s1 13.84 · s2 22.08 · s3 27.60 · s4 30.00):*
> Now the cross product, which comes straight out of the determinant. Fix two vectors in space, V and W, and feed a third, U, into the determinant of U, V, W. That's linear in U, {s1} so, like every linear function, it's a dot product with some fixed vector. We call that vector V cross W. {s2} So the determinant of U, V, W is U dot V cross W. {s3} Working it out gives this formula. {s4} And for the unit vectors, i cross j is k, j cross k is i, and k cross i is j.

*Animation, slide S9-1 · Born from a determinant*
- On "cross" (0.40 s) a dim heading, *the cross product*; on "determinant." (2.80 s) a gold three-column bracket sets at the centre, all three columns empty.
- **The device: two columns cast in gold, and the open one becomes a machine's slot.** On "Fix" (4.08 s) blue columns V and W drop into the second and third places; on "W," (6.56 s) they fill solid gold, their entries set, *fixed*. On "feed" (7.52 s) a blue column U slides into the first place; on "determinant" (9.52 s) the bracket reads `\det[U\ V\ W]`. On "linear" (12.56 s) the bracket morphs (`ReplacementTransform`) into the Linear Machine (recurring element 4): its slot where U's column was, the gold V and W written on its side.
- s1 (13.84 s): on "every" (14.64 s) the machine's rule from S1.2 sets beside it, `\ell(U) = C \cdot U` (callback); on "dot" (16.44 s) the machine's side adds *dot with a fixed vector*; on "call" (19.20 s) that vector gets a name, and on "cross" (20.56 s) `V \times W` writes on the side, teal.
- s2 (22.08 s): on "determinant" (22.36 s) `\det[U\ V\ W] =` writes under the machine; on "dot" (25.44 s) `U \cdot (V \times W)` completes it, boxed.
- s3 (27.60 s): on "formula." (28.96 s) `V \times W = (v_2w_3 - v_3w_2,\ v_3w_1 - v_1w_3,\ v_1w_2 - v_2w_1)` writes.
- s4 (30.00 s): on "unit" (30.48 s) a small wheel sets at the right, i, j and k at its three points, arrows running i → j → k → i. On "i" (31.60 s) the wheel's i → j arc lights and `i \times j = k` writes; on "j" (33.68 s) the wheel turns a third of a turn (`Rotate`, 120°) and `j \times k = i`; on "k" (35.92 s) another third, and `k \times i = j`.

**S9.2: Properties, free from the determinant**
- V × W is perpendicular to both V and W: dotted with V it gives det[V V W], two equal columns, 0.
- Swap V and W and the determinant changes sign: `W × V = −V × W`.
- `1/6 U · (V × W)` is the signed volume of the tetrahedron on U, V and W.

*Voiceover (recorded, F26, 26.2 s; cues s1 2.24 · s2 11.76 · s3 19.04):*
> Its properties come for free. {s1} V cross W is perpendicular to both V and W: dot it with V, and you get a determinant with two equal columns, which is zero. {s2} Swap V and W, and the determinant changes sign, so W cross V is minus V cross W. {s3} And one sixth of U dot V cross W is the signed volume of the tetrahedron on U, V and W.

*Animation, slide S9-2 · Properties, free from the determinant*
- A `ThreeDScene` at a fixed camera; the formulas are fixed in frame at the left. On "properties" (0.52 s) V and W grow from the origin (*for example*) with the slate parallelogram on them.
- s1 (2.24 s): on "V" (2.24 s) the teal arrow V × W grows from the origin; on "perpendicular" (3.60 s) a right-angle mark to V draws, and on "both" (4.48 s) one to W. On "dot" (6.64 s) `V \cdot (V \times W) = \det[V\ V\ W]` writes; on "equal" (9.52 s) its first two columns light red together; on "zero." (10.92 s) `= 0`.
- **The device: the normal reversing through the parallelogram as V and W trade names.** s2 (11.76 s): on "Swap" (11.76 s) the labels V and W fly across to each other's arrows; on "sign," (14.56 s) the teal arrow shrinks down to the origin and grows out on the other side of the parallelogram (its tip moving in a straight line through 0), and on "minus" (17.04 s) `W \times V = -\,V \times W` writes.
- s3 (19.04 s): the labels fly back and the normal returns to its side. On "sixth" (19.52 s) `\tfrac16\,U \cdot (V \times W)` writes; on "U" (20.16 s) a third arrow U grows from the origin; on "tetrahedron" (23.36 s) the tetrahedron 0, U, V, W shades gold, and on "W." (25.60 s) it is labelled *signed volume*.

**S9.3: One volume, two areas**
- The volume of the box on U, V and W is `|U · (V × W)|`.
- The area of the parallelogram on V and W is `‖V × W‖`: stand a box of height 1 on it, and its volume is that area.
- Half of that, `1/2 ‖V × W‖`, is the area of the triangle. And there's one more: a flux.

*Voiceover (recorded, F27, 24.3 s; cues s1 2.64 · s2 9.76 · s3 19.32 · s4 22.00):*
> That one product measures a lot. {s1} The volume of the box on U, V and W is the absolute value of U dot V cross W. {s2} The area of the parallelogram on V and W is the length of V cross W: stand a box of height one on it, and its volume is that area. {s3} Half of that is the area of the triangle. {s4} And there's one more: a flux.

*Animation, slide S9-3 · One volume, two areas*
- A `ThreeDScene` at a fixed camera. On "product" (0.64 s) `U \cdot (V \times W)` sets top-left, fixed in frame; on "lot." (1.68 s) four empty slots line up under it.
- s1 (2.64 s): on "box" (3.36 s) the parallelepiped on U, V, W (*for example*) draws, edges first; on "absolute" (6.24 s) the first slot fills: *volume*, `|U \cdot (V \times W)|`.
- **The device: the box's slanted edge stood upright to height 1.** s2 (9.76 s): on "parallelogram" (10.56 s) the base on V and W lights; on "length" (13.20 s) the second slot: *area*, `\|V \times W\|`. On "stand" (15.20 s) the edge U swings onto the unit normal `(V \times W)/\|V \times W\|`, the slanted box straightening into an upright slab; on "height" (16.00 s) a teal `1` sets beside its upright edge. On "volume" (17.44 s) `\text{volume} = \text{area} \times 1`, and on "area." (18.32 s) the slab's top pulses.
- s3 (19.32 s): on "Half" (19.32 s) the base is cut along its diagonal from V to W and one half fades; on "triangle." (20.96 s) the third slot: *triangle*, `\tfrac12\|V \times W\|`.
- s4 (22.00 s): on "more:" (22.56 s) the fourth slot opens; on "flux." (23.52 s) it reads *flux*, and a few blue fluid particles set around the base, each with a short tail along the flow (still; they flow in the next scene).

**S9.4: Flux through a triangle**
- A fluid flows with velocity U = (1, 1, −2). The volume crossing the parallelogram on V and W each unit of time is `U · (V × W)`; half of that crosses the triangle 0, V, W.
- (a) V = 2U: the flow runs along the triangle, the determinant has a repeated direction, and nothing crosses: 0.
- (b) V = (1, 0, 0), W = (3, 2, 1): `V × W = (0, −1, 2)`; dotting with U gives `−5`, so the flux is `−5/2`.
- The minus sign says the flow crosses against the triangle's orientation.

*Voiceover (recorded, F28, 41.8 s; cues s1 14.16 · s2 23.20 · s3 32.16 · s4 37.52):*
> Picture a fluid flowing with velocity one, one, minus two. The volume crossing the parallelogram on V and W each second is U dot V cross W, so half of that crosses the triangle. {s1} If V is two U, the flow runs along the triangle. The determinant has a repeated direction, and nothing crosses: zero. {s2} If V is one, zero, zero and W is three, two, one, then V cross W is zero, minus one, two. {s3} Dotting with U gives minus five, so the flux is minus five halves. {s4} The minus sign says the flow crosses against the triangle's orientation.

*Animation, slide S9-4 · Flux through a triangle*
- **`PhaseFlow`, the video's only one: fluid particles carried through a gate, each lighting up as it passes through.** A `ThreeDScene` at a fixed camera; text fixed in frame. On "fluid" (0.64 s) a cloud of about 150 small blue particles fades in across the view (a jittered lattice, fixed by a seed). On "flowing" (1.12 s) `PhaseFlow` carries the whole cloud a short way along the constant field (0.8 s), and on "velocity" (2.00 s) `U = (1, 1, -2)` sets top-left with one blue arrow U from the origin. The flow only runs in these bursts, each tied to a word; between them the cloud is still.
- On "parallelogram" (5.84 s) a gold parallelogram on V and W (*for example*) sets inside the cloud, a gate the fluid must pass. On "second" (8.32 s) `PhaseFlow` carries the cloud for one unit of time (`virtual_time=1`, run time 0.9 s), and every particle that passes through the parallelogram turns amber at the moment it crosses (its crossing time worked out in advance, since the field is constant) and stays amber. On "U" (9.28 s) the amber particles are labelled `U \cdot (V \times W)`: *the volume that crossed*. On "half" (11.76 s) a diagonal cuts the gate into two triangles and one half fades, with the amber particles that went through it; on "triangle." (12.96 s) `\tfrac12\,U \cdot (V \times W)`.
- s1 (14.16 s): the example clears. On "two" (15.04 s) the triangle 0, V, W with V = 2U = (2, 2, −4) and W = (3, 2, 1) sets, slate, and the cloud is reset, all blue. On "flow" (16.16 s) the cloud is carried for one unit of time again (0.6 s): the particles stream past parallel to the triangle's own plane, none passes through it and none lights; on "along" (16.80 s) *the flow runs along the triangle*. On "repeated" (19.36 s) `\det[U\ 2U\ W]` writes with its first two columns lit red; on "zero." (22.16 s) `= 0`: *nothing crosses*.
- s2 (23.20 s): on "one," (24.08 s) V = (1, 0, 0) and on "three," (26.56 s) W = (3, 2, 1), the triangle redrawing with each. On "cross" (28.64 s) the teal normal V × W grows from the triangle; on "zero," (29.76 s) `V \times W = (0, -1, 2)` writes, entry by entry as it's read.
- s3 (32.16 s): on "Dotting" (32.16 s) the reset cloud is carried for one unit of time (1.2 s): particles come in from the teal normal's side and pass through the triangle to the back, each turning red as it crosses. On "five," (33.92 s) `U \cdot (V \times W) = 0 - 1 - 4 = -5`; on "halves." (36.48 s) `\text{flux} = -\tfrac52`.
- s4 (37.52 s): on "sign" (38.00 s) the minus sign lights red. On "against" (39.52 s) the teal normal and the arrow U pulse together, pointing to opposite sides of the triangle (*more than 90° apart*), and on "orientation." (40.72 s) a caption: *against the triangle's orientation*.

**S9.5: A plane through three points**
- The plane through three points U, V, W: the cross product of two edges, `N = (V − U) × (W − U)`, is a normal vector.
- Through the three unit points E₁, E₂, E₃: `N = (−1, 1, 0) × (−1, 0, 1) = (1, 1, 1)`.
- A point and a normal give the plane: `N · (X − U) = 0`, that is `x + y + z = 1`.

*Voiceover (recorded, F29, 17.4 s; cues s1 3.92 · s2 9.76):*
> One last use: the plane through three points. {s1} The cross product of two edges is a normal vector: here, one, one, one. {s2} And a point and a normal give the plane. Through the three unit points, it's x plus y plus z equals one.

*Animation, slide S9-5 · A plane through three points*
- A `ThreeDScene` at a fixed camera; the formulas are fixed in frame at the left. On "plane" (1.68 s) faint axes draw; on "three" (2.40 s) three dots set at E₁, E₂, E₃ (`LaggedStart`), labelled U, V, W.
- s1 (3.92 s): on "cross" (4.08 s) the edge arrows V − U and W − U draw from U; on "edges" (5.20 s) their coordinates set, `(-1, 1, 0)` and `(-1, 0, 1)`. On "normal" (6.08 s) N grows from U, teal, with right-angle marks to both edges; its label fills as it's read: `N = (1,` on "one," (8.00 s), `1,` on "one," (8.64 s), `1)` on "one." (9.08 s).
- **The device: the triangle through the three points growing into the whole plane.** s2 (9.76 s): on "point" (10.00 s) U pulses; on "normal" (10.72 s) N pulses; on "plane." (11.52 s) `N \cdot (X - U) = 0` writes. On "Through" (12.56 s) the triangle E₁E₂E₃ fills gold, and from it a faint patch of the plane grows outward (`GrowFromCenter`), cutting each axis at 1; on "x" (14.56 s) the equation becomes `x + y + z`, and on "equals" (16.32 s) `= 1`.

---

## S10. Outro (~0.4 min)

**S10.1: One move, everywhere**
- Over and over, the same move: a linear function is a dot product; a linear map is a matrix; three rules give the determinant; the determinant gives the cross product.
- Decide what happens to the unit vectors, and linearity does the rest.

*Voiceover (recorded, F30, 17.0 s; cues s1 2.52 · s2 5.84 · s3 8.08 · s4 10.24):*
> Over and over, it was the same move. {s1} A linear function is a dot product. {s2} A linear map is a matrix. {s3} Three rules give the determinant. {s4} And the determinant gives the cross product. Decide what happens to the unit vectors, and linearity does the rest.

*Animation, slide S10-1 · One move, everywhere*
- **The device: the machine's side relabelled four times, each old label filed into a list.** On "same" (1.76 s) the Linear Machine (recurring element 4) sets at the left, with E₁, E₂, …, Eₙ queued at its slot.
- s1 (2.52 s): on "linear" (2.72 s) its side reads `\ell(U)`; on "dot" (4.44 s) it flips to `C \cdot U`, and the pair files into a list at the right: *linear function → dot product*.
- s2 (5.84 s): on "map" (6.32 s) the side reads `F(V)`; on "matrix." (7.04 s) `MV`, filed: *linear map → matrix*.
- s3 (8.08 s): on "rules" (8.40 s) the side shows the Three Rules card in miniature (recurring element 3); on "determinant." (9.16 s) `\det`, filed: *three rules → determinant*.
- s4 (10.24 s): on "determinant" (10.48 s) the side reads `\det[\,\cdot\ V\ W\,]`; on "cross" (11.68 s) `V \times W`, filed: *determinant → cross product*. On "Decide" (12.88 s) the queued unit vectors slide into the slot one after another; on "linearity" (15.36 s) all four lines of the list light together, settling on "rest." (16.40 s).

**S10.2: Close**
- Three rules forced one function. It measures volume, it knows which way a frame is turned, and it hands us the cross product for free.
- *Volumes and Matrices.*

*Voiceover (recorded, F31, 9.2 s; cues s1 6.32):*
> Three rules forced one function. It measures volume, it knows which way a frame is turned, {s1} and it hands us the cross product for free.

*Animation, slide S10-2 · Close*
- **The device: the tetrahedron answering three times, then the title.** A `ThreeDScene` at the camera of S0.1. On "Three" (0.00 s) the hero tetrahedron (recurring element 5) fades in, slate, with `-\tfrac{41}{6}` beside it.
- On "measures" (2.80 s) its faces fill gold, *volume* `\tfrac{41}{6}`; on "knows" (4.28 s) a curved arrow sweeps round its three edges in order, and the fill turns red, *negative*.
- s1 (6.32 s): on "cross" (7.60 s) a short teal arrow, the direction of (1, 1, 3) × (2, 4, 1), stands up from the face on those two edges (*drawn short*). On "free." (8.56 s) the title *Volumes and Matrices* writes at the right.

---

## Appendix A: Facts and corrections

**Carried from the old outline:**
1. **Spelling.** The source writes "parallelopiped". The screen uses the standard "parallelepiped" (S5.3, S9.3); the voice already says "parallelepiped".
2. **Signed volume obeys the rules (S5.2)** is an argument sketch in the source too: it leans on an inductive definition of n-volume and on the signed distance being linear (shown there by reflecting a point across the hyperplane). The screen tags it *argument sketched*, and the 2-D picture carries it.
3. **The deformation result (S4.2)** is proved in outline in the source (by induction on n). Only the 2-D case is animated; the general statement is a caption.
4. **"Three questions, one answer" (S7.2)** is assembled from two places: dependent ⇔ det = 0 (S2.3) and the square-matrix result (S7.1, one-to-one ⇔ onto, then the inverse). It is correct but not stated in one place in the source. The screen shows three cards joined by ⇔, with no source label.
5. **`det(AB) = det A · det B` and `det(M⁻¹) = 1/det M`** are left to the problems in the source. They are stated, not proved: the screen tags them *stated, not proved here*.
6. **Index convention.** `v_{kj}` is the k-th component of the j-th column, everywhere on screen (S3.1, S3.2, S3.3).
7. **The recap (S1)** restates results without proof. It stays with statements and one worked instance each.
8. **The plane through E₁, E₂, E₃ (S9.5)** is an added example: the source gives the method with no numbers. The voice speaks these numbers, so they are shown; arithmetic below.
9. **Example and problem material** (the triangle-area formula in S5.3, the parallelogram of the pause beat) gets no source label on screen.

**Found in this pass:**

10. **The flux's sign (S9.4).** The source explains −5/2 by "the angle between U and V × W is greater than π/2"; the voice says "against the triangle's orientation". They agree, since the ordered triangle 0, V, W is oriented by its normal V × W. The screen shows both: the normal and U pulse on opposite sides, *more than 90° apart*.
11. **"The simplex on the unit vectors" (F13)** is the simplex with vertices 0, E₁, …, Eₙ (the source: "whose vertices are the unit vectors"). The screen draws 0, E₁, E₂ and 0, E₁, E₂, E₃.
12. **The 3 × 3 example (S3.3)** is given in the source as a matrix and expanded along its first row, so the slide names its rows. A matrix and its transpose have the same determinant, so nothing depends on reading them as columns.
13. **Distance to a hyperplane (S8.3)** as `N · (V − U)` is signed: negative when V lies on the far side from N. The screen puts V on N's side, so the tape reads a positive length.
14. **A simplex (S5.1)** needs its vectors independent in the source's definition; the voice leaves that out, and all three pictured simplices have independent edges.

**Every number on screen, checked** (by hand, and with a short NumPy run for 1, 6, 7, 9, 13–20):
1. **The hero tetrahedron:** columns (1, 1, 3), (2, 4, 1), (5, 2, 2), so M = [[1, 2, 5], [1, 4, 2], [3, 1, 2]]. First-row minors: 4 · 2 − 1 · 2 = 6; 1 · 2 − 3 · 2 = −4; 1 · 1 − 3 · 4 = −11. det = 1 · 6 − 2 · (−4) + 5 · (−11) = 6 + 8 − 55 = −41 (NumPy: −41.000). S = −41/3! = −41/6 ≈ −6.83; volume 41/6. The parallelepiped on the same edges: −41. ApplyMatrix(M) sends Eⱼ to column j, so the unit cube (volume 1) lands on that parallelepiped.
2. **Recap columns** (*for example*): (1, 2, 0, 4) + (2, −1, 3, 1) = (3, 1, 3, 5); 2(1, 2, 0, 4) = (2, 4, 0, 8); 3E₁ + 1E₂ + 3E₃ + 5E₄ = (3, 1, 3, 5).
3. **A swap:** det(U + V, U + V) = det(U, U) + det(U, V) + det(V, U) + det(V, V), and the first and last are 0.
4. **The converse at n = 2:** det(E₁, E₂) = b₁₁b₁₂ det(V₁, V₁) + b₁₁b₂₂ det(V₁, V₂) + b₂₁b₁₂ det(V₂, V₁) + b₂₁b₂₂ det(V₂, V₂) = (b₁₁b₂₂ − b₂₁b₁₂) det(V₁, V₂) = 1. **Dependent at n = 3:** det(m₂V₂ + m₃V₃, V₂, V₃) = m₂ det(V₂, V₂, V₃) + m₃ det(V₃, V₂, V₃) = 0 + 0.
5. **The tree:** 2² = 4 leaves; 2! = 2 survive; det(E₁, E₂) = 1, det(E₂, E₁) = −1; so det(V₁, V₂) = v₁₁v₂₂ − v₂₁v₁₂. For n = 3, 27 leaves and 6 survivors (the "six terms" of S3.3).
6. **Signatures:** for p = 312 the factors are (x₃ − x₁), (x₃ − x₂), (x₁ − x₂): two reversed, s = +1. For p = 321 they are (x₃ − x₂), (x₃ − x₁), (x₂ − x₁): three reversed, s = −1. Inversion counts agree: 312 has 2, 321 has 3, 15342 has 5 (5 > 3, 4, 2; 3 > 2; 4 > 2), so s(312) = +1 and s(15342) = −1. The swaps: 312 → 132 → 123; 15342 → 12345 (5 ↔ 2).
7. **2 × 2:** 2 · 1 − (−2) · 5 = 2 + 10 = 12. **3 × 3:** 0 · (6 · 2 − 7 · 3) − 1 · (5 · 2 − 7 · (−1)) + 2 · (5 · 3 − 6 · (−1)) = 0 · (−9) − 17 + 2 · 21 = 0 − 17 + 42 = 25 (NumPy: 25.000).
8. **Orientation:** det(E₁, E₂) = 1, det(E₂, E₁) = −1, det(E₁, E₂, −E₃) = −1.
9. **The deformation** (*illustration*): det(t) = 2 · 2 · sin(52° − 37° sin πt): 3.152 at t = 0 and t = 1 (shown 3.15), least 1.035 at t = 1/2 (shown 1.04), never below. Settling onto E₁, E₂ (angles (64°, 116°) → (0°, 90°), lengths 2 → 1, linear): det falls from 3.15 to 1 and never below 1. The red pair: 1.5² · sin(−70°) = −2.114 (shown ≈ −2.11), settling to −1 (angles (30°, −40°) → (0°, −90°), lengths 1.5 → 1) and never above −1.
10. **Simplices:** the unit triangle has area 1/2 = 1/2!; the unit tetrahedron has volume 1/6 = 1/3!. The signed height ±1.5 in S5.2 is an *illustration*.
11. **Pause:** (1, 3) + (2, 1) = (3, 4), so the four corners are the parallelogram on the edges (1, 3) and (2, 1); 1 · 1 − 3 · 2 = −5; area |−5| = 5.
12. **Columns of a map** (*for example*): F(E₁) = (1, 0, 2), F(E₂) = (3, 1, −1), a 3 × 2 matrix.
13. **MV:** (1, 2) · (−1, 1) = −1 + 2 = 1; (3, 4) · (−1, 1) = −3 + 4 = 1. The 3 × 3: 1 + 2 − 3 = 0, 4 + 5 − 6 = 3, 7 + 8 − 9 = 6.
14. **NM:** [[1 · 2 + 3 · (−1), 1 · 1 + 3 · 3], [4 · 2 + 5 · (−1), 4 · 1 + 5 · 3]] = [[−1, 10], [3, 19]].
15. **KL** = [[1 − 6, −1 + 8], [3 − 12, −3 + 16]] = [[−5, 7], [−9, 13]]; **LK** = [[1 − 3, 2 − 4], [−3 + 12, −6 + 16]] = [[−2, −2], [9, 10]]. No entry agrees.
16. **The plane:** 2 · 1 + 6 · 2 − 3 · 3 = 5, so 2x + 6y − 3z = 5 and z = (2x + 6y − 5)/3 = −5/3 + (2/3)x + 2y. U lies on it: −5/3 + 2/3 + 4 = 3. ‖N‖ = √(4 + 36 + 9) = 7, so the arrow drawn is N/7 = (2/7, 6/7, −3/7).
17. **Cross products:** i × j = (0, 0, 1) = k, j × k = (1, 0, 0) = i, k × i = (0, 1, 0) = j.
18. **Flux:** (a) det[U 2U W] = 0 (two proportional columns), with W = (3, 2, 1) from the source. (b) V × W = (0 · 1 − 0 · 2, 0 · 3 − 1 · 1, 1 · 2 − 0 · 3) = (0, −1, 2); U · (V × W) = 0 − 1 − 4 = −5 = det[U V W]; flux −5/2. U · (V × W) < 0, so the particles cross from the side V × W points to, to the other. In case (a) the triangle's plane contains U, so no particle path meets it except within the plane.
19. **Plane through three points:** V − U = (−1, 1, 0), W − U = (−1, 0, 1); their cross product (1 · 1 − 0 · 0, 0 · (−1) − (−1) · 1, (−1) · 0 − 1 · (−1)) = (1, 1, 1); (1, 1, 1) · (X − E₁) = 0 gives x + y + z = 1.
20. **The close:** (1, 1, 3) × (2, 4, 1) = (−11, 5, 2), and (5, 2, 2) · (−11, 5, 2) = −55 + 10 + 4 = −41, the same determinant. Its length is √150 ≈ 12.2, so it is drawn short and carries no number.

**Drawn here, not in the source, and labelled on screen:** the recap columns (S1.1, *for example*); the oblique sketch with its unit normal and the right-angle pair (S1.2, *illustration*); the n = 3 bench (S2.1) and the n = 2 converse (S2.3), tagged *n = 3*, *n = 2*; the deformation path, the ghost and the gauge (S4.2, *illustration*); the 2-D triangle and its ±1.5 height (S5.2, *illustration*); the unit cube (S5.3, *illustration*); the map's columns (S6.1, *for example*); the blobs and their arrows (S7.1, *illustration*); the point and directions of S8.1 and the side view of S8.3 (*illustration*); V and W in S9.2, U, V, W in S9.3 and the parallelogram that opens S9.4 (*for example*); the particle cloud (S9.4); the short cross-product arrow (S10.2, *drawn short*). The test bench, the gold casting, the pins, the tape measure, the pipes and the i → j → k wheel are presentation, not data.

## Appendix B: Pronunciation (as recorded)

A record of what the voice already says, not a to-do. From `narration/main/F*.txt`; the spoken forms are the written ones below.

| On screen | Recorded as |
|---|---|
| ℝⁿ | "R n" |
| n + 1, n! | "n plus one", "n factorial" |
| 1/n!, 3! | "one over n factorial", "three factorial" |
| v₁E₁ + … + vₙEₙ | "v one times E one, plus and so on, up to v n times E n" |
| c₁u₁ + … | "c one u one, plus and so on" |
| v₁₁v₂₂ − v₂₁v₁₂ | "v one one times v two two, minus v two one times v one two" |
| xᵢ − xⱼ | "x i minus x j" |
| 312, 15342 | "Three, one, two", "One, five, three, four, two" |
| −41/6, −41 | "minus forty-one sixths", "minus forty-one" |
| −5/3 + (2/3)x + 2y | "minus five thirds, plus two thirds x, plus two y" |
| −5/2 | "minus five halves" |
| U · (V × W), V × W | "U dot V cross W", "V cross W" |
| i × j = k | "i cross j is k" |
| M⁻¹ | "M inverse" |
| N · (X − U) | "N dot X minus U" |
| ‖V − U‖ cos θ | "the length of V minus U, times cosine theta" |
| (MV)ᵢ, 2 × 2 | "the i-th entry", "two-by-two" |
| tetrahedron, parallelepiped, simplex, hyperplane, Intermediate Value Theorem | as written |

Audio tags: one, `[curious]` at the start of F01. No `[whispers]`.

## Appendix C: Build plan for Manim CE

A Manim project in `products/volumes-and-matrices/manim/`, copied from `products/arrows-and-angles/manim/` and adapted. It uses the recorded audio. **No TTS is run.**

```
manim/
  kit.py             palette (+ gold), fonts, text helpers, chrome, ring, timing, end check, and this video's
                     recurring elements: RulesCard, Machine (spout / mirrored), hero tetrahedron
  timing.json        built from deck/audio/FNN.js
  audio/F01.mp3 … F31.mp3     copied unchanged from deck/audio/
  sfx/               tick, chime, pop, snip, flip, … copied from deck/sfx/
  fonts/             Figtree, JetBrains Mono, Noto Sans TTFs (copied from arrows-and-angles/manim/fonts)
  scenes/f01.py … f31.py      one Scene class per frame: F01 … F31
  tools/render.sh, timing.mjs, stills.py, concat.py, meta.py
  out/volumes-and-matrices.mp4, chapters.txt, volumes-and-matrices.srt
```

1. **Environment.** Manim CE 0.22.1 (the scratchpad `manimenv` or a project venv). LaTeX is TinyTeX in `~/Library/TinyTeX`, **not on the default PATH**: every manim command runs after `export PATH="$PATH:$HOME/Library/TinyTeX/bin/universal-darwin"`. `tools/render.sh` (copied unchanged) sets it first.
2. **Fonts.** Copy `arrows-and-angles/manim/fonts/` (Figtree, JetBrains Mono, Noto Sans), registered at kit import as there.
3. **Maths.** `MathTex` is the only maths engine. Every matrix is a `Matrix` (or `IntegerMatrix`), so rows, columns and entries can be lit by index. No `TransformMatchingTex`/`Shapes` anywhere: algebra moves by `ReplacementTransform`, `TransformFromCopy` and `.animate`.
4. **Audio and timing.** Copy `deck/audio/F01.mp3 … F31.mp3` to `manim/audio/` and the sfx used (tick, chime, pop, snip, flip, whoosh) to `manim/sfx/`. In `tools/timing.mjs` change the loop to 31 frames; it writes `timing.json` with each scene's `duration`, `cues`, `gaps` and `words`. Total speech 889.87 s.
5. **The kit** (`kit.py`), copied and changed:
   - **palette:** add `GOLD = "#e8c35a"`; add ⇔, ↦, ①, ② to the Noto fallback set;
   - **chrome:** `SECTIONS` becomes the 11 sections below with counts 1, 2, 3, 3, 2, 4, 4, 2, 3, 5, 2; the progress bar's segment width becomes `(2·SAFE_X − (groups − 1)·gg − (31 − groups)·sg) / 31` (10 group gaps, 20 small gaps), not the hard-coded 30-segment formula. Section names: *Cold open*, *What we need about vectors*, *The determinant: three rules*, *The determinant: the formula*, *Orientation*, *Signed volume*, *Linear functions are matrices*, *Square matrices and inverses*, *Lines, planes and hyperplanes*, *The cross product*, *Outro*;
   - **keep** `T`, `N`, `X`, `note`, `mixed`, `check`, `cross`, `card`, `boxed`, `bg_rect`, `plane`, `vec`, `pvec`, `dot`, `Cells` (used as columns via `arrange(DOWN)`), the ring and countdown, `at`/`room`/`fit`, `sfx`, `finish`, and `Base`, `Base3D`;
   - **drop** `Pair4`, `protractor`, `named`, and `BaseLT` (no `LinearTransformationScene` here);
   - **add** `RulesCard` (three rule lines, `light(i)`, `hang(tag)` for tags under it, `mini()` for S10.1); `Machine(spout=False, mirror=False)` (a tall spout for S6.1, a flipped twin for S7.2) with `write_side(mob)`; `hero(ax)` returning the tetrahedron's faces, edges and corner labels on given `ThreeDAxes`, and `HERO_M = [[1, 2, 5], [1, 4, 2], [3, 1, 2]]` with an `assert round(det) == -41`;
   - **3-D scenes** (`Base3D`: F01, F14, F22, F23, F26, F27, F28, F29, F31) call `set_camera_orientation` once and never `move_camera` or `begin_ambient_camera_rotation`. Text goes in with `add_fixed_in_frame_mobjects` (the add-then-remove-then-`FadeIn` pattern of arrows-and-angles `f21.py`).
6. **Showpieces.**
   - **S3-1 (F07), `Graph`.** Build `Graph(["r"], [], vertex_mobjects=…)` and grow it with `g.animate.add_vertices(…, positions=…)`, `g.animate.add_edges(…)` and `g.animate.remove_vertices(…)`. *Tested at low quality:* all three work in 0.22.1. *Found:* edges run to the vertex centres and cross the `MathTex` labels, so each vertex mobject is `VGroup(bg_rect(label), label)` with the edges on a lower z-index; and every vertex gets an explicit position (with only the root placed by `layout="tree"`, the root sat at the centre, below its children).
   - **S3-3 (F09), `Matrix` taken apart.** `get_rows()`, `get_columns()`, `get_entries()`; strike lines are `Line`s across the row's and column's bounding boxes; each minor is a new `Matrix` reached by `TransformFromCopy` from the four leftover entries.
   - **S4-2 (F11), `ValueTracker`.** One tracker t from 0 to 3; `always_redraw` for V₁, V₂, the parallelogram, the needle and a `DecimalNumber` readout (two places). The needle's trace is a prebuilt curve of det(t), revealed with `Create`, not a `TracedPath`.
   - **S5-3 (F14), `ApplyMatrix` on a solid.** `Cube(side_length=unit)` moved to `ax.c2p(0.5, 0.5, 0.5)`, then `ApplyMatrix(HERO_M, cube, about_point=ax.c2p(0, 0, 0))`. *Tested at low quality:* the cube lands on the parallelepiped round the tetrahedron and can be recoloured after. *Found:* at φ 68°, θ −50° the box looks like a flat slab (the view runs along the box's middle axis); at φ 65°, θ −20° it reads as a solid with the tetrahedron at its corner, so that is the hero camera. Keep fill opacity ≤ 0.35 so the tetrahedron shows through (Cairo depth sorting is approximate).
   - **S9-4 (F28), `PhaseFlow`.** `PhaseFlow(lambda p: unit * U, cloud, virtual_time=…, run_time=…, rate_func=linear)` on a `VGroup` of `Dot3D`s. *Tested at low quality:* each dot moved exactly (1, 1, −2) axis units in one unit of virtual time. Crossings: for a particle starting at P, the field is constant, so it meets the plane of the triangle at t* = −(P · N)/(U · N) (N = V × W, the triangle through 0); if 0 ≤ t* ≤ 1 and the meeting point lies in the triangle, a plain updater recolours the dot once the flow's alpha passes t*. Case (a) has U · N = 0 and no crossings. *Found:* at φ 65°, θ −20° triangle (b) is nearly edge-on; look from the normal's side, e.g. φ ≈ 50°, θ ≈ −105° (unchecked). (A sheet sweeping out the slanted box of fluid was considered and dropped: `pause-and-plot/part3` F49 already shows flux that way.)
   - **These parameters are unchecked at full size**; each showpiece is checked on a 1920×1080 still before its scene is built.
7. **Render.** `tools/render.sh preview|full F01 …` (copied unchanged): `manim -r 1920,1080 --fps 30 scenes/fNN.py FNN`, one MP4 per frame with its audio on the timeline.
8. **Assembly.** `tools/concat.py` with `fids` F01 … F31 and the output `out/volumes-and-matrices.mp4`: each clip ends at its audio + 0.3 s, then a 0.3 s silent hold, about 0.6 s between scenes. Expected length about 15:08.
9. **Captions and sidecars.** `tools/meta.py` with `SLUG = "volumes-and-matrices"`, the 11 sections and `FIDS` F01 … F31: `out/chapters.txt`, `out/volumes-and-matrices.srt`, the thumbnail and the local player deck in `remake/deck`. `tools/stills.py` with the same `SECTIONS`.
10. **Order.** Stills first: `AA_STILL` (rename `VM_STILL` in the kit) at every cue and every quoted word in this outline, low quality for layout and full size for the five showpieces. Review them against this outline and the restraint rules: one moving idea, nothing moving in silence or during the gap, the top-right clear under the ring, real subscripts, 1/2 not ½, ⇒ and ⇔ not ⟹ and ⟺. Then render all 31, then assemble.
11. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Same frames, new pictures.** Every slide keeps its recorded frame; the screen is redrawn in Manim, one device per slide (Appendix F).
- **Recurring elements, changed from the old outline.** The Signed Box is no longer a recurring element: gold and red fills are simply the colour code for positive and negative. The Expansion Tree is S3-1's showpiece, used once. The hero tetrahedron is promoted to a recurring element (S0.1, S5.3, S10.2). The Three Rules card and the Linear Machine stay.
- **S0.1:** the old "gold machine labelled det" is a plain gold box marked *det*, so the lilac Linear Machine debuts as itself in S1.2.
- **S2.2:** four pairing arcs, two snapping, instead of anything that swaps inputs in slots (*Arrows and Angles* S5-1 has two inputs trading slots).
- **S2.3:** the converse is shown at n = 2 with all four terms written out, so the common factor is visible; the voice speaks generally.
- **S4.1:** the arrows stay put and only the order badges trade, so the picture is about the list's order, not the vectors.
- **S4.2:** the old four panels with small det meters become one continuous deformation with a gauge (the showpiece).
- **S5.3:** the old ghosted parallelepiped becomes the unit cube carried onto the box (the showpiece), labelled *illustration*.
- **S6.2:** the source's 3 × 3 example, (0, 3, 6), is added on screen where the voice says "the same goes for any size".
- **S9.1:** the old padlocks become columns cast in gold, because *Arrows and Angles* puts a lock on a slot (S5-1).
- **S9.4:** the old field of short arrows becomes a cloud of particles carried by `PhaseFlow`, each lighting up as it passes through the triangle. The swept-box picture of flux is left out on purpose: another video in the series already uses it as a showpiece.
- **S10.2:** the cross product of two edges is drawn short and without a number (its length is √150).
- **No camera moves.** *Arrows and Angles* and several other videos in the series use `move_camera` or ambient rotation as a showpiece; here every 3-D view is fixed.
- **Added examples, all labelled *for example*:** the recap columns (S1.1), the map's columns (S6.1), V and W in S9.2, U, V, W in S9.3, the opening parallelogram of S9.4.
- **Mono and maths rules:** the deck's `½|u₁v₂ − u₂v₁|`, `½‖V × W‖` and `−5/2` are set in `MathTex` (`\tfrac12`, `-\tfrac52`); ⇒ and ⇔ everywhere, never ⟹ or ⟺.
- **Recorded lines that break a rule, or are loose, left as recorded:**
  - **F01:** "By the end, you'll know where the formula comes from" points forward within this video (paid off in S5.3). Allowed.
  - **F02:** "the few facts about vectors we'll lean on" introduces the recap without pointing at another video. Allowed.
  - **F11:** "And it goes the other way too": the converse is proved only in outline in the source (Appendix A 3).
  - **F12:** "a corner at the origin and a few vectors" leaves out that the vectors must be independent (Appendix A 14).
  - **F13:** "the simplex on the unit vectors" means 0, E₁, …, Eₙ (Appendix A 11).
  - **F21:** "Two facts about determinants come along" states results the source leaves to its problems (Appendix A 5).
  - **F24:** "for a unit normal it's just N dot V minus U" is a signed distance (Appendix A 13).
  - **F28:** "each second" where the source says per unit of time; the screen says *per unit of time*. "Against the triangle's orientation" is the source's angle condition in other words (Appendix A 10).
  - No recorded line mentions the book, a chapter, a part, another video, or a numbered result.
- **Build notes (Manim storyboard, 2026-12-10).** Where the built scenes differ from the Animation blocks above; everything else is as written. Stills and page: `storyboard/manim/` (31 scenes, 15:08 as voiced).
  - **Kit:** prose never below 24 px and mono never below 22 px (a floor in `T` and `N`), so some tags (*illustration*, *n = 3*, …) are a little larger than planned. The Three Rules card `mini()` is drawn at 0.85 scale. `Base3D.fcopy(m, to=target)` aligns the copy to its target before it is fixed in frame, so that a label flying into a matrix doesn't render tilted halfway.
  - **F01:** the gold *det* box sits right of the matrix and the slip prints `-\tfrac{41}{6}`; the hero axes are drawn at unit 0.95.
  - **F02:** the column card is only slightly shrunk (0.88), not parked small, so its entries stay readable. *n numbers* is set on two lines, and the two-facts icon (*n = 2*) sits beside the card's heading.
  - **F03:** the machine is scaled to 0.6 when it parks at s2, and the formula moves to the top right.
  - **F06:** at s4 the two ledgers dim, and the card sits at the centre with its tags under it.
  - **F07:** every vertex of the `Graph` has an explicit position. The folded formula is a separate `MathTex` set left of the root, on its own background, not a vertex label changed in place.
  - **F09:** the three minors are spread out (centres at x = 0.3, 2.9, 5.5) so their coefficients clear the brackets.
  - **F10, F12:** the order badges are drawn as numbered circles.
  - **F12:** when the triangle shrinks into its panel, its V₁ and V₂ labels fade out, because at that size they would be unreadable.
  - **F11:** the layout is illustrative: the plane is at the left, the gauge at the right, the IVT caption is three lines at the bottom left, and the ghost pair's tag sits inside the plane.
  - **F12:** the height runs along the E₃ edge. **F13:** the readout is labelled *signed height*.
  - **F14:** the hero axes are shrunk to unit 0.46 so that the parallelepiped fits. The matrix and the working sit in a left column. At s4 the 3-D view dims, and the 2-D triangle and `\tfrac12|u_1v_2 - u_2v_1|` appear in a panel over it. The `ApplyMatrix` runs as planned (2.2 s from 26.96 s), and the fill turns red afterwards. Checked at 1920×1080.
  - **F15:** the determinant is written with `| |` bars.
  - **F16:** the caption is at the top. **F17:** the answer column is at the right.
  - **F19:** KL is shown in a wide grid, so that LK can lie over it cell by cell.
  - **F20:** at s3 the blob diagram shrinks to 0.66 and moves to the top, while its two question cards and ⇔ keep their full size above it. The two-facts card is at the right, on four lines.
  - **F21:** the twin is below the machine and mirrored. The middle question card breaks over two lines (*Are its columns / independent?*).
  - **F22:** camera φ 65°, θ −55°. **F23:** camera φ 70°, θ 55°; N is drawn at 1/7 with *drawn at 1/7*.
  - **F24:** the tape is drawn left of N. `\|N\| = 1` sits under the hyperplane, left of U.
  - **F25:** the bracket shows `u_i, v_i, w_i` entries. The heading *the cross product* is centred at the top. The i → j → k wheel turns under a fixed lit arc, so the lit arc always shows the pair being read.
  - **F26:** camera φ 68°, θ −60°. V = (1.6, 0.2, 0.3), W = (0.3, 1.5, 0.2), U = (0.9, 0.6, 1.6) (*for example*; U · (V × W) > 0, so the tetrahedron is gold). The right-angle marks fade when the labels swap. *signed volume* labels the formula, not the solid.
  - **F27:** camera φ 66°, θ −62°. V = (2, 0, 0), W = (0.6, 1.6, 0), U = (0.8, 0.5, 1.3) (*for example*), so the unit normal is E₃. The upright edge turns teal. The still flux particles have short tails along an illustrative direction.
  - **F28:** camera φ 55°, θ −110° (the appendix's unchecked φ ≈ 50°, θ ≈ −105° was close). The cloud is a jittered lattice of about 600 2-D dots, not 150, which you need to see crossings. The opening gate is the parallelogram on (2, 0, 0) and (0, 2, 0), labelled *for example: the parallelogram on V and W*. The label reads *the volume that crossed, per unit of time*. Case (a) is asserted to have no crossings, and case (b) to have at least 8. Both bursts were checked at 1920×1080.
  - **F29:** camera φ 70°, θ 90°. From there N points away from both edges; at the hero-like angles it overlapped the edge (−1, 1, 0). The plane patch is the triangle scaled 1.5× about its centroid, grown from the centroid.
  - **F30:** the machine's side shows a small card, *three rules* with (i) (ii) (iii), instead of the full card in miniature, which would fall below the text floor.
  - **F31:** the hero tetrahedron is at unit 0.78, at the left. The info column (`-\tfrac{41}{6}`, *volume* `\tfrac{41}{6}`, *negative*) is in the middle and the title at the lower right. The sweep is one curved arrow round the corner at 0, through the three edges in order. The cross-product arrow is drawn over the faces.

## Appendix E: Coverage

| Frame | Slide | Old beat | Source section | Book pp. | PDF pp. |
|---|---|---|---|---|---|
| F01 | S0.1 A volume with a sign in it | S0.1 | §1.7 (the tetrahedron example) | 46 | 55 |
| F02 | S1.1 Lists, combinations, independence | S1.1 | recap of §1.1, §1.4 | 1–5, 17–22 | 10–14, 26–31 |
| F03 | S1.2 Linear functions, and the dot product | S1.2 | recap of §1.1, §1.2, §1.5 | 6, 9–11, 25–29 | 15, 18–20, 34–38 |
| F04 | S2.1 Three rules | S2.1 | §1.6 (i)–(iii) | 33 | 42 |
| F05 | S2.2 A swap flips the sign | S2.2 | §1.6 (iv) | 33–34 | 42–43 |
| F06 | S2.3 Dependent gives zero; independent doesn't | S2.2 | §1.6 (v), (vi) | 34–35 | 43–44 |
| F07 | S3.1 The rules force a formula | S3.1 | §1.6 | 35–36 | 44–45 |
| F08 | S3.2 The signature of a permutation | S3.1 | §1.6 (signature, its examples, the formula) | 36–37 | 45–46 |
| F09 | S3.3 Two by two, three by three | S3.2 | §1.6 (2 × 2 and 3 × 3 cases and examples) | 37–39 | 46–48 |
| F10 | S4.1 The sign of the determinant | S4.1 | §1.6 (orientation) | 40 | 49 |
| F11 | S4.2 You can't wiggle across | S4.2 | §1.6 (deformation) | 40–42 | 49–51 |
| F12 | S5.1 Simplices | S5.1 | §1.7 | 44–45 | 53–54 |
| F13 | S5.2 Signed volume obeys the three rules | S5.2 | §1.7 | 45–46 | 54–55 |
| F14 | S5.3 The payoff | S5.3 | §1.7 (examples; triangle-area problem) | 46–47 | 55–56 |
| F15 | S5.4 Pause: a parallelogram's area | S5.4 | §1.7 problems | 48 | 57 |
| F16 | S6.1 Where the unit vectors go | S6.1 | §1.8 | 48–50 | 57–59 |
| F17 | S6.2 Matrix times vector | S6.1 | §1.8 (MV and its examples) | 50 | 59 |
| F18 | S6.3 An algebra of machines | S6.2 | §1.8 (algebra of linear functions; product example) | 50–51 | 59–60 |
| F19 | S6.4 Order matters | S6.2 | §1.8 (KL ≠ LK; Iₙ) | 51–52 | 60–61 |
| F20 | S7.1 One-to-one exactly when onto | S7.1 | §1.8 (square matrices) | 52–54 | 61–63 |
| F21 | S7.2 Inverses, and three questions with one answer | S7.1 | §1.8 (inverse; det facts from the problems) | 52–56 | 61–65 |
| F22 | S8.1 Lines and planes, by combinations | S8.1 | §1.9 | 56 | 65 |
| F23 | S8.2 A plane from a point and a normal | S8.1 | §1.9 (the plane example) | 56–57 | 65–66 |
| F24 | S8.3 Distance to a hyperplane | S8.1 | §1.9 | 57 | 66 |
| F25 | S9.1 Born from a determinant | S9.1 | §1.9 (cross product, its formula, i, j, k) | 57–58 | 66–67 |
| F26 | S9.2 Properties, free from the determinant | S9.2 | §1.9 | 59 | 68 |
| F27 | S9.3 One volume, two areas | S9.3 | §1.9 (four uses) | 59–60 | 68–69 |
| F28 | S9.4 Flux through a triangle | S9.3 | §1.9 (the flux example) | 60 | 69 |
| F29 | S9.5 A plane through three points | S9.3 | §1.9 (plane through three points) | 59 | 68 |
| F30 | S10.1 One move, everywhere | S10.1 | (summary) | — | — |
| F31 | S10.2 Close | S10.2 | (summary; the tetrahedron) | 46 | 55 |

Not covered, as in the old deck: the source's problem sets beyond the pause beat and the triangle-area formula, the 4 × 4 example with one nonzero term, the general proof that signatures multiply, and the inductive proof of the deformation result (S4.2 shows the 2-D picture and the statement).

## Appendix F: Device ledger

One line per slide: its main device, and its showpiece if any. The recurring elements (chrome, countdown ring, Three Rules card, Linear Machine, hero tetrahedron) are not counted as devices; named callbacks are marked.

| Slide | Main device | Showpiece |
|---|---|---|
| S0-1 | the corners lifted out of space into the columns of a grid, fed to a gold box that prints −41/6 | — |
| S1-1 | one-hot columns stacked like transparencies into one vector | — |
| S1-2 | the Linear Machine's side written as the unit vectors go through; a unit normal rising from a plane | — |
| S2-1 | a test bench beside the rules card: a factor walking out of its slot, twin vectors giving 0, a diagonal of 1s | — |
| S2-2 | four pairing arcs across det(U + V, U + V), the two self-pairings snapping | — |
| S2-3 | two ledgers; the surviving terms handing their determinant to one common factor | — |
| S3-1 | the Expansion Tree: branches grown, leaves with a repeated unit vector removed | `Graph` (tree layout) |
| S3-2 | factors re-indexed and tied to their originals, reversed ones red; digits sorted by swaps with a counter | — |
| S3-3 | diagonals drawn down and up a 2 × 2; a 3 × 3 taken apart into minors | `Matrix` taken apart |
| S4-1 | an orientation sweep from the vector listed first to the second; only the order badges trade | — |
| S4-2 | a frame deforming while its determinant gauge dips but never reaches 0; settling onto E₁, E₂ and E₁, −E₂ | `ValueTracker` + `always_redraw` |
| S5-1 | the simplex filled in by its own coefficients, dot by dot; face and height; order badges (callback) | — |
| S5-2 | the base line as a mirror, the signed height running straight through it | — |
| S5-3 | the unit cube carried onto the box round the tetrahedron, volume 1 becoming −41 | `ApplyMatrix` (3-D) |
| S5-4 | the corners pinned as they are read; countdown ring (recurring) | — |
| S6-1 | columns ejected from the machine's spout and parked side by side | — |
| S6-2 | a row tipping over to lie beside V | — |
| S6-3 | two machines coupled pipe to pipe and fused into one; a row–column crosshair | — |
| S6-4 | the two products laid over each other, cell by cell, none agreeing; a diagonal of 1s letting V through | — |
| S7-1 | an arrow diagram between two blobs; the two-facts card (callback) | — |
| S7-2 | a machine undone by its mirror twin; three question cards joined by ⇔ | — |
| S8-1 | a point slid along a line, the line swept sideways into a plane | — |
| S8-2 | a probe circling on the plane, X − U staying square to N | — |
| S8-3 | a tape measure run out along the normal | — |
| S9-1 | two columns cast in gold, the open one becoming the machine's slot; an i → j → k wheel; the machine's rule (callback) | — |
| S9-2 | the normal reversing through the parallelogram as V and W trade names | — |
| S9-3 | the box's slanted edge stood upright to height 1; the base halved | — |
| S9-4 | fluid particles carried through a triangle as through a gate, each lighting up as it crosses | `PhaseFlow` |
| S9-5 | the triangle through three points growing into the whole plane | — |
| S10-1 | the machine's side relabelled four times, each old label filed into a list | — |
| S10-2 | the tetrahedron answering three times, then the title | — |
