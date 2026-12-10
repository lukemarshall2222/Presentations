# Pause and Plot: Volumes and Matrices
### Twenty worked problems on determinants, signed volume, matrices and the cross product
*A remake outline for the third of three worked-problem videos on Peter D. Lax & Maria Shea Terrell, Multivariable Calculus with Applications (Springer UTM, 2017; `material/Mult-calc-w-apps.pdf`), Chapter 1, "Vectors and matrices": the odd problems 1.69–1.107 of the problem sets for §1.6 (the determinant), §1.7 (signed volume), §1.8 (linear functions and matrices) and §1.9 (geometric applications). Problems on book pp. 42–62, PDF pp. 51–71; the toolkit material from §1.6–1.9, book pp. 33–62, PDF pp. 42–71 (PDF page = book page + 9). Every number on screen is checked in Appendix A.*

A rendered video (Manim Community Edition 0.22.1, 1920×1080, 30 fps) of 50 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 50 files `F01.mp3` … `F50.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound. It keeps the worked-problem frame template: each problem is a question, a 4-second pause with the countdown ring, then the worked answer.
- **It is standalone.** The screen never says "the book", "the chapter", "section", "figure", "Part 3", "next video", or a Theorem, Example or source Problem number. Problems are numbered within this video only (*Problem 7 of 20*), as the voice numbers them. The voice is fixed and doesn't point outside the video either; its "as in problem fifteen" and "the same plane as in problem fourteen" point back inside it. Named results: none beyond *the square-matrix fact*, this video's own name for a toolkit row.
- **No people** beyond what the recorded voice already names. It names none.
- **Every number is exact** and checked by hand or by a short Python computation (Appendix A). Numbers that are rounded for display carry ≈. Pictures that are not in the source carry a small *for example* or *illustration* label.
- **The voiceover is fixed.** Same 50 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (*s2 (5.60 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "regroup," (6.64 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after the audio, then the next scene; no end holds).
- **Twenty pause beats,** one per problem, in the twenty question slides (S2.1, S3.1, S4.1, S5.1, S6.1, S8.1, S9.1, S10.1, S12.1, S13.1, S14.1, S15.1, S16.1, S18.1, S19.1, S20.1, S21.1, S22.1, S23.1, S24.1), each found by the `<gap 4>` in its recorded voiceover. Each has the 4-second countdown ring top-right, with a tick each second and a chime when it empties. During the gap only the ring moves, the question stays still, and nothing else sits in the top-right corner while the ring is up (the mini toolkit card is not shown in question slides).
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S4-2 · …*). The rules for those animations:
  - Each one solves the problem visibly: the method made visible, not a slideshow of equations. A column chip that splits, a digit graph that sorts itself, a triangle turned onto its base, tiles that cancel, a grid that turns a quarter turn, a balance beam that settles, a face that sweeps out a box. None is decoration.
  - At most one moving idea at a time, and it moves only while the narration is on it. Nothing moves while nothing is said, and nothing but the ring moves in a pause.
  - **Plain diagram motion is the main language.** The metaphors come from the problems' own mechanisms: wiring for permutations, name tags for renaming, a meter for a linear test, a balance for a sum that must be zero, a route map for composition.
  - **No device is used twice** in this video, and no two problems share a main device, except the five recurring elements below and the callbacks named as callbacks: the Inversion Arcs (born in S4.1, the showpiece in S4.2, recalled in S4.3 and S6.2), the Linear Machine (born in S11.1, recalled in S13.1, S13.2 and S15.2), the example matrix A (S16.2 carried into S16.3), the blank plane template (S18.1 carried into S18.2), problem 15's line (S19 recalled in S20.1), problem 14's plane (S18.2 recalled in S21.2), and the two quick demo counts of the ring (S0.1, S25.1).
  - **Nothing repeats an earlier video's signature device** (`REMOTION_GUIDE.md` §11 and the shared ledger): no conveyor, no glow on outliers, no line-to-curve morph, no staircase, no stamp, and none of *Arrows and Angles*' five showpieces for the same meaning (its plane crushed onto a red line by `ApplyMatrix` is not used: here a singular A is shown by a spray of points, S16.2). "Stamp green / red" is never a slide's main idea: verdicts are small ✓ and ✗ marks and green answer boxes.
- **Showpiece moves** (the Manim stand-in for the Remotion "heavy effects"): exactly five, each used once, for one meaning, on the slide where it means most:
  - **`TransformMatchingTex`** (S2-2): `(u₁ + w₁)v₂ − (u₂ + w₂)v₁` multiplies out and its four terms glide into `(u₁v₂ − u₂v₁) + (w₁v₂ − w₂v₁)`, the two determinants: linear in a column.
  - **`Graph`** (S4-2): the digits of 3241 are the vertices and its out-of-order pairs the arc edges of a Manim `Graph`; neighbour swaps sort it to 1234, and each swap deletes exactly one edge and flips the sign.
  - **A `ValueTracker` driving an `always_redraw` family** (S10-2): c stretches V to cV, and the perpendicular, the similar right triangle and the readout s(cV) ÷ s(V) = c follow.
  - **`ApplyMatrix` with `path_arc`** (S12-2): the matrix `[0 1; −1 0]` turns the whole grid a quarter turn clockwise, carrying X to AX = (3, −1), opposite Y.
  - **`ThreeDScene` ambient camera rotation** (S24-3): the camera circles while the parallelogram on V, W slides along U for one unit of time and sweeps out the slanted box of fluid, volume 21.

  Everything else is plain Manim motion: `Create`, `Write`, `FadeIn`/`FadeOut`, `.animate`, `GrowArrow`, `GrowFromEdge`, `GrowFromCenter`, `Rotate`, `MoveAlongPath`, `ReplacementTransform`, `TransformFromCopy`, `LaggedStart`, `Indicate`, `Circumscribe`, `Swap`, and the rate functions. The 3-D slides S21.1, S21.2 and S24.2 use a `ThreeDScene` with a fixed camera; only S24.3 moves it, and every other "3-D" picture is a flat oblique sketch. No other slide drives a figure from a tracker (the ring's own tracker is part of the kit), no other slide uses a matching transform or a `Graph`, and no other slide applies a matrix to the plane. Showpiece parameters are checked at small size only (Appendix C).
- **Labels:** anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A lists them.
- **Maths on screen:** 1/2 or `\tfrac12`, never ½; ⇒ (`\Rightarrow`) and ⇔ (`\Leftrightarrow`), never ⟹ or ⟺; real subscripts and superscripts (`u_1`, `x_{p_k}`, `y_{q_i}` in `MathTex`); norms as `\|U\|`, set by LaTeX, never a mono ‖ glyph.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 19:54 of recorded speech (1194.3 s over 50 frames, twenty 4.0 s pauses included), about **20:24** with ~0.6 s per scene for tails and gaps. 26 sections (intro, four toolkits, twenty problems, outro), 50 slides. |
| **Assumed audience** | Someone who has just met determinants, signed volume, matrices and the cross product. The four toolkit cards recap every fact the problems use, so nothing leans on an earlier video. |
| **Thesis** | Twenty odd problems, each in the same rhythm: the question, four seconds to try it, the worked answer, and one sentence on why it works. Determinants are handled by their rules, not their formula: pull out factors, count swaps. They measure signed area and volume, and heights above a line are linear, which is why. A matrix is a linear function written by its columns, and matrix products are defined so they compose. The cross product is the vector you dot with U to get det[U V W], and the flux through a parallelogram is a signed volume. |
| **One-line answer** | Use the rules: factors come out, a swap flips the sign, dependent columns give 0, and `det[U V W] = U · (V × W)`. |

**Terminology (all already in the recorded voiceover; each gets a plain-English caption the first time):**
- **Determinant** det(V₁, …, Vₙ) of n columns in ℝⁿ, and its three rules: (i) linear in each column, (ii) two equal columns give 0, (iii) `det(E₁, …, Eₙ) = 1`. **Orientation:** positive or negative, the sign of the determinant.
- **Permutation** p = p₁p₂…pₙ, **out-of-order pair** (a bigger number before a smaller one), **signature** s(p) = ±1; **pq** means first q, then p: `(pq)ᵢ = p_{qᵢ}`.
- **Signed area / signed volume**, the **parallelogram** and **box** (parallelepiped) on vectors; **height** above a line, measured along a perpendicular.
- **Matrix**, its **columns** and **rows**; `MV`; the product `NM`; **the square-matrix fact** (this video's name for: for a square M, MV = 0 only for V = 0 ⇔ every W is some MU).
- **Normal** vector of a plane; **cross product** V × W; **flux**, the flow rate U · (V × W).

### Notation on screen
- **Vectors are capital letters** (U, V, W, X, Y, E₁, Mⱼ), numbers lower case, matrices capital (A, B, M, N). Components and entries are real subscripts: `u_1`, `a_{ij}`, `b_{ij}` in `MathTex`.
- **Formulas:** `det[U V] = u₁v₂ − u₂v₁`; `∏ᵢ<ⱼ (x_{pᵢ} − x_{pⱼ}) = s(p) ∏ᵢ<ⱼ (xᵢ − xⱼ)`; `det(E_{p₁}, …, E_{pₙ}) = s(p)`; `area = 1/2 |det[U V]|`; `F(V) = v₁M₁ + … + vₙMₙ = MV`; `(NM)ᵢⱼ = nᵢ₁m₁ⱼ + … + nᵢₖmₖⱼ`; `N · (X − U) = 0`; `X = U + sV₁ + tV₂`; `det[U V W] = U · (V × W)`; `V × W = (v₂w₃ − v₃w₂, v₃w₁ − v₁w₃, v₁w₂ − v₂w₁)`.
- **Matrices** are `Matrix` / `MathTex` bracket grids, never rows separated by semicolons on screen (this outline writes `[1 0; 0 2]` only for brevity).
- **Never more than ~6 lines of working** on screen at once; longer working scrolls up and the oldest line fades. Each step's reason sits in small grey text to its right.
- **Above three dimensions, show the list of numbers and the algebra, never a fake picture.** The n × n arguments (S5, S15, S16) stay algebraic; their pictures are labelled *n = 2, for example* or *n = 3, for example*.

### Visual language
- **Ground and type:** near-black ground `#16181d`, warm ink `#ebe7e0`, dim ink `#8b919c`, hairline `#343a46`, grid lines `#262b34`, axes `#4a505c`. Prose in **Figtree**; numbers in cells, tiles and readouts in **JetBrains Mono**; maths in **`MathTex`** (LaTeX, TinyTeX), with `Typst`/`MathTypst` kept as a fallback. Noto Sans covers any symbol Figtree lacks (ℝ, ⇒, ⇔, ✓, ✗ in captions).
- **Colour code, kept from the series** (`storyboard/draw.js`), as Manim colours:
  - **paper `#c9ced6`:** plain numbers, coordinates; **slate `#9aa3b5`:** grids, cards, the question card and toolkit cards;
  - **blue `#6aa9ff`:** vectors, as arrows, points and column chips; a lighter blue `#a9cdff` for a second vector in the same picture (W beside U);
  - **amber `#ffbf5e`:** scalars and coefficients (c, the weights vⱼ, a, b, c in a cross product), swap counters, and the countdown ring;
  - **teal `#5fd3e0`:** measurement: heights, perpendiculars, normals, right-angle marks, the cross product's direction;
  - **lilac `#b39dff`:** linear functions and matrices (the Linear Machine, coefficient grids);
  - **gold `#e8c35a`:** the determinant and positive orientation or volume (a lighter gold `#f3dc9a` for a second box);
  - **red `#ff6b6b`:** negative orientation, inversion arcs, dependence and failure;
  - **green `#5fd99a`:** a checked answer: the answer box, ✓, and the takeaway banner's edge.
- **Motion:** one step of working per beat; each line appears only when the voice reaches it; formulas change in place, never cut.

### Recurring elements
1. **The chrome:** a section pill top-left (*Intro*, *Toolkit: the determinant*, *Problem 7 of 20*, …, *Outro*, in Figtree on a slate pill with an opaque backing) and a segmented progress bar along the bottom, one segment per scene (50) grouped by section (26), the current one lit. Both are static within a scene.
2. **The countdown ring:** amber, 4 s, top-right, a tick per second and a chime when it empties. Twenty question slides only. It sets on the pause cue ("Pause the video and try it", "Try it", "Your turn") and empties over the recorded gap.
3. **The frame template:** the slate **question card** (slides in at the start of each question slide, the problem's own picture drawn on it); in work slides the question as a one-line **strip** along the top, already in place when the scene starts; the **green answer box** (a green rounded outline round each final answer, labelled (a), (b), … for parts); and the **takeaway banner**, one sentence along the bottom above the progress bar, set on the first word of the slide's last sentence.
4. **The toolkit card:** four slate cards (*The determinant*, *Signed volume*, *Matrices*, *Lines, planes and the cross product*), each built row by row in its own slide and then shrunk into the top-right corner, where it sits through that set's work slides. When a step uses a row, that row glows amber (set on the stated word, no other motion). The next toolkit replaces it. It is hidden in question slides, where the corner belongs to the ring.
5. **The Signed Box:** a parallelogram, or a box drawn as an oblique sketch, on the column vectors: gold when the determinant is positive, red when negative. S1.1, S2.2, S3.2, S6.2, S7.1, S9.2, S24.2, S24.3.

### The twenty problems (answers machine-checked, Appendix A)
| # | Source | Set | Short title | Answer |
|---|---|---|---|---|
| 1 | 1.69 | determinant | The 2 × 2 determinant is bilinear | proof: splits over sums, factors come out |
| 2 | 1.71 | determinant | Five 3 × 3 determinants | 1, −1, 1, −6, −6 |
| 3 | 1.73 | determinant | Count the out-of-order pairs | s(p) = (−1)^(count); s(1237456) = −1, s(1273456) = +1 |
| 4 | 1.75 | determinant | Signatures multiply | s(pq) = s(p)s(q) |
| 5 | 1.77 | determinant | A swapped basis | det(E₁, E₃, E₂) = −1, s(132) = −1 |
| 6 | 1.79 | signed volume | The area of a triangle | area = 1/2 \|u₁v₂ − u₂v₁\| |
| 7 | 1.81 | signed volume | The area of a parallelogram | 5 (det = −5) |
| 8 | 1.83 | signed volume | Height above a line | sketch: similar triangles; stacked heights |
| 9 | 1.85 | matrices | Four products | (3, −1); 0; −10; bᵢⱼ |
| 10 | 1.87 | matrices | Combinations of columns are linear | proof; F(V) = MV |
| 11 | 1.89 | matrices | Bilinear functions as X · AY | [1 0; 0 2], [0 1; −1 0], [1 3; 1 −1] |
| 12 | 1.91 | matrices | Why matrices multiply that way | col j of NM = N(col j of M) |
| 13 | 1.93 | matrices | det(AB) when det A = 0 | det(AB) = 0 |
| 14 | 1.95 | geometry | Three planes | x = 0; −3y + 3z = 0 (y = z); x − 3y + 5z = 3 |
| 15 | 1.97 | geometry | Points on a line through 0 | all four |
| 16 | 1.99 | geometry | Points on a plane through 0 | all five |
| 17 | 1.101 | geometry | A plane from two directions | (0, s, s); (−3t, 0, 0); (−3t, s, s) |
| 18 | 1.103 | geometry | Where the cross product comes from | V × W = (v₂w₃ − v₃w₂, v₃w₁ − v₁w₃, v₁w₂ − v₂w₁) |
| 19 | 1.105 | geometry | The i, j, k table | k; (1, 0, −1); (−3b, 3a − 2c, 2b) |
| 20 | 1.107 | geometry | Flow through a parallelogram | 28; −28; 21 |

The *[1.x]* tags and the set names are production notes only; on screen a problem is *Problem k of 20* and a toolkit is titled by topic.

### Pause beats (4 s countdown ring each)
1. **S2.1, The 2 × 2 determinant is bilinear.** Show `det[U + W, V] = det[U V] + det[W V]`, `det[U, V + W] = det[U V] + det[U W]` and `det[cU, V] = c det[U V] = det[U, cV]`. *(`(u₁ + w₁)v₂ − (u₂ + w₂)v₁ = (u₁v₂ − u₂v₁) + (w₁v₂ − w₂v₁)`; the second column the same way; `(cu₁)v₂ − (cu₂)v₁ = c(u₁v₂ − u₂v₁)`.)*
2. **S3.1, Five 3 × 3 determinants.** `[1 0 0; 0 1 0; 0 0 1]`, `[1 0 0; 0 1 0; 0 0 −1]`, `[1 0 0; 0 −1 0; 0 0 −1]`, `[1 0 0; 0 0 2; 0 3 0]`, `[0 0 3; 0 2 0; 1 0 0]`. *(Columns E₁, E₂, E₃: 1. E₁, E₂, −E₃: −1. E₁, −E₂, −E₃: 1. E₁, 3E₃, 2E₂: 6 · (−1) = −6. E₃, 2E₂, 3E₁: −6.)*
3. **S4.1, Count the out-of-order pairs.** 3241 has four (32, 31, 21, 41) and s(3241) = +1. (a) Prove s(p) = +1 for an even count, −1 for odd. (b) s(1237456). (c) s(1273456). *(A neighbour swap changes the count by exactly 1 and flips exactly one factor of the product, so s flips; sorting by neighbour swaps removes one pair each time and ends at +1: s(p) = (−1)^(count). (b) 74, 75, 76: −1. (c) 73, 74, 75, 76: +1.)*
4. **S5.1, Signatures multiply.** pq means first q, then p: `(pq)ᵢ = p_{qᵢ}`. Show `s(pq) = s(p)s(q)`. *(With yₖ = x_{pₖ}: `∏ (x_{p_{qᵢ}} − x_{p_{qⱼ}}) = ∏ (y_{qᵢ} − y_{qⱼ}) = s(q) ∏ (yᵢ − yⱼ) = s(q) ∏ (x_{pᵢ} − x_{pⱼ}) = s(q)s(p) ∏ (xᵢ − xⱼ)`.)*
5. **S6.1, A swapped basis.** Show E₁, E₃, E₂ is negatively oriented and s(132) < 0. *(One swap from det(E₁, E₂, E₃) = 1: det = −1 < 0. One out-of-order pair, 32: s(132) = −1.)*
6. **S8.1, The area of a triangle.** Show the triangle 0, U, V has area `1/2 |u₁v₂ − u₂v₁|`, via (a) `1/2 ‖U‖ (‖V‖ sin θ)`, (b) `sin θ = √(1 − (U · V / (‖U‖‖V‖))²)`, (c) `1/2 √(‖U‖²‖V‖² − (U · V)²)`, (d) `‖U‖²‖V‖² − (U · V)² = (u₁v₂ − u₂v₁)²`. *(Height ‖V‖ sin θ; sin θ ≥ 0 for 0 ≤ θ ≤ π; substitute; multiply out: u₁²v₁² and u₂²v₂² cancel and the rest is a perfect square.)*
7. **S9.1, The area of a parallelogram.** Corners (0, 0), (1, 3), (2, 1), (3, 4). *((1, 3) + (2, 1) = (3, 4); det[U V] = 1 · 1 − 3 · 2 = −5; area 5.)*
8. **S10.1, Height above a line.** s is the distance to the line through V₁, for points on one side. Sketch why (a) `s(cV) = c s(V)`, c ≥ 0, and (b) `s(V + W) = s(V) + s(W)`. *(Similar right triangles; a copy of W at V's tip climbs s(W) on top of s(V).)*
9. **S12.1, Four products.** X = (1, 3), Y = (−3, 1), A = [0 1; −1 0], B = [b₁₁ b₁₂; b₂₁ b₂₂]: AX, X · Y, Y · (AX), Eᵢ · BEⱼ. *((3, −1); 0; −10; bᵢⱼ.)*
10. **S13.1, Combinations of columns are linear.** Show F(V) = v₁M₁ + … + vₙMₙ is linear. *(F(cV) = cF(V) and F(V + W) = F(V) + F(W), term by term.)*
11. **S14.1, Bilinear functions as X · AY.** (a) x₁y₁ + 2x₂y₂ (b) x₁y₂ − x₂y₁ (c) x₁(y₁ + 3y₂) + x₂(y₁ − y₂). *(aᵢⱼ is the coefficient of xᵢyⱼ: [1 0; 0 2], [0 1; −1 0], [1 3; 1 −1].)*
12. **S15.1, Why matrices multiply that way.** Show N(MX) = (NM)X with `(NM)ᵢⱼ = nᵢ₁m₁ⱼ + … + nᵢₖmₖⱼ`. *(Both are the same combination of columns, so it comes down to column j of NM = N(column j of M), which is the rows-times-columns rule.)*
13. **S16.1, det(AB) when det A = 0.** Show A misses some W, AB misses it too, and det(AB) = 0. *(Dependent columns give Ac = 0 with c ≠ 0, so by the square-matrix fact some W is missed; ABU = A(BU) misses it too; so ABV = 0 for some V ≠ 0, AB's columns are dependent, det(AB) = 0 = det A det B.)*
14. **S18.1, Three planes.** (a) through 0, normal (1, 0, 0); (b) through (0, 0, 0), (0, 1, 1), (−3, 0, 0); (c) through (1, 1, 1), parallel to x − 3y + 5z = 60. *(x = 0; N = (0, 1, 1) × (−3, 0, 0) = (0, −3, 3), −3y + 3z = 0; x − 3y + 5z = 3.)*
15. **S19.1, Points on a line through 0.** Which are on 10x₁ + 5x₂ = 0: (0, 0), (−1, 2), cX, X + Y? *(All four.)*
16. **S20.1, Points on a plane through 0.** Which are on 20x₁ + 10x₂ − 50x₃ = 0: (0, 0, 0), (0, 5, 1), (−1, 2, 0), cX, X + Y? *(All five.)*
17. **S21.1, A plane from two directions.** U = 0, V₁ = (0, 1, 1), V₂ = (−3, 0, 0). *((0, s, s); (−3t, 0, 0); (−3t, s, s).)*
18. **S22.1, Where the cross product comes from.** det[U V W] = au₁ + bu₂ + cu₃; compare with U · (V × W). *(a = v₂w₃ − v₃w₂, b = v₃w₁ − v₁w₃, c = v₁w₂ − v₂w₁.)*
19. **S23.1, The i, j, k table.** (a) (1, 0, 0) × (0, 1, 0) (b) j × (i + k) (c) (2i + 3k) × (ai + bj + ck). *(k; −k + i = (1, 0, −1); 2bk − 2cj + 3aj − 3bi = (−3b, 3a − 2c, 2b).)*
20. **S24.1, Flow through a parallelogram.** (a) U = (2, 0, 0), V = (0, 2, 0), W = (0, 0, 7) (b) U = (−2, 0, 0) (c) U = (2, 1, 0), V = (1, 2, 0), W = (7, 7, 7). *(V × W = (14, 0, 0): 28; −28; V × W = (14, −7, −7): 28 − 7 = 21.)*

---

## S0. Intro (~0.2 min)

**S0.1: How this works**
- Twenty problems on determinants, volume, matrices and the cross product.
- The rhythm: the question, four seconds of quiet to pause and try it, then the worked answer, then one line in plain words.

*Voiceover (recorded, F01, 14.6 s; cues s1 5.44 · s2 10.00):*

> [warm] Twenty problems on determinants, volume, matrices and the cross product. {s1} [clear, steady voice] For each one, I'll read the question, then give you four seconds of quiet. {s2} That's your cue to pause the video and work it out. Then we'll go through it together.

*Animation, slide S0-1 · How this works*
- On "Twenty" (0.08 s) the title *Pause and Plot* writes, with *Volumes and Matrices* beneath it. Four topic glyphs pop in under it on their words: a gold parallelogram on "determinants," (1.16 s), a gold oblique box on "volume," (2.24 s), a lilac bracketed grid on "matrices" (2.96 s), and two blue arrows with a teal third standing perpendicular to both on "cross" (4.16 s).
- **The device: a strip of four stations, lit in turn by a travelling amber marker.** s1 (5.44 s): the title and glyphs rise and shrink to the top; four empty stations set below, joined by thin arrows. On "question," (7.04 s) station 1 fills (*the question*, a slate card icon) and the amber marker sits on it. On "four" (8.28 s) the marker hops to station 2, where a small amber ring sits; on "quiet." (9.04 s) that ring runs one quick demo count, 4 to 1 in 0.8 s, captioned *demo: the real pause is 4 s* (no ticks).
- s2 (10.00 s): on "pause" (10.88 s) a pause glyph sets in station 2. On "work" (12.00 s) the marker hops to station 3, *the answer* (a green answer-box icon); on "together." (13.92 s) to station 4, *in plain words* (a banner icon).

---

## S1. Toolkit: the determinant (~0.5 min) *[§1.6]*

**S1.1: Toolkit: the determinant**
- Three rules pin the determinant down: (i) linear in each column, (ii) two equal columns give 0, (iii) `det(E₁, …, Eₙ) = 1`. From them, a swap flips the sign and dependent columns give 0.
- In the plane: `det[U V] = u₁v₂ − u₂v₁`.
- The signature: `∏ᵢ<ⱼ (x_{pᵢ} − x_{pⱼ}) = s(p) ∏ᵢ<ⱼ (xᵢ − xⱼ)`, and `det(E_{p₁}, …, E_{pₙ}) = s(p)`.
- The sign of a determinant is its orientation.

*Voiceover (recorded, F02, 32.9 s; cues s1 2.64 · s2 11.20 · s3 15.76 · s4 20.40 · s5 27.28 · s6 30.48):*

> The first set is about the determinant. {s1} It's pinned down by three rules: it's linear in each column, two equal columns give zero, and the unit vectors give one. {s2} From those, a swap flips the sign, and dependent columns give zero. {s3} In the plane, it's u one v two, minus u two v one. {s4} A permutation's signature compares two products of differences, and it's the determinant of the shuffled unit vectors. {s5} And the sign of a determinant is its orientation. {s6} This card stays in the corner while we work.

*Animation, slide S1-1 · Toolkit: the determinant*
- On "determinant." (1.48 s) a slate card titled *The determinant* sets left of centre (recurring element 4). At its right, the demo: `det(` two blue column chips `)` with a gold readout. **The device: two column chips that act out each rule as it is read.**
- s1 (2.64 s): on "rules:" (4.00 s) the card's first row heads *Three rules*. On "linear" (5.20 s) (i) writes and an amber c slides into the first chip, then out in front of the det: `\det(cV_1, V_2) = c\,\det(V_1, V_2)`. On "equal" (7.12 s) (ii) writes and the second chip becomes a copy of the first (`TransformFromCopy`), the readout 0 on "zero," (8.08 s). On "unit" (9.20 s) (iii): the chips become E₁, E₂, readout 1 on "one." (10.32 s).
- s2 (11.20 s): on "swap" (12.16 s) the chips trade places (`Swap`, along an arc) and the readout flips to −1 on "sign," (13.04 s): row *a swap flips the sign*. On "dependent" (13.68 s) the second chip turns into twice the first, red, readout 0 on "zero." (14.88 s): *dependent columns give 0*.
- s3 (15.76 s): on "plane," (16.00 s) the row `\det[U\ V] = u_1v_2 - u_2v_1`, the chips now showing u₁, u₂ and v₁, v₂; on "u" (16.96 s) a gold stroke runs down through u₁ and v₂, and on "minus" (18.32 s) a red stroke up through u₂ and v₁. s4 (20.40 s): on "signature" (21.56 s) the row `\prod_{i<j}(x_{p_i} - x_{p_j}) = s(p)\prod_{i<j}(x_i - x_j)`; on "shuffled" (25.60 s) `\det(E_{p_1}, \dots, E_{p_n}) = s(p)`, the chips trading back to E₂, E₁ with readout −1 (*for example, p = 21*).
- s5 (27.28 s): on "orientation." (29.12 s) the last row, *the sign of det is the orientation*, with two tiny Signed Boxes at its right (recurring element 5), gold + and red −. s6 (30.48 s): the demo fades; on "corner" (31.60 s) the card shrinks into the top-right corner, where it stays for problems 1–5.

---

## S2. Problem 1: The 2 × 2 determinant is bilinear (~0.7 min) *[1.69]*

**S2.1: Q: the 2 × 2 determinant is bilinear**
- For U, V, W in ℝ², show (a) `det[U + W, V] = det[U V] + det[W V]` and `det[U, V + W] = det[U V] + det[U W]`; (b) `det[cU, V] = c det[U V] = det[U, cV]`.
- The formula `det[U V] = u₁v₂ − u₂v₁` sits in grey on the card. Pause beat.

*Voiceover (recorded, F03, 15.0 s; cues s1 9.20; gap 4.0 s at 11.00):*

> Problem one. Show that the two by two determinant is linear in each column: it splits over sums, and scale factors come out. {s1} Pause the video and try it. `<gap 4>`

*Animation, slide S2-1 · Q: the 2 × 2 determinant is bilinear*
- On "Problem" (0.00 s) the question card (recurring element 3) slides in from the left, headed *The 2 × 2 determinant is bilinear*; on "determinant" (2.76 s) the formula `\det[U\ V] = u_1v_2 - u_2v_1` sets in grey at its foot.
- **The device: a column that splits in two on the card.** On "linear" (3.76 s) part (a) writes, both lines. On "splits" (5.84 s) the U + W column of the first line comes apart into a U chip and a W chip, which drift under the two determinants on the right and back again (`there_and_back`, 1.0 s).
- On "scale" (7.28 s) part (b) writes: `\det[cU,\ V] = c\,\det[U\ V] = \det[U,\ cV]`, each c amber.
- s1 (9.20 s): on "Pause" (9.20 s) the countdown ring (recurring element 2) sets top-right. **Pause:** from 11.00 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S2.2: W: multiply out and regroup**
- (a) `(u₁ + w₁)v₂ − (u₂ + w₂)v₁ = (u₁v₂ − u₂v₁) + (w₁v₂ − w₂v₁) = det[U V] + det[W V]` ✓. The second column works the same way ✓.
- (b) `(cu₁)v₂ − (cu₂)v₁ = c(u₁v₂ − u₂v₁)` ✓, and the same for cV.
- Picture (*for example*): the box on U, V and the box on W, V, placed at U's tip, make the box on U + W, V once one wedge is moved: `2.32 + 0.74 = 3.06`.
- **Takeaway:** *The 2 × 2 formula obeys the first rule: it's linear in each column.*

*Voiceover (recorded, F04, 29.1 s; cues s1 1.76 · s2 5.60 · s3 9.92 · s4 12.24 · s5 15.60 · s6 24.08):*

> Start from the formula. {s1} Put U plus W in the first column, and write it out. {s2} Multiply out and regroup, and it splits into the two determinants. {s3} The second column works the same way. {s4} And a scale factor in a column comes straight out. {s5} In a picture, the box on U and V and the box on W and V slide together into the box on U plus W and V. {s6} The two by two formula obeys the first rule: it's linear in each column.

*Animation, slide S2-2 · W: multiply out and regroup*
- The scene opens with the strip along the top (*Show: the 2 × 2 determinant is linear in each column*) and the mini toolkit top-right. On "formula." (0.72 s) `\det[U\ V] = u_1v_2 - u_2v_1` writes at the left and the toolkit's 2 × 2 row glows. s1 (1.76 s): on "U" (2.08 s) the next line, `\det[U+W,\ V] = (u_1 + w_1)\,v_2 - (u_2 + w_2)\,v_1`, writes as separate `MathTex` parts, u's blue and w's light blue; on "out." (4.72 s) its two brackets pulse.
- **`TransformMatchingTex`, the video's only matching transform.** s2 (5.60 s): on "Multiply" (5.60 s) the brackets open into `u_1v_2 + w_1v_2 - u_2v_1 - w_2v_1` (1.0 s); on "regroup," (6.64 s) the four terms glide past each other along arcs into `(u_1v_2 - u_2v_1) + (w_1v_2 - w_2v_1)` (1.0 s). On "determinants." (8.64 s) a brace under each bracket labels it `\det[U\ V]` and `\det[W\ V]`, and a ✓ sets. s3 (9.92 s): on "second" (10.16 s) `\det[U,\ V+W] = \det[U\ V] + \det[U\ W]` writes whole underneath, ✓ on "way." (11.44 s).
- s4 (12.24 s): on "scale" (12.56 s) `(cu_1)v_2 - (cu_2)v_1`, both c's amber; on "comes" (14.00 s) the two c's lift out and merge into one c in front, `= c\,(u_1v_2 - u_2v_1)`, ✓ on "out." (14.72 s).
- **The picture: two boxes and a wedge.** s5 (15.60 s): on "picture," (15.84 s) the working dims and a plane sets at the right (*for example*: U = (1.6, 0.4), W = (0.8, 0.9), V = (0.6, 1.6)). On "box" (16.80 s) the gold Signed Box on U, V fills (recurring element 5); on "W" (19.04 s) a lighter gold box on W, V sets apart from it. On "slide" (20.16 s) it glides until it starts at U's tip; on "into" (21.04 s) the wedge 0, U, U + W that juts below slides up by V into the notch at the top (`.animate.shift`), and the outline now matches the dashed box on U + W, V, which fills gold on "V." (23.20 s) with `2.32 + 0.74 = 3.06`.
- s6 (24.08 s): on "formula" (24.80 s) the takeaway banner sets; on "first" (26.00 s) the toolkit's rule (i) glows.

---

## S3. Problem 2: Five 3 × 3 determinants (~0.9 min) *[1.71]*

**S3.1: Q: five 3 × 3 determinants**
- Evaluate (a) `[1 0 0; 0 1 0; 0 0 1]` (b) `[1 0 0; 0 1 0; 0 0 −1]` (c) `[1 0 0; 0 −1 0; 0 0 −1]` (d) `[1 0 0; 0 0 2; 0 3 0]` (e) `[0 0 3; 0 2 0; 1 0 0]`.
- Pause beat.

*Voiceover (recorded, F05, 9.6 s; cues s1 4.96; gap 4.0 s at 5.64):*

> Problem two. Work out these five three by three determinants. {s1} Try it. `<gap 4>`

*Animation, slide S3-1 · Q: five 3 × 3 determinants*
- On "Problem" (0.00 s) the question card slides in: *Five 3 × 3 determinants*.
- **The device: five matrices dealt onto the card in a row.** On "five" (2.32 s) the five `Matrix` grids (a)–(e) slide up into a row one after another (`LaggedStart`, lag 0.2). On "determinants." (3.68 s) each grid's brackets turn into gold determinant bars.
- s1 (4.96 s): on "Try" (4.96 s) the ring sets top-right. **Pause:** from 5.64 s the ring empties over 4.0 s; nothing else moves.

**S3.2: W: pull out, then count swaps**
- Don't expand: read each matrix as three columns, pull out the scale factors, count the swaps back to E₁, E₂, E₃.
- (a) E₁, E₂, E₃: **1**. (b) E₁, E₂, −E₃: **−1**. (c) E₁, −E₂, −E₃: **1**.
- (d) E₁, 3E₃, 2E₂: 6 · (one swap) = **−6**. (e) E₃, 2E₂, 3E₁: **−6**.
- **Takeaway:** *Pull out the scale factors, then count the swaps back to E₁, E₂, E₃.*

*Voiceover (recorded, F06, 46.0 s; cues s1 4.72 · s2 8.56 · s3 16.00 · s4 20.72 · s5 30.88 · s6 36.16 · s7 40.64):*

> Don't use the full formula. Read each matrix as three columns. {s1} The first is just the unit vectors in order: one. {s2} In b, the last column is flipped. Pull out the minus one: minus one, and the box turns over. {s3} In c, two columns are flipped, so the signs cancel: one. {s4} In d, pull out the three and the two, and the columns are E one, E three, E two, one swap away from the original order: minus six. {s5} And e is the same, with E three and E one swapped: minus six again. {s6} One, minus one, one, minus six, minus six. {s7} Pull out the scale factors, then count the swaps back to E one, E two, E three.

*Animation, slide S3-2 · W: pull out, then count swaps*
- The strip holds the five matrices in miniature. On "formula." (1.04 s) the full 3 × 3 formula's six terms flash dim at the right, `a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - a_{13}a_{22}a_{31} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33}`, and a red line strikes them out: *not needed*. On "columns." (3.68 s) matrix (a), large at the left, opens into three column cards (the gaps between its columns widen), and the toolkit's three-rules row glows.
- **The device: column cards; scale factors drop out into a tray, swaps are counted back to order.** s1 (4.72 s): on "unit" (6.00 s) the cards are labelled E₁, E₂, E₃; on "one." (7.68 s) the value 1, and at the right a gold unit cube draws (the Signed Box on E₁, E₂, E₃, an oblique sketch). s2 (8.56 s): (b) replaces (a). On "flipped." (10.48 s) the third card's −1 lights red; on "Pull" (11.36 s) it drops out of the card into a factor tray left of the cards, the card now reading E₃; on "minus" (13.12 s) the value −1. On "turns" (14.80 s) the cube's top face swings down through its base to the other side (`Rotate` about a base edge, 0.8 s) and the cube turns red.
- s3 (16.00 s): (c): on "two" (16.96 s) two −1's drop into the tray; on "cancel:" (18.88 s) they meet and become +1 (`ReplacementTransform`); the value 1 on "one." (19.84 s), the cube back to gold. s4 (20.72 s): (d): on "three" (22.16 s) the 3, and on "two," (22.88 s) the 2, drop into the tray: 6. The cards read E₁, E₃, E₂ on "E" (24.48 s); on "swap" (27.36 s) the last two trade places (`Swap`) and an amber swap counter ticks to 1; `6\cdot(-1) = -6` on "minus" (29.60 s).
- s5 (30.88 s): (e): on "same," (31.84 s) the 3 and the 2 drop into the tray; the cards read E₃, E₂, E₁, and on "swapped:" (33.76 s) the outer two trade places over the middle one (`Swap`, a high arc), counter 1; `-6` on "minus" (34.56 s). s6 (36.16 s): the green answer box fills as the values are read: 1 on "One," (36.16 s), −1 on "minus" (36.80 s), 1 on "one," (37.76 s), −6 on "minus" (38.48 s), −6 on "minus" (39.36 s).
- s7 (40.64 s): on "Pull" (40.64 s) the takeaway banner.

---

## S4. Problem 3: Count the out-of-order pairs (~1.4 min) *[1.73]*

**S4.1: Q: count the out-of-order pairs**
- A pair is out of order when the bigger number comes first. 3241 has four: 32, 31, 21, 41, and s(3241) = +1.
- (a) Prove s(p) = +1 for an even count and −1 for an odd count. (b) s(1237456). (c) s(1273456). Pause beat.

*Voiceover (recorded, F07, 27.6 s; cues s1 22.88; gap 4.0 s at 23.64):*

> Problem three. Call a pair out of order when the bigger number comes first. Three two four one has four out-of-order pairs, and its signature is plus one. Prove that the signature is always plus one for an even count, and minus one for an odd count. Then find the signatures of these two seven-digit permutations. {s1} Your turn. `<gap 4>`

*Animation, slide S4-1 · Q: count the out-of-order pairs*
- On "Problem" (0.00 s) the question card slides in: *Count the out-of-order pairs*. On "bigger" (3.44 s) the definition writes: *out of order: the bigger number comes first*.
- **The device: the Inversion Arcs, born here.** On "Three" (5.76 s) the digits 3 2 4 1 set as four slate discs. On "four" (7.52 s) four thin red arcs draw over the pairs 32, 31, 21, 41, one after another (`LaggedStart(Create)`, lag 0.3), the pairs listed beside them; on "pairs," (8.56 s) the count 4, and on "signature" (9.68 s) `s(3241) = +1`.
- On "Prove" (12.08 s) part (a) writes, its *even* lighting on "even" (15.04 s) and *odd* on "odd" (17.36 s). On "seven-digit" (20.72 s) (b) `s(1237456)` and (c) `s(1273456)` write.
- s1 (22.88 s): on "Your" (22.88 s) the ring sets. **Pause:** from 23.64 s the ring empties over 4.0 s; nothing else moves.

**S4.2: W: (a), one neighbour swap at a time**
- Swap two neighbours: only that pair changes order, so the count changes by exactly 1.
- In the product of differences, exactly one factor changes sign and the others only trade places, so the signature flips.
- Sort by neighbour swaps: 3241 → 3214 → 2314 → 2134 → 1234. Each swap removes one pair and flips the sign; the sorted list has s = +1. So **s(p) = (−1)^(number of out-of-order pairs)**.

*Voiceover (recorded, F08, 34.2 s; cues s1 4.72 · s2 12.32 · s3 20.96 · s4 30.72):*

> Here's three two four one, with an arc for each out-of-order pair. {s1} Swap two neighbours. That changes the order of just one pair, so the count goes up or down by exactly one. {s2} In the product of differences, it flips the sign of exactly one factor, and the others only trade places. So the signature flips too. {s3} Now sort the permutation, one neighbour swap at a time. Each swap removes one arc and flips the sign, and the sorted list has signature plus one. {s4} So the signature is minus one, to the power of the count.

*Animation, slide S4-2 · W: (a), one neighbour swap at a time*
- **`Graph`, the video's only one.** On "three" (0.48 s) the digits of 3241 set as the vertices of a Manim `Graph` laid out in a row (a layout dict), the Inversion Arcs (callback) as its edges: on "arc" (2.40 s) the four red arc-edges draw, and a readout under the row reads *count 4 · s = +1*. The toolkit's signature row glows.
- s1 (4.72 s): on "neighbours." (5.44 s) the 4 and the 1 glow amber and hop past each other (both vertices move along arcs, the edges riding with them); on "one" (8.08 s) the edge between them is removed (`remove_edges`), and on "count" (9.28 s) the readout steps to 3. On "exactly" (10.88 s) the caption *only this pair changed order*.
- s2 (12.32 s): on "product" (12.76 s) the product for 3241 writes under the row as six factors, `(x_3 - x_2)(x_3 - x_4)(x_3 - x_1)(x_2 - x_4)(x_2 - x_1)(x_4 - x_1)`. On "flips" (14.16 s) its last factor becomes `(x_1 - x_4)` and lights red; on "trade" (17.60 s) the pairs `(x_3 - x_4)`, `(x_3 - x_1)` and `(x_2 - x_4)`, `(x_2 - x_1)` trade places (`Swap`): now it is the product for 3214. On "flips" (19.68 s) the readout's sign turns to −1.
- s3 (20.96 s): the sort goes on, one neighbour swap per beat, each hop followed by one edge removed and the readout stepping: on "sort" (21.36 s) 3 ↔ 2 (2314, count 2, s = +1), on "Each" (24.72 s) 3 ↔ 1 (2134, count 1, s = −1), on "flips" (26.60 s) 2 ↔ 1 (1234, count 0, s = +1). On "sorted" (28.00 s) the row 1 2 3 4 stands with no edges; on "plus" (29.52 s) its `s = +1` rings green.
- s4 (30.72 s): on "minus" (31.84 s) the green answer box: `s(p) = (-1)^{\text{number of out-of-order pairs}}`.

**S4.3: W: (b) and (c), count the arcs**
- (b) 1237456: the 7 comes before 4, 5, 6: three pairs, **s = −1**.
- (c) 1273456: the 7 comes before 3, 4, 5, 6: four pairs, **s = +1**.
- **Takeaway:** *Count the out-of-order pairs: even gives +1, odd gives −1.*

*Voiceover (recorded, F09, 19.7 s; cues s1 2.16 · s2 8.56 · s3 14.56):*

> So just count the arcs. {s1} In b, the seven is before four, five and six: three pairs, so minus one. {s2} In c, it's before three, four, five and six: four pairs, so plus one. {s3} Count the out-of-order pairs: even gives plus one, odd gives minus one.

*Animation, slide S4-3 · W: (b) and (c), count the arcs*
- On "count" (0.72 s) the rule from S4.2 sits at the top, `s(p) = (-1)^{\#\text{arcs}}`. **The device: a sign switch that flips with every arc.** Beside the rule, a two-position toggle reads +1 / −1, set at +1.
- s1 (2.16 s): (b): the row 1 2 3 7 4 5 6 sets as discs, and on "seven" (3.12 s) its 7 lights amber. Inversion Arcs (callback) draw from the 7: to the 4 on "four," (4.16 s), to the 5 on "five" (4.72 s), to the 6 on "six:" (5.20 s); with each arc the switch flips with a click (−, +, −). On "three" (6.08 s) the count 3; on "minus" (7.36 s) the green answer `s(1237456) = -1`.
- s2 (8.56 s): (c): the row 1 2 7 3 4 5 6, the switch reset to +1; arcs draw from the 7 to the 3 on "three," (10.08 s), the 4 on "four," (10.56 s), the 5 on "five" (11.08 s) and the 6 on "six:" (11.52 s), the switch flipping each time and ending at +1. On "four" (12.32 s) the count 4; on "plus" (13.44 s) the green answer `s(1273456) = +1`.
- s3 (14.56 s): on "Count" (14.56 s) the takeaway banner; the switch's + position lights on "even" (16.72 s) and its − position on "odd" (18.24 s).

---

## S5. Problem 4: Signatures multiply (~1.0 min) *[1.75]*

**S5.1: Q: signatures multiply**
- pq means first q, then p: `(pq)ᵢ = p_{qᵢ}`. Show `s(pq) = s(p) s(q)`.
- *For example*, p = 132 and q = 213 give pq = 312. Pause beat.

*Voiceover (recorded, F10, 17.7 s; cues s1 13.12; gap 4.0 s at 13.71):*

> Problem four. Doing one permutation after another gives a new permutation: p q means first q, then p. Show that its signature is the product of the two signatures. {s1} Try it. `<gap 4>`

*Animation, slide S5-1 · Q: signatures multiply*
- On "Problem" (0.00 s) the question card slides in: *Signatures multiply*.
- **The device: a wiring diagram that three tokens run through.** On "Doing" (1.60 s) two wiring panels set side by side, q then p (*for example*: q = 213, p = 132), each three lanes joined by crossing wires. On "permutation:" (4.56 s) a box marked `pq` frames both, with `(pq)_i = p_{q_i}` in grey. On "first" (7.20 s) three numbered tokens 1, 2, 3 run through q's wires (`MoveAlongPath`, 0.8 s); on "then" (8.24 s) through p's, arriving at lanes 3, 1, 2: *pq = 312*.
- On "Show" (9.60 s) the claim `s(pq) = s(p)\,s(q)`; on "product" (11.04 s) its two factors light.
- s1 (13.12 s): on "Try" (13.12 s) the ring sets. **Pause:** from 13.71 s the ring empties over 4.0 s; nothing else moves.

**S5.2: W: rename, then use the definition twice**
- By definition, `∏ᵢ<ⱼ (x_{p_{qᵢ}} − x_{p_{qⱼ}}) = s(pq) ∏ᵢ<ⱼ (xᵢ − xⱼ)`.
- Rename `yₖ = x_{pₖ}`: the left side is `∏ (y_{qᵢ} − y_{qⱼ}) = s(q) ∏ (yᵢ − yⱼ)`, by the definition of s(q), which holds for any numbers.
- Back to the x's: `= s(q) ∏ (x_{pᵢ} − x_{pⱼ}) = s(q) s(p) ∏ (xᵢ − xⱼ)`, by the definition of s(p). So **s(pq) = s(p)s(q)**; the example checks: s(312) = +1 = (−1)(−1) = s(132)s(213).
- **Takeaway:** *Rename the variables, and the definition does the work twice.*

*Voiceover (recorded, F11, 41.1 s; cues s1 7.04 · s2 16.64 · s3 25.76 · s4 27.72 · s5 30.64 · s6 37.44):*

> By definition, the product of differences for p q is s of p q times the plain product. {s1} Give the shuffled x's new names: y k is x of p k. Then the product for p q is a product for q, in the y's. {s2} The definition of q's signature holds for any numbers, the y's included. So it turns into s of q, times the plain product of the y's. {s3} Change the y's back to x's, {s4} and the definition of p's signature finishes it. {s5} So s of p q is s of p times s of q, and the example on the card checks out. {s6} Rename the variables, and the definition does the work twice.

*Animation, slide S5-2 · W: rename, then use the definition twice*
- On "definition," (0.56 s) line 1 writes: `\prod_{i<j}(x_{p_{q_i}} - x_{p_{q_j}}) = s(pq)\prod_{i<j}(x_i - x_j)`, reason *definition of s(pq)* in grey; on "plain" (5.60 s) the right-hand product underlines. The toolkit's signature row glows.
- **The device: name tags hung on the shuffled variables, then lifted off.** s1 (7.04 s): on "shuffled" (7.36 s) the row x_{p₁} x_{p₂} … x_{pₙ} sets at the right; on "names:" (8.56 s) slate tags y₁ y₂ … yₙ drop onto them one by one (`LaggedStart`), and on "y" (9.60 s) the amber pin `y_k = x_{p_k}` sets at the top right of the working, where it stays. On "Then" (12.32 s) line 2 starts from line 1's left side, and on "q," (14.80 s) each `x_{p_{q_i}}` folds under its tag into `y_{q_i}` (`ReplacementTransform` of the subscripts): `= \prod_{i<j}(y_{q_i} - y_{q_j})`, *a product for q, in the y's*.
- s2 (16.64 s): on "numbers," (19.20 s) a grey note *true for any numbers*; on "turns" (21.64 s) line 3: `= s(q)\prod_{i<j}(y_i - y_j)`, reason *definition of s(q)*. s3 (25.76 s): on "back" (26.64 s) the tags lift off the row and fly away: line 4, `= s(q)\prod_{i<j}(x_{p_i} - x_{p_j})`. s4 (27.72 s): on "finishes" (29.52 s) line 5, `= s(q)\,s(p)\prod_{i<j}(x_i - x_j)`, reason *definition of s(p)*.
- s5 (30.64 s): on "times" (33.44 s) the green answer box `s(pq) = s(p)\,s(q)`; on "example" (35.32 s) a grey check under it, `s(312) = +1 = (-1)(-1) = s(132)\,s(213)`. s6 (37.44 s): on "Rename" (37.44 s) the takeaway banner.

---

## S6. Problem 5: A swapped basis (~0.7 min) *[1.77]*

**S6.1: Q: a swapped basis**
- Show that the ordered list E₁, E₃, E₂ in ℝ³ is negatively oriented, and that s(132) is negative.
- Pause beat.

*Voiceover (recorded, F12, 15.2 s; cues s1 10.40; gap 4.0 s at 11.15):*

> Problem five. Show that E one, E three, E two is negatively oriented, and that the signature of one three two is negative. {s1} Your turn. `<gap 4>`

*Animation, slide S6-1 · Q: a swapped basis*
- On "Problem" (0.00 s) the question card slides in: *A swapped basis*.
- **The device: order tags hung on a tripod of unit vectors.** On "Show" (1.68 s) a tripod of three unit arrows E₁, E₂, E₃ draws at the card's right (an oblique sketch). Order tags hang on them as they are read: *1st* on E₁ on "one," (2.56 s), *2nd* on E₃ on "three," (3.36 s), *3rd* on E₂ on "two" (4.24 s). On "negatively" (5.04 s) part (a), *E₁, E₃, E₂ is negatively oriented*, writes.
- On "signature" (7.04 s) part (b), `s(132) < 0`, writes beside the digits 1 3 2 as discs.
- s1 (10.40 s): on "Your" (10.40 s) the ring sets. **Pause:** from 11.15 s the ring empties over 4.0 s; nothing else moves.

**S6.2: W: one swap, one out-of-order pair**
- `det(E₁, E₃, E₂)` is one swap away from `det(E₁, E₂, E₃) = 1`, so it is **−1 < 0**: negatively oriented.
- 132 has one out-of-order pair, 32, so **s(132) = −1**.
- Both negative, and equal: `det(E₁, E₃, E₂) = s(132) = −1`.
- **Takeaway:** *The determinant of shuffled unit vectors is the shuffle's signature, so the two signs always agree.*

*Voiceover (recorded, F13, 27.9 s; cues s1 5.84 · s2 11.52 · s3 18.88 · s4 21.92):*

> Swap the last two columns back, and you get the unit vectors in order, with determinant one. {s1} One swap flips the sign, so the determinant is minus one: negative orientation. {s2} And one three two has a single out-of-order pair, three before two, so its signature is minus one too. {s3} Both are negative, and in fact they're equal. {s4} The determinant of shuffled unit vectors is the shuffle's signature, so the two signs always agree.

*Animation, slide S6-2 · W: one swap, one out-of-order pair*
- The tripod from the question returns with its tags (E₁ 1st, E₃ 2nd, E₂ 3rd) and the unit cube on it, red. **The device: order tags trading places, with a mirror plane between the two orders.** On "back," (1.44 s) the *2nd* and *3rd* tags trade places (`Swap`, along an arc) so the order reads E₁, E₂, E₃; on "order," (3.44 s) the cube turns gold (the Signed Box); on "one." (4.88 s) `\det(E_1, E_2, E_3) = 1`.
- s1 (5.84 s): on "swap" (6.08 s) the tags trade back, and as they pass, a dashed mirror plane y = z flashes through the cube (`Create`, then fading to 20 %): swapping E₂ and E₃ is a reflection. On "minus" (8.88 s) `\det(E_1, E_3, E_2) = -1` and the cube turns red; on "negative" (10.00 s) the tag *negatively oriented*, and the toolkit's orientation row glows.
- s2 (11.52 s): on "one" (11.76 s) the digits 1 3 2; on "three" (14.80 s) one red arc (Inversion Arcs, callback) draws over the 3 and the 2; on "minus" (17.36 s) `s(132) = -1`.
- s3 (18.88 s): on "Both" (18.88 s) the green answer box `\det(E_1, E_3, E_2) = s(132) = -1`; on "equal." (21.12 s) its = signs light. s4 (21.92 s): on "The" (21.92 s) the takeaway banner.

---

## S7. Toolkit: signed volume (~0.4 min) *[§1.7]*

**S7.1: Toolkit: signed volume**
- The parallelogram on U, V has signed area `det[U V]`; the triangle 0, U, V has half of it.
- In n dimensions, the box on V₁, …, Vₙ has signed volume `det(V₁, …, Vₙ)`.
- The sign is the orientation (gold +, red −). A height, the distance to a line or plane, is measured along a perpendicular.

*Voiceover (recorded, F14, 23.2 s; cues s1 2.56 · s2 10.24 · s3 14.00 · s4 16.40 · s5 21.76):*

> The next set is about volume. {s1} In the plane, the parallelogram on two vectors has area equal to their determinant, and the triangle has half. {s2} In n dimensions, it's the box on n vectors. {s3} The sign records the orientation. {s4} And a height, the distance to a line or a plane, is measured along a perpendicular. {s5} Into the corner it goes.

*Animation, slide S7-1 · Toolkit: signed volume*
- On "volume." (1.44 s) the first toolkit card leaves the corner (`FadeOut(shift=UP)`) and a fresh slate card sets: *Signed volume*. **The device: one sketch beside the card that changes with each row: a parallelogram that halves, rises into a box, turns over its orientation, and drops a height.**
- s1 (2.56 s): on "parallelogram" (3.84 s) a gold parallelogram on U, V draws; on "determinant," (6.88 s) row 1, `\text{signed area} = \det[U\ V]`. On "triangle" (8.24 s) a diagonal cuts it, and the half on 0, U, V stays lit, `\tfrac12` on "half." (9.12 s).
- s2 (10.24 s): on "dimensions," (11.00 s) the parallelogram tips back into an oblique floor, and on "box" (11.92 s) a third edge rises and closes a gold box: row 2, `\text{signed volume} = \det(V_1, \dots, V_n)`. s3 (14.00 s): on "sign" (14.16 s) the box folds back to the flat parallelogram and a curved gold arrow turns counterclockwise from U to V; on "orientation." (15.04 s) the labels U and V trade places, the arrow now turns clockwise, and the parallelogram turns red: row 3, *sign = orientation*.
- s4 (16.40 s): on "height," (16.64 s) the sketch becomes a line and a point above it; on "perpendicular." (20.40 s) a teal perpendicular drops to the line with a right-angle mark: row 4, *height: along a perpendicular*. s5 (21.76 s): on "corner" (22.16 s) the card shrinks into the top-right corner.

---

## S8. Problem 6: The area of a triangle (~1.1 min) *[1.79]*

**S8.1: Q: the area of a triangle**
- Prove the triangle 0, U, V has area `1/2 |u₁v₂ − u₂v₁|`, by justifying four steps: (a) `area = 1/2 ‖U‖ (‖V‖ sin θ)`; (b) `sin θ = √(1 − (U · V / (‖U‖‖V‖))²)`; (c) `area = 1/2 √(‖U‖²‖V‖² − (U · V)²)`; (d) `‖U‖²‖V‖² − (U · V)² = (u₁v₂ − u₂v₁)²`.
- Pause beat.

*Voiceover (recorded, F15, 22.4 s; cues s1 17.84; gap 4.0 s at 18.44):*

> Problem six. Prove that the area of the triangle zero, U, V is half the absolute value of u one v two minus u two v one, in four steps: base times height, the sine from the cosine, put them together, and a bit of algebra. {s1} Try it. `<gap 4>`

*Animation, slide S8-1 · Q: the area of a triangle*
- On "Problem" (0.00 s) the question card slides in: *The area of a triangle*. At its right the triangle's corners pop as they are read: 0 on "zero," (3.76 s), U on "U," (4.40 s), V on "V" (4.72 s); its sides draw and θ is marked at 0. On "half" (5.52 s) the target `\text{area} = \tfrac12\,|u_1v_2 - u_2v_1|` writes.
- **The device: four stepping stones from the triangle to the target.** On "steps:" (11.04 s) four empty stones set in a zigzag between the triangle and the target. Each fills as it is named: (a) on "base" (12.16 s), (b) on "sine" (13.60 s), (c) on "put" (15.20 s), (d) on "algebra." (16.80 s), the four formulas exactly as above.
- s1 (17.84 s): on "Try" (17.84 s) the ring sets. **Pause:** from 18.44 s the ring empties over 4.0 s; nothing else moves.

**S8.2: W: (a), (b), (c), base times height**
- (a) Take U as the base. The perpendicular from V to U's line has length `‖V‖ sin θ`, so `area = 1/2 ‖U‖ ‖V‖ sin θ`.
- (b) `cos θ = U · V / (‖U‖‖V‖)`, and `sin θ = √(1 − cos²θ)` because sin θ ≥ 0 for 0 ≤ θ ≤ π.
- (c) Substitute, and bring ‖U‖‖V‖ inside the root: `area = 1/2 √(‖U‖²‖V‖² − (U · V)²)`.

*Voiceover (recorded, F16, 21.5 s; cues s1 2.08 · s2 10.80 · s3 18.56):*

> Take U as the base. {s1} Drop a perpendicular from V, and the height is the length of V times sine theta. The area is half the base times the height. {s2} The cosine comes from the dot product, and the sine is the root of one minus the cosine squared, since it isn't negative here. {s3} Substitute, and bring the lengths inside the root.

*Animation, slide S8-2 · W: (a), (b), (c), base times height*
- **The device: the triangle turned onto U as its base.** The triangle from the question sits at the right, gold. On "base." (1.12 s) it rotates about 0 (`Rotate`) until U lies flat along the bottom; the toolkit's height row glows.
- s1 (2.08 s): on "perpendicular" (2.48 s) a teal perpendicular drops from V to U's line (`GrowFromEdge`), with a right-angle mark at its foot; on "sine" (6.40 s) it is labelled `\|V\|\sin\theta`, the side ‖V‖ and the angle θ lighting with it. On "half" (8.64 s) (a) writes at the left: `\text{area} = \tfrac12\,\|U\|\,\|V\|\sin\theta`.
- s2 (10.80 s): on "cosine" (11.04 s) (b) begins, `\cos\theta = \dfrac{U\cdot V}{\|U\|\,\|V\|}`; on "root" (14.00 s) `\sin\theta = \sqrt{1 - \cos^2\theta}`. On "negative" (17.40 s) a small half-disc sets beside it, θ running over its arc from 0 to π, with *sin θ ≥ 0 here*.
- s3 (18.56 s): on "Substitute," (18.56 s) (c), `\text{area} = \tfrac12\,\|U\|\,\|V\|\sqrt{1 - \dfrac{(U\cdot V)^2}{\|U\|^2\|V\|^2}}`; on "inside" (20.56 s) the factor ‖U‖‖V‖ slides under the root, squaring as it goes: `= \tfrac12\sqrt{\|U\|^2\|V\|^2 - (U\cdot V)^2}`, in a green answer box.

**S8.3: W: (d), a perfect square**
- `(u₁² + u₂²)(v₁² + v₂²) − (u₁v₁ + u₂v₂)²`: the u₁²v₁² and u₂²v₂² terms cancel.
- What is left, `u₁²v₂² + u₂²v₁² − 2u₁v₁u₂v₂`, is `(u₁v₂ − u₂v₁)²`. Its root is `|u₁v₂ − u₂v₁|`.
- **area = 1/2 |u₁v₂ − u₂v₁| = 1/2 |det[U V]|**: the triangle is half the parallelogram.
- **Takeaway:** *A triangle's area is half the absolute value of a 2 × 2 determinant.*

*Voiceover (recorded, F17, 23.0 s; cues s1 2.24 · s2 6.88 · s3 9.44 · s4 18.24):*

> Now write it out in entries. {s1} Multiply out, and two terms cancel against the square of the dot product. {s2} What's left is a perfect square. {s3} Its square root is the absolute value of u one v two minus u two v one. So the triangle is half the parallelogram. {s4} A triangle's area is half the absolute value of a two by two determinant.

*Animation, slide S8-3 · W: (d), a perfect square*
- On "entries." (1.12 s) `\|U\|^2\|V\|^2 - (U\cdot V)^2 = (u_1^2 + u_2^2)(v_1^2 + v_2^2) - (u_1v_1 + u_2v_2)^2` writes.
- **The device: the two products laid out as tile grids, cancelled and rebuilt.** s1 (2.24 s): on "Multiply" (2.24 s) each product opens into a 2 × 2 grid of tiles in JetBrains Mono and `MathTex`: the first edged u₁², u₂² by v₁², v₂² (paper tiles), the second edged u₁v₁, u₂v₂ by u₁v₁, u₂v₂ (red-edged tiles, being subtracted). On "cancel" (4.08 s) the u₁²v₁² tile slides onto its red twin and both vanish; on "product." (5.92 s) the u₂²v₂² pair does the same.
- s2 (6.88 s): on "left" (7.20 s) the four tiles left (u₁²v₂², u₂²v₁² and the two red u₁v₁u₂v₂) gather; on "perfect" (8.12 s) they settle into a new 2 × 2 grid edged u₁v₂, −u₂v₁ on both sides, the red tiles on its off-diagonal: `= (u_1v_2 - u_2v_1)^2`.
- s3 (9.44 s): on "root" (10.08 s) `\sqrt{(u_1v_2 - u_2v_1)^2} = |u_1v_2 - u_2v_1|`; on "one." (14.32 s) the green answer box, `\text{area} = \tfrac12\,|u_1v_2 - u_2v_1| = \tfrac12\,|\det[U\ V]|`; the toolkit's area row glows. On "parallelogram." (16.88 s) the triangle at the right gets its dashed gold partner, completing the parallelogram on U, V: half.
- s4 (18.24 s): on "A" (18.24 s) the takeaway banner.

---

## S9. Problem 7: The area of a parallelogram (~0.7 min) *[1.81]*

**S9.1: Q: the area of a parallelogram**
- Find the area of the parallelogram with corners (0, 0), (1, 3), (2, 1), (3, 4).
- Pause beat.

*Voiceover (recorded, F18, 14.4 s; cues s1 9.60; gap 4.0 s at 10.37):*

> Problem seven. Find the area of the parallelogram with corners zero, zero; one, three; two, one; and three, four. {s1} Your turn. `<gap 4>`

*Animation, slide S9-1 · Q: the area of a parallelogram*
- On "Problem" (0.00 s) the question card slides in: *The area of a parallelogram*; on "parallelogram" (2.80 s) a small grid (x 0 to 4, y 0 to 5) sets at its right.
- **The device: corners plotted as they are read.** A dot pops at (0, 0) on "zero;" (5.12 s), at (1, 3) on "three;" (6.16 s), at (2, 1) on "one;" (7.40 s), and at (3, 4) on "four." (8.72 s), each with its coordinates; as the last lands, the outline closes through 0, (1, 3), (3, 4), (2, 1).
- s1 (9.60 s): on "Your" (9.60 s) the ring sets. **Pause:** from 10.37 s the ring empties over 4.0 s; nothing else moves.

**S9.2: W: two edges, one determinant**
- `(1, 3) + (2, 1) = (3, 4)`: the fourth corner is the sum, so the parallelogram sits on U = (1, 3) and V = (2, 1).
- `det[U V] = 1 · 1 − 3 · 2 = −5`. **Area 5.**
- The minus sign: going from U to V turns clockwise (through 45°).
- **Takeaway:** *A parallelogram's area is the absolute value of the determinant of its two edges.*

*Voiceover (recorded, F19, 29.3 s; cues s1 2.00 · s2 10.72 · s3 16.24 · s4 19.60 · s5 24.08):*

> Here are the four corners. {s1} The fourth corner is the sum of two others, so the parallelogram sits on U, one, three, and V, two, one. {s2} Their determinant is one times one, minus three times two: minus five. {s3} The area is its absolute value: five. {s4} The minus sign just says that going from U to V turns clockwise. {s5} A parallelogram's area is the absolute value of the determinant of its two edges.

*Animation, slide S9-2 · W: two edges, one determinant*
- On "corners." (0.96 s) the four corners from the question pulse once on their grid at the right. s1 (2.00 s): on "sum" (3.28 s) the cell sum `(1, 3) + (2, 1) = (3, 4)` writes with a ✓; on "U," (6.72 s) the edge from 0 to (1, 3) becomes the blue arrow U, and on "V," (8.80 s) the edge to (2, 1) becomes V; the toolkit's parallelogram row glows.
- s2 (10.72 s): on "determinant" (10.88 s) `\det[U\ V] = \det\begin{bmatrix}1 & 2\\ 3 & 1\end{bmatrix}`, columns U and V; `1\cdot1` on "one" (11.92 s), `- 3\cdot2` on "minus" (13.20 s), and `= -5` on "minus" (15.04 s), as the parallelogram fills red (the Signed Box).
- s3 (16.24 s): on "absolute" (17.28 s) bars close round −5; on "five." (18.72 s) the minus drops out and the green answer box reads `\text{area} = 5`.
- **The device: a turning sweep that explains the sign.** s4 (19.60 s): on "going" (21.20 s) a teal sector sweeps from U's direction to V's, clockwise, through 45° (`Create` of an `AnnularSector` with a negative angle, 1.4 s), its arrowhead landing on "clockwise." (22.96 s), and the red fill pulses once. s5 (24.08 s): on "A" (24.08 s) the takeaway banner.

---

## S10. Problem 8: Height above a line (~0.9 min) *[1.83]*

**S10.1: Q: height above a line**
- V₁ ≠ 0; V and W lie on the same side of the line through 0 and V₁, and s is the distance to that line.
- Use a sketch to illustrate (a) `s(cV) = c s(V)` for c ≥ 0, and (b) `s(V + W) = s(V) + s(W)`. Pause beat.

*Voiceover (recorded, F20, 18.9 s; cues s1 14.24; gap 4.0 s at 14.92):*

> Problem eight. For points on one side of a line through the origin, let s be the distance to that line. Draw a sketch to illustrate why scaling a point scales its distance, and why distances add. {s1} Try it. `<gap 4>`

*Animation, slide S10-1 · Q: height above a line*
- On "Problem" (0.00 s) the question card slides in: *Height above a line*.
- **The device: a line through 0 with one side tinted, and drop lines measuring height.** On "line" (2.96 s) the line through 0 and V₁ grows both ways (`GrowFromCenter`), V₁ marked; on "origin," (3.76 s) the half-plane on one side tints faintly, *this side*. On "s" (5.12 s) a point V appears on that side, and on "distance" (5.76 s) a dashed teal perpendicular drops from it to the line, labelled s(V); a point W gets its own on "line." (6.64 s).
- On "scaling" (9.44 s) (a) `s(cV) = c\,s(V)`, `c \ge 0` writes; on "add." (13.20 s) (b) `s(V + W) = s(V) + s(W)`.
- s1 (14.24 s): on "Try" (14.24 s) the ring sets. **Pause:** from 14.92 s the ring empties over 4.0 s; nothing else moves.

**S10.2: W: similar triangles, stacked heights**
- (a) 0, V and cV lie on one line. The perpendiculars from V and cV make two similar right triangles, so the height grows by the factor c ✓.
- (b) Put a copy of W at V's tip. It climbs another s(W) above the line, on top of s(V) ✓.
- Counting distances below the line as negative, s is linear everywhere.
- **Takeaway:** *Height above a line is linear, which is why area, and then volume, is linear in each edge.*

*Voiceover (recorded, F21, 36.6 s; cues s1 2.40 · s2 10.72 · s3 15.76 · s4 19.76 · s5 25.36 · s6 30.56):*

> Here's the line, drawn twice. {s1} Scaling first. Zero, V and c V are on one line. Drop perpendiculars from V and c V. {s2} They make two similar right triangles, so the height grows by the factor c. {s3} Now adding. Put a copy of W at the tip of V. {s4} It climbs another s of W above the line, on top of the s of V you already had. {s5} And if you count distances below the line as negative, s is linear everywhere. {s6} Height above a line is linear, which is why area, and then volume, is linear in each edge.

*Animation, slide S10-2 · W: similar triangles, stacked heights*
- On "drawn" (1.12 s) two panels set, (a) at the left and (b) at the right, each with the line through 0 and V₁ (*for example*: the line at 10°, V and W above it); the toolkit's height row glows. s1 (2.40 s): in panel (a), 0 on "Zero," (3.92 s), V on "V" (4.88 s), and on "c" (5.60 s) the ray from 0 through V draws dashed. On "Drop" (7.68 s) the perpendicular from V drops (teal, with a right-angle mark), labelled s(V).
- **`ValueTracker`, the video's only one.** s2 (10.72 s): c becomes a tracker; cV, its perpendicular and foot, its right-angle mark, the shaded right triangle 0, foot, cV, and two readouts, `c` and `s(cV) \div s(V)` (live `DecimalNumber`s), are rebuilt every frame (`always_redraw`). On "similar" (11.44 s) c eases from 1 to 2 over 1.6 s: the big triangle grows out of the small one with the same angles, and the two readouts stay equal. On "grows" (13.76 s) c runs on to 2.5 and back to 2 (0.9 s); on "c." (14.80 s) a ✓ by (a).
- s3 (15.76 s): panel (b): W stands from 0 with its own drop, s(W). On "copy" (17.28 s) a dashed copy of W glides from 0 until it starts at V's tip, ending at V + W on "V." (19.04 s).
- s4 (19.76 s): on "climbs" (19.96 s) a dashed line through V, parallel to the base, draws; the perpendicular from V + W drops in two colours: the part above the dashed line (light teal) labelled s(W) on "W" (21.20 s), the part below (teal) labelled s(V) on "V" (23.80 s); a ✓ by `s(V+W) = s(V) + s(W)` on "had." (24.64 s).
- s5 (25.36 s): on "below" (26.64 s) the far side of the line tints faintly red and a point there gets a red drop, `s < 0`; on "everywhere." (29.52 s) the caption *signed: s is linear everywhere*. s6 (30.56 s): on "Height" (30.56 s) the takeaway banner.

---

## S11. Toolkit: matrices (~0.5 min) *[§1.8]*

**S11.1: Toolkit: matrices**
- A linear function F from ℝⁿ to ℝᵏ is decided by where it sends the unit vectors: `F(V) = v₁M₁ + … + vₙMₙ`, with `Mⱼ = F(Eⱼ)`.
- Those images are the columns of a matrix M, and `F(V) = MV`: entry i of MV is row i of M dotted with V. Products: `(NM)ᵢⱼ` is row i of N dotted with column j of M.
- **The square-matrix fact:** for a square M, MV = 0 only for V = 0 ⇔ every W is some MU.
- det M ≠ 0 ⇔ M's columns are independent.

*Voiceover (recorded, F22, 31.0 s; cues s1 2.56 · s2 6.88 · s3 13.92 · s4 17.60 · s5 25.68 · s6 29.44):*

> This set is about matrices. {s1} A linear function is decided by where it sends the unit vectors. {s2} Those images are a matrix's columns, and multiplying a matrix by a vector dots each row with the vector. {s3} Multiplying two matrices dots rows with columns. {s4} For a square matrix, sending only zero to zero is the same as reaching every vector: call that the square-matrix fact. {s5} And a nonzero determinant means independent columns. {s6} One more card for the corner.

*Animation, slide S11-1 · Toolkit: matrices*
- On "matrices." (1.28 s) the signed-volume card leaves the corner and a fresh slate card sets: *Matrices*. **The device: the images of the unit vectors stand up as the columns of a matrix.**
- s1 (2.56 s): on "function" (3.12 s) the Linear Machine (a lilac box with an input slot and an output chute; a named callback from here on) sets at the card's right. On "unit" (5.52 s) E₁ and then E₂ drop into its slot and come out of the chute as two blue column chips, M₁ = F(E₁) and M₂ = F(E₂) (*n = 2, for example*); row 1 writes, `F(V) = v_1M_1 + \dots + v_nM_n`, `M_j = F(E_j)`.
- s2 (6.88 s): on "columns," (8.56 s) the two chips stand side by side inside brackets, `M = [\,M_1\ \cdots\ M_n\,]`, and row 2 writes, `F(V) = MV`. On "dots" (11.68 s) a lilac band lights row 1 of M and on "row" (12.40 s) row 2, as the entries of MV fill: *entry i = row i of M · V*. s3 (13.92 s): on "dots" (15.60 s) row 3, `(NM)_{ij} = \text{row } i \text{ of } N \cdot \text{column } j \text{ of } M`.
- s4 (17.60 s): on "square" (17.84 s) row 4 (amber), `MV = 0 \text{ only for } V = 0 \;\Leftrightarrow\; \text{every } W \text{ is some } MU`; on "fact." (24.88 s) a tag, *the square-matrix fact*, clips onto it. s5 (25.68 s): on "nonzero" (26.00 s) row 5 (gold), `\det M \ne 0 \;\Leftrightarrow\; \text{columns independent}`.
- s6 (29.44 s): on "corner." (30.40 s) the card shrinks into the top-right corner, where it stays for problems 9–13.

---

## S12. Problem 9: Four products (~1.0 min) *[1.85]*

**S12.1: Q: four products**
- X = (1, 3) and Y = (−3, 1) as columns; `A = [0 1; −1 0]`, `B = [b₁₁ b₁₂; b₂₁ b₂₂]`.
- Evaluate (a) AX (b) X · Y (c) Y · (AX) (d) Eᵢ · BEⱼ, for i, j = 1, 2. Pause beat.

*Voiceover (recorded, F23, 17.7 s; cues s1 12.88; gap 4.0 s at 13.71):*

> Problem nine. Here are two vectors and two matrices. Work out A X, X dot Y, Y dot A X, and E i dot B E j. {s1} Your turn. `<gap 4>`

*Animation, slide S12-1 · Q: four products*
- On "Problem" (0.00 s) the question card slides in: *Four products*. On "vectors" (2.16 s) `X = \begin{bmatrix}1\\3\end{bmatrix}` and `Y = \begin{bmatrix}-3\\1\end{bmatrix}` set; on "matrices." (3.28 s) `A = \begin{bmatrix}0&1\\-1&0\end{bmatrix}` and `B = \begin{bmatrix}b_{11}&b_{12}\\b_{21}&b_{22}\end{bmatrix}`.
- **The device: four empty answer slots, opened as they are named.** Each slot is a dashed green outline with a grey question mark: (a) `AX` on "A" (5.36 s), (b) `X\cdot Y` on "X" (6.40 s), (c) `Y\cdot(AX)` on "Y" (7.84 s), (d) `E_i\cdot BE_j` on "E" (10.24 s).
- s1 (12.88 s): on "Your" (12.88 s) the ring sets. **Pause:** from 13.71 s the ring empties over 4.0 s; nothing else moves.

**S12.2: W: rows dotted with columns**
- (a) `AX = (0 · 1 + 1 · 3, −1 · 1 + 0 · 3)` = **(3, −1)**. (b) `X · Y = −3 + 3` = **0**. (c) `Y · AX = (−3)(3) + (1)(−1) = −9 − 1` = **−10**.
- (d) BEⱼ is column j of B; dotting with Eᵢ picks its i-th entry: **bᵢⱼ**.
- Why −10: A turns X a quarter turn clockwise and Y is X turned counterclockwise, so Y and AX point in opposite directions: `Y · AX = −‖X‖² = −10`.
- **Takeaway:** *Eᵢ · BEⱼ reads off the entry in row i, column j.*

*Voiceover (recorded, F24, 39.7 s; cues s1 3.36 · s2 8.40 · s3 12.64 · s4 17.52 · s5 25.84 · s6 34.48):*

> Here are X, Y, A and B. {s1} A X dots each row of A with X: three, minus one. {s2} X dot Y is minus three plus three: zero. {s3} Y dot A X is minus nine minus one: minus ten. {s4} And B times E j is the j-th column, so dotting with E i reads off the entry in row i, column j. {s5} Minus ten makes sense: A turns X a quarter turn one way, and Y is X turned the other way, so they point in opposite directions. {s6} E i dot B E j reads off the entry in row i, column j.

*Animation, slide S12-2 · W: rows dotted with columns*
- The four slots from the question sit at the left under the strip. On "A" (1.84 s) a grid panel sets at the right (x and y from −4 to 4), with X = (1, 3) as a blue arrow and one unit square tinted to show which way the grid faces (*presentation*); the toolkit's MV row glows. s1 (3.36 s): on "row" (4.64 s) A's first row (0, 1) lifts, turns upright and lies beside X, `0\cdot1 + 1\cdot3`, giving 3 on "three," (6.48 s); on "minus" (7.12 s) the second row (−1, 0) does the same, `-1\cdot1 + 0\cdot3 = -1`; slot (a) fills green, `(3, -1)`.
- s2 (8.40 s): on "minus" (9.76 s) `X\cdot Y = -3 + 3`, and slot (b) fills `0` on "zero." (11.60 s). s3 (12.64 s): on "minus" (14.40 s) `Y\cdot AX = (-3)(3) + (1)(-1) = -9 - 1`, and slot (c) fills `-10` on "ten." (16.72 s).
- s4 (17.52 s): on "B" (17.84 s) B enlarges; on "j-th" (19.68 s) `BE_j` lights B's column j (j = 2, *for example*); on "dotting" (20.96 s) `E_i\cdot` lights row i (i = 1), and the crossing entry b₁₂ glows; slot (d) fills `b_{ij}` on "entry" (23.12 s).
- **`ApplyMatrix`, the video's only one.** s5 (25.84 s): on "turns" (27.84 s) the whole grid panel, X and the tinted square with it, is carried by A: `ApplyMatrix([[0, 1], [-1, 0]], panel, about_point=origin, path_arc=-PI/2)`, 1.4 s, a true quarter turn clockwise; X lands on (3, −1) = AX, its ghost left at (1, 3). On "Y" (30.24 s) Y = (−3, 1) grows, and on "turned" (31.24 s) a dashed counterclockwise arc runs from X's ghost round to Y. On "opposite" (32.96 s) AX and Y lie on one line through 0, pointing apart: `Y\cdot AX = -\|X\|^2 = -10` ✓. s6 (34.48 s): on "E" (34.48 s) the takeaway banner.

---

## S13. Problem 10: Combinations of columns are linear (~0.6 min) *[1.87]*

**S13.1: Q: combinations of columns are linear**
- M₁, …, Mₙ are fixed vectors in ℝᵏ. Show that `F(V) = v₁M₁ + v₂M₂ + … + vₙMₙ` is linear.
- Pause beat.

*Voiceover (recorded, F25, 13.4 s; cues s1 8.72; gap 4.0 s at 9.40):*

> Problem ten. Show that taking a combination of fixed vectors, with V's entries as the coefficients, is a linear function. {s1} Try it. `<gap 4>`

*Animation, slide S13-1 · Q: combinations of columns are linear*
- On "Problem" (0.00 s) the question card slides in: *Combinations of columns are linear*. On "combination" (2.56 s) `F(V) = v_1M_1 + v_2M_2 + \dots + v_nM_n` writes, *M₁, …, Mₙ fixed in ℝᵏ*.
- **The device: V's entries slotting in as weights on the Linear Machine's side.** On "fixed" (3.36 s) the Linear Machine (callback to S11.1) sets with three blue column chips M₁, M₂, M₃ hanging on its side (*n = 3, for example*); on "entries" (5.12 s) V's cells v₁, v₂, v₃ slide in front of them as amber weights. On "linear" (7.28 s) a tag, *linear?*, hangs on the machine.
- s1 (8.72 s): on "Try" (8.72 s) the ring sets. **Pause:** from 9.40 s the ring empties over 4.0 s; nothing else moves.

**S13.2: W: factor out, split and regroup**
- Scaling: `F(cV) = (cv₁)M₁ + … + (cvₙ)Mₙ = cF(V)` ✓.
- Adding: `F(V + W) = (v₁ + w₁)M₁ + … + (vₙ + wₙ)Mₙ = F(V) + F(W)` ✓.
- So F is linear, and `F(V) = MV` with the Mⱼ as the columns of M.
- **Takeaway:** *Every matrix gives a linear function, and every linear function is a matrix.*

*Voiceover (recorded, F26, 23.4 s; cues s1 1.84 · s2 5.60 · s3 8.60 · s4 12.56 · s5 18.48):*

> Here are the two tests. {s1} Scale V, and the factor comes out of every term. {s2} Add two vectors, and split each coefficient, {s3} then regroup: F of V plus F of W. {s4} So it's linear, and it's just M times V, with the fixed vectors as the columns of M. {s5} Every matrix gives a linear function, and every linear function is a matrix.

*Animation, slide S13-2 · W: factor out, split and regroup*
- On "tests." (0.80 s) two empty test pills, *scale* and *add*, set beside the machine (callback) at the right; the toolkit's columns row glows.
- **The device: scale factors gathered to the front, coefficients split onto two shelves.** s1 (1.84 s): on "V," (2.32 s) `F(cV) = (cv_1)M_1 + (cv_2)M_2 + \dots + (cv_n)M_n`, every c amber; on "comes" (3.60 s) the c's lift out of their terms and converge into one c in front, `= c\,F(V)`, and the *scale* pill ticks green on "term." (4.56 s).
- s2 (5.60 s): on "Add" (5.60 s) `F(V+W) = (v_1+w_1)M_1 + \dots + (v_n+w_n)M_n`; on "split" (6.96 s) each coefficient splits, its v part rising to an upper shelf and its w part sinking to a lower one, each taking a copy of its M_j. s3 (8.60 s): on "regroup:" (8.80 s) the shelves close up into `v_1M_1 + \dots + v_nM_n` and `w_1M_1 + \dots + w_nM_n`; braces label them F(V) on "F" (9.92 s) and F(W) on "F" (11.20 s), and the *add* pill ticks green.
- s4 (12.56 s): on "M" (14.24 s) the machine's front opens and inside is the bracketed matrix `M = [\,M_1\ M_2\ \cdots\ M_n\,]`, with `F(V) = MV`; on "columns" (16.96 s) its columns flash in turn. s5 (18.48 s): on "Every" (18.48 s) the takeaway banner.

---

## S14. Problem 11: Bilinear functions as X · AY (~0.7 min) *[1.89]*

**S14.1: Q: bilinear functions as X · AY**
- X, Y in ℝ². Find a matrix A for each, so that the formula is X · (AY): (a) `x₁y₁ + 2x₂y₂` (b) `x₁y₂ − x₂y₁` (c) `x₁(y₁ + 3y₂) + x₂(y₁ − y₂)`.
- Pause beat.

*Voiceover (recorded, F27, 12.0 s; cues s1 7.28; gap 4.0 s at 8.05):*

> Problem eleven. Write each of these three as X, dotted with some matrix times Y. {s1} Your turn. `<gap 4>`

*Animation, slide S14-1 · Q: bilinear functions as X · AY*
- On "Problem" (0.00 s) the question card slides in: *Bilinear functions as X · AY*. On "three" (2.72 s) the three formulas (a), (b), (c) write.
- **The device: an empty 2 × 2 grid waiting beside each formula.** On "X," (3.60 s) each line extends with `= X\cdot(\quad Y)`; on "matrix" (5.12 s) an empty bracketed 2 × 2 grid with dashed cells drops into each gap (`LaggedStart`).
- s1 (7.28 s): on "Your" (7.28 s) the ring sets. **Pause:** from 8.05 s the ring empties over 4.0 s; nothing else moves.

**S14.2: W: read the coefficients into a grid**
- `X · (AY) = x₁(a₁₁y₁ + a₁₂y₂) + x₂(a₂₁y₁ + a₂₂y₂)`: the coefficient of xᵢyⱼ is exactly aᵢⱼ, so the coefficient grid is the matrix.
- (a) **[1 0; 0 2]** (b) **[0 1; −1 0]**, which is det[X Y] (c) **[1 3; 1 −1]**.
- **Takeaway:** *Every bilinear function of two plane vectors is X · AY, and A holds its coefficients.*

*Voiceover (recorded, F28, 31.9 s; cues s1 3.04 · s2 11.60 · s3 14.96 · s4 20.96 · s5 24.96):*

> Multiply out X dot A Y. {s1} The coefficient of x i times y j is exactly the entry a i j, so the coefficient grid is the matrix. {s2} a gives one, zero, zero, two. {s3} b gives zero, one, minus one, zero. That's det of X, Y. {s4} And c gives one, three, one, minus one. {s5} Every bilinear function of two plane vectors is X dot A Y, and A holds its coefficients.

*Animation, slide S14-2 · W: read the coefficients into a grid*
- On "Multiply" (0.00 s) `X\cdot(AY) = x_1(a_{11}y_1 + a_{12}y_2) + x_2(a_{21}y_1 + a_{22}y_2)` writes, and on "Y." (2.00 s) it expands to `a_{11}x_1y_1 + a_{12}x_1y_2 + a_{21}x_2y_1 + a_{22}x_2y_2`.
- **The device: the coefficient grid, filled by terms flying to their cells.** s1 (3.04 s): on "coefficient" (3.20 s) an empty lilac 2 × 2 grid sets, its rows labelled x₁, x₂ and its columns y₁, y₂; on "entry" (7.16 s) each a_{ij} flies out of its term into row i, column j (`TransformFromCopy`, `LaggedStart`); on "matrix." (10.40 s) brackets close round the grid: it is A. The toolkit's matrix row glows.
- s2 (11.60 s): (a), `x_1y_1 + 2x_2y_2`: the grid empties and refills in reading order as the voice reads, 1 on "one," (12.40 s), 0 on "zero," (13.08 s), 0 on "zero," (13.60 s), 2 on "two." (14.16 s), and a green copy `\begin{bmatrix}1&0\\0&2\end{bmatrix}` sets beside (a). s3 (14.96 s): (b): 0 on "zero," (15.92 s), 1 on "one," (16.60 s), −1 on "minus" (17.20 s), 0 on "zero." (18.04 s); green `\begin{bmatrix}0&1\\-1&0\end{bmatrix}`, and on "det" (19.20 s) a grey tag, `= \det[X\ Y]`.
- s4 (20.96 s): (c), first rewritten `x_1y_1 + 3x_1y_2 + x_2y_1 - x_2y_2`: 1 on "one," (22.08 s), 3 on "three," (22.72 s), 1 on "one," (23.24 s), −1 on "minus" (23.76 s); green `\begin{bmatrix}1&3\\1&-1\end{bmatrix}`. s5 (24.96 s): on "Every" (24.96 s) the takeaway banner.

---

## S15. Problem 12: Why matrices multiply that way (~0.9 min) *[1.91]*

**S15.1: Q: why matrices multiply that way**
- N is m × k, M is k × n, X is in ℝⁿ. Show `N(MX) = (NM)X`, where the i, j entry of NM is `nᵢ₁m₁ⱼ + … + nᵢₖmₖⱼ`: row i of N dotted with column j of M.
- Pause beat.

*Voiceover (recorded, F29, 17.2 s; cues s1 12.56; gap 4.0 s at 13.17):*

> Problem twelve. Show that multiplying by M and then by N is the same as multiplying once by the product N M, with the product defined by dotting rows with columns. {s1} Try it. `<gap 4>`

*Animation, slide S15-1 · Q: why matrices multiply that way*
- On "Problem" (0.00 s) the question card slides in: *Why matrices multiply that way*, with `N:\ m\times k`, `M:\ k\times n`, `X \in \mathbb{R}^n`.
- **The device: shape blocks in the crossing layout.** On "M" (3.20 s) a lilac k × n block sets high on the card's right; on "N" (4.48 s) an m × k block sets below-left of it, so N's width and M's height, both k, face the same corner; on "product" (7.28 s) an m × n block, NM, fills the corner where they meet, and on "M," (8.24 s) the claim `N(MX) = (NM)X` writes.
- On "dotting" (10.56 s) the rule `(NM)_{ij} = n_{i1}m_{1j} + \dots + n_{ik}m_{kj}` writes, and on "rows" (10.96 s) a thin strip across row i of N and a thin strip down column j of M light together, meeting at entry (i, j) of NM.
- s1 (12.56 s): on "Try" (12.56 s) the ring sets. **Pause:** from 13.17 s the ring empties over 4.0 s; nothing else moves.

**S15.2: W: it comes down to one column**
- `MX = x₁(col₁ M) + … + xₙ(colₙ M)`. N is linear, so `N(MX) = x₁ N(col₁ M) + … + xₙ N(colₙ M)`.
- `(NM)X = x₁ col₁(NM) + … + xₙ colₙ(NM)`. So it all comes down to **colⱼ(NM) = N(colⱼ M)**.
- Entry i of N(colⱼ M) is row i of N dotted with column j of M: `nᵢ₁m₁ⱼ + … + nᵢₖmₖⱼ = (NM)ᵢⱼ` ✓.
- **Takeaway:** *Matrix multiplication is defined so that it composes linear functions: first M, then N.*

*Voiceover (recorded, F30, 39.4 s; cues s1 5.76 · s2 11.28 · s3 16.88 · s4 21.68 · s5 28.72 · s6 33.12):*

> Two routes: first M, then N, or N M all at once. {s1} M X is a combination of M's columns, with X's entries as the coefficients. {s2} N is linear, so N of that is the same combination of N times each column. {s3} And N M times X is the same combination of N M's columns. {s4} So it all comes down to one fact: column j of N M is N times column j of M. {s5} Entry by entry, that's exactly the rows-times-columns rule. {s6} Matrix multiplication is defined so that it composes linear functions: first M, then N.

*Animation, slide S15-2 · W: it comes down to one column*
- **The device: a route map with two roads from X to one destination.** On "routes:" (0.32 s) X sets at the left of a map and a destination dot at its right; the upper road passes through a Linear Machine M on "M," (1.68 s) and then through N on "N," (2.56 s) (callbacks to S11.1); on "once." (4.64 s) the lower road passes through one machine, NM. The toolkit's product row glows.
- s1 (5.76 s): on "combination" (6.64 s) the working writes, `MX = x_1\,\mathrm{col}_1 M + \dots + x_n\,\mathrm{col}_n M`, and on the map X splits into its entries, amber weights riding on M's column chips out of M on "coefficients." (9.92 s).
- s2 (11.28 s): on "linear," (11.84 s) `N(MX) = x_1\,N(\mathrm{col}_1 M) + \dots + x_n\,N(\mathrm{col}_n M)`, and on "each" (15.76 s) the column chips pass through N one by one (`LaggedStart`). s3 (16.88 s): on "M" (17.44 s) `(NM)X = x_1\,\mathrm{col}_1(NM) + \dots + x_n\,\mathrm{col}_n(NM)`, and the lower road's chips leave NM on "columns." (20.64 s).
- s4 (21.68 s): on "fact:" (23.12 s) the j-th terms of the two lines light, and an amber box closes round `\mathrm{col}_j(NM) = N(\mathrm{col}_j M)`; the two roads' end points merge at the destination. s5 (28.72 s): on "Entry" (28.72 s) `\big(N\,\mathrm{col}_j M\big)_i = n_{i1}m_{1j} + \dots + n_{ik}m_{kj} = (NM)_{ij}`, ✓ on "rule." (32.24 s). s6 (33.12 s): on "Matrix" (33.12 s) the takeaway banner.

---

## S16. Problem 13: det(AB) when det A = 0 (~1.0 min) *[1.93]*

**S16.1: Q: det(AB) when det A = 0**
- A and B are n × n, and det A = 0. Show (a) there is a W with AV ≠ W for every V; (b) there is a W with ABU ≠ W for every U; (c) det(AB) = 0.
- So `det(AB) = det(A) det(B)` holds when det A = 0 too. Pause beat.

*Voiceover (recorded, F31, 19.1 s; cues s1 14.48; gap 4.0 s at 15.15):*

> Problem thirteen. A and B are square, and A has determinant zero. Show that A misses some vector entirely, that A B misses it too, and so A B has determinant zero. {s1} Your turn. `<gap 4>`

*Animation, slide S16-1 · Q: det(AB) when det A = 0*
- On "Problem" (0.00 s) the question card slides in: *det(AB) when det A = 0*. On "square," (2.88 s) `A, B:\ n\times n`; on "zero." (5.20 s) `\det A = 0`.
- **The device: three claims chained by ⇒ links.** On "misses" (7.12 s) (a), *some W is never AV*; on "misses" (10.08 s) (b), *that W is never ABU*, with a ⇒ link drawing from (a) to it; on "zero." (13.36 s) (c), `\det(AB) = 0`, and a second ⇒ link. A grey note under them: *so det(AB) = det A det B here too*.
- s1 (14.48 s): on "Your" (14.48 s) the ring sets. **Pause:** from 15.15 s the ring empties over 4.0 s; nothing else moves.

**S16.2: W: (a) and (b), A flattens**
- det A = 0, so A's columns are dependent: `c₁A₁ + … + cₙAₙ = 0` with c ≠ 0, which says `Ac = 0`.
- Something other than 0 goes to 0, so by the square-matrix fact some W is never AV ✓. A flattens space.
- `ABU = A(BU)`: A of anything misses W, so AB misses it too ✓.

*Voiceover (recorded, F32, 24.7 s; cues s1 2.80 · s2 11.12 · s3 19.60):*

> Start from det A equals zero. {s1} A zero determinant means dependent columns, and a dependence among the columns is a nonzero vector that A sends to zero. {s2} By the square-matrix fact, that means A can't reach every vector: some W is missed. A flattens space. {s3} And A B U is A applied to something, so it misses that W too.

*Animation, slide S16-2 · W: (a) and (b), A flattens*
- On "det" (0.68 s) `\det A = 0` writes, with an example beside it, `A = \begin{bmatrix}2&1\\2&1\end{bmatrix}` (*for example*); two small grid panels set at the right, *inputs V* and *outputs AV*.
- s1 (2.80 s): on "dependent" (4.40 s) A's columns (2, 2) and (1, 1) grow in the output panel, on one line; on "dependence" (6.16 s) `1\cdot A_1 - 2\cdot A_2 = 0`, that is `A\begin{bmatrix}1\\-2\end{bmatrix} = 0`. On "nonzero" (8.00 s) the input (1, −2) appears in the input panel, and on "sends" (9.68 s) a copy of it flies to the output panel's origin and shrinks into the 0 dot.
- **The device: a spray of inputs that all land on one line.** s2 (11.12 s): on "fact," (12.24 s) the toolkit's square-matrix row glows. On "reach" (14.08 s) 24 input dots scattered over the input panel each fly to their image AV (`LaggedStart` of `TransformFromCopy`, 1.4 s), and every one lands on the line y = x, which turns red. On "W" (16.24 s) an amber W = (−1, 1) sets off the line inside a dashed ring, and (a) gets its ✓ on "missed." (16.72 s). On "flattens" (18.08 s) the caption *A flattens the plane onto a line* (*n = 2*).
- s3 (19.60 s): on "B" (20.08 s) `ABU = A(BU)` writes; on "applied" (21.44 s) one input U hops first to BU inside the input panel (grey), then flies through A and lands on the red line; (b) gets its ✓ on "too." (24.24 s).

**S16.3: W: (c), so det(AB) = 0**
- AB misses a vector, so by the square-matrix fact again, ABV = 0 for some V ≠ 0.
- So AB's columns are dependent, and `det(AB) = 0 = det(A) det(B)`.
- **Takeaway:** *A matrix that flattens space can't be unflattened by anything done before it.*

*Voiceover (recorded, F33, 19.0 s; cues s1 2.48 · s2 7.92 · s3 9.68 · s4 14.00):*

> So A B misses a vector. {s1} By the square-matrix fact again, it must send some nonzero vector to zero. {s2} So its columns are dependent, {s3} and its determinant is zero, which is zero times det B. {s4} A matrix that flattens space can't be unflattened by anything done before it.

*Animation, slide S16-3 · W: (c), so det(AB) = 0*
- On "misses" (1.04 s) the line *AB misses W* ✓ carries over from S16.2, with the example `B = \begin{bmatrix}1&1\\0&1\end{bmatrix}` (*for example*) and `AB = \begin{bmatrix}2&3\\2&3\end{bmatrix}` beside it.
- **The device: the square-matrix fact run backwards.** s1 (2.48 s): on "fact" (3.64 s) the fact's two sides set as two plates joined by a ⇔, *only 0 goes to 0* and *reaches every W*. On "again," (3.96 s) a red ✗ lands on *reaches every W*, and an amber dot runs along the ⇔ from right to left (`MoveAlongPath`), carrying the ✗ to *only 0 goes to 0*. On "nonzero" (5.76 s) `ABV = 0` with `V \ne 0`; *for example* `AB\begin{bmatrix}3\\-2\end{bmatrix} = 0`.
- s2 (7.92 s): on "dependent," (8.80 s) `3\cdot\begin{bmatrix}2\\2\end{bmatrix} - 2\cdot\begin{bmatrix}3\\3\end{bmatrix} = 0`: AB's columns are dependent. s3 (9.68 s): on "determinant" (10.00 s) the green answer box `\det(AB) = 0`, extended on "zero" (12.00 s) to `= 0\cdot\det B = \det A\,\det B`.
- **A filmstrip of grids.** s4 (14.00 s): on "flattens" (14.88 s) three small frames set at the right: a square grid, the slanted grid after B, the red line after A. On "unflattened" (16.56 s) a dashed arrow tries to run back from the line and gets a red ✗; on "before" (18.24 s) the B frame lights, *whatever B does first*. The takeaway banner sets on "A" (14.00 s).

---

## S17. Toolkit: lines, planes and the cross product (~0.6 min) *[§1.9]*

**S17.1: Toolkit: lines, planes and the cross product**
- A plane through U with normal N: `N · (X − U) = 0`. Or as combinations: `X = U + sV₁ + tV₂`.
- The cross product is defined by `det[U V W] = U · (V × W)` for every U; `V × W = (v₂w₃ − v₃w₂, v₃w₁ − v₁w₃, v₁w₂ − v₂w₁)`, perpendicular to V and W, and `W × V = −V × W`.
- `det[U V W] = u₁(v₂w₃ − v₃w₂) − u₂(v₁w₃ − v₃w₁) + u₃(v₁w₂ − v₂w₁)`, expanded along the first column.
- Flux: fluid with velocity U crosses the parallelogram on V, W at the rate `U · (V × W)`.

*Voiceover (recorded, F34, 33.8 s; cues s1 3.60 · s2 9.84 · s3 17.60 · s4 22.96 · s5 26.80 · s6 31.76):*

> The last set is geometry in three dimensions. {s1} A plane is a point and a normal vector, or a point plus combinations of two directions. {s2} The cross product is defined by the determinant: it's the vector you dot with U to get det of U, V, W. {s3} Here's its formula. It's perpendicular to both, and it flips sign when you swap them. {s4} The three by three determinant expands along its first column. {s5} And U dot V cross W is the flow of a fluid through a parallelogram. {s6} The last card for the corner.

*Animation, slide S17-1 · Toolkit: lines, planes and the cross product*
- On "dimensions." (2.40 s) the matrices card leaves the corner and a fresh slate card sets: *Lines, planes and the cross product*, with an oblique sketch of three axes at its right (*illustration*). **The device: one 3-D sketch that collects each row's picture.**
- s1 (3.60 s): on "normal" (5.28 s) row 1, `N\cdot(X - U) = 0`, and in the sketch a plane patch through a point U with a teal normal N standing on it; on "combinations" (7.52 s) `X = U + sV_1 + tV_2`, and two direction arrows from U lie down in the patch.
- s2 (9.84 s): on "determinant:" (11.64 s) row 2, `\det[U\ V\ W] = U\cdot(V\times W)` *for every U*. s3 (17.60 s): on "formula." (18.00 s) row 3, `V\times W = (v_2w_3 - v_3w_2,\ v_3w_1 - v_1w_3,\ v_1w_2 - v_2w_1)`; on "perpendicular" (19.20 s) the sketch's two arrows become V and W, and V × W rises from their corner with right-angle marks to both; on "swap" (22.00 s) a red dashed copy points the other way, `W\times V = -V\times W`.
- s4 (22.96 s): on "expands" (24.48 s) row 4 (gold), `\det[U\ V\ W] = u_1(v_2w_3 - v_3w_2) - u_2(v_1w_3 - v_3w_1) + u_3(v_1w_2 - v_2w_1)`.
- s5 (26.80 s): on "flow" (29.40 s) row 5 (blue), `\text{flux} = U\cdot(V\times W)`, and in the sketch three short blue arrows pass through the parallelogram on V, W. s6 (31.76 s): on "corner." (33.04 s) the card shrinks into the top-right corner, where it stays for problems 14–20.

---

## S18. Problem 14: Three planes (~0.8 min) *[1.95]*

**S18.1: Q: three planes**
- Write each plane as `ax + by + cz = d`: (a) through the origin, with normal (1, 0, 0); (b) through (0, 0, 0), (0, 1, 1) and (−3, 0, 0); (c) through (1, 1, 1), parallel to the plane `x − 3y + 5z = 60`.
- Pause beat.

*Voiceover (recorded, F35, 16.8 s; cues s1 12.24; gap 4.0 s at 12.83):*

> Problem fourteen. Find equations for three planes: one through the origin with a given normal, one through three points, and one through a point, parallel to a given plane. {s1} Try it. `<gap 4>`

*Animation, slide S18-1 · Q: three planes*
- On "Problem" (0.00 s) the question card slides in: *Three planes*.
- **The device: a blank equation template.** On "equations" (2.20 s) the template `\square\,x + \square\,y + \square\,z = \square` sets at the top of the card, four dashed blanks.
- On "origin" (5.04 s) (a), *through the origin, normal (1, 0, 0)*; on "points," (7.92 s) (b), *through (0, 0, 0), (0, 1, 1), (−3, 0, 0)*; on "parallel" (10.32 s) (c), *through (1, 1, 1), parallel to* `x - 3y + 5z = 60`.
- s1 (12.24 s): on "Try" (12.24 s) the ring sets. **Pause:** from 12.83 s the ring empties over 4.0 s; nothing else moves.

**S18.2: W: one normal, one point**
- (a) `(1, 0, 0) · X = 0`: **x = 0**.
- (b) The normal is perpendicular to (0, 1, 1) and (−3, 0, 0): `N = (0, 1, 1) × (−3, 0, 0) = (0, −3, 3)`. **−3y + 3z = 0**, that is y = z; both points check.
- (c) A parallel plane has the same normal, (1, −3, 5); plug in (1, 1, 1): 1 − 3 + 5 = 3. **x − 3y + 5z = 3**.
- **Takeaway:** *A plane is one normal vector and one point.*

*Voiceover (recorded, F36, 31.4 s; cues s1 3.20 · s2 7.84 · s3 16.48 · s4 20.08 · s5 25.52 · s6 28.48):*

> Each plane needs one normal and one point. {s1} For a, dot with the normal, and the plane is x equals zero. {s2} For b, the normal has to be perpendicular to both points' vectors, so take their cross product: zero, minus three, three. {s3} That gives y equals z, and both points check. {s4} For c, a parallel plane has the same normal, so only the right side changes. {s5} Plug in one, one, one: it's three. {s6} A plane is one normal vector and one point.

*Animation, slide S18-2 · W: one normal, one point*
- The template from the question (callback) sits under the strip; on "normal" (1.28 s) its first three blanks are tagged *normal*, and on "point." (2.40 s) the last, *point*. The toolkit's plane row glows.
- **The device: the normal's entries drop into the blanks, and the point decides the last one.** s1 (3.20 s): on "normal," (4.64 s) the cells (1, 0, 0) fall into the three blanks; on "zero." (6.96 s) the point 0 makes the right side 0, and the green answer `x = 0` sets.
- s2 (7.84 s): on "perpendicular" (9.60 s) the cells (0, 1, 1) and (−3, 0, 0) set side by side; on "cross" (12.88 s) `(0,1,1)\times(-3,0,0) = (1\cdot0 - 1\cdot0,\ 1\cdot(-3) - 0\cdot0,\ 0\cdot0 - 1\cdot(-3))` writes, its entries settling to 0 on "zero," (14.08 s), −3 on "minus" (14.80 s) and 3 on "three." (15.76 s). s3 (16.48 s): on "gives" (16.64 s) they drop into the blanks, `0x - 3y + 3z = 0`, which simplifies on "z," (17.84 s) to the green `y = z`; on "check." (19.28 s) each point gets a ✓ (`-3\cdot1 + 3\cdot1 = 0` and `0 = 0`).
- s4 (20.08 s): on "same" (22.44 s) (1, −3, 5) drops into the blanks; on "right" (24.04 s) the right-hand blank flashes. s5 (25.52 s): on "Plug" (25.52 s) `1 - 3 + 5` writes under it, and on "three." (27.76 s) the blank fills: green `x - 3y + 5z = 3`.
- s6 (28.48 s): on "A" (28.48 s) the takeaway banner.

---

## S19. Problem 15: Points on a line through 0 (~0.6 min) *[1.97]*

**S19.1: Q: points on a line through 0**
- Which are on the line `10x₁ + 5x₂ = 0`? (a) (0, 0) (b) (−1, 2) (c) cX, if X is (d) X + Y, if X and Y are.
- Pause beat.

*Voiceover (recorded, F37, 12.5 s; cues s1 7.76; gap 4.0 s at 8.52):*

> Problem fifteen. Which of these are on the line ten x one plus five x two equals zero? {s1} Your turn. `<gap 4>`

*Animation, slide S19-1 · Q: points on a line through 0*
- On "Problem" (0.00 s) the question card slides in: *Points on a line through 0*.
- **The device: four candidate tokens in a tray beside the line.** On "these" (2.32 s) a tray of four tokens sets: (a) `(0, 0)`, (b) `(-1, 2)`, (c) `cX`, *if X is*, (d) `X + Y`, *if X and Y are*. On "line" (3.04 s) a small grid sets at the card's right; on "zero?" (6.64 s) `10x_1 + 5x_2 = 0` writes and its line draws through 0 in blue.
- s1 (7.76 s): on "Your" (7.76 s) the ring sets. **Pause:** from 8.52 s the ring empties over 4.0 s; nothing else moves.

**S19.2: W: a linear function equal to zero**
- The left side is `(10, 5) · X`, a linear function; the line is where it is 0.
- (a) 0 ✓. (b) −10 + 10 = 0 ✓. (c) `(10, 5) · cX = c · 0 = 0` ✓. (d) `(10, 5) · (X + Y) = 0 + 0 = 0` ✓. **All four.**
- **Takeaway:** *Where a linear function is zero, you can scale and add and stay put.*

*Voiceover (recorded, F38, 24.7 s; cues s1 5.28 · s2 10.72 · s3 14.56 · s4 18.56 · s5 20.40):*

> The left side is ten, five, dotted with X: a linear function. {s1} The origin works, and so does minus one, two: minus ten plus ten. {s2} Scale a point on the line, and the zero scales to zero. {s3} Add two points on the line, and two zeros add to zero. {s4} So all four are on it. {s5} Where a linear function is zero, you can scale and add and stay put.

*Animation, slide S19-2 · W: a linear function equal to zero*
- On "left" (0.28 s) `10x_1 + 5x_2` lights; on "dotted" (2.48 s) it rewrites as `(10, 5)\cdot X`, and on the grid the normal (10, 5) is drawn at 0, short (*drawn shortened*), teal, with a right-angle mark to the line. On "function." (4.32 s) a meter box sets above the grid, `(10, 5)\cdot X = \ \_`; the toolkit's plane row glows.
- **The device: a dot-product meter that every candidate passes under.** s1 (5.28 s): on "origin" (5.64 s) token (a) passes under the meter, which reads 0, gets a ✓, and drops onto the line at 0. On "minus" (7.20 s) token (b) passes under it: the meter shows `-10 + 10` on "minus" (8.88 s) and 0 on "ten." (9.92 s), ✓, and the token drops onto the line at (−1, 2).
- s2 (10.72 s): on "Scale" (10.72 s) a point X on the line (*for example*) slides along it to cX (c = 2, amber); the meter reads `c\cdot 0 = 0` on "zero." (13.60 s), and token (c) gets its ✓. s3 (14.56 s): on "Add" (14.56 s) two points X and Y on the line, and X + Y appears on the line too; the meter reads `0 + 0 = 0` on "zero." (17.68 s), and token (d) gets its ✓.
- s4 (18.56 s): on "all" (18.80 s) the green answer box, *all four*. s5 (20.40 s): on "Where" (20.40 s) the takeaway banner.

---

## S20. Problem 16: Points on a plane through 0 (~0.6 min) *[1.99]*

**S20.1: Q: points on a plane through 0**
- Which are on the plane `20x₁ + 10x₂ − 50x₃ = 0`? (a) (0, 0, 0) (b) (0, 5, 1) (c) (−1, 2, 0) (d) cX, if X is (e) X + Y, if X and Y are.
- Pause beat.

*Voiceover (recorded, F39, 11.5 s; cues s1 6.88; gap 4.0 s at 7.47):*

> Problem sixteen. The same question one dimension up: which of these are on this plane? {s1} Try it. `<gap 4>`

*Animation, slide S20-1 · Q: points on a plane through 0*
- On "Problem" (0.00 s) the question card slides in: *Points on a plane through 0*.
- **The device: problem 15's line lifted one dimension (callback to S19).** On "same" (1.84 s) a miniature of problem 15's line on its grid sets on the card; on "dimension" (3.04 s) it is replaced by an oblique floor with a tilted plane patch through 0 (`ReplacementTransform`, 0.8 s), and on "up:" (3.60 s) the equation `20x_1 + 10x_2 - 50x_3 = 0` writes.
- On "these" (4.80 s) the five candidates list: (a) `(0, 0, 0)`, (b) `(0, 5, 1)`, (c) `(-1, 2, 0)`, (d) `cX`, *if X is*, (e) `X + Y`, *if X and Y are*.
- s1 (6.88 s): on "Try" (6.88 s) the ring sets. **Pause:** from 7.47 s the ring empties over 4.0 s; nothing else moves.

**S20.2: W: check three, reason two**
- The plane: `(20, 10, −50) · X = 0`.
- (a) 0 ✓. (b) 50 − 50 = 0 ✓. (c) −20 + 20 = 0 ✓. (d), (e): the left side is linear again, as in problem 15 ✓. **All five.**
- **Takeaway:** *A plane through the origin is closed under scaling and adding.*

*Voiceover (recorded, F40, 24.5 s; cues s1 6.00 · s2 12.88 · s3 19.36 · s4 20.64):*

> The plane is where twenty, ten, minus fifty dotted with X is zero. {s1} Check the numbers: zero, fifty minus fifty, minus twenty plus twenty. All zero. {s2} And the left side is linear again, so scaling and adding keep you on the plane, just as in problem fifteen. {s3} All five. {s4} A plane through the origin is closed under scaling and adding.

*Animation, slide S20-2 · W: check three, reason two*
- On "twenty," (1.20 s) `(20, 10, -50)\cdot X = 0` writes; the toolkit's plane row glows. **The device: a balance beam that settles level at zero.** On "zero." (5.04 s) a beam on a pivot sets at the right, a pan at each end: positive terms load the left pan, negative terms the right (*presentation*).
- s1 (6.00 s): on "zero," (7.28 s) (a): both pans empty, the beam level, ✓. On "fifty" (8.04 s) (b): `10\cdot5 = 50` drops on the left pan and the beam tips (`Rotate` about the pivot); on "minus" (8.40 s) `-50\cdot1` drops on the right pan and the beam swings back level, ✓. On "minus" (9.60 s) (c): `20\cdot(-1) = -20` drops on the right pan and the beam tips the other way; on "plus" (10.40 s) `10\cdot2 = 20` drops on the left and it settles level, ✓. On "All" (11.60 s) the three ✓ light together.
- s2 (12.88 s): on "linear" (13.84 s) (d) and (e) get their ✓ together, with a grey note, *the left side is linear: as in problem 15*.
- s3 (19.36 s): on "All" (19.36 s) the green answer box, *all five*. s4 (20.64 s): on "A" (20.64 s) the takeaway banner.

---

## S21. Problem 17: A plane from two directions (~0.8 min) *[1.101]*

**S21.1: Q: a plane from two directions**
- U = 0, V₁ = (0, 1, 1), V₂ = (−3, 0, 0). Write in coordinates (a) the line `X(s) = U + sV₁`, (b) the line `X(t) = U + tV₂`, (c) the plane `X(s, t) = U + sV₁ + tV₂`.
- Pause beat.

*Voiceover (recorded, F41, 15.2 s; cues s1 10.40; gap 4.0 s at 11.23):*

> Problem seventeen. Start at the origin, and use these two directions. Write out the two lines, and the plane they span, in coordinates. {s1} Your turn. `<gap 4>`

*Animation, slide S21-1 · Q: a plane from two directions*
- On "Problem" (0.00 s) the question card slides in on the left: *A plane from two directions*, `U = 0`, `V_1 = (0, 1, 1)`, `V_2 = (-3, 0, 0)`. At the right, 3-D axes in a `ThreeDScene` with a fixed camera (φ = 65°, θ = −50°; the card, chrome and ring are fixed-in-frame).
- **The device: two directions grow from the origin.** On "origin," (2.72 s) a dot at 0; V₁ grows on "two" (4.32 s) and V₂ on "directions." (4.56 s).
- On "lines," (6.80 s) (a) `X(s) = U + sV_1` and (b) `X(t) = U + tV_2` write; on "plane" (7.68 s) (c) `X(s,t) = U + sV_1 + tV_2`; on "coordinates." (9.04 s) each line ends `= (\ \ ,\ \ ,\ \ )` with empty slots.
- s1 (10.40 s): on "Your" (10.40 s) the ring sets. **Pause:** from 11.23 s the ring empties over 4.0 s; nothing else moves.

**S21.2: W: multiply and add**
- (a) **(0, s, s)** (b) **(−3t, 0, 0)** (c) **(−3t, s, s)**.
- It is the plane of problem 14 (b): every point has y = z, matching `−3y + 3z = 0`.
- **Takeaway:** *One plane, described two ways: as all combinations, or as the solutions of one equation.*

*Voiceover (recorded, F42, 31.8 s; cues s1 9.60 · s2 12.56 · s3 16.12 · s4 19.68 · s5 25.20):*

> The start is the origin, and the directions are zero, one, one and minus three, zero, zero. Just multiply and add. {s1} The first line is zero, s, s. {s2} The second is minus three t, zero, zero. {s3} And the plane is minus three t, s, s. {s4} It's the same plane as in problem fourteen: every point has y equal to z. {s5} One plane, described two ways: as all combinations, or as the solutions of one equation.

*Animation, slide S21-2 · W: multiply and add*
- The 3-D axes from the question (same fixed camera). On "origin," (0.96 s) 0 pulses; V₁ = (0, 1, 1) relights with its coordinates on "zero," (3.20 s) and V₂ = (−3, 0, 0) on "minus" (5.52 s); on "multiply" (8.08 s) `X(s,t) = 0 + s\,(0,1,1) + t\,(-3,0,0)` writes. The toolkit's plane row glows.
- **The device: a plane ruled out of copies of a line.** s1 (9.60 s): on "line" (10.00 s) the line through 0 along V₁ draws out both ways from 0 (`Create` from its middle); green `(0, s, s)` on "s." (11.92 s). s2 (12.56 s): on "second" (12.64 s) the line along V₂, the x axis, draws; green `(-3t, 0, 0)` on "zero." (15.36 s).
- s3 (16.12 s): on "plane" (16.32 s) copies of the V₁ line are laid along the V₂ line at t = −1, −2/3, …, 1 (`LaggedStart` of `TransformFromCopy`, 1.6 s), ruling a patch that fills translucent blue; green `(-3t, s, s)` on "s." (18.88 s).
- s4 (19.68 s): on "fourteen:" (21.28 s) problem 14's answer, `-3y + 3z = 0`, slides in beside (c) (callback to S18.2); on "y" (23.44 s) the y and z entries of `(-3t, s, s)` light together, equal, with a ✓ on "z." (24.32 s). s5 (25.20 s): on "One" (25.20 s) the takeaway banner.

---

## S22. Problem 18: Where the cross product comes from (~0.8 min) *[1.103]*

**S22.1: Q: where the cross product comes from**
- U, V, W are columns in ℝ³. Find a, b, c, in terms of V and W, with `det[U V W] = au₁ + bu₂ + cu₃`.
- Compare with `det[U V W] = U · (V × W)` to get a formula for V × W. Pause beat.

*Voiceover (recorded, F43, 17.8 s; cues s1 13.12; gap 4.0 s at 13.79):*

> Problem eighteen. Write det of U, V, W as a combination of U's entries. Then use the fact that it equals U dot V cross W, to read off the cross product. {s1} Try it. `<gap 4>`

*Animation, slide S22-1 · Q: where the cross product comes from*
- On "Problem" (0.00 s) the question card slides in: *Where the cross product comes from*. On "det" (2.16 s) the grid `\begin{bmatrix}u_1&v_1&w_1\\u_2&v_2&w_2\\u_3&v_3&w_3\end{bmatrix}` sets, its columns lighting as they are named: U on "U," (2.72 s), V on "V," (3.20 s), W on "W" (3.76 s).
- **The device: three empty coefficient cups under U's entries.** On "combination" (4.56 s) `\det[U\ V\ W] = a\,u_1 + b\,u_2 + c\,u_3` writes, with a, b, c as dashed amber blanks; on "entries." (5.68 s) U's column lights amber.
- On "equals" (8.48 s) `= U\cdot(V\times W)` *for every U*; on "product." (12.16 s) the target, `V\times W = (\,?,\ ?,\ ?\,)`.
- s1 (13.12 s): on "Try" (13.12 s) the ring sets. **Pause:** from 13.79 s the ring empties over 4.0 s; nothing else moves.

**S22.2: W: expand along U**
- Expand along U's column: `det[U V W] = u₁(v₂w₃ − v₃w₂) − u₂(v₁w₃ − v₃w₁) + u₃(v₁w₂ − v₂w₁)`.
- So `a = v₂w₃ − v₃w₂`, `b = v₃w₁ − v₁w₃`, `c = v₁w₂ − v₂w₁`.
- `(a, b, c) · U = (V × W) · U` for every U; U = E₁, E₂, E₃ match the entries: **V × W = (v₂w₃ − v₃w₂, v₃w₁ − v₁w₃, v₁w₂ − v₂w₁)**.
- **Takeaway:** *The cross product is the vector you dot with U to get det[U V W].*

*Voiceover (recorded, F44, 31.3 s; cues s1 2.64 · s2 6.24 · s3 14.40 · s4 22.56 · s5 25.68):*

> Here are the three columns, with U's marked. {s1} Expand the determinant along U's column. {s2} The coefficients are three little two by two determinants made from V and W, and the middle one comes with a minus sign. {s3} This equals U dot V cross W for every U. Put in the unit vectors, one at a time, to match the entries. {s4} So those three coefficients are the cross product. {s5} The cross product is the vector you dot with U to get det of U, V, W.

*Animation, slide S22-2 · W: expand along U*
- On "columns," (0.72 s) the grid of u₁ … w₃ from the question (a `Matrix`); on "marked." (2.16 s) U's column turns amber; the toolkit's 3 × 3 row glows. s1 (2.64 s): on "Expand" (2.64 s) `\det[U\ V\ W] = u_1(\quad) - u_2(\quad) + u_3(\quad)` writes with three empty brackets.
- **The device: cover-up minors lifting out of the grid.** s2 (6.24 s): on "coefficients" (6.40 s) row 1 and U's column dim, and the 2 × 2 left over, v₂ w₂ over v₃ w₃, lifts out and lands in the first bracket as `v_2w_3 - v_3w_2`; on "little" (7.76 s) the same for u₂, rows 1 and 3 left: `v_1w_3 - v_3w_1`; on "made" (9.60 s) for u₃: `v_1w_2 - v_2w_1`. On "minus" (13.04 s) the middle minus lights red.
- s3 (14.40 s): on "equals" (14.64 s) `= U\cdot(V\times W)` *for every U*. On "unit" (19.04 s) U's column switches to E₁ = (1, 0, 0) and only the first term survives, matching the first entry of V × W; it switches to E₂ on "one" (20.08 s) and to E₃ on "match" (21.04 s), each time one coefficient lighting beside its entry.
- s4 (22.56 s): on "cross" (24.40 s) the green answer box, `V\times W = (v_2w_3 - v_3w_2,\ v_3w_1 - v_1w_3,\ v_1w_2 - v_2w_1)`, the middle entry with the minus folded in. s5 (25.68 s): on "The" (25.68 s) the takeaway banner.

---

## S23. Problem 19: The i, j, k table (~1.1 min) *[1.105]*

**S23.1: Q: the i, j, k table**
- `i = (1, 0, 0)`, `j = (0, 1, 0)`, `k = (0, 0, 1)`, with `i × j = k`, `j × k = i`, `k × i = j`. Rules: `U × (V + W) = U × V + U × W` and `V × W = −W × V`.
- Find (a) `(1, 0, 0) × (0, 1, 0)` (b) `j × (i + k)` (c) `(2i + 3k) × (ai + bj + ck)`. Pause beat.

*Voiceover (recorded, F45, 18.2 s; cues s1 13.44; gap 4.0 s at 14.21):*

> Problem nineteen. Using just three products, i cross j is k, j cross k is i, and k cross i is j, and two rules, work out these cross products. {s1} Your turn. `<gap 4>`

*Animation, slide S23-1 · Q: the i, j, k table*
- On "Problem" (0.00 s) the question card slides in: *The i, j, k table*, with `i = (1,0,0)`, `j = (0,1,0)`, `k = (0,0,1)`.
- **The device: three products written as they are spoken, each letter keeping its own tint.** `i\times j = k` writes on "i" (3.84 s), `j\times k = i` on "j" (5.76 s), `k\times i = j` on "k" (7.76 s), with i, j and k each in its own tint (teal, blue, lilac) wherever they appear. On "rules," (10.16 s) the two rules write, `U\times(V + W) = U\times V + U\times W` and `V\times W = -W\times V`.
- On "these" (11.68 s) the three tasks: (a) `(1,0,0)\times(0,1,0)`, (b) `j\times(i + k)`, (c) `(2i + 3k)\times(ai + bj + ck)`.
- s1 (13.44 s): on "Your" (13.44 s) the ring sets. **Pause:** from 14.21 s the ring empties over 4.0 s; nothing else moves.

**S23.2: W: distribute, then use the table**
- The table as a cycle i → j → k → i: going round gives +, going against it gives −.
- (a) `i × j` = **k**. (b) `j × i + j × k = −k + i` = **(1, 0, −1)**.
- (c) `V × V = −V × V`, so `V × V = 0`. Multiply out; four terms remain: `2b(i × j) + 2c(i × k) + 3a(k × i) + 3b(k × j) = 2bk − 2cj + 3aj − 3bi` = **(−3b, 3a − 2c, 2b)**; the component formula with V = (2, 0, 3), W = (a, b, c) agrees.
- **Takeaway:** *Three products and two rules give the whole multiplication table.*

*Voiceover (recorded, F46, 44.8 s; cues s1 6.72 · s2 10.24 · s3 20.00 · s4 26.28 · s5 29.44 · s6 38.28 · s7 41.00):*

> Write the table as a cycle: going round it gives a plus sign, going against it gives a minus. {s1} a is just i cross j: k. {s2} For b, distribute: j cross i is minus k, and j cross k is i. That's one, zero, minus one. {s3} For c, first: a vector crossed with itself is zero, since it equals its own negative. {s4} So when you multiply out, four terms remain. {s5} They come from the table, two of them with a sign flip. Collect them: minus three b, three a minus two c, two b. {s6} The component formula gives the same answer. {s7} Three products and two rules give the whole multiplication table.

*Animation, slide S23-2 · W: distribute, then use the table*
- **The device: the i → j → k wheel, read by walking it.** On "cycle:" (1.12 s) three nodes i, j, k set on a circle at the right with arrows i → j → k → i (teal); on "round" (2.40 s) an amber marker walks one step with the arrows and a + lights; on "against" (4.56 s) it walks one step back and a − lights. The toolkit's V × W row glows.
- s1 (6.72 s): (a): on "i" (7.76 s) the marker steps i → j and the third node lights, green `k` on "k." (9.36 s). s2 (10.24 s): (b): on "distribute:" (11.16 s) `j\times(i + k) = j\times i + j\times k`; on "j" (12.32 s) the marker steps j → i, against the arrows, `-k` on "minus" (13.60 s); on "j" (14.96 s) j → k, with them, `+i` on "i." (16.24 s); green `(1, 0, -1)` on "one," (17.44 s).
- s3 (20.00 s): (c): on "itself" (22.80 s) `V\times V = -V\times V \Rightarrow V\times V = 0`. s4 (26.28 s): on "multiply" (26.96 s) `(2i + 3k)\times(ai + bj + ck)` opens into six terms; on "four" (27.84 s) `2a\,(i\times i)` and `3c\,(k\times k)` dim and fall away.
- s5 (29.44 s): from "They" (29.44 s) the marker walks the four remaining products in turn, 0.5 s each: `2b\,(i\times j) = 2b\,k`, `2c\,(i\times k) = -2c\,j`, `3a\,(k\times i) = 3a\,j`, `3b\,(k\times j) = -3b\,i`, the two against-the-arrows steps turning red on "flip." (31.92 s). On "Collect" (32.80 s) the green answer box fills entry by entry: `-3b` on "minus" (33.68 s), `3a - 2c` on "three" (35.12 s), `2b` on "two" (37.20 s).
- s6 (38.28 s): on "component" (38.56 s) a teal check, `(2, 0, 3)\times(a, b, c) = (0\cdot c - 3b,\ 3a - 2c,\ 2b - 0\cdot a)`, ✓ on "answer." (40.20 s). s7 (41.00 s): on "Three" (41.00 s) the takeaway banner.

---

## S24. Problem 20: Flow through a parallelogram (~1.1 min) *[1.107]*

**S24.1: Q: flow through a parallelogram**
- Find the flow rate `U · (V × W)` of fluid with velocity U through the parallelogram on V and W, and sketch the parallelogram and the box on U, V, W.
- (a) U = (2, 0, 0), V = (0, 2, 0), W = (0, 0, 7) (b) U = (−2, 0, 0), same V and W (c) U = (2, 1, 0), V = (1, 2, 0), W = (7, 7, 7). Pause beat.

*Voiceover (recorded, F47, 16.8 s; cues s1 12.24; gap 4.0 s at 12.83):*

> Last one, problem twenty. A fluid flows with velocity U through the parallelogram on V and W. Find the flow rate in three cases, and sketch the boxes. {s1} Try it. `<gap 4>`

*Animation, slide S24-1 · Q: flow through a parallelogram*
- On "Last" (0.00 s) the question card slides in: *Flow through a parallelogram*.
- **The device: streamlines through a window.** On "fluid" (2.72 s) five faint blue streamlines, parallel to a velocity arrow U, draw left to right across the card's right half (`Create`, lag_ratio 0.15, 1.2 s; *illustration*); on "flows" (3.12 s) small chevrons set on them, pointing along U. Nothing drifts: the flow is shown by its lines, not by moving particles (the particle flow belongs to the explainer). A teal parallelogram window draws across the streamlines on "parallelogram" (5.28 s), its edges labelled V and W on "W." (7.28 s).
- On "rate" (8.96 s) `U\cdot(V\times W)` writes; on "cases," (9.84 s) the three cases list, (a) `U = (2,0,0),\ V = (0,2,0),\ W = (0,0,7)`, (b) `U = (-2,0,0)`, *same V, W*, (c) `U = (2,1,0),\ V = (1,2,0),\ W = (7,7,7)`; on "sketch" (10.72 s) *and sketch the boxes*.
- s1 (12.24 s): on "Try" (12.24 s) the ring sets. **Pause:** from 12.83 s the ring empties over 4.0 s; nothing else moves.

**S24.2: W: (a) and (b), a box either way**
- (a) `V × W = (14, 0, 0)`, so `U · (V × W) = 28`: the volume of a 2 × 2 × 7 box. **28**.
- (b) U reversed: **−28**, the same amount of fluid crossing the other way.

*Voiceover (recorded, F48, 23.2 s; cues s1 4.48 · s2 8.96 · s3 14.64 · s4 19.56):*

> Here are V and W, and the parallelogram they span. {s1} In a, V cross W is fourteen along x. {s2} U dotted with it is twenty-eight: the volume of a two by two by seven box. {s3} In b, U points the other way, so the flow is minus twenty-eight. {s4} It's the same amount of fluid, crossing in the opposite direction.

*Animation, slide S24-2 · W: (a) and (b), a box either way*
- A `ThreeDScene` with a fixed camera (φ = 70°, θ = −30°; axes scaled so 7 fits; the working, chrome and mini toolkit fixed-in-frame). On "V" (0.64 s) V = (0, 2, 0) and on "W," (1.28 s) W = (0, 0, 7) grow from 0; on "parallelogram" (2.32 s) the 2 × 7 face in the plane x = 0 fills teal. The toolkit's flux row glows.
- **The device: the face tiled into unit squares, the box filled layer by layer.** s1 (4.48 s): on "cross" (5.84 s) `V\times W = (2\cdot7 - 0\cdot0,\ 0\cdot0 - 0\cdot7,\ 0\cdot0 - 2\cdot0) = (14, 0, 0)` writes; on "fourteen" (6.96 s) the face divides into 14 unit squares (`LaggedStart`), and a teal arrow stands out of it along x, labelled `(14, 0, 0)`, *drawn shortened*.
- s2 (8.96 s): on "U" (8.96 s) U = (2, 0, 0) grows along x; on "twenty-eight:" (10.32 s) the box on U, V, W fills gold in two layers of 14 unit cubes (the Signed Box), a counter reading 14, then 28; on "box." (13.60 s) the green answer `28`, with `2\times2\times7`.
- s3 (14.64 s): on "other" (16.40 s) U turns to (−2, 0, 0); the gold box fades and a red box grows on the other side of the face, the same two layers; on "minus" (18.08 s) the green answer `-28`. s4 (19.56 s): on "crossing" (21.28 s) three short blue flow arrows on the face swing round to point along −x, through the face the other way.

**S24.3: W: (c), a slanted box**
- `V × W = (2 · 7 − 0 · 7, 0 · 7 − 1 · 7, 1 · 7 − 2 · 7) = (14, −7, −7)`.
- `U · (V × W) = 28 − 7 + 0` = **21**: the volume of the slanted box on U, V, W.
- **Takeaway:** *Flux is a signed volume: the box of fluid that crosses the parallelogram in one unit of time.*

*Voiceover (recorded, F49, 24.1 s; cues s1 3.12 · s2 7.60 · s3 13.84 · s4 17.92):*

> In c, the vectors are all different. {s1} V cross W is fourteen, minus seven, minus seven. {s2} Dot with two, one, zero: twenty-eight minus seven. The flow rate is twenty-one. {s3} That's the volume of the slanted box on U, V and W. {s4} Flux is a signed volume: the box of fluid that crosses the parallelogram in one unit of time.

*Animation, slide S24-3 · W: (c), a slanted box*
- A `ThreeDScene` (camera φ = 70°, θ = −40°; the working, banner, chrome and mini toolkit fixed-in-frame). On "different." (2.00 s) U = (2, 1, 0), V = (1, 2, 0) and W = (7, 7, 7) grow from 0, and the parallelogram on V, W shades teal; the toolkit's V × W row glows.
- s1 (3.12 s): on "cross" (3.36 s) `V\times W = (2\cdot7 - 0\cdot7,\ 0\cdot7 - 1\cdot7,\ 1\cdot7 - 2\cdot7)` writes, its entries settling as they are said: 14 on "fourteen," (4.56 s), −7 on "minus" (5.36 s), −7 on "minus" (6.40 s).
- s2 (7.60 s): on "two," (8.24 s) `U\cdot(V\times W) = 2\cdot14 + 1\cdot(-7) + 0\cdot(-7)`; `= 28 - 7` on "twenty-eight" (9.84 s); the green answer `21` on "twenty-one." (12.64 s).
- **`ThreeDScene` ambient camera rotation, the video's only moving camera.** s3 (13.84 s): on "volume" (14.24 s) the camera begins a slow turn (`begin_ambient_camera_rotation(rate=0.15)`). On "slanted" (14.80 s) a copy of the teal face slides along U (`.animate.shift`, 2.0 s, linear, captioned *illustration: one unit of time*), and the box's four side faces stretch after it (polygons whose far corners follow the copy by an updater); the box closes gold, `21` inside, on "W." (16.96 s), its edges U, V, W lighting on "U," (15.92 s), "V" (16.40 s) and "W." (16.96 s).
- s4 (17.92 s): on "Flux" (17.92 s) the takeaway banner; on "time." (23.44 s) the camera's turn stops (`stop_ambient_camera_rotation`), before the scene ends.

---

## S25. Outro (~0.1 min)

**S25.1: Twenty answers**
- All twenty problems, done.
- If one tripped you up: go back to its four seconds and try it again before watching the answer.
- *Pause and Plot: Volumes and Matrices.*

*Voiceover (recorded, F50, 7.3 s; cues s1 0.16 · s2 4.80):*

> {s1} [warm] That's all twenty. If one tripped you up, go back to its four seconds, {s2} and try it again before you watch the answer.

*Animation, slide S25-1 · Twenty answers*
- s1 (0.16 s): on "That's" (0.16 s) the frame clears to the ground (the chrome stays). **The device: twenty answer tiles filling a 4 × 5 grid.** On "twenty." (0.72 s) twenty small tiles fill the grid in order (`LaggedStart`, 0.05 s apart), each a problem number and a ✓, tinted by set: gold for 1–5, gold-outlined for 6–8, lilac for 9–13, teal for 14–20.
- On "tripped" (2.08 s) one tile (*for example*, 8) lifts a little; on "back" (3.20 s) it flips over to show a small amber ring, and on "four" (3.88 s) the ring shows its 4 (no count).
- s2 (4.80 s): on "try" (4.96 s) the tiles fade back and the title card writes, *Pause and Plot* over *Volumes and Matrices*, with the countdown ring beside it as its logo; it holds to the end.

---

## Appendix A: Facts and corrections

**Carried from the series outline** (`products/pause-and-plot/OUTLINE.md`, Appendix A, left untouched):
1. **Every answer was machine-checked for the decks:** `products/pause-and-plot/tools/ch1calc_check.py` runs 79 exact-fraction checks across the series, all passing, including every computed value in this part's problems 2, 3, 5–7, 9, 11, 13, 14 and 16–20, s(pq) = s(p)s(q) on all of S₄, and det[U V W] = U · (V × W) on random vectors. The answers agree with the source's key (PDF pp. 427–434).
2. **The one wrong key answer in the series is not in this part.** The printed key's answer to 1.31 (*In the Plane*, problem 16, turning the axes by π/4) gives U = (−1/√2, 1/√2), which can't be right: it makes U · V = −2 in the new axes while the dot product is 2 in the old. The corrected answer is U = (√2/2, −√2/2). Nothing in this part depends on it; it is noted so the series' erratum travels with every part's outline.
3. **Problem 3 (1.73a)** is proved by the neighbour-swap argument: a neighbour swap changes the count by exactly 1 and flips exactly one factor of the product. It is shorter than the key's argument and uses only the definition of the signature, not problem 4's product rule, which comes after it.
4. **Problem 4 (1.75):** the convention is "pq = first q, then p", `(pq)ᵢ = p_{qᵢ}`; the question card states it, so the substitution yₖ = x_{pₖ} reads correctly.
5. **Problem 8 (1.83)** asks for a sketch, not a proof; the voice says "illustrate", and the pictures are labelled *for example*.
6. **Problem 13 (1.93)** cites a theorem by number in the source. Here it is *the square-matrix fact*, row 4 of the matrices toolkit card. Never a number.
7. **Cross-references replaced by content:** 1.73's "Problem 1.72" → the definition and the 3241 example on the card; 1.81's "Problem 1.79" → nothing needed (the voice doesn't cite it); 1.87's "(1.40)" → the formula written out; 1.103's "(1.47)" → the defining identity det[U V W] = U · (V × W).
8. **Spelling:** the source writes "parallelopiped"; the screen uses *box* or *parallelepiped*.

**Every number on screen, checked** (by hand, and with a short Python run, `scratchpad/pp3/chk.py`, exact fractions where it matters):
1. **Problem 1 picture** (*for example*): U = (1.6, 0.4), W = (0.8, 0.9), V = (0.6, 1.6). det[U V] = 2.56 − 0.24 = 2.32; det[W V] = 1.28 − 0.54 = 0.74; U + W = (2.4, 1.3), det[U + W, V] = 3.84 − 0.78 = 3.06 = 2.32 + 0.74 ✓. det[U W] = 1.12 > 0, so the wedge 0, U, U + W juts below the box on U + W, V, and its translate by V is exactly the notch V, U + V, U + W + V.
2. **Problem 2:** determinants 1, −1, 1, −6, −6 (NumPy). Columns: (d) (1, 0, 0), (0, 0, 3), (0, 2, 0) = E₁, 3E₃, 2E₂; (e) (0, 0, 1), (0, 2, 0), (3, 0, 0) = E₃, 2E₂, 3E₁. The six-term formula struck out in S3.2 is the standard 3 × 3 expansion.
3. **Problem 3:** inversions of 3241 = 4 (32, 31, 21, 41), s = +1. Sorting 3241 → 3214 → 2314 → 2134 → 1234 removes the edges (4, 1), (3, 2), (3, 1), (2, 1) in that order, counts 3, 2, 1, 0, signs −1, +1, −1, +1. The product for 3214 is the product for 3241 with (x₄ − x₁) negated and two pairs of factors reordered. 1237456: 3 inversions, −1; 1273456: 4, +1.
4. **Problem 4 example:** q = 213, p = 132: (pq)₁ = p₂ = 3, (pq)₂ = p₁ = 1, (pq)₃ = p₃ = 2, so pq = 312; s(312) = +1 (31, 32), s(132) = −1, s(213) = −1, product +1 ✓. In the wiring, token i ends in lane (pq)ᵢ. Checked on all of S₄ as well.
5. **Problem 5:** det(E₁, E₃, E₂) = −1 (one swap); s(132) = −1 (one inversion, 32). Swapping E₂ and E₃ is the reflection in the plane y = z.
6. **Problem 6:** (u₁² + u₂²)(v₁² + v₂²) − (u₁v₁ + u₂v₂)² = u₁²v₂² + u₂²v₁² − 2u₁v₁u₂v₂ = (u₁v₂ − u₂v₁)²; the tile grids are exactly these four-term products.
7. **Problem 7:** (1, 3) + (2, 1) = (3, 4); det[U V] = 1 · 1 − 3 · 2 = −5; area 5. U's direction 71.57°, V's 26.57°: the clockwise turn is exactly 45° (cos = 5/√50 = 1/√2).
8. **Problem 8 picture** (*for example*): line at 10°, V = (1.2, 1.1), W = (0.9, 0.6): s(V) ≈ 0.875, s(W) ≈ 0.435, s(V + W) ≈ 1.31 = s(V) + s(W); s(2V) ≈ 1.75 = 2 s(V). The tracker readout is the computed ratio s(cV)/s(V), equal to c.
9. **Problem 9:** AX = (0 · 1 + 1 · 3, −1 · 1 + 0 · 3) = (3, −1); X · Y = −3 + 3 = 0; Y · AX = −9 − 1 = −10 = −‖X‖² (‖X‖² = 10); AX = −Y. A sends (x, y) to (y, −x), a clockwise quarter turn; Y is X turned counterclockwise. A small test render confirmed `ApplyMatrix(..., path_arc=-PI/2)` moves X's tip to (3, −1) along a true circular arc (the grid stays square midway).
10. **Problem 11:** coefficient of xᵢyⱼ = aᵢⱼ: (a) [1 0; 0 2]; (b) [0 1; −1 0], and x₁y₂ − x₂y₁ = det[X Y]; (c) x₁y₁ + 3x₁y₂ + x₂y₁ − x₂y₂ → [1 3; 1 −1].
11. **Problem 13 example** (*for example*): A = [2 1; 2 1], det 0, A(1, −2) = (0, 0); AV = (2v₁ + v₂)(1, 1) always lies on y = x; W = (−1, 1) does not. B = [1 1; 0 1] (det 1), AB = [2 3; 2 3], AB(3, −2) = (0, 0), det(AB) = 0 = 0 · 1.
12. **Problem 14:** (0, 1, 1) × (−3, 0, 0) = (1 · 0 − 1 · 0, 1 · (−3) − 0 · 0, 0 · 0 − 1 · (−3)) = (0, −3, 3); it dots to 0 with both points; (1, −3, 5) · (1, 1, 1) = 3.
13. **Problems 15–16:** 10(−1) + 5(2) = 0; 20 · 0 + 10 · 5 − 50 · 1 = 0; 20(−1) + 10 · 2 − 50 · 0 = 0. The meter's example point X and the multiple c = 2 are illustrations.
14. **Problem 17:** s(0, 1, 1) + t(−3, 0, 0) = (−3t, s, s); y = z for every point, matching −3y + 3z = 0. The ruling lines sit at t = −1, −2/3, −1/3, 0, 1/3, 2/3, 1.
15. **Problem 18:** expansion along the first column, with b = −(v₁w₃ − v₃w₁) = v₃w₁ − v₁w₃; det[U V W] = U · (V × W) checked on random integer vectors (31 = 31, 3 = 3, −34 = −34).
16. **Problem 19:** j × (i + k) = −k + i = (1, 0, −1); (2i + 3k) × (ai + bj + ck) = 2bk − 2cj + 3aj − 3bi = (−3b, 3a − 2c, 2b); the component formula with (2, 0, 3), (a, b, c) gives (0 · c − 3b, 3a − 2c, 2b − 0 · a), the same (checked symbolically by hand and numerically at a = 5, b = −2, c = 11: (6, −7, −4) both ways).
17. **Problem 20:** (0, 2, 0) × (0, 0, 7) = (14, 0, 0); 2 · 14 = 28 = 2 · 2 · 7, two layers of 14 unit cubes; U = (−2, 0, 0) gives −28. (1, 2, 0) × (7, 7, 7) = (14, −7, −7); (2, 1, 0) · (14, −7, −7) = 28 − 7 + 0 = 21 = det[U V W].
18. **Toolkit demos:** the F02 chips' −1 for p = 21 is det(E₂, E₁) = −1; the S0.1 demo ring counts in 0.8 s and is labelled a demo.

**Drawn here, not in the source, and labelled on screen:** the problem 1 vectors (S2.2, *for example*); the demo chips and p = 21 (S1.1, *for example*); the wiring panels for p = 132, q = 213 (S5.1, the deck's own example, *for example*); the problem 8 line and points (S10.2, *for example*); the tinted unit square and the column/row chosen in (d) (S12.2, *presentation*, *for example*); n = 2 and n = 3 instances of n-dimensional statements (S11.1, S13.1, S16.2, *n = 2* / *n = 3, for example*); A and B (S16.2, S16.3, *for example*); the 24 sprayed inputs (S16.2); the meter's X and c (S19.2, *for example*); the balance beam (S20.2, *presentation*); the toolkit sketches (S7.1, S17.1, *illustration*); the streamlines (S24.1, *illustration*); the shortened V × W arrows (S19.2, S24.2, *drawn shortened*); the sweep (S24.3, *illustration: one unit of time*). The wiring, name tags, stepping stones, tray, meter, beam, wheel and route map are presentation, not data.

## Appendix B: Pronunciation (as recorded)

A record of what the voice already says, not a to-do. From `narration/main/F*.txt` (Clyde, `eleven_v4`); `tools/tts.mjs` has no pronunciation table, so the spoken forms are the written ones below.

| On screen | Recorded as |
|---|---|
| 2 × 2, 3 × 3 | "two by two", "three by three" |
| det[U V W], det A, det B | "det of U, V, W", "det A", "det B" |
| det[U V] = u₁v₂ − u₂v₁ | "u one v two, minus u two v one" |
| s(p), s(pq), s(q) | "s of p", "s of p q", "s of q" |
| 3241, 1237456, 132 | "three two four one", digit by digit; "one three two" |
| pq, yₖ = x_{pₖ} | "p q", "y k is x of p k" |
| E₁, E₃, E₂; Eᵢ · BEⱼ | "E one, E three, E two"; "E i dot B E j" |
| AX, X · Y, Y · AX | "A X", "X dot Y", "Y dot A X" |
| aᵢⱼ, xᵢyⱼ | "a i j", "x i times y j" |
| NM, colⱼ(NM) | "N M", "column j of N M" |
| j-th | "j-th" |
| (0, s, s), (−3t, 0, 0) | "zero, s, s", "minus three t, zero, zero" |
| 10x₁ + 5x₂ = 0 | "ten x one plus five x two equals zero" |
| i × j = k | "i cross j is k" |
| (−3b, 3a − 2c, 2b) | "minus three b, three a minus two c, two b" |
| U · (V × W) | "U dot V cross W" |
| 28, −28, 21 | "twenty-eight", "minus twenty-eight", "twenty-one" |
| the square-matrix fact | "the square-matrix fact" |
| θ | "theta" |

Audio tags: `[warm]` at the start of F01 and F50, and `[clear, steady voice]` in F01 as the neutral reset after `[warm]`. No `[whispers]`.

## Appendix C: Build plan for Manim CE

A Manim project in `products/pause-and-plot/part3/manim/`, built from the *Arrows and Angles* kit and tools, using the recorded audio. **No TTS is run.**

```
part3/manim/
  kit.py             copied from arrows-and-angles/manim/kit.py and adapted (below)
  timing.json        built from deck/audio/FNN.js (50 frames)
  audio/F01.mp3 … F50.mp3     copied unchanged from deck/audio/
  sfx/               tick, chime, pop, blip, … copied from deck/sfx/
  fonts/             Figtree, JetBrains Mono, Noto Sans TTFs (copied with OFL.txt)
  scenes/f01.py … f50.py      one Scene class per frame: F01 … F50
  tools/render.sh, timing.mjs, stills.py, concat.py, meta.py   copied and adapted
  out/pause-and-plot-part3.mp4, chapters.txt, pause-and-plot-part3.srt
```

1. **Copy, unchanged:** `fonts/`, `tools/render.sh` (it already exports the TinyTeX PATH and renders `preview` or `full`), `tools/words.py`. Copy `deck/audio/F01.mp3 … F50.mp3` to `manim/audio/` and `deck/sfx/` to `manim/sfx/`.
2. **Environment.** Manim CE 0.22.1 (the scratchpad `manimenv` or a project venv). LaTeX is TinyTeX in `~/Library/TinyTeX`, **not on the default PATH**: every manim command runs after `export PATH="$PATH:$HOME/Library/TinyTeX/bin/universal-darwin"`, which `render.sh` sets first.
3. **`tools/timing.mjs`:** change the loop bound from 30 to 50. Every question frame has exactly one gap (`gaps[0]`, d = 3.997 s), which is what the kit's `countdown()` reads.
4. **`kit.py`, keep:** palette, fonts, `T`, `N`, `X`, `mixed`, `note`, `check`, `cross`, `card`, `boxed`, `bg_rect`, `plane`, `vec`, `pvec`, `dot`, `Cells`, `Machine` (the Linear Machine, used in S11.1, S13.1, S13.2 and S15.2), the timing helpers (`at`, `room`, `fit`, `key_time`), `sfx`, `ring` and `countdown`, `finish`, and the `Base` and `Base3D` classes. Drop `Pair4`, `protractor` and `BaseLT` (no `LinearTransformationScene`: S12.2's `ApplyMatrix` acts on a `VGroup` in a plain `Scene`).
5. **`kit.py`, change:**
   - add `GOLD = "#e8c35a"`, `GOLD2 = "#f3dc9a"`, `BLUE2 = "#a9cdff"`;
   - `SECTIONS`: the 26 sections with their frame counts, 1, 1, 2, 2, 3, 2, 2, 1, 3, 2, 2, 1, 2, 2, 2, 2, 3, 1, 2, 2, 2, 2, 2, 2, 3, 1, and their pill labels (*Intro*, *Toolkit: the determinant*, *Problem 1 of 20*, …, *Outro*); the progress bar's segment width from 50 segments and 25 group gaps instead of 30 and 9;
   - `_NOTO_CHARS` gains ⇔, ✓, ✗, ∏.
6. **`kit.py`, add** the recurring elements:
   - `qcard(title, *rows)` (the slate question card and its slide-in) and `strip(text)` (the one-line strip for work frames, added at t = 0);
   - `answer(mob, label=None)` (the green answer box) and `banner(text)` (the takeaway banner above the progress bar);
   - `Toolkit(title, rows)` with `build_row(i)`, `to_corner()` (scale 0.32, `to_corner(UR)`), `mini(title, rows)` for work frames, and `glow(i)` (row i's backing turns amber at 35 %); never added in question frames;
   - `signed_box(u, v, sign)` (a 2-D parallelogram, gold or red) and `oblique_box(a, b, c, sign)` (a flat oblique sketch of a box) for the Signed Box;
   - `ArcEdge(ArcBetweenPoints)` with `set_points_by_ends(start, end, buff=0, path_arc=0)` calling `put_start_and_end_on`: **found in testing**, a `Graph` built with `edge_type=ArcBetweenPoints` fails as soon as a vertex moves (`TypeError: … unexpected keyword argument 'buff'`, from the edge updater calling `set_points_by_ends`); with `ArcEdge` the arcs follow their vertices, stay above the row, and `remove_edges` works (tested: 3241 sorted to 1234, four swaps, edges removed in the order (4, 1), (3, 2), (3, 1), (2, 1));
   - `inv_arcs(digits)` (plain `ArcBetweenPoints` over a disc row, for the Inversion Arcs outside S4.2).
7. **Showpieces.**
   - S2-2: `TransformMatchingTex` between `MathTex` parts with identical TeX strings (`"u_1v_2"`, `"w_1v_2"`, `"u_2v_1"`, `"w_2v_1"`, signs, brackets); **tested**: the regroup from `u_1v_2 + w_1v_2 - u_2v_1 - w_2v_1` into `(u_1v_2 - u_2v_1) + (w_1v_2 - w_2v_1)` renders with the terms gliding. Pass `path_arc` so crossing terms don't pass through each other. No `key_map` (the *Arrows and Angles* build found it fails across glyph counts).
   - S4-2: `Graph([1, 2, 3, 4], edges, layout={…}, labels=True, edge_type=ArcEdge)`; vertex swaps as `g[a].animate(path_arc=PI).move_to(…)` in one `play`; `g.animate.remove_edges((a, b))`. Do not call `change_layout` (it re-centres the graph).
   - S10-2: `ValueTracker` c with `always_redraw` for cV, its foot, the `RightAngle`, the shaded triangle and two `DecimalNumber`s.
   - S12-2: `ApplyMatrix([[0, 1], [-1, 0]], panel, about_point=o, path_arc=-PI/2)`; **tested**: X's tip lands exactly on the image of (3, −1), and the grid stays square midway (a rigid turn, not the straight-line squash a plain `ApplyMatrix` would give).
   - S24-3: `Base3D`; the working and banner are `add_fixed_in_frame_mobjects`; `begin_ambient_camera_rotation(rate=0.15)` at "volume" and `stop_ambient_camera_rotation()` at "time."; the moving face is a `Polygon` copy shifted along U, the side faces four `Polygon`s with updaters that read the copy's corners. Not test-rendered: check depth sorting (Cairo's is approximate) on a full-size still first.
   - **Full-size parameters are unchecked**; each showpiece is tested on a 1920×1080 still before its scene is built.
8. **Render.** `tools/render.sh preview F01 …` for the storyboard stills, `full` for the final 1920×1080, 30 fps scenes, each with its audio on its timeline (`add_sound` at t = 0).
9. **Assembly and sidecars.** `tools/concat.py`: the 50 scene MP4s in order, padding each to its audio + 0.3 s, plus the 0.3 s hold, as in *Arrows and Angles*; output `out/pause-and-plot-part3.mp4`, about 20:24. `tools/meta.py` and `tools/stills.py`: set `SLUG = "pause-and-plot-part3"`, `FIDS` to F01–F50 and the same 26 `SECTIONS`; `chapters.txt` gets one line per section (26).
10. **Order.** Stills first: the kit's still mode at every cue and every quoted word in this outline (`-s`, low quality for layout, full size for the showpieces). Review them against this outline and the restraint rules: one moving idea, nothing moving in silence or during a gap, the top-right corner empty under the ring in all twenty question slides, real subscripts, 1/2 not ½, ⇒ and ⇔ not ⟹ and ⟺. Then render all 50, then assemble.
11. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Same frames, new pictures.** Every slide keeps its recorded frame; the screen is redrawn in Manim, one device per slide (Appendix F).
- **26 sections, as the deck had them:** intro, four toolkits, twenty problems, outro. The pill shows *Problem k of 20* rather than the problem's title, which the question card carries.
- **The mini toolkit is hidden in question slides.** The old deck kept it in the top-right corner throughout; here the corner belongs to the ring during every pause, so the card shows only in work slides.
- **Recurring motifs, slimmed:** of the series' motifs, the toolkit cards and the Signed Box stay as recurring elements. The Inversion Arcs and the Linear Machine become named callbacks; the Coefficient Grid is S14.2's single device; the Swap Test, the Skewed Grid and the Staircase are not used.
- **Problem 13's picture changes:** the old deck flattened a grid onto a red line, which is *Arrows and Angles*' `ApplyMatrix` showpiece for the same meaning (dependence). Here the flattening is shown by a spray of input points landing on the line (S16.2) and by a filmstrip of still frames (S16.3).
- **Added examples, all labelled *for example*:** the problem 1 vectors (so the wedge picture has real areas, 2.32 + 0.74 = 3.06); the problem 8 line and points; A = [2 1; 2 1] and B = [1 1; 0 1] for problem 13; X and c = 2 on the problem 15 line; n = 2 or n = 3 instances of n × n statements.
- **Mono and maths rules:** 1/2 as `\tfrac12` in `MathTex`; ⇒ and ⇔ as `\Rightarrow` and `\Leftrightarrow`, never the long arrows.
- **Recorded lines that break a rule, or are loose, left as recorded:**
  - **F04:** "the box on U and V and the box on W and V slide together into the box on U plus W and V." Strictly, the two boxes make the third only after one triangular wedge is moved; the screen shows the wedge move (S2.2).
  - **F14:** "the parallelogram on two vectors has area equal to their determinant." That is the signed area; the screen writes *signed area* and the voice adds the sign a sentence later.
  - **F20:** "why scaling a point scales its distance": true for c ≥ 0, which the card states; F21 extends it to all c with signed distance.
  - **F32:** "A flattens space": in the n = 2 example, onto a line; in general onto a smaller subspace. The caption says *n = 2*.
  - **F40, F42:** "just as in problem fifteen", "the same plane as in problem fourteen" point back inside this video; allowed by the series' rules, and the screen shows the earlier result.
  - **F11:** "the example on the card" refers to S5.1's card; S5.2's strip carries the example, so it is on screen.
  - No recorded line mentions the book, a chapter, a part, another video, or a numbered result.
- **Build notes (Manim storyboard, 2026-12-10).** All 50 scenes built in `manim/scenes/fNN.py` (one class per frame), previews and 234 stills on `storyboard/manim/index.html` (runtime as voiced 20:24). Where the screen differs from the Animation blocks above:
  - **Toolkit cards.** In work frames the corner shows a compact Dock, not a shrunk card (revised after review, as in part 1): a bold *Toolkit* title over 5–6 keyword rows in two columns (prose 24, maths 34), with the keyword for the row in use lit amber. The rows map as determinant: rules, swap, 2 × 2, signature, orientation; signed volume: area, triangle, volume, sign, height; matrices: columns, MV, NM, square fact, det M ≠ 0; geometry: plane, V × W, swap, expand, flux. At the end of each toolkit slide the big card shrinks toward the corner and fades as the Dock fades in. Question frames still show no Dock. To keep the strips clear of the Dock, F11's strip reads *(e.g. p = 132, q = 213, pq = 312)* and F44's drops *; read off V × W*. The determinant card is compressed (tighter rows, `\prod\nolimits`) to fit between pill and bar. The geometry card's expansion row is split over two lines (one line made the card 11.7 units wide); F34's sketch is an oblique 2-D drawing labelled *illustration*, and it fades as the card goes to the corner.
  - **Tripod and tags:** the 1st/2nd/3rd and *normal*/*point* tags are amber pills.
  - **F04:** the working shrinks and dims when the wedge picture arrives; the wedge move is done with polygon pieces. **F06:** the minis sit in a row under the strip, a *swaps:* counter sits beside the readout, and the five answers are one green box. **F08:** the product row sits under the readout; the strip's −1 is plain text. **F11:** the strip carries the example. **F15:** the target is boxed in slate at the bottom right. **F17:** the tiles fade in and transform in place rather than flying from the formula. **F19:** the strip is shortened.
  - **F22:** the *square-matrix fact* tag sits below the card. **F24:** a *j = 2, i = 1: for example* note; the *presentation* note sits above the grid. **F25:** V's weights sit inside the chips (v₁M₁ …). **F26:** the machine opens to show `M = [M_1 … M_n]` and `F(V) = MV`. **F28:** each formula's green matrix sits beside it; the grid refills entry by entry. **F30:** the strip is shortened to N(MX) = (NM)X; the roads are straight; the lower road fades with the banner. **F31:** the three claims stack vertically, ⇒ at the left of (b) and (c). **F33:** the filmstrip is small, at the bottom right.
  - **F36:** the strip reads *write each as ax + by + cz = d*; the three answers form a right-hand column; (b)'s working clears before (c). **F38:** the meter's readout is left-aligned; *all four* is boxed between tray and grid. **F39:** the line-to-plane `ReplacementTransform` takes 0.55 s, not 0.8 s, so it ends before "up:" (3.60 s). **F40:** the pans are plates on posts, with the terms as boxed weights; *all five* sits beside the equation.
  - **F41–F42:** the question card is a narrower left card (7.7 units) beside the fixed 3-D axes; in F42 the coordinate labels fade when the ruled patch arrives, and y = z is shown by the two s entries turning amber (no boxes). **F44:** a readout *U = E_k: det = (V × W)_k* sits beside the grid while the other two terms dim. **F46:** the wheel is small (radius 0.85) at the right; + and − show at its centre; the six terms are set over three lines; the teal check stays under the banner. **F47:** the chevrons set at 4.00 s, after the streamlines finish (3.92 s), not on "flows" (3.12 s).
  - **F48:** the strip is shortened; a mono counter *unit cubes: 14, 28*; the two layers are two translucent slabs (the 14 unit squares are drawn on the face, single cubes are not); the three flow arrows appear in (b) just before they swing. **F49 (revised after review):** the 3-D scene is about 2× larger (0.6 units per step) and the box turns in place in the space below and right of the working, clear of the banner and the Dock. The camera's turning axis is moved there by placing `frame_center` at the box and compensating the fixed-in-frame layer (see the Manim notes). The volume is a gold *box volume = 21* label beside the box, under the *illustration* caption, not on it. The U and V edges light during the slide, and W lights as the box closes at 16.96 s. First, middle and last frames of the sweep checked at 1920 × 1080. **F50:** tile 8 flips by a horizontal squash.
  - **Manim notes:** a card box faded in after its rows drew over them (fixed with a lower `z_index`); `TransformFromCopy` into grouped tiles left duplicates (FadeIn plus in-place `Transform`); `FadeIn` and `.animate` on one mobject fight (opacity moved into the `.animate` chain); the ring's arc updater pins its centre, so a logo ring is built where it ends up; in a `ThreeDScene`, Manim subtracts `frame_center` twice for 3-D points (in the projection and in the pixel mapping) and once for fixed-in-frame mobjects, so moving it also moves the chrome. Fixed-camera scenes place 3-D content by a world shift computed from the camera's rotation matrix. F49 puts `frame_center` at the box (so the camera turns about it) and adds `frame_center` back to fixed-in-frame points before display.

## Appendix E: Coverage

| Frame | Slide | Old beat | Source | Book pp. | PDF pp. |
|---|---|---|---|---|---|
| F01 | S0.1 How this works | 3.S0 | (intro) | — | — |
| F02 | S1.1 Toolkit: the determinant | 3.F | §1.6 | 33–44 | 42–53 |
| F03 | S2.1 Q: the 2 × 2 determinant is bilinear | 3.P1.Q | 1.69 | 42 | 51 |
| F04 | S2.2 W: multiply out and regroup | 3.P1.W, 3.P1.T | 1.69 | 42 | 51 |
| F05 | S3.1 Q: five 3 × 3 determinants | 3.P2.Q | 1.71 | 43 | 52 |
| F06 | S3.2 W: pull out, then count swaps | 3.P2.W, 3.P2.T | 1.71 | 43 | 52 |
| F07 | S4.1 Q: count the out-of-order pairs | 3.P3.Q | 1.73 (with 1.72's definition) | 43 | 52 |
| F08 | S4.2 W: (a), one neighbour swap at a time | 3.P3.W1 | 1.73 (a) | 43 | 52 |
| F09 | S4.3 W: (b) and (c), count the arcs | 3.P3.W2, 3.P3.T | 1.73 (b), (c) | 43 | 52 |
| F10 | S5.1 Q: signatures multiply | 3.P4.Q | 1.75 | 44 | 53 |
| F11 | S5.2 W: rename, then use the definition twice | 3.P4.W, 3.P4.T | 1.75 | 44 | 53 |
| F12 | S6.1 Q: a swapped basis | 3.P5.Q | 1.77 | 44 | 53 |
| F13 | S6.2 W: one swap, one out-of-order pair | 3.P5.W, 3.P5.T | 1.77 | 44 | 53 |
| F14 | S7.1 Toolkit: signed volume | 3.G | §1.7 | 44–48 | 53–57 |
| F15 | S8.1 Q: the area of a triangle | 3.P6.Q | 1.79 | 47 | 56 |
| F16 | S8.2 W: (a), (b), (c), base times height | 3.P6.W1 | 1.79 (a)–(c) | 47 | 56 |
| F17 | S8.3 W: (d), a perfect square | 3.P6.W2, 3.P6.T | 1.79 (d) | 47 | 56 |
| F18 | S9.1 Q: the area of a parallelogram | 3.P7.Q | 1.81 | 48 | 57 |
| F19 | S9.2 W: two edges, one determinant | 3.P7.W, 3.P7.T | 1.81 | 48 | 57 |
| F20 | S10.1 Q: height above a line | 3.P8.Q | 1.83 | 48 | 57 |
| F21 | S10.2 W: similar triangles, stacked heights | 3.P8.W, 3.P8.T | 1.83 | 48 | 57 |
| F22 | S11.1 Toolkit: matrices | 3.H | §1.8 | 48–56 | 57–65 |
| F23 | S12.1 Q: four products | 3.P9.Q | 1.85 | 54 | 63 |
| F24 | S12.2 W: rows dotted with columns | 3.P9.W, 3.P9.T | 1.85 | 54 | 63 |
| F25 | S13.1 Q: combinations of columns are linear | 3.P10.Q | 1.87 | 55 | 64 |
| F26 | S13.2 W: factor out, split and regroup | 3.P10.W, 3.P10.T | 1.87 | 55 | 64 |
| F27 | S14.1 Q: bilinear functions as X · AY | 3.P11.Q | 1.89 | 55 | 64 |
| F28 | S14.2 W: read the coefficients into a grid | 3.P11.W, 3.P11.T | 1.89 | 55 | 64 |
| F29 | S15.1 Q: why matrices multiply that way | 3.P12.Q | 1.91 | 55 | 64 |
| F30 | S15.2 W: it comes down to one column | 3.P12.W, 3.P12.T | 1.91 | 55 | 64 |
| F31 | S16.1 Q: det(AB) when det A = 0 | 3.P13.Q | 1.93 | 56 | 65 |
| F32 | S16.2 W: (a) and (b), A flattens | 3.P13.W1 | 1.93 (a), (b) | 56 | 65 |
| F33 | S16.3 W: (c), so det(AB) = 0 | 3.P13.W2, 3.P13.T | 1.93 (c) | 56 | 65 |
| F34 | S17.1 Toolkit: lines, planes and the cross product | 3.I | §1.9 | 56–62 | 65–71 |
| F35 | S18.1 Q: three planes | 3.P14.Q | 1.95 | 60 | 69 |
| F36 | S18.2 W: one normal, one point | 3.P14.W, 3.P14.T | 1.95 | 60 | 69 |
| F37 | S19.1 Q: points on a line through 0 | 3.P15.Q | 1.97 | 61 | 70 |
| F38 | S19.2 W: a linear function equal to zero | 3.P15.W, 3.P15.T | 1.97 | 61 | 70 |
| F39 | S20.1 Q: points on a plane through 0 | 3.P16.Q | 1.99 | 61 | 70 |
| F40 | S20.2 W: check three, reason two | 3.P16.W, 3.P16.T | 1.99 | 61 | 70 |
| F41 | S21.1 Q: a plane from two directions | 3.P17.Q | 1.101 | 61 | 70 |
| F42 | S21.2 W: multiply and add | 3.P17.W, 3.P17.T | 1.101 | 61 | 70 |
| F43 | S22.1 Q: where the cross product comes from | 3.P18.Q | 1.103 | 61 | 70 |
| F44 | S22.2 W: expand along U | 3.P18.W, 3.P18.T | 1.103 | 61 | 70 |
| F45 | S23.1 Q: the i, j, k table | 3.P19.Q | 1.105 | 62 | 71 |
| F46 | S23.2 W: distribute, then use the table | 3.P19.W, 3.P19.T | 1.105 | 62 | 71 |
| F47 | S24.1 Q: flow through a parallelogram | 3.P20.Q | 1.107 | 62 | 71 |
| F48 | S24.2 W: (a) and (b), a box either way | 3.P20.W1 | 1.107 (a), (b) | 62 | 71 |
| F49 | S24.3 W: (c), a slanted box | 3.P20.W2, 3.P20.T | 1.107 (c) | 62 | 71 |
| F50 | S25.1 Twenty answers | 3.S1 | (outro) | — | — |

Page numbers are where each problem starts; the answer key is on PDF pp. 427–434. Not covered, as in the old deck: the even-numbered problems.

## Appendix F: Device ledger

One line per slide: its main device, and its showpiece if any. The recurring elements (chrome, countdown ring, question card / strip / answer box / banner, toolkit cards, Signed Box) are not counted as devices; named callbacks are marked.

| Slide | Main device | Showpiece |
|---|---|---|
| S0-1 | a strip of four stations lit by a travelling marker; a quick demo count | — |
| S1-1 | two column chips acting out each rule as it is read | — |
| S2-1 | a column that splits in two on the card | — |
| S2-2 | four terms regrouping into two determinants; two boxes and a moved wedge | `TransformMatchingTex` |
| S3-1 | five matrices dealt onto the card, brackets turning to det bars | — |
| S3-2 | column cards; scale factors dropping into a tray; swaps counted; a cube turning over | — |
| S4-1 | Inversion Arcs, born: red arcs over each out-of-order pair | — |
| S4-2 | the digits as a graph sorted by neighbour swaps, one edge lost per swap | `Graph` |
| S4-3 | a sign switch that flips with every arc (Inversion Arcs, callback) | — |
| S5-1 | a wiring diagram that three tokens run through | — |
| S5-2 | name tags hung on the shuffled variables, then lifted off | — |
| S6-1 | order tags hung on a tripod of unit vectors | — |
| S6-2 | order tags trading places through a mirror plane (Inversion Arcs, callback) | — |
| S7-1 | one sketch that halves, rises into a box, turns its orientation, drops a height | — |
| S8-1 | four stepping stones from the triangle to the target | — |
| S8-2 | the triangle turned onto U as its base, a height dropped | — |
| S8-3 | product tile grids, cancelled pairwise and rebuilt as a square | — |
| S9-1 | corners plotted as they are read | — |
| S9-2 | a clockwise sweep from U to V that explains the sign | — |
| S10-1 | a line with one side tinted, drop lines measuring height | — |
| S10-2 | c stretching V: the similar triangle and the height ratio follow; stacked heights | `ValueTracker` + `always_redraw` |
| S11-1 | the unit vectors' images standing up as a matrix's columns (Linear Machine, born) | — |
| S12-1 | four empty answer slots, opened as named | — |
| S12-2 | rows laid across X; the grid turned a quarter turn, X landing opposite Y | `ApplyMatrix` (path_arc) |
| S13-1 | V's entries slotting in as weights on the machine (Linear Machine, callback) | — |
| S13-2 | scale factors gathered to the front; coefficients split onto two shelves | — |
| S14-1 | an empty 2 × 2 grid waiting beside each formula | — |
| S14-2 | the coefficient grid, filled by terms flying to their cells | — |
| S15-1 | shape blocks in the crossing layout, row and column meeting at an entry | — |
| S15-2 | a route map with two roads from X to one destination (Linear Machine, callback) | — |
| S16-1 | three claims chained by ⇒ links | — |
| S16-2 | a spray of inputs all landing on one line, W left alone | — |
| S16-3 | the square-matrix fact run backwards; a filmstrip of grids | — |
| S17-1 | one 3-D sketch collecting each row's picture | — |
| S18-1 | a blank equation template | — |
| S18-2 | the normal's entries dropping into the blanks (template, callback) | — |
| S19-1 | four candidate tokens in a tray beside the line | — |
| S19-2 | a dot-product meter that every candidate passes under | — |
| S20-1 | problem 15's line lifted one dimension into a plane (callback) | — |
| S20-2 | a balance beam that settles level at zero | — |
| S21-1 | two directions growing from the origin in fixed 3-D | — |
| S21-2 | a plane ruled out of copies of a line (problem 14's plane, callback) | — |
| S22-1 | three empty coefficient cups under U's entries | — |
| S22-2 | cover-up minors lifting out of the grid; U's column cycling through E₁, E₂, E₃ | — |
| S23-1 | three products written as spoken, each letter keeping its tint | — |
| S23-2 | the i → j → k wheel, read by walking it | — |
| S24-1 | streamlines along U crossing a parallelogram window | — |
| S24-2 | the face tiled into 14 unit squares, the box filled in two layers | — |
| S24-3 | the face sliding along U, sweeping out the slanted box, camera circling | `ThreeDScene` ambient rotation |
| S25-1 | twenty answer tiles filling a 4 × 5 grid; the ring as the title's logo | — |
