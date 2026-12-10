# Pause and Map: Level Sets and Linear Maps
### Twelve worked problems on functions of several variables: matrices, level sets and maps
*A remake outline for the first of three worked-problem videos on Peter D. Lax & Maria Shea Terrell, Multivariable Calculus with Applications (Springer UTM, 2017; `material/Mult-calc-w-apps.pdf`), Chapter 2, "Functions", §2.1 "Functions of several variables": the twelve odd problems 2.1, 2.3, …, 2.23. Problems on book pp. 73–78 (PDF pp. 82–87); the toolkit facts from book pp. 63–73 (PDF pp. 72–82); the answer key on book pp. 429–431 (PDF pp. 435–437). PDF page = book page + 9. Every answer was machine-checked for the deck (`../tools/ch2calc_check.py`, 19,165 checks, all pass), and every number on screen is checked again in Appendix A. The key's answer to 2.21 is wrong; this video shows the corrected answer (Appendix A).*

A rendered video (Manim Community Edition 0.22.1, 1920×1080, 30 fps) of 34 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 34 files `F01.mp3` … `F34.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound. The series-level outline, `../OUTLINE.md`, stays as the production record for all three parts; this file covers Part 1 only.
- **It is standalone.** The screen never says "the book", "the chapter", "section", "figure", "Part 1", "Part 2", "next video", or a Theorem, Example or source Problem number. Problems are numbered within this video only (*Problem 7 of 12*); the *[2.x]* tags here are production notes. Where a source problem leans on another problem or an example (2.9 on Example 2.8, 2.21 on Problem 2.20 and Figure 2.15, 2.23 on Problem 2.22), the card shows the content instead. The voice is fixed and doesn't point at the source either. Named results are named: Taylor's theorem, stereographic projection.
- **No people.** The recorded voice names none, and the screen names none: no portraits, dates or citations.
- **Every number is exact** and checked by hand or by a short Python computation (Appendix A). Rounded displays carry ≈. Pictures that are not in the source carry a small *for example* or *illustration* label.
- **The voiceover is fixed.** Same 34 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (*s2 (4.80 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "columns," (16.48 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after the audio, then the next scene; no end holds).
- **Twelve pause beats,** one per problem, found by the `<gap 4>` at the end of each question frame (F03, F06, F08, F11, F13, F15, F18, F20, F23, F25, F28, F30). Each has the 4-second countdown ring top-right, with a tick each second and a chime when it empties. During the gap the question stays still and only the ring moves, and nothing else sits in the top-right corner while it is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-2 · …*). The rules for those animations:
  - Each one **solves the problem visibly**: the method made visible, not a slideshow of equations. A coefficient lifts out of a formula into its slot; a level c sweeps up a graph and the level set rides along; a rectangle bends into a slice of a disk; a sphere turns and carries a point; the camera zooms ten times and one error vanishes while the other doesn't. On question slides the picture states the question and gives nothing away.
  - At most one moving idea at a time, and it moves only while the narration is on it. Nothing moves while nothing is said.
  - **No device is used twice** in this video, except the four recurring elements below and the callbacks named as callbacks: S8.1's box around X (recalled in S8.3), S12.1's rectangle (carried into S12.2), S15.2's two Taylor forms (recalled in S15.3 and S15.4). With twelve problems, no two problems share a main device (Appendix F).
  - **Nothing repeats another video's signature device:** not Arrows and Angles' five showpieces (the plane crushed onto a line, the matching-term expansion of ‖U − V‖², the angle tracker, the edge-on camera swing, the flash race), and none of `REMOTION_GUIDE.md` §11's (conveyor, glow on outliers, line-to-curve morph, staircase, stamp). The expansion of ‖A + U‖² in S14.2 is therefore done with a stencil, not a matching transform. "Stamp green / red" is never a slide's main idea: answers land in the template's green box, and verdicts are small ✓ and ✗ marks.
- **Showpiece moves:** exactly five, each used once, for one meaning, on the slide where it means most (and entered in the shared calculus ledger):
  - **`Matrix` with entry-level highlights** (S4-2): a 3 × 2 matrix's columns lift out of its brackets, take the weights 4 and 5 from X, and add up to (14, 5, 12); then its rows give the same answer.
  - **A `ValueTracker` driving an `always_redraw` family** (S6-2): the level c sweeps up a graph that switches off at distance 1, and the level set ±√c and its sphere ride along, until at c = 1 they find nothing.
  - **`ApplyPointwiseFunction`** (S12-2): the polar map (t, θ) ↦ (t cos θ, t sin θ) bends a grid rectangle into a 2-radian slice of the unit disk, its edge t = 0 crushed to one point.
  - **A `ThreeDScene` with a `Surface`** (S13-2): a wireframe unit sphere turns a quarter turn about the x axis, then carries a point from the plane up onto the sphere, round, and back down to the plane.
  - **`MovingCameraScene` zoom** (S15-4): the camera zooms ten times onto 1/(1 + u)² and its two straight-line approximations; L₁'s gap keeps its size in the frame, L₂'s vanishes.

  Everything else is plain Manim motion: `Create`, `Write`, `FadeIn`/`FadeOut`, `.animate` (with `path_arc` where a thing arcs), `GrowArrow`, `GrowFromEdge`, `Rotate`, `MoveAlongPath`, `ReplacementTransform`, `TransformFromCopy`, `Swap`, `LaggedStart`, `Indicate`, `Flash`, `Circumscribe` and the rate functions. Four other slides use a `ThreeDScene` with a fixed camera (S3-1, S3-2, S8-1, S8-3), and S13-2's showpiece keeps its camera fixed too; no other slide moves a camera, drives a figure from a tracker, maps points through a function or highlights matrix entries. No slide uses `TransformMatchingTex`. Showpiece parameters are unchecked at full size (Appendix C).
- **Labels:** anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A lists them.
- **Maths on screen:** 1/2 or `\tfrac12`, never ½; ⇒ and ⇔, never ⟹ or ⟺; real subscripts and superscripts (`x_1`, `\|X\|^2` in `MathTex`); norms as `\|X\|`, set by LaTeX, never a mono ‖ glyph.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 13:50 of recorded speech (830.2 s over 34 frames, including twelve 4.0 s pauses), about **14:11** with ~0.6 s per scene for tails and gaps. 17 sections, 34 slides. |
| **Assumed audience** | Viewers who have just met functions from ℝⁿ to ℝᵐ, matrices of linear maps, level sets and graphs, images and composites. The three toolkit slides recap these; they don't teach them from scratch. |
| **Thesis** | A linear function is read straight off its formula into a matrix, one row per output and one column per input, and its output is the columns mixed in the amounts X gives. A level set is found by solving f = c, and the answer is a shape: points, circles, spheres, planes, lines through a missing point. A map is understood by following a few points or one coordinate through it. And a linear approximation's error is the square of the step, which is why keeping one more Taylor term is worth it. |
| **One-line answer** | Read the coefficients, solve f(X) = c, follow the points: every one of the twelve comes down to one of those three moves. |

**Terminology (all already in the recorded voiceover; each gets a plain caption the first time):**
- **Linear function**, **dot product with a fixed vector C**, **matrix** (m × n: m outputs, n inputs), **row**, **column**, **coefficients**, the **standard vectors** E₁, …, Eₙ.
- **Level set** (the c level set of f: every X with f(X) = c), **empty**, **domain**, **unit ball**, **sphere**, **plane**, **perpendicular**, **unit vector**.
- **Image** of a set, **composite** (S⁻¹ ∘ L ∘ S, "S inverse after L after S"), **radius**, **sector** (shown as *a slice of the unit disk*), **radian**, **stereographic projection**, **north pole**, **half-plane**, **quarter turn**.
- **Linear approximation**, **Taylor's theorem** with the derivative evaluated somewhere between 0 and u, **relative error**, **order of** ‖U‖ / ‖U‖².

### Notation on screen
- **Vectors are capital letters** (X, U, V, A, C, Eⱼ, Vⱼ), numbers are lower case; components are real subscripts: `x_1`, `s_3` in `MathTex`, never `x1` and never a printed underscore.
- **Formulas:** `f(X) = C\cdot X`, `F(X) = CX`; `L(X) = x_1V_1 + \dots + x_nV_n`; `\|X\| = \sqrt c`; `x = \pm\sqrt{\frac{1+c}{1-c}}\,y`; `F(t, \theta) = (t\cos\theta, t\sin\theta)`; `S(x, y) = \frac{(2x,\ 2y,\ x^2 + y^2 - 1)}{1 + x^2 + y^2}`, `S^{-1}(s_1, s_2, s_3) = \frac{(s_1, s_2)}{1 - s_3}`, `L(x, y, z) = (x, z, -y)`; `\|A + U\|^2 = \|A\|^2 + 2A\cdot U + \|U\|^2`; `(a^2 + u)^{-3/2}`.
- **Matrices** are `Matrix` mobjects with square brackets; rows are read left to right in input order x₁, x₂, ….
- **Never more than ~6 lines of working on screen at once.** Each line appears when the voice reaches it; its reason, if any, sits in small dim text to its right.
- **Above three dimensions, show the list of numbers and the algebra, never a fake picture** (ℝ⁴ in Problem 11, ℝ⁵ in Problems 1 and 4: rows of cells and a dim *(no picture)*).

### Visual language
- **Ground and type:** near-black ground `#16181d`, warm ink `#ebe7e0`, dim ink `#8b919c`, hairline `#343a46`, grid lines `#262b34`, axes `#4a505c`. Prose in **Figtree**; numbers in chips and readouts in **JetBrains Mono**; maths in **`MathTex`** (LaTeX via TinyTeX). Noto Sans covers any symbol Figtree lacks (ℝ, ⟂, ⇒, ∅ in captions).
- **Colour code, the series' (from *Close Enough*), as Manim colours:**
  - **paper `#c9ced6`:** plain numbers, coordinates, axes labels; **slate `#9aa3b5`:** grids, cards, wireframes;
  - **blue `#6aa9ff`:** inputs: points of the domain, the domain itself, X and its entries' slots, the rectangle of Problem 9;
  - **amber `#ffbf5e`:** outputs and levels: values, graphs, level values c, parameters t, the level curves themselves; and the countdown ring;
  - **lilac `#b39dff`:** functions, matrices and maps (S, L, S⁻¹, F), the Machine, the stencil card;
  - **teal `#5fd3e0`:** measurement: norms, radii, distances, the normal vector C, rulers;
  - **red `#ff6b6b`:** failure: a missing point, an empty level set, a forbidden line, the large error;
  - **green `#5fd99a`:** the final answer box, ✓, and the small error that is the point of Problem 12.
- **Motion:** one step of working per beat; formulas change in place, never cut; 3-D surfaces and solids are light wireframes in a fixed oblique view, except S13-2's turning sphere.

### Recurring elements
1. **The chrome:** a section pill top-left (*Problem 4 of 12 · A function that switches off*, *Toolkit · Level sets*, *Intro*, *Outro*, in Figtree on a slate pill with an opaque backing) and a segmented progress bar along the bottom, one segment per scene grouped by section (34 segments in 17 groups), the current one lit. Both are static within a scene.
2. **The countdown ring:** amber, 4 s, top-right, a tick per second and a chime when it empties. On the twelve question slides only.
3. **The problem card (the frame template).** On a question slide the card slides in at the left and builds as the question is read; any picture the question needs sits at the right. On the first work slide of a problem it **shrinks to a strip along the top**, the part being worked lit and the rest dim; the working builds below; the final answer lands in a **green answer box**; and the takeaway is a **banner along the bottom**, set as the voice reads it (left of the toolkit chip).
4. **The toolkit card and its corner chip.** A slate card titled by topic, built row by row, never more than four rows, each with a one-line instance. When the voice says so ("We'll keep these in the corner", "Into the corner they go") it shrinks to a small chip at the **bottom-right**, above the progress bar (never the top-right, which belongs to the ring). When a step uses a row, that row's dot on the chip glows amber (S4-2, S12-2, S14-2, S15-2, S15-3). A new toolkit replaces the chip's contents.

The old deck's motifs (the Machine, Floor and Surface, the Nested Shells, the Coordinate Map, the Landscape) are no longer recurring: each survives as one slide's own device (the Machine in S1-1, floor-to-graph in S5-1, the shells in S8-2, the rectangle-to-slice map in S12-2).

### The twelve problems (answers machine-checked; Appendix A)

| # | Source | Toolkit | Short title | Answer |
|---|---|---|---|---|
| 1 | 2.1 | Linear functions and matrices | Seven functions as matrices | (a) (1, 2) · X (b) (1, 2, 0) · X (c) [1 0; 1 2] (d) [1 0 0; 1 2 0] (e) [0 −1 0 1; −1 0 1 0; 5 1 0 0; 1 1 1 1] (f) [1 0; 5 0; 0 −1; −2 0; 0 1] (g) (f) plus three zero columns, 5 × 5 |
| 2 | 2.5 | Linear functions and matrices | A plane as a level set | ℓ(x, y, z) = 2x + 3y − z = (2, 3, −1) · X (or any nonzero multiple) |
| 3 | 2.15 | Linear functions and matrices | The output is a combination of columns | L(X) = x₁L(E₁) + ⋯ + xₙL(Eₙ) = x₁V₁ + ⋯ + xₙVₙ |
| 4 | 2.3 | Level sets | A function that switches off | c = 0: origin plus ‖X‖ ≥ 1; 0 < c < 1: ‖X‖ = √c (±√c; sphere; sphere in ℝ⁵); else empty |
| 5 | 2.11 | Level sets | Three rings of level sets | (a) 0; unit circle; radius √2 (b) 0; unit circle; radius 2 (c) empty; unit circle; radius 1/√2 |
| 6 | 2.13 | Level sets | Spheres and planes | (a) radii 1/√2, 1, √2 (b) 1/2, 1, 2 (c) √2, 1, 1/√2 (d) planes through cU ⟂ U |
| 7 | 2.17 | Level sets | Two vector fields, measured | f = 1: ℝⁿ minus 0; f = 2 nowhere; g = 1, 2, 4: spheres of radius 1, 1/√2, 1/2 |
| 8 | 2.9 | Level sets | Lines through a missing point | x = ±√((1 + c)/(1 − c)) y, origin removed, −1 ≤ c < 1; c = 1 none with y ≠ 0; |c| > 1 empty |
| 9 | 2.19 | Maps and approximations | Running out along radii | F(t, θ) = (t cos θ, t sin θ); the slice of the unit disk between angles −1 and 1 |
| 10 | 2.21 | Maps and approximations | Turn the sphere, move the plane | ‖L(X)‖ = ‖X‖; the right half-plane goes onto itself (**corrected**; Appendix A) |
| 11 | 2.7 | Maps and approximations | The error is the square of the step | f − g = ‖U‖² < 10⁻⁴ |
| 12 | 2.23 | Maps and approximations | Where the gravity approximations come from | the two Taylor forms; G(A) + L₁(U) + O(‖U‖), G(A) + L₂(U) + O(‖U‖²) |

### Pause beats (4 s countdown ring each)
1. **S2.1, Seven functions as matrices.** *(Read off the coefficients, one row per output, one column per input: (a) C = (1, 2); (b) C = (1, 2, 0), x₃ unused; (c) [1 0; 1 2]; (d) [1 0 0; 1 2 0]; (e) [0 −1 0 1; −1 0 1 0; 5 1 0 0; 1 1 1 1], the third output x₂ + 5x₁ read in input order as 5, 1, 0, 0; (f) the 5 × 2 [1 0; 5 0; 0 −1; −2 0; 0 1]; (g) the same rows with three zero columns, 5 × 5.)*
2. **S3.1, A plane as a level set.** *(Bring z across: 2x + 3y − z = 0, so ℓ(x, y, z) = 2x + 3y − z = (2, 3, −1) · X; any nonzero multiple works. C = (2, 3, −1) is perpendicular to the plane.)*
3. **S4.1, The output is a combination of columns.** *(X = x₁E₁ + ⋯ + xₙEₙ; by linearity L(X) = x₁L(E₁) + ⋯ + xₙL(Eₙ); and L(Eⱼ) = CEⱼ is column j, Vⱼ. Example: [1 2; 0 1; 3 0][4; 5] = 4(1, 0, 3) + 5(2, 1, 0) = (14, 5, 12).)*
4. **S6.1, A function that switches off.** *(Inside the ball f runs over [0, 1). c = 0: the origin together with everything at distance ≥ 1. 0 < c < 1: ‖X‖ = √c: (a) the two points ±√c, (b) the sphere of radius √c, (c) the sphere of radius √c in ℝ⁵. Every other c, including c = 1, is empty.)*
5. **S7.1, Three rings of level sets.** *((a) the origin; the unit circle; the circle of radius √2. (b) the origin; the unit circle; the circle of radius 2. (c) empty, since 1/(x² + y²) is never 0; the unit circle; the circle of radius 1/√2. The empty one is (c) at c = 0.)*
6. **S8.1, Spheres and planes.** *((a) spheres of radius 1/√2, 1, √2. (b) 1/2, 1, 2. (c) √2, 1, 1/√2. (d) X = aU + V with V ⟂ U gives U · X = a, so U · X = c is X = cU + V: the plane through cU perpendicular to U; three parallel planes at distances 1/2, 1, 2 along U.)*
7. **S9.1, Two vector fields, measured.** *(f(X) = ‖X‖/‖X‖ = 1: f = 1 is all of ℝⁿ except the origin, and f is never 2. g(X) = ‖X‖/‖X‖³ = 1/‖X‖², so g = 1, 2, 4 are the spheres of radius 1, 1/√2, 1/2.)*
8. **S10.1, Lines through a missing point.** *(With m = x/y: (m² − 1)/(m² + 1) = c, so m² = (1 + c)/(1 − c), which needs −1 ≤ c < 1. Each level set is the pair of lines x = ±√((1 + c)/(1 − c)) y with the origin removed: c = 0 gives x = ±y, c = 1/2 gives x = ±√3 y, c = −1 the y-axis. c = 1 has no points with y ≠ 0 (it is the x-axis), and |c| > 1 is empty.)*
9. **S12.1, Running out along radii.** *((a) F(t, θ) = (t cos θ, t sin θ). (b) The slice of the unit disk between the angles −1 and 1 radian, 2 radians wide, tip at the origin; the edge t = 0 goes to the origin.)*
10. **S13.1, Turn the sphere, move the plane.** *(‖L(x, y, z)‖² = x² + z² + y² = 1 on the unit sphere, so L, a quarter turn about the x-axis, maps the sphere onto itself, and S⁻¹ ∘ L ∘ S maps the plane to itself (except the one point (0, −1), which goes to N). The first coordinate keeps the sign of x through all three steps, so the right half-plane goes onto itself. Aside: S⁻¹LS(x, y) = (2x, x² + y² − 1)/(x² + (y + 1)²), and the upper half-plane goes onto the unit disk.)*
11. **S14.1, The error is the square of the step.** *(f(X) = ‖A + U‖² = ‖A‖² + 2A · U + ‖U‖² = g(X) + ‖U‖², so f − g = ‖U‖²; and ‖U‖ < 10⁻² ⇒ ‖U‖² < 10⁻⁴.)*
12. **S15.1, Where the gravity approximations come from.** *((a) h(u) = (a² + u)^(−3/2): h(0) = a⁻³, h′ = −(3/2)(a² + u)^(−5/2), h″ = (15/4)(a² + u)^(−7/2); Taylor gives the two forms, with 15/8 = (1/2)(15/4). (b) ‖A + U‖² = a² + u with a = ‖A‖, u = 2A · U + ‖U‖², so G(A + U) = (A + U)h(u), and the two forms give two formulas. (c) In the first, ‖A‖⁻³(A + U) = G(A) + L₁(U) and the rest carries a factor u: large, of order ‖U‖. In the second, −(3/2)‖A‖⁻⁵(2A · U)A = −3(A · U)A/‖A‖⁵ completes L₂(U), and every leftover has U twice: small, of order ‖U‖².)*

---

## S0. Intro (~0.3 min)

**S0.1: How this works**
- *Pause and Map: Level Sets and Linear Maps*: twelve problems on functions of several variables: matrices, level sets, and maps.
- Each problem: the question, four seconds of quiet to pause and work it out, then the answer together.
- The four-step strip: Question → 4 s → Answer → In plain words.

*Voiceover (recorded, F01, 15.1 s; cues s1 6.16 · s2 10.64):*
> [warm] Twelve problems on functions of several variables: matrices, level sets, and maps. {s1} [clear, steady voice] For each one, I'll read the question, then give you four seconds of quiet. {s2} That's your cue to pause the video and work it out. Then we'll go through it together.

*Animation, slide S0-1 · How this works*
- On "Twelve" (0.08 s) the title writes high in the frame, *Pause and Map* in ink and *Level Sets and Linear Maps* dim below. Three small glyphs set under it as their topics are named: on "matrices," (3.44 s) a lilac pair of matrix brackets, on "level" (4.32 s) an amber closed contour, on "maps." (5.28 s) a lilac arrow from a small square to a bent copy of it.
- **The device: a four-chip strip that a token walks along.** s1 (6.16 s): the title rises, and an empty strip of four slate chips draws under it (`Create`). On "question," (8.00 s) chip 1 fills, *Question*, and a small blue token sits on it. On "four" (9.04 s) the token steps to chip 2, which holds a miniature amber ring and *4 s*; on "quiet." (9.84 s) the miniature ring runs one quick 4-3-2-1 (0.7 s, labelled *demo*; no ticks, and it is not the top-right ring).
- s2 (10.64 s): on "pause" (11.52 s) a pause glyph blinks once over chip 2. On "work" (12.64 s) the token steps to chip 3, *Answer*; on "together." (14.48 s) to chip 4, *In plain words*, and the finished strip settles under the title.

---

## S1. Toolkit: linear functions and matrices (~0.4 min) *[§2.1: Def. 2.3, Thm 2.1]*

**S1.1: Toolkit: linear functions and matrices**
- **Linear:** `L(aU) = aL(U)` and `L(U + V) = L(U) + L(V)`.
- **One output:** every linear ℓ from ℝⁿ to ℝ is `ℓ(X) = C · X` for one fixed vector C.
- **m outputs:** every linear L from ℝⁿ to ℝᵐ is `L(X) = CX`, C an m × n matrix; row k of C holds the coefficients of output k.
- **Standard vectors:** `X = x₁E₁ + ⋯ + xₙEₙ`.

*Voiceover (recorded, F02, 23.5 s; cues s1 1.84 · s2 5.20 · s3 9.76 · s4 17.44 · s5 22.00):*
> Here's the first toolkit. {s1} A linear function respects scaling and adding. {s2} One with a single output is a dot product with a fixed vector C. {s3} One with m outputs is a matrix times X, and row k of the matrix holds the coefficients of output k. {s4} And every X is built from the standard vectors, E one to E n. {s5} We'll keep these in the corner.

*Animation, slide S1-1 · Toolkit: linear functions and matrices*
- On "toolkit." (0.80 s) the toolkit card (recurring element 4) sets at the left, empty, titled *Linear functions and matrices*. s1 (1.84 s): on "scaling" (3.28 s) row 1 writes `L(aU) = aL(U)`; on "adding." (4.16 s) `L(U + V) = L(U) + L(V)` joins it.
- s2 (5.20 s): on "dot" (6.96 s) row 2, `\ell(X) = C\cdot X`, C in lilac; on "C." (8.80 s) its instance, *e.g.* `x_1 - 4x_2 = (1, -4)\cdot X`.
- **The device: a machine whose output wires spell out the rows.** s3 (9.76 s): on "matrix" (11.44 s) row 3 writes `L(X) = CX`, and at the right a lilac box (the Machine) sets with three blue input slots x₁, x₂, x₃ and two amber spouts, computing `(x_2 - x_3,\ 3x_1 + x_3)` (*for example*). On "row" (13.36 s) thin wires run from all three slots into spout 1, each tagged with its coefficient 0, 1, −1, and the tags slide out in a line into row 1 of a 2 × 3 matrix beside the box; on "coefficients" (15.20 s) spout 2's wires, tagged 3, 0, 1, do the same for row 2. On "k." (16.40 s) a caption under the matrix: *row k = output k's coefficients*.
- s4 (17.44 s): the Machine fades. On "standard" (19.32 s) row 4 writes `X = x_1E_1 + \dots + x_nE_n`, the E's blue; on "E" (20.24 s) its instance, `(3, 5) = 3E_1 + 5E_2`.
- s5 (22.00 s): on "keep" (22.24 s) the card shrinks into its corner chip at the bottom-right (0.7 s), four row dots visible.

---

## S2. Problem 1: Seven functions as matrices (~1.1 min) *[2.1]*

**S2.1: Q: seven functions as matrices**
- *Problem 1 of 12.* Write each linear function as `f(X) = C · X` or `F(X) = CX`:
  - (a) `f(x₁, x₂) = x₁ + 2x₂`  (b) `f(x₁, x₂, x₃) = x₁ + 2x₂`
  - (c) `F(x₁, x₂) = (x₁, x₁ + 2x₂)`  (d) `F(x₁, x₂, x₃) = (x₁, x₁ + 2x₂)`
  - (e) `F(x₁, …, x₄) = (x₄ − x₂, x₃ − x₁, x₂ + 5x₁, x₁ + x₂ + x₃ + x₄)`
  - (f) `F(x₁, x₂) = (x₁, 5x₁, −x₂, −2x₁, x₂)`  (g) the same five outputs, but `F(x₁, …, x₅)`
- Watch how many inputs each one takes.

*Voiceover (recorded, F03, 19.1 s; cues s1 13.36; gap 4.0 s at 15.15):*
> Problem one. Here are seven linear functions. Write each one as a dot product with a vector C, or as a matrix C times X. Watch how many inputs each one takes. {s1} Pause the video and try it. `<gap 4>`

*Animation, slide S2-1 · Q: seven functions as matrices*
- On "Problem" (0.00 s) the pill reads *Problem 1 of 12 · Seven functions as matrices*, and the problem card (recurring element 3) slides in from the left. On "seven" (2.12 s) its seven lines (a)–(g) write one after another (`LaggedStart`, lag 0.15, 1.6 s).
- On "dot" (5.28 s) a lilac header chip `f(X) = C\cdot X` sets above the card; on "matrix" (8.08 s) a second, `F(X) = CX`.
- **The device: every function's inputs counted onto a chip.** On "inputs" (11.36 s) each line's argument list flashes blue in turn and a small blue count chip drops into the left margin: 2, 3, 2, 3, 4, 2, 5 (`LaggedStart`, 0.9 s). The look-alike pairs (a)/(b), (c)/(d) and (f)/(g) are now told apart by their chips alone.
- s1 (13.36 s): on "try" (14.48 s) the countdown ring (recurring element 2) sets top-right. **Pause:** from 15.15 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S2.2: W: (a)–(d), read off the coefficients**
- (a) **C = (1, 2)**. (b) **C = (1, 2, 0)**: x₃ is an input that's never used, so its coefficient is 0.
- (c) **C = [1 0; 1 2]** (2 × 2), one row per output. (d) **C = [1 0 0; 1 2 0]** (2 × 3): the same rows with a column of zeros for x₃.

*Voiceover (recorded, F04, 22.1 s; cues s1 0.00 · s2 4.80 · s3 12.96 · s4 18.48):*
> {s1} Read off the coefficients. In a, C is one, two. {s2} In b, there's a third input that never appears, so its coefficient is zero: C is one, two, zero. {s3} In c, each output gives a row: one, zero, then one, two. {s4} And d is the same, with a column of zeros for x three.

*Animation, slide S2-2 · W: (a)–(d), read off the coefficients*
- s1 (0.00 s): on "Read" (0.00 s) the problem card shrinks to the strip along the top (recurring element 3), (a)–(d) lit, (e)–(g) dim. On "a," (2.20 s) `x_1 + 2x_2` sets large at the left, with an empty pair of slots `C = (\ \ ,\ \ )` to its right.
- **The device: coefficients lift off the formula into their slots, and an unused input shows up as a ghost term.** On "one," (3.44 s) a small 1 materialises in front of x₁ (the coefficient nobody writes) and flies into the first slot (`TransformFromCopy`); on "two." (4.08 s) the 2 flies into the second. The slots close into the green answer box `C = (1, 2)`.
- s2 (4.80 s): on "b," (5.04 s) the same formula over three blue input slots x₁, x₂, x₃. On "never" (6.88 s) a dashed, dim ghost term `+\ 0x_3` fades in at its end; on "zero:" (9.28 s) its 0 lifts out into the third slot, and on "one," (11.04 s) the box closes: `C = (1, 2, 0)`.
- s3 (12.96 s): on "c," (13.20 s) `F = (x_1,\ x_1 + 2x_2)` with its two outputs stacked as two lines. On "row:" (14.96 s) an empty 2 × 2 `Matrix` opens beside them; on "one," (15.84 s) and "zero," (16.36 s) line 1's coefficients drop into row 1, and on "one," (17.28 s) and "two." (17.76 s) line 2's into row 2.
- s4 (18.48 s): on "d" (18.72 s) the matrix copies down under a three-slot header; on "column" (20.12 s) a third column of zeros grows from its right edge (`GrowFromEdge`), and on "three." (21.44 s) its header *x₃* lights: `[1 0 0; 1 2 0]`, green box.

**S2.3: W: (e)–(g), one row per output**
- (e) Each output's coefficients in input order x₁, x₂, x₃, x₄: **[0 −1 0 1; −1 0 1 0; 5 1 0 0; 1 1 1 1]**. The third output, x₂ + 5x₁, becomes 5, 1, 0, 0.
- (f) Five outputs, two inputs: the 5 × 2 matrix **[1 0; 5 0; 0 −1; −2 0; 0 1]**.
- (g) Five inputs, two used: the same rows with three columns of zeros, **5 × 5**.
- Banner: *One row per output, one column per input.*

*Voiceover (recorded, F05, 25.8 s; cues s1 0.00 · s2 10.80 · s3 16.08 · s4 22.88):*
> {s1} For e, put each output's coefficients in input order. The third output, x two plus five x one, becomes five, one, zero, zero. {s2} f has five outputs and two inputs, so its matrix is five by two. {s3} And g takes five inputs but uses only two, so it's the same matrix with three columns of zeros. {s4} One row per output, one column per input.

*Animation, slide S2-3 · W: (e)–(g), one row per output*
- s1 (0.00 s): the strip lights (e)–(g). On "e," (0.24 s) (e)'s four outputs stack at the left; on "order." (3.60 s) an empty 4 × 4 `Matrix` sets at the right under blue column headers x₁ x₂ x₃ x₄, and rows 1, 2 and 4 fill from their lines (`LaggedStart`, 0.8 s).
- **The device: an out-of-order term swapped into input order before it is read.** On "third" (4.84 s) output 3, `x_2 + 5x_1`, lights amber. On "becomes" (7.92 s) its two terms trade places along crossing arcs (`Swap`): `5x_1 + x_2`. Then row 3 fills as it is said: on "five," (8.48 s) 5, on "one," (8.96 s) 1, on "zero," (9.36 s) 0, on "zero." (9.76 s) 0.
- s2 (10.80 s): on "f" (10.80 s) (e)'s matrix slides up and dims, and (f)'s five outputs stack. On "outputs" (11.68 s) they are numbered 1 to 5 down the left in amber; on "inputs," (12.64 s) x₁ and x₂ are numbered 1, 2 across the top in blue. On "five" (14.64 s) the 5 × 2 matrix writes between the two counts, and on "two." (15.20 s) its size tag `5 \times 2`.
- s3 (16.08 s): on "five" (17.04 s) the blue count across the top runs on to 5 (x₁ … x₅); on "three" (21.08 s) three zero columns grow from the matrix's right edge (`LaggedStart` of `GrowFromEdge`), and on "zeros." (21.84 s) the tag becomes `5 \times 5`, green box.
- s4 (22.88 s): on "One" (22.88 s) the banner (recurring element 3): *One row per output, one column per input.*

---

## S3. Problem 2: A plane as a level set (~0.6 min) *[2.5]*

**S3.1: Q: a plane as a level set**
- *Problem 2 of 12.* The plane `z = 2x + 3y` in ℝ³ is the 0 level set of a linear function ℓ from ℝ³ to ℝ. Find ℓ.

*Voiceover (recorded, F06, 15.7 s; cues s1 10.96; gap 4.0 s at 11.73):*
> Problem two. The plane z equals two x plus three y is the zero level set of some linear function from R three to R. Find one. {s1} Your turn. `<gap 4>`

*Animation, slide S3-1 · Q: a plane as a level set*
- On "Problem" (0.00 s) the pill reads *Problem 2 of 12* and the card sets at the left. The scene is a `ThreeDScene` with a fixed camera (φ = 70°, θ = −50°; it never moves); `ThreeDAxes` stand at the right, and the card, the chrome and the ring are fixed in frame.
- **The device: the plane built from its own equation, height by height.** On "plane" (1.68 s) a 3 × 3 grid of blue floor points appears at x, y ∈ {−1, 0, 1}. On "equals" (2.64 s) each point rises on an amber stalk to its height 2x + 3y (`LaggedStart`, 1.2 s; the tallest, at (1, 1), reaches 5, the lowest, at (−1, −1), −5). On "y" (4.40 s) a translucent slate plane spans the nine tips.
- On "zero" (5.28 s) the plane is tagged `\ell = 0` in lilac. On "function" (7.12 s) `\ell : \mathbb{R}^3 \to \mathbb{R}` sets on the card, and on "Find" (9.60 s) `\ell(x, y, z) = \;?`.
- s1 (10.96 s): on "turn." (11.12 s) the ring sets top-right. **Pause:** from 11.73 s the ring empties over 4.0 s, ticks and a chime. Nothing else moves.

**S3.2: W: bring z across**
- Bring z across: `2x + 3y − z = 0`.
- **ℓ(x, y, z) = 2x + 3y − z**, that is `ℓ(X) = (2, 3, −1) · X`. Any nonzero multiple works as well.
- The vector C = (2, 3, −1) sticks straight out of the plane.
- Banner: *A plane through the origin is where some dot product is zero.*

*Voiceover (recorded, F07, 22.9 s; cues s1 0.00 · s2 5.84 · s3 16.00 · s4 19.20):*
> {s1} Bring z across: two x plus three y minus z equals zero. {s2} So ell is two x plus three y minus z, a dot product with two, three, minus one. Any nonzero multiple works as well. {s3} And that vector C sticks straight out of the plane. {s4} A plane through the origin is where some dot product is zero.

*Animation, slide S3-2 · W: bring z across*
- s1 (0.00 s): the card shrinks to the strip; the plane from S3.1 stays at the right under the same fixed camera. On "Bring" (0.00 s) `z = 2x + 3y` sets at the left.
- **The device: z hops the equals sign, and the coefficients it leaves behind stand up as the normal.** On "across:" (0.76 s) the z lifts and arcs over the = sign to the far end (`.animate(path_arc=-PI/2)`), turning into `-z` as it lands, while a 0 rises into its old place: on "zero." (4.88 s) the line reads `2x + 3y - z = 0`.
- s2 (5.84 s): on "ell" (6.24 s) `\ell(x, y, z) = 2x + 3y - z` writes into the green answer box. On "dot" (10.16 s) `= (2, 3, -1)\cdot(x, y, z)` follows, and its three coefficients light amber in turn, on "two," (11.20 s), "three," (11.92 s) and "minus" (12.48 s). On "multiple" (14.32 s) a dim line under the box: *or any nonzero multiple, e.g. 2ℓ or −ℓ*.
- s3 (16.00 s): on "vector" (16.32 s) the three amber coefficients fly to the origin of the 3-D plot and become one teal `Arrow3D`, C = (2, 3, −1) (*drawn at 1/2 scale*); on "straight" (17.60 s) a small right-angle mark draws where it leaves the plane.
- s4 (19.20 s): on "A" (19.20 s) the banner: *A plane through the origin is where some dot product is zero.*

---

## S4. Problem 3: The output is a combination of columns (~0.8 min) *[2.15]*

**S4.1: Q: the output is a combination of columns**
- *Problem 3 of 12.* L is linear from ℝⁿ to ℝᵐ, and its matrix has columns V₁, …, Vₙ. Show that `L(X) = x₁V₁ + ⋯ + xₙVₙ`.

*Voiceover (recorded, F08, 14.1 s; cues s1 9.52; gap 4.0 s at 10.11):*
> Problem three. Show that a linear function's output is a combination of the columns of its matrix, with the entries of X as the coefficients. {s1} Try it. `<gap 4>`

*Animation, slide S4-1 · Q: the output is a combination of columns*
- On "Problem" (0.00 s) the pill reads *Problem 3 of 12* and the card sets.
- **The device: the matrix as a rack of column slabs.** On "linear" (2.16 s) a generic m × n matrix C sets at the right as one lilac block, with a blue column X beside it. On "columns" (4.96 s) the block splits into n vertical slabs that part slightly (`.animate.arrange`, 0.6 s); on "matrix," (5.68 s) they are labelled V₁, V₂, …, Vₙ.
- On "entries" (6.88 s) the entries x₁, …, xₙ of X light amber; on "coefficients." (8.24 s) the goal writes on the card, `L(X) = x_1V_1 + \dots + x_nV_n`, its x's amber and its V's lilac.
- s1 (9.52 s): on "Try" (9.52 s) the ring sets. **Pause:** from 10.11 s, 4.0 s; only the ring moves.

**S4.2: W: linearity picks out the columns**
- Write `X = x₁E₁ + ⋯ + xₙEₙ`. Linearity: `L(X) = x₁L(E₁) + ⋯ + xₙL(Eₙ)`.
- `L(Eⱼ) = CEⱼ` is column j of C, which is Vⱼ. **L(X) = x₁V₁ + ⋯ + xₙVₙ.**
- Example: `[1 2; 0 1; 3 0][4; 5] = 4(1, 0, 3) + 5(2, 1, 0) = (14, 5, 12)`, the same as working row by row.
- Banner: *A matrix times X is its columns, mixed in the amounts X gives.*

*Voiceover (recorded, F09, 33.0 s; cues s1 0.00 · s2 2.32 · s3 11.60 · s4 15.28 · s5 19.36 · s6 28.24):*
> {s1} Write X with the standard vectors, {s2} and use linearity: L of X is x one times L of E one, plus and so on, up to x n times L of E n. {s3} And the matrix times E j is just column j. {s4} So the output is the columns, weighted by the entries of X. {s5} A quick example: four of the first column plus five of the second gives fourteen, five, twelve, the same as working row by row. {s6} A matrix times X is its columns, mixed in the amounts X gives.

*Animation, slide S4-2 · W: linearity picks out the columns*
- s1 (0.00 s): the card shrinks to the strip, and the toolkit chip's row 4 (standard vectors) glows amber. On "standard" (1.12 s) `X = x_1E_1 + \dots + x_nE_n`. s2 (2.32 s): on "linearity:" (2.72 s) `L(X) = L(x_1E_1 + \dots + x_nE_n)`; on "times" (5.76 s) each x steps out in front of its own L (`.animate`, small `path_arc`), and by "n." (10.88 s) the line reads `= x_1L(E_1) + \dots + x_nL(E_n)`.
- s3 (11.60 s): on "matrix" (11.84 s) a generic `Matrix` C (entries c₁₁ … c_mn) times E_j, a column of zeros with one amber 1 in place j. On "column" (14.00 s) column j of C stays lit and the rest dim to 30 % (entry-level highlight); on "j." (14.40 s) `CE_j = V_j`. s4 (15.28 s): on "columns," (16.48 s) each L(E_j) in the line above becomes V_j (`ReplacementTransform`, term by term), and the green answer box closes: `L(X) = x_1V_1 + \dots + x_nV_n`.
- **`Matrix` with entry-level highlights, the video's only one.** s5 (19.36 s): on "example:" (19.68 s) `[1 2; 0 1; 3 0]` times `[4; 5]` writes below the box (*for example*). On "four" (20.72 s) column 1 lifts out of the brackets (a copy of `get_columns()[0]`) and the 4 from X flies onto it: `4(1, 0, 3)`; on "five" (22.40 s) column 2 lifts out: `5(2, 1, 0)`. The two scaled columns slide side by side and add entry by entry into one result column, each entry landing as it is said: on "fourteen," (23.84 s) 14, on "five," (24.84 s) 5, on "twelve," (25.28 s) 12.
- On "row" (26.96 s) a highlight sweeps the matrix's three rows in turn (`get_rows()`, 0.35 s each: 1·4 + 2·5, 0·4 + 1·5, 3·4 + 0·5), each landing on the same entry with a small ✓. s6 (28.24 s): on "A" (28.24 s) the banner: *A matrix times X is its columns, mixed in the amounts X gives.*

---

## S5. Toolkit: level sets (~0.4 min) *[§2.1: Def. 2.1, Def. 2.5, Examples 2.7–2.10]*

**S5.1: Toolkit: level sets**
- **Level set:** the c level set of f is every X where f(X) = c. It can be empty.
- **Domain:** if none is given, it's wherever the formula makes sense.
- **A fixed distance from the origin,** ‖X‖ = r > 0: two points on a line, a circle in the plane, a sphere in space.
- **Floor to graph:** draw level sets on the floor, lift each to height c, and they sketch the graph.

*Voiceover (recorded, F10, 26.7 s; cues s1 1.92 · s2 8.32 · s3 12.56 · s4 19.92 · s5 25.24):*
> The second toolkit. {s1} The c level set of f is every point where f equals c, and it can be empty. {s2} If no domain is given, it's wherever the formula makes sense. {s3} Points at a fixed distance from the origin make two points on a line, a circle in the plane, and a sphere in space. {s4} And level sets drawn on the floor, then lifted to height c, sketch the graph. {s5} Into the corner they go.

*Animation, slide S5-1 · Toolkit: level sets*
- On "toolkit." (0.56 s) the corner chip opens back up into a fresh toolkit card, titled *Level sets*. s1 (1.92 s): on "level" (2.44 s) row 1, `\{X : f(X) = c\}`; on "empty." (7.28 s) a red ∅ chip with its instance, *e.g. x² + y² = −1*.
- s2 (8.32 s): on "domain" (8.72 s) row 2, with *e.g. 1/(x² + y²): every point but the origin*.
- **The device: points at one distance, multiplying with the dimension.** s3 (12.56 s): on "distance" (13.68 s) row 3, `\|X\| = r`, and at the right a teal radius r lies on a number line from 0. On "two" (15.12 s) two blue points drop at +r and −r. On "circle" (16.80 s) the line becomes the floor of a small plane and twenty-two more points join the two at the same distance, all round (`LaggedStart(FadeIn)`, 0.6 s), closing into a circle; on "sphere" (18.32 s) the circle tips into an equator ellipse and more points scatter over a sphere's outline around it.
- s4 (19.92 s): on "floor," (21.56 s) row 4, and the points give way to a small oblique floor with one amber level curve on it; on "lifted" (22.24 s) the curve rises to height c on dashed stalks, and on "graph." (24.24 s) a faint outline of the graph's surface draws through it.
- s5 (25.24 s): on "corner" (25.60 s) the card shrinks back into the corner chip, which now holds the level-set rows.

---

## S6. Problem 4: A function that switches off (~0.8 min) *[2.3]*

**S6.1: Q: a function that switches off**
- *Problem 4 of 12.* `f(X) = ‖X‖²` when `‖X‖ < 1`, and `f(X) = 0` when `‖X‖ ≥ 1`. Describe the level sets of f when the domain is (a) ℝ, (b) ℝ³, (c) ℝ⁵.

*Voiceover (recorded, F11, 18.8 s; cues s1 14.08; gap 4.0 s at 14.84):*
> Problem four. f is the length of X squared inside the unit ball, and zero outside it. Describe its level sets when X is a number, a point in R three, and a point in R five. {s1} Your turn. `<gap 4>`

*Animation, slide S6-1 · Q: a function that switches off*
- On "Problem" (0.00 s) the pill reads *Problem 4 of 12* and the card sets.
- **The device: the graph over the line drawn in two strokes, with its jump marked.** Axes at the right (x from −2 to 2, f from 0 to 1.2). On "squared" (3.20 s) the cup y = x² draws from x = −1 to 1 (`Create`, 0.6 s); on "ball," (4.80 s) hollow dots mark its ends at (±1, 1). On "zero" (5.60 s) two flat rays draw outward along the axis from filled dots at (±1, 0), and a short dashed drop line marks the jump at each end.
- On "number," (9.68 s) a chip `\mathbb{R}` lights under the graph; on "three," (11.20 s) a chip `\mathbb{R}^3`; on "five." (12.96 s) a chip `\mathbb{R}^5` with a dim *(no picture)*.
- s1 (14.08 s): on "turn." (14.32 s) the ring sets. **Pause:** from 14.84 s, 4.0 s; only the ring moves.

**S6.2: W: zero, a sphere, or nothing**
- Inside the ball, f takes the values from 0 up to, but not including, 1.
- c = 0: **the origin, together with everything at distance ≥ 1**.
- 0 < c < 1: ‖X‖ = √c: (a) **the two points ±√c**; (b) **the sphere of radius √c**; (c) **the sphere of radius √c in ℝ⁵**.
- **Every other c is empty**, including c = 1: f is 1 only at distance 1, where it has already switched off. Banner: *The same formula gives points or spheres; only the dimension changes.*

*Voiceover (recorded, F12, 29.4 s; cues s1 0.00 · s2 4.64 · s3 9.68 · s4 20.56 · s5 24.88):*
> {s1} Inside the ball, f runs from zero up to just below one. {s2} The zero level set is the origin, plus everything at distance one or more. {s3} For c between zero and one, the level set is all X at distance root c: two points on the line, a sphere in R three, and a sphere in R five. {s4} Every other c, even c equals one, gives the empty set. {s5} The same formula gives points or spheres; only the dimension changes.

*Animation, slide S6-2 · W: zero, a sphere, or nothing*
- s1 (0.00 s): the card shrinks to the strip; the graph from S6.1 stays at the left. On "zero" (2.08 s) an amber bracket climbs the f axis from 0, and on "below" (3.36 s) stops with an open end at 1: `[0, 1)`. s2 (4.64 s): on "zero" (4.80 s) the level line c = 0 lies along the x axis and the level set lights blue: on "origin," (6.08 s) the dot at 0, on "everything" (7.12 s) the two rays |x| ≥ 1. A small ℝ³ inset at the right shows the same set: a blue centre dot, and the outside of a unit sphere shaded blue out to the inset's edge.
- **A `ValueTracker` driving an `always_redraw` family, the video's only one.** s3 (9.68 s): the c = 0 highlight dims and c becomes a tracker. The amber level line y = c, the two blue points ±√c where it meets the cup, the inset's teal sphere of radius √c, and two `DecimalNumber` readouts `c` and `\sqrt c` are rebuilt from it every frame. On "between" (10.32 s) c appears at 0.15 (√c ≈ 0.39); on "distance" (14.00 s) it eases up to 0.90 over 1.2 s (√c ≈ 0.95), and everything follows.
- With c at 0.90: on "two" (15.44 s) the two points pulse, *(a) ±√c*; on "sphere" (17.08 s) the inset's sphere pulses, *(b)*; on "five." (19.76 s) a chip sets under it, `\{X \in \mathbb{R}^5 : \|X\| = \sqrt c\}`, *(c), no picture*.
- s4 (20.56 s): on "Every" (20.56 s) c eases on to 1 over 1.0 s; the points run out to the hollow ends of the cup and the sphere grows to the unit sphere. On "even" (21.84 s), at c = 1 exactly, the points find only the hollow dots and vanish: a small red ✗. On "empty" (23.76 s) the level line rises past 1 (0.4 s), then drops below 0 (0.5 s), red both times, and `\varnothing` sets beside the readouts. s5 (24.88 s): on "The" (24.88 s) the banner.

---

## S7. Problem 5: Three rings of level sets (~0.8 min) *[2.11]*

**S7.1: Q: three rings of level sets**
- *Problem 5 of 12.* Describe the level sets c = 0, 1, 2 of (a) `x² + y²`, (b) `√(x² + y²)`, (c) `1/(x² + y²)`. Which one is empty?

*Voiceover (recorded, F13, 14.0 s; cues s1 9.44; gap 4.0 s at 10.03):*
> Problem five. Three functions on the plane, and the level sets zero, one and two of each. One of them is empty. Which? {s1} Try it. `<gap 4>`

*Animation, slide S7-1 · Q: three rings of level sets*
- On "Problem" (0.00 s) the pill reads *Problem 5 of 12* and the card sets along the top half.
- **The device: three blank floors waiting for nine answers.** On "Three" (1.60 s) three small square floors (slate grids) set side by side, headed (a), (b), (c) with their formulas. As the levels are named, a row of empty amber slots drops under each floor, one level at a time: on "zero," (4.32 s) `c = 0`, on "one" (4.96 s) `c = 1`, on "two" (5.64 s) `c = 2`.
- On "empty." (7.60 s) a dashed red ∅ chip appears above the floors; on "Which?" (8.56 s) it glides once along the row and back (`there_and_back`, 0.8 s), settling over none of them.
- s1 (9.44 s): on "Try" (9.44 s) the ring sets. **Pause:** from 10.03 s, 4.0 s; only the ring moves.

**S7.2: W: circles, and one empty set**
- (a) **the origin; the unit circle; the circle of radius √2.**
- (b) **the origin; the unit circle; the circle of radius 2.**
- (c) **empty; the unit circle; the circle of radius 1/√2.** `1/(x² + y²)` is never 0.
- Banner: *All circles about the origin; the formula decides which radius goes with which c.*

*Voiceover (recorded, F14, 31.7 s; cues s1 0.00 · s2 7.76 · s3 14.08 · s4 26.32):*
> {s1} For x squared plus y squared, the level sets are the origin, the unit circle, and the circle of radius root two. {s2} For the square root, the radii are just c: the origin, then one, then two. {s3} For one over x squared plus y squared, c equals zero is empty, because a fraction with a one on top is never zero. Then the unit circle, and the circle of radius one over root two. {s4} All circles about the origin; the formula decides which radius goes with which c.

*Animation, slide S7-2 · W: circles, and one empty set*
- **The device: each ring found on a profile, then swept.** The card shrinks to the strip on s1 (0.00 s). Each floor gets a small side graph of f against the distance r from the origin. A level c is a horizontal amber line on that graph; where it meets the profile, a teal radius of that length drops onto the floor and sweeps its ring (`Rotate` of the radius about the floor's centre, 0.5 s, tracing an amber circle).
- On "x" (0.32 s) floor (a)'s profile r² draws. On "origin," (3.36 s) c = 0 meets it at r = 0: a dot at the centre; on "unit" (4.24 s) c = 1 meets it at r = 1 and the unit ring sweeps; on "root" (6.48 s) c = 2 meets it at r = √2 and that ring sweeps, tagged `\sqrt2`.
- s2 (7.76 s): on "square" (8.00 s) floor (b)'s profile, the diagonal r; on "c:" (10.16 s) it is tagged *r = c*. On "origin," (11.12 s) the dot, on "one," (12.16 s) the unit ring, on "two." (13.12 s) the ring of radius 2.
- s3 (14.08 s): on "one" (14.32 s) floor (c)'s profile 1/r². On "zero" (17.36 s) the level line c = 0 runs along the r axis under the curve and never meets it; on "empty," (18.08 s) a red ✗ fills (c)'s c = 0 slot, and on "never" (20.72 s) `1/(x^2+y^2) \neq 0` sets beside it. On "unit" (22.40 s) the unit ring sweeps; on "root" (25.04 s) the ring of radius 1/√2 (≈ 0.71) sweeps inside it.
- s4 (26.32 s): on "All" (26.32 s) all three floors' rings and dots light together; on "decides" (29.04 s) each floor gets its rule, `r = \sqrt c`, `r = c`, `r = 1/\sqrt c`, and the banner sets.

---

## S8. Problem 6: Spheres and planes (~1.1 min) *[2.13]*

**S8.1: Q: spheres and planes**
- *Problem 6 of 12.* In ℝ³, describe the level sets c = 1/2, 1, 2 of (a) `‖X‖²`, (b) `‖X‖`, (c) `1/‖X‖²`, (d) `U · X`, where U is a unit vector.
- Hint: write X as a vector parallel to U plus a vector orthogonal to U.

*Voiceover (recorded, F15, 22.2 s; cues s1 17.36; gap 4.0 s at 18.21):*
> Problem six. Now in space: the level sets one half, one and two of four functions. The last is U dot X, for a unit vector U. Hint: split X into a piece along U and a piece perpendicular to it. {s1} Your turn. `<gap 4>`

*Animation, slide S8-1 · Q: spheres and planes*
- On "Problem" (0.00 s) the pill reads *Problem 6 of 12* and the card sets; on "functions." (6.80 s) its four functions (a)–(d) write.
- On "last" (8.08 s) (d) lights; on "unit" (10.48 s) a short teal unit vector U sets at the right on `ThreeDAxes` (a `ThreeDScene` with a fixed camera, φ = 70°, θ = −40°; it never moves), tagged `\|U\| = 1`.
- **The device: X as the diagonal of a box with one side along U.** On "Hint:" (12.16 s) a blue arrow X grows from U's foot. On "along" (14.32 s) a dashed side grows along U's line, from the foot to the point under X's tip; on "perpendicular" (15.68 s) a second dashed side rises from there at a right angle to X's tip, with a right-angle mark, and the rectangle closes: *X = (along U) + (⟂ U)*.
- s1 (17.36 s): on "turn." (17.60 s) the ring sets. **Pause:** from 18.21 s, 4.0 s; only the ring moves.

**S8.2: W: (a)–(c), nested spheres**
- (a) ‖X‖² = c: **spheres of radius √c: 1/√2, 1, √2.**
- (b) ‖X‖ = c: **radius c: 1/2, 1, 2.**
- (c) 1/‖X‖² = c: **radius 1/√c: √2, 1, 1/√2.** Larger c, smaller sphere.

*Voiceover (recorded, F16, 17.4 s; cues s1 3.12 · s2 6.96 · s3 9.84):*
> The first three are spheres about the origin. {s1} Length squared equals c gives radius root c. {s2} Length equals c gives radius c. {s3} And one over length squared equals c gives radius one over root c, so the spheres shrink as c grows.

*Animation, slide S8-2 · W: (a)–(c), nested spheres*
- On "The" (0.00 s) the card shrinks to the strip, (a)–(c) lit. On "spheres" (1.20 s) three nests of wireframe spheres set below it, (a), (b) and (c), each nest three spheres drawn as an outline circle with a dashed equator ellipse, oblique, untagged.
- s1 (3.12 s): on "Length" (3.12 s) nest (a) gets its function, `\|X\|^2 = c`; on "root" (5.84 s) its c-tags set from the inside out, each with its radius: c = 1/2 at `1/\sqrt2`, c = 1 at 1, c = 2 at `\sqrt2`, and a small amber arrow, *c grows*, points outward.
- s2 (6.96 s): on "radius" (8.56 s) nest (b), `\|X\| = c`: tags 1/2, 1, 2 from the inside out, its arrow pointing outward.
- **The device: the same shells as (a), with the c-tags running the other way.** s3 (9.84 s): on "one" (10.24 s) nest (c) is drawn as a copy of nest (a)'s shells (`TransformFromCopy`), with `1/\|X\|^2 = c`. On "root" (13.68 s) its tags set: c = 2 on the innermost (`1/\sqrt2`), c = 1 on the middle, c = 1/2 on the outermost (`\sqrt2`). On "shrink" (15.52 s) its amber arrow points inward: *larger c, smaller sphere*.

**S8.3: W: (d), parallel planes**
- `X = aU + V`, with V ⟂ U. Then `U · X = a U · U + U · V = a`.
- So `U · X = c` means `X = cU + V`, V any vector perpendicular to U.
- **The plane through cU, perpendicular to U.** For c = 1/2, 1, 2: three parallel planes, at distances 1/2, 1, 2 along U.
- Banner: *Functions of distance give spheres; a dot product gives parallel planes.*

*Voiceover (recorded, F17, 26.5 s; cues s1 0.00 · s2 4.88 · s3 7.84 · s4 13.44 · s5 21.36):*
> {s1} Now split X into a times U, plus a perpendicular V. {s2} Then U dot X is just a. {s3} So the level set c is every point c U, plus something perpendicular to U. {s4} That's the plane through c U, at right angles to U. For one half, one and two, three parallel planes. {s5} Functions of distance give spheres; a dot product gives parallel planes.

*Animation, slide S8-3 · W: (d), parallel planes*
- s1 (0.00 s): strip ((d) lit). U and X return with S8.1's box (callback), under the same fixed camera. On "a" (1.36 s) the side along U is labelled `aU`; on "V." (4.08 s) the other side `V`, with its right-angle mark.
- s2 (4.88 s): on "dot" (5.72 s) `U\cdot X = a\,U\cdot U + U\cdot V` writes at the left; on "just" (6.64 s) `U\cdot U` becomes 1 and `U\cdot V` becomes 0 (one `ReplacementTransform` each), leaving `= a`.
- **The device: many X's with the same shadow on U's line, their tips spreading into a plane.** s3 (7.84 s): on "every" (9.44 s) the foot point cU is marked on U's line in amber (c = 1). On "something" (11.28 s) six more blue arrows grow from the origin, each one reaching cU's height along U and then stepping off at right angles in a different direction (`LaggedStart`, 1.2 s); every one throws the same shadow cU.
- s4 (13.44 s): on "plane" (14.00 s) their tips are joined by a translucent lilac plane through cU, with a right-angle mark against U. On "half," (17.60 s) a copy of the plane slides in at c = 1/2, and on "two," (18.64 s) another at c = 2; on "parallel" (19.76 s) each is tagged with its distance along U, 1/2, 1, 2.
- s5 (21.36 s): on "Functions" (21.36 s) the banner.

---

## S9. Problem 7: Two vector fields, measured (~0.8 min) *[2.17]*

**S9.1: Q: two vector fields, measured**
- *Problem 7 of 12.* For X ≠ 0 in ℝⁿ, let `F(X) = X/‖X‖` and `G(X) = −X/‖X‖³`, with lengths `f = ‖F‖` and `g = ‖G‖`. Describe the level sets f = 1, g = 1, g = 2 and g = 4. Is f ever 2?

*Voiceover (recorded, F18, 23.1 s; cues s1 18.56; gap 4.0 s at 19.15):*
> Problem seven. F of X is X over its length, and G is minus X over its length cubed. Let f and g be their lengths. Describe the level sets f equals one, and g equals one, two and four. Is f ever two? {s1} Try it. `<gap 4>`

*Animation, slide S9-1 · Q: two vector fields, measured*
- On "Problem" (0.00 s) the pill reads *Problem 7 of 12* and the card sets along the top.
- **The device: the two fields drawn side by side as arrow fields.** On "length," (3.76 s) a punctured square of plane at the left fills with F's arrows (`ArrowVectorField`, grown from the centre outward), every arrow the same length, pointing out: *F, drawn in the plane*. On "cubed." (7.20 s) a second panel fills with G's arrows, pointing in, long near the hole and shrinking to stubs far out (lengths drawn to scale, capped near the hole: *illustration*).
- On "lengths." (9.68 s) a teal ruler, a short graduated bar, sets between the panels: `f = \|F\|`, `g = \|G\|`. On "one," (12.72 s) a chip `f = 1` sets under F's panel; on "four." (15.68 s) chips `g = 1`, `g = 2`, `g = 4` under G's; on "two?" (17.60 s) a chip `f = 2\ ?` under F's.
- s1 (18.56 s): on "Try" (18.56 s) the ring sets. **Pause:** from 19.15 s, 4.0 s; only the ring moves.

**S9.2: W: one length is constant, the other falls off**
- `f(X) = ‖X‖/‖X‖ = 1` for every X ≠ 0: f = 1 is **all of ℝⁿ except the origin**, and f = 2 is **nowhere**.
- `g(X) = ‖X‖/‖X‖³ = 1/‖X‖²`.
- g = 1, 2, 4: **spheres of radius 1, 1/√2, 1/2.**
- Banner: *F only points; G points, and weakens with the square of the distance.*

*Voiceover (recorded, F19, 27.0 s; cues s1 0.00 · s2 11.52 · s3 14.88 · s4 22.08):*
> {s1} F is X divided by its own length, so it always has length one: the level set f equals one is everything but the origin, and f is never two. {s2} G has length one over the length of X squared. {s3} So g equals one, two and four are spheres of radius one, one over root two, and one half. {s4} F only points; G points, and weakens with the square of the distance.

*Animation, slide S9-2 · W: one length is constant, the other falls off*
- **The device: the ruler measures the arrows, and arrows of equal length light up together.** s1 (0.00 s): strip; both panels from S9.1 stay. On "divided" (1.04 s) `\|F(X)\| = \|X\|/\|X\| = 1` writes under F's panel; on "one:" (4.16 s) the teal ruler slides across F's arrows, reading 1 at each. On "everything" (7.20 s) the whole F panel lights amber, except a red hollow ring at the origin: `f = 1` *everywhere but 0*. On "never" (9.92 s) the `f = 2` chip is struck through in red.
- s2 (11.52 s): on "length" (12.08 s) `g = \|X\|/\|X\|^3 = 1/\|X\|^2` writes under G's panel.
- s3 (14.88 s): G's arrows are sorted by length. On "one," (16.00 s) the arrows of length 1 light amber and a circle of radius 1 draws through their feet; on "two" (16.48 s) the arrows of length 2, on the circle of radius 1/√2; on "four" (17.12 s) length 4, on radius 1/2. On "radius" (18.40 s) the circles are tagged `1`, `1/\sqrt2`, `1/2`, and the green box: *spheres of radius 1, 1/√2, 1/2* (*drawn in the plane as circles*).
- s4 (22.08 s): on "F" (22.08 s) the banner.

---

## S10. Problem 8: Lines through a missing point (~1.0 min) *[2.9]*

**S10.1: Q: lines through a missing point**
- *Problem 8 of 12.* `f(x, y) = (x² − y²)/(x² + y²)`, (x, y) ≠ (0, 0). Find each level set f = c, looking only at points with y ≠ 0.
- Hint: divide top and bottom by y².

*Voiceover (recorded, F20, 20.3 s; cues s1 15.52; gap 4.0 s at 16.27):*
> Problem eight. f is x squared minus y squared, over x squared plus y squared. Find its level sets, looking only at points where y isn't zero. Hint: divide top and bottom by y squared. {s1} Your turn. `<gap 4>`

*Animation, slide S10-1 · Q: lines through a missing point*
- On "Problem" (0.00 s) the pill reads *Problem 8 of 12* and the card sets.
- **The device: the plane with its forbidden line struck out.** On "squared." (6.00 s) a plane sets at the right with a red hollow dot at the origin, *(0, 0) left out*. On "only" (9.00 s) the x axis turns into a dashed red line: *y = 0, not looked at*.
- On "Hint:" (11.92 s) the hint writes on the card. On "divide" (12.72 s) the card's fraction gets a small amber `\div y^2` tag on its top and another on its bottom; on "squared." (14.40 s) both tags pulse once.
- s1 (15.52 s): on "turn." (15.76 s) the ring sets. **Pause:** from 16.27 s, 4.0 s; only the ring moves.

**S10.2: W: divide by y², get lines**
- With m = x/y: `(m² − 1)/(m² + 1) = c`, so `m² = (1 + c)/(1 − c)` (c ≠ 1), which is never negative only when −1 ≤ c < 1.
- **x = ±√((1 + c)/(1 − c)) y**: a pair of lines through the origin, origin removed. c = 0 gives x = ±y; c = 1/2 gives x = ±√3 y; c = −1 gives the y-axis.
- c = 1 would be the x-axis, which was left out; |c| > 1 is empty.
- Banner: *Every value from −1 up to 1 is taken, on lines that run right up to the origin.*

*Voiceover (recorded, F21, 42.2 s; cues s1 0.00 · s2 8.08 · s3 17.60 · s4 30.24 · s5 36.40):*
> {s1} Write m for x over y. Then m squared minus one, over m squared plus one, is c. {s2} So m squared is one plus c, over one minus c, and that can't be negative, so c is at least minus one and less than one. {s3} So each level set is a pair of lines through the origin, with the origin taken out. c equals zero gives x equals plus or minus y, and c equals minus one gives the y axis. {s4} c equals one would be the x axis, which we left out, and anything beyond one is empty. {s5} Every value from minus one up to one is taken, on lines that run right up to the origin.

*Animation, slide S10-2 · W: divide by y², get lines*
- s1 (0.00 s): strip. On "m" (0.48 s) `m = x/y` sets in amber; on "Then" (2.88 s) the strip's fraction, divided through by y², becomes `\frac{m^2 - 1}{m^2 + 1} = c`.
- s2 (8.08 s): on "squared" (8.80 s) `m^2 = \frac{1 + c}{1 - c}`. On "negative," (13.04 s) a number line for c sets below it; on "least" (14.96 s) a closed amber dot drops at −1, on "less" (16.32 s) an open one at 1, and the window between them fills: `-1 \le c < 1`.
- s3 (17.60 s): on "pair" (19.12 s) `x = \pm\sqrt{\frac{1+c}{1-c}}\,y` writes into the green box. On "origin," (20.24 s) the plane from S10.1 returns, and on "out." (22.00 s) its hollow origin pulses. On "zero" (23.52 s) the lines x = ±y draw through the hole, with a tick at 0 on the c line; on "minus" (27.68 s) the y axis lights, with a tick at −1.
- s4 (30.24 s): on "x" (31.84 s) the dashed red x axis is tagged *c = 1: left out*; on "beyond" (34.44 s) the c line beyond 1, and below −1, turns red: `\varnothing`.
- **The device: the c line as a dial, each value sending out its own pair of lines.** s5 (36.40 s): on "Every" (36.40 s) seven more ticks light along the c line, −3/4, −1/2, −1/4, 1/4, 1/2, 3/4, 9/10 (*for example*), and each sends its pair of lines through the hole (`LaggedStart`, 1.8 s), fanning from the y axis toward the x axis without reaching it. On "taken," (39.04 s) the banner sets; on "origin." (41.44 s) a `Flash` at the hollow centre, where every pair meets and none arrives.

---

## S11. Toolkit: maps and approximations (~0.4 min) *[§2.1: Def. 2.1, Def. 2.6; 2.7; Taylor's theorem]*

**S11.1: Toolkit: maps and approximations**
- **Maps:** F from ℝⁿ to ℝᵐ sends a set to its **image**; the composite `F ∘ G(X) = F(G(X))`.
- **Unit circle and sphere:** the point at angle θ is `(cos θ, sin θ)`; the unit sphere is ‖X‖ = 1.
- **The square of a sum:** `‖A + U‖² = ‖A‖² + 2A · U + ‖U‖²`.
- **Taylor's theorem in one variable:** `h(u) = h(0) + h′(θ₁)u` and `h(u) = h(0) + h′(0)u + h″(θ₂)u²/2`, for some θ₁, θ₂ between 0 and u.

*Voiceover (recorded, F22, 26.6 s; cues s1 2.24 · s2 8.16 · s3 13.40 · s4 17.36 · s5 25.44):*
> The last toolkit. {s1} A function sends a set to its image, and composites apply one function after another. {s2} The point at angle theta on the unit circle is cos theta, sin theta. {s3} The length of a sum, squared, expands like a square. {s4} And Taylor's theorem in one variable stops at the first or second derivative, evaluated somewhere between zero and u. {s5} Into the corner.

*Animation, slide S11-1 · Toolkit: maps and approximations*
- On "toolkit." (0.80 s) the corner chip opens into a new card, *Maps and approximations*. s1 (2.24 s): on "image," (4.08 s) row 1, and beside it a small blue blob passes through a lilac arrow F and lands bent, *image*; on "composites" (4.96 s) a second lilac arrow G is chained in front of F: `F\circ G(X) = F(G(X))`.
- s2 (8.16 s): on "angle" (8.80 s) row 2, with a small unit circle and a radius at angle θ (*for example*, θ = 1); on "cos" (11.12 s) the tip's shadow drops to the x axis, *cos θ*, and on "sin" (12.08 s) across to the y axis, *sin θ*.
- **The device: the square of a sum as a tiled square.** s3 (13.40 s): on "sum," (14.08 s) row 3, `\|A + U\|^2 = \|A\|^2 + 2A\cdot U + \|U\|^2`. On "expands" (15.52 s) a square of side a + u sets beside it and splits into four tiles, a², au, au and u² (*one variable*); on "square." (16.32 s) the two au tiles slide together into one 2au strip.
- s4 (17.36 s): on "Taylor's" (17.60 s) row 4 writes its first form; on "second" (20.80 s) its second form; on "between" (23.32 s) a short interval from 0 to u sets under them, with θ₁ and θ₂ as two amber dots somewhere inside it.
- s5 (25.44 s): on "corner." (25.92 s) the card shrinks into the corner chip (0.6 s).

---

## S12. Problem 9: Running out along radii (~1.0 min) *[2.19]*

**S12.1: Q: running out along radii**
- *Problem 9 of 12.* F(t, θ) is a function from ℝ² to ℝ² such that, for each fixed θ, as t goes from 0 to 1, F(t, θ) runs along the radius of the unit circle from (0, 0) to (cos θ, sin θ).
- (a) Write a rule for F. (b) What is the image of the rectangle `0 ≤ t ≤ 1, |θ| ≤ 1`?

*Voiceover (recorded, F23, 26.2 s; cues s1 21.52; gap 4.0 s at 22.20):*
> Problem nine. For each fixed theta, as t runs from zero to one, F of t and theta runs out along the radius from the origin to the point at angle theta on the unit circle. Write a rule for F, and find the image of the rectangle t from zero to one, theta from minus one to one. {s1} Try it. `<gap 4>`

*Animation, slide S12-1 · Q: running out along radii*
- On "Problem" (0.00 s) the pill reads *Problem 9 of 12* and the card sets along the top.
- **The device: one radius run end to end, as the question describes it.** On "theta," (2.48 s) a unit circle sets at the right with a ray at a fixed angle θ (*for example*, θ = 0.6). On "zero" (4.48 s) the origin is tagged *t = 0*; on "one," (5.04 s) the ray's end on the circle is tagged *t = 1*. On "runs" (7.52 s) a blue dot runs out along the radius from the origin to the circle (`MoveAlongPath`, 1.2 s); on "circle." (12.40 s) its end point is tagged `(\cos\theta, \sin\theta)`.
- On "rectangle" (16.32 s) a (t, θ) plane sets at the left with the blue rectangle 0 ≤ t ≤ 1, −1 ≤ θ ≤ 1, drawn as a grid of 5 lines of fixed t and 9 of fixed θ. On "minus" (19.76 s) its θ edges are labelled −1 and 1, and a lilac arrow F runs from it toward the circle, ending in a `?`.
- s1 (21.52 s): on "Try" (21.52 s) the ring sets. **Pause:** from 22.20 s, 4.0 s; only the ring moves.

**S12.2: W: the polar map, and a slice of the disk**
- (a) Go a fraction t of the way to (cos θ, sin θ): **F(t, θ) = (t cos θ, t sin θ).**
- (b) The image is **the slice of the unit disk between the angles −1 and 1 radian** (about ±57.3°), 2 radians wide, tip at the origin.
- Each line of fixed θ becomes a radius, each line of fixed t an arc, and the whole edge t = 0 collapses to the origin.
- Banner: *This is the polar map: t is the distance out, and θ is the angle.*

*Voiceover (recorded, F24, 31.2 s; cues s1 0.00 · s2 7.68 · s3 16.56 · s4 25.92):*
> {s1} Go a fraction t of the way to cos theta, sin theta: F is t cos theta, t sin theta. {s2} Theta from minus one to one sweeps the radii between those angles, so the image is a slice of the unit disk, two radians wide. {s3} Each line of fixed theta becomes a radius, each line of fixed t an arc, and the whole edge t equals zero collapses to the origin. {s4} This is the polar map: t is the distance out, and theta is the angle.

*Animation, slide S12-2 · W: the polar map, and a slice of the disk*
- s1 (0.00 s): the card shrinks to the strip, and the toolkit chip's row 2 (the point at angle θ) glows. On "fraction" (0.56 s) a dot sits a fraction t of the way along S12.1's radius; on "cos" (2.00 s) the radius's end is tagged `(\cos\theta, \sin\theta)`. On "F" (4.08 s) `F(t, \theta) = t(\cos\theta, \sin\theta)` writes, and on "t" (6.12 s) it settles into the green box as `(t\cos\theta,\ t\sin\theta)`.
- **`ApplyPointwiseFunction`, the video's only one.** s2 (7.68 s): S12.1's rectangle grid stands at the left (carried over), and a copy of it, its lines subdivided (`insert_n_curves(40)`) so they can bend, is mapped point by point. On "sweeps" (9.52 s) every point (t, θ) of the copy moves to (t cos θ, t sin θ) on the right-hand plane over 2.4 s: the rectangle bends into a fan, its lines of fixed θ swinging into radii and its lines of fixed t curling into arcs. On "slice" (13.20 s) the image fills pale blue; on "two" (14.88 s) an arc brace on its rim reads *2 radians*.
- s3 (16.56 s): the original stays, grey, at the left. On "radius," (18.48 s) one line of fixed θ lights teal on both sides at once; on "arc," (21.04 s) one line of fixed t lights blue on both sides. On "zero" (23.36 s) the rectangle's left edge, t = 0, turns red, and on "collapses" (23.92 s) a red dot pulses at the slice's tip: the whole edge is that one point.
- s4 (25.92 s): on "This" (25.92 s) the banner.

---

## S13. Problem 10: Turn the sphere, move the plane (~1.3 min) *[2.21]*

**S13.1: Q: turn the sphere, move the plane**
- *Problem 10 of 12.* Stereographic projection `S(x, y) = (2x, 2y, x² + y² − 1)/(1 + x² + y²)` wraps the plane onto the unit sphere minus the north pole N = (0, 0, 1); its inverse is `S⁻¹(s₁, s₂, s₃) = (s₁, s₂)/(1 − s₃)`.
- Show that `L(x, y, z) = (x, z, −y)` maps the unit sphere to itself, and conclude that `S⁻¹ ∘ L ∘ S` maps the plane to itself. Where does the right half-plane x > 0 go?

*Voiceover (recorded, F25, 30.3 s; cues s1 25.52; gap 4.0 s at 26.28):*
> Problem ten. Stereographic projection S wraps the plane onto the unit sphere, everything except the north pole, and S inverse unwraps it. L sends x, y, z to x, z, minus y. Show that L keeps the sphere on itself, so that S inverse after L after S is a map of the plane. Then: where does the right half-plane go? {s1} Your turn. `<gap 4>`

*Animation, slide S13-1 · Q: turn the sphere, move the plane*
- On "Problem" (0.00 s) the pill reads *Problem 10 of 12* and the card sets at the left; its lines build as they are read: S on "Stereographic" (1.60 s), S⁻¹ on "inverse" (8.72 s), L on "L" (10.72 s).
- **The device: rays from the north pole wrapping the plane onto the sphere, seen edge-on.** At the right, a cross-section: the plane as a horizontal line, the unit sphere as a circle centred on it, N at the top. On "wraps" (3.68 s) five points on the line send dashed rays up to N, and each point slides up its ray to where the ray meets the circle (`LaggedStart` of `MoveAlongPath`, 1.4 s). On "pole," (7.44 s) N is drawn hollow red, *never reached*. On "unwraps" (9.44 s) one of the points slides back down its ray to the line.
- On "sphere" (16.40 s) a lilac curved arrow arcs round the circle, tagged `L\,?`; on "half-plane" (24.00 s) a small top view of the plane sets below the cross-section with its right half shaded amber and a `?`.
- s1 (25.52 s): on "turn." (25.76 s) the ring sets. **Pause:** from 26.28 s, 4.0 s; only the ring moves.

**S13.2: W: L turns the sphere**
- `‖L(x, y, z)‖² = x² + z² + (−y)² = x² + y² + z² = 1` on the unit sphere ✓. L is a quarter turn about the x-axis.
- So S(P) is on the sphere, L(S(P)) is still on it, and S⁻¹ brings it back to the plane, whenever L(S(P)) isn't N (only the point (0, −1) goes to N).
- For example P = (1, 1): S(P) = (2/3, 2/3, 1/3), L(S(P)) = (2/3, 1/3, −2/3), and S⁻¹ of that is (2/5, 1/5).

*Voiceover (recorded, F26, 17.7 s; cues s1 0.00 · s2 7.60 · s3 12.80):*
> {s1} The length of L of X, squared, is x squared plus z squared plus y squared, the same as before. {s2} So L turns the sphere onto itself, a quarter turn about the x axis. {s3} Wrap a point onto the sphere, turn it, and unwrap it, and you're back in the plane.

*Animation, slide S13-2 · W: L turns the sphere*
- s1 (0.00 s): the card shrinks to the strip. On "length" (0.32 s) `\|L(x, y, z)\|^2 =` sets at the left; its terms fly out of L's formula on the strip as they are read: on "x" (2.88 s) `x^2`, on "z" (3.92 s) `+ z^2`, on "y" (5.04 s) `+ (-y)^2`. On "same" (6.24 s) `= x^2 + y^2 + z^2 = 1`, with a ✓.
- **A `ThreeDScene` with a `Surface`, the video's only one.** s2 (7.60 s): at the right, a wireframe unit sphere (`Surface`, 12 × 24 patches, slate lines, faint fill) on `ThreeDAxes`, fixed camera (φ = 70°, θ = −30°), the x axis lit lilac and N marked. On "turns" (8.32 s) the sphere turns a quarter turn about the x axis (`Rotate(sphere, -PI/2, axis=RIGHT)`, 1.8 s): N swings round to (0, 1, 0). On "quarter" (10.40 s) a curved lilac arrow round the x axis, *quarter turn*.
- s3 (12.80 s): the floor plane z = 0 shows as a faint grid through the sphere's equator. On "Wrap" (12.80 s) an amber point P = (1, 1) (*for example*) climbs its ray toward N up to S(P) on the sphere, a `TracedPath` trailing behind it; on "turn" (14.68 s) it rides a quarter turn about the x axis to L(S(P)) (0.7 s); on "unwrap" (15.44 s) it runs down the ray from N through it to the plane, landing on "back" (16.64 s) at (2/5, 1/5), tagged `S^{-1}LS(P)`.

**S13.3: W: follow the sign of x**
- S makes the first coordinate `2x/(1 + x² + y²)`: the sign of x. L leaves the first coordinate alone. S⁻¹ divides it by `1 − s₃ > 0`.
- **The right half-plane goes onto itself.** (The same reasoning backwards shows every point of it is reached.)
- Aside: the whole formula is `S⁻¹LS(x, y) = (2x, x² + y² − 1)/(x² + (y + 1)²)`, and the upper half-plane lands on the unit disk.
- Banner: *Turning the sphere moves the plane in ways that are hard to guess from the plane alone.*

*Voiceover (recorded, F27, 31.8 s; cues s1 2.40 · s2 7.44 · s3 9.20 · s4 14.00 · s5 20.16 · s6 27.28):*
> Follow just the first coordinate. {s1} S makes it two x over something positive, so it has the sign of x. {s2} L leaves it alone. {s3} And S inverse divides by one minus s three, which is positive. {s4} So the sign of x survives all three steps: the right half-plane goes onto itself. {s5} Not every region stays put, though. Work out the whole formula, and the upper half-plane lands on the unit disk. {s6} Turning the sphere moves the plane in ways that are hard to guess from the plane alone.

*Animation, slide S13-3 · W: follow the sign of x*
- **The device: a sign token passed through three gates.** Three lilac gates in a row, `S`, `L`, `S^{-1}`, laid left to right in the order they act, with a blue `+` token at the left, *x > 0*. On "first" (0.88 s) the token lights, *first coordinate*.
- s1 (2.40 s): on "two" (3.20 s) gate S shows `\frac{2x}{1 + x^2 + y^2}` above it; on "positive," (4.48 s) its bottom is tagged `> 0`, and on "sign" (6.00 s) the token passes through, still `+`. s2 (7.44 s): on "leaves" (7.84 s) gate L shows `(x, z, -y)` with its first entry ringed, and the token passes. s3 (9.20 s): on "divides" (10.32 s) gate S⁻¹ shows `\frac{s_1}{1 - s_3}`; on "positive." (12.96 s) `1 - s_3 > 0` *(s₃ < 1 away from N)*.
- s4 (14.00 s): on "survives" (15.12 s) the token comes out of the last gate, still `+`. On "right" (17.48 s) a top view of the plane sets below with its right half shaded blue, and on "onto" (18.64 s) a curved arrow loops from that half back onto itself: green box, *the right half-plane goes onto itself*.
- s5 (20.16 s): on "formula," (23.44 s) the whole formula writes, tagged *aside*. On "upper" (24.48 s) the top view's shading moves to the upper half-plane, teal, with three sample points (0, 1), (1, 1) and (−2, 1/2); on "lands" (25.44 s) each slides in a straight line to its image, (0, 0), (2/5, 1/5) and (−16/25, 13/25), and on "disk." (26.40 s) the unit circle draws round all three. s6 (27.28 s): on "Turning" (27.28 s) the banner.

---

## S14. Problem 11: The error is the square of the step (~1.0 min) *[2.7]*

**S14.1: Q: the error is the square of the step**
- *Problem 11 of 12.* `f(X) = ‖X‖²` for X in ℝ⁴. For A in ℝ⁴, let `g(X) = ‖A‖² + 2A · (X − A)`.
- (a) With U = X − A, show that `f(X) − g(X) = ‖U‖²`. (b) Show that the difference is at most 10⁻⁴ when `‖X − A‖ < 10⁻²`.

*Voiceover (recorded, F28, 28.0 s; cues s1 23.36; gap 4.0 s at 24.03):*
> Problem eleven. f is the length of X squared, in R four. g is the length of A squared, plus two A dot X minus A. Show that f minus g is exactly the length of U squared, where U is X minus A, and that it's below ten to the minus four when X is within a hundredth of A. {s1} Try it. `<gap 4>`

*Animation, slide S14-1 · Q: the error is the square of the step*
- On "Problem" (0.00 s) the pill reads *Problem 11 of 12* and the card sets.
- On "four." (4.48 s) X appears at the right as a row of four blue cells, `(x_1, x_2, x_3, x_4)`, *ℝ⁴: no picture, just four numbers*; on "A" (7.04 s) a second row, A. On "U" (14.32 s) a third row slides out between them, `U = X - A`, *the step*.
- **The device: a logarithmic ruler with the two tolerances on it.** On "below" (18.68 s) a vertical ruler sets at the far right, from 1 down to 10⁻⁵, one tick per power of ten; on "minus" (19.52 s) an amber mark lands at 10⁻⁴, *f − g*; on "hundredth" (21.76 s) a blue mark at 10⁻², *‖U‖*, and a dashed `?` arrow runs from the blue mark to the amber one.
- s1 (23.36 s): on "Try" (23.36 s) the ring sets. **Pause:** from 24.03 s, 4.0 s; only the ring moves.

**S14.2: W: expand the square**
- (a) `f(X) = ‖A + U‖² = ‖A‖² + 2A · U + ‖U‖²`. The first two terms are exactly g(X), so **f − g = ‖U‖²**.
- (b) `‖U‖ < 10⁻²` ⇒ **‖U‖² < 10⁻⁴** ✓.
- In one variable: a parabola and its tangent line; the gap is the step squared (for y = x² at a = 1, a step of 1/2 leaves a gap of 1/4).
- Banner: *g is the linear approximation, and its error shrinks like the square of the step.*

*Voiceover (recorded, F29, 30.6 s; cues s1 0.00 · s2 9.28 · s3 12.00 · s4 14.80 · s5 19.60 · s6 25.68):*
> {s1} X is A plus U, so f of X expands as the length of A squared, plus two A dot U, plus the length of U squared. {s2} The first two terms are exactly g. {s3} So the difference is the length of U squared. {s4} If U is shorter than a hundredth, its square is under ten to the minus four. {s5} In one variable, that's a parabola and its tangent line: the gap is the step squared. {s6} g is the linear approximation, and its error shrinks like the square of the step.

*Animation, slide S14-2 · W: expand the square*
- s1 (0.00 s): strip; the toolkit chip's row 3 (the square of a sum) glows. On "A" (0.64 s) `X = A + U`; on "expands" (3.12 s) `f(X) = \|A + U\|^2`, then the expansion sets term by term: on "length" (4.08 s) `= \|A\|^2`, on "two" (5.76 s) `+ 2A\cdot U`, on "length" (7.72 s) `+ \|U\|^2`.
- **The device: g laid over the expansion like a stencil.** s2 (9.28 s): on "first" (9.48 s) g's formula, with X − A written as U, `g(X) = \|A\|^2 + 2A\cdot U`, sets on a translucent lilac card above the line and slides down over the first two terms, covering them exactly; on "exactly" (10.40 s) a ✓ on the card.
- s3 (12.00 s): on "difference" (12.48 s) the one uncovered term, `\|U\|^2`, lifts out, and the green box closes: `f - g = \|U\|^2` (a). s4 (14.80 s): on "hundredth," (16.08 s) `\|U\| < 10^{-2}`; on "square" (17.16 s) `\Rightarrow \|U\|^2 < 10^{-4}`, green ✓ (b).
- s5 (19.60 s): on "parabola" (21.04 s) small axes at the right with y = x²; on "tangent" (22.00 s) its tangent at a = 1 (*for example*), y = 2x − 1. On "gap" (23.36 s) a red segment between them at x = 3/2; on "step" (24.16 s) a brace under the step h = 1/2, and on "squared." (24.56 s) the segment is tagged `h^2 = 1/4`.
- s6 (25.68 s): on "g" (25.68 s) the banner.

---

## S15. Problem 12: Where the gravity approximations come from (~1.8 min) *[2.23]*

**S15.1: Q: where the gravity approximations come from**
- *Problem 12 of 12.* Gravity from a mass at the origin points along `G(X) = X/‖X‖³`. Near a point A ≠ 0, with X = A + U, two approximations are `G(A) + L₁(U)` and `G(A) + L₂(U)`, where `L₁(U) = U/‖A‖³` and `L₂(U) = U/‖A‖³ − 3(A · U)A/‖A‖⁵`.
- (a) For a > 0 and a² + u > 0, use Taylor's theorem to show there are θ₁, θ₂ between 0 and u with `(a² + u)^(−3/2) = a⁻³ − (3/2)(a² + θ₁)^(−5/2)u = a⁻³ − (3/2)a⁻⁵u + (15/8)(a² + θ₂)^(−7/2)u²`.
- (b) Conclude two formulas for G(A + U). (c) Sort them into `G(A) + L₁(U) + (large)` and `G(A) + L₂(U) + (small)`, where large is of order ‖U‖ and small of order ‖U‖².

*Voiceover (recorded, F30, 30.7 s; cues s1 25.92; gap 4.0 s at 26.67):*
> Problem twelve, the longest. Gravity points along G of X, X over its length cubed. Near a point A there are two linear approximations, L one and L two. Use Taylor's theorem on a squared plus u, to the minus three halves. Then turn that into two formulas for G of A plus U, and sort the terms to see why L two is the better one. {s1} Your turn. `<gap 4>`

*Animation, slide S15-1 · Q: where the gravity approximations come from*
- On "Problem" (0.00 s) the pill reads *Problem 12 of 12* and the card sets at the left, its three parts folded as three tabs (a), (b), (c).
- **The device: two dashed guesses aimed at one true arrow.** On "Gravity" (3.04 s) a plane at the right with a dark mass at the origin; on "cubed." (6.72 s) a point A with its arrow G(A), and on "point" (8.20 s) a nearby X = A + U with the true arrow G(X) (*illustration*: A = (1, 0), U = (1/4, 1/4), arrows to scale). On "L" (11.36 s) a red dashed arrow G(A) + L₁(U) sets at X, and on "two." (12.56 s) a green dashed G(A) + L₂(U), with an amber `?` between the guesses and G(X).
- On "Taylor's" (13.92 s) tab (a) opens on the card; on "formulas" (19.68 s) tab (b); on "sort" (22.44 s) tab (c). On "better" (24.84 s) the green dashed arrow pulses once.
- s1 (25.92 s): on "turn." (26.16 s) the ring sets. **Pause:** from 26.67 s, 4.0 s; only the ring moves.

**S15.2: W: (a), Taylor in one variable**
- `h(u) = (a² + u)^(−3/2)`: `h(0) = a⁻³`, `h′(u) = −(3/2)(a² + u)^(−5/2)`, `h″(u) = (15/4)(a² + u)^(−7/2)`.
- First form: `h(u) = h(0) + h′(θ₁)u = a⁻³ − (3/2)(a² + θ₁)^(−5/2)u` ✓.
- Second form: `h(u) = h(0) + h′(0)u + h″(θ₂)u²/2 = a⁻³ − (3/2)a⁻⁵u + (15/8)(a² + θ₂)^(−7/2)u²` ✓, because half of 15/4 is 15/8.

*Voiceover (recorded, F31, 23.0 s; cues s1 0.00 · s2 11.60 · s3 15.84):*
> {s1} Call the function h of u. At zero it's a to the minus three. Its derivative brings down minus three halves, and the second derivative fifteen quarters. {s2} Taylor with the first derivative at theta one gives the first form. {s3} Taylor with the second derivative at theta two gives the second, and half of fifteen quarters is fifteen eighths.

*Animation, slide S15-2 · W: (a), Taylor in one variable*
- s1 (0.00 s): the card shrinks to the strip with tab (a) lit, and the toolkit chip's row 4 (Taylor) glows. On "h" (1.04 s) `h(u) = (a^2 + u)^{-3/2}`; on "zero" (2.72 s) `h(0) = (a^2)^{-3/2} = a^{-3}`.
- **The device: each exponent drops down in front, and the next one takes its place.** On "derivative" (5.76 s) a copy of the exponent −3/2 falls from h's power down into a coefficient (`TransformFromCopy` with `path_arc`), and on "down" (6.72 s) the power steps from −3/2 to −5/2: `h'(u) = -\tfrac32(a^2 + u)^{-5/2}`. On "second" (8.88 s) the −5/2 drops the same way next to the −3/2; on "fifteen" (10.00 s) the two multiply, `(-\tfrac32)(-\tfrac52) = \tfrac{15}{4}`, and the line reads `h''(u) = \tfrac{15}{4}(a^2 + u)^{-7/2}`.
- s2 (11.60 s): on "Taylor" (11.60 s) `h(u) = h(0) + h'(\theta_1)u`; on "theta" (13.44 s) θ₁ sits as an amber dot on a short interval [0, u]; on "first" (14.80 s) the form fills in, `= a^{-3} - \tfrac32(a^2 + \theta_1)^{-5/2}u`, green ✓.
- s3 (15.84 s): on "Taylor" (15.84 s) `h(u) = h(0) + h'(0)u + \tfrac12 h''(\theta_2)u^2`; on "second," (18.80 s) it begins to fill, `= a^{-3} - \tfrac32 a^{-5}u + \dots`, the middle term taken from h′ at 0. On "half" (19.92 s) `\tfrac12\cdot\tfrac{15}{4}` sets beside it, and on "eighths." (22.24 s) it becomes `\tfrac{15}{8}`, completing `+ \tfrac{15}{8}(a^2 + \theta_2)^{-7/2}u^2`, green ✓.

**S15.3: W: (b), put in the vectors**
- `‖A + U‖² = ‖A‖² + 2A · U + ‖U‖² = a² + u`, with `a = ‖A‖` and `u = 2A · U + ‖U‖²`.
- So `G(A + U) = (A + U)/‖A + U‖³ = (A + U)(a² + u)^(−3/2) = (A + U) h(u)`.
- The two Taylor forms give two formulas: `G(A + U) = [‖A‖⁻³ − (3/2)(‖A‖² + θ₁)^(−5/2) u](A + U)` and `G(A + U) = [‖A‖⁻³ − (3/2)‖A‖⁻⁵u + (15/8)(‖A‖² + θ₂)^(−7/2) u²](A + U)`.

*Voiceover (recorded, F32, 19.1 s; cues s1 0.00 · s2 11.16 · s3 15.92):*
> {s1} The length of A plus U, squared, is a squared plus u, if a is the length of A and u is two A dot U plus the length of U squared. {s2} So G of A plus U is A plus U, times h of u. {s3} Put in the two Taylor forms, and you get two formulas.

*Animation, slide S15-3 · W: (b), put in the vectors*
- **The device: braces that turn a long sum into two letters, then the Taylor forms docking into h's slot.** s1 (0.00 s): strip with tab (b) lit; the toolkit chip's row 3 glows. On "length" (0.16 s) `\|A + U\|^2 = \|A\|^2 + 2A\cdot U + \|U\|^2`; on "a" (2.96 s) `= a^2 + u` sets beneath. On "a" (5.04 s) an amber brace gathers `\|A\|^2` and labels it `a^2` (a = ‖A‖); on "u" (7.04 s) a second brace gathers `2A\cdot U + \|U\|^2` under one amber `u`.
- s2 (11.16 s): on "G" (11.52 s) `G(A + U) = \frac{A + U}{\|A + U\|^3}`; on "is" (12.96 s) the bottom becomes `(a^2 + u)^{3/2}` and the line reads `= (A + U)(a^2 + u)^{-3/2}`; on "times" (14.44 s) the power folds into a lilac slot labelled `h(u)`: `= (A + U)\,h(u)`.
- s3 (15.92 s): on "Put" (15.92 s) the two Taylor forms from S15.2 (callback) slide in small from the left and each docks into a copy of the h slot (0.9 s); on "formulas." (18.24 s) the two full lines stand, with a and u written back as ‖A‖ and u, tagged (1) and (2).

**S15.4: W: (c), sort the terms**
- Formula (1): `‖A‖⁻³(A + U) = G(A) + L₁(U)`; everything else carries a factor u, and `|u| ≤ (2‖A‖ + ‖U‖)‖U‖`: **large, of order ‖U‖**.
- Formula (2): the term `−(3/2)‖A‖⁻⁵(2A · U)A = −3(A · U)A/‖A‖⁵` is exactly the missing piece of **L₂(U)**; every term left over has U in it twice (‖U‖², (A · U)U or u²): **small, of order ‖U‖²**.
- On the line through A = (1, 0, 0), with U = (u, 0, 0): G = 1/(1 + u)², G(A) + L₁(U) = 1 + u, G(A) + L₂(U) = 1 − 2u. Relative errors: at u = 1/10, ≈ 0.33 and ≈ 0.03; at u = 1/100, ≈ 0.03 and ≈ 0.0003.
- Banner: *Keep one more Taylor term, and the error falls from the size of the step to its square.*

*Voiceover (recorded, F33, 37.7 s; cues s1 0.00 · s2 11.76 · s3 27.68 · s4 32.56):*
> {s1} In the first formula, a to the minus three times A plus U is G of A plus L one, and everything else carries a factor u, which is about as big as U. {s2} In the second, the term with two A dot U, times A, is exactly the missing piece of L two, and every term left over has U in it twice. So L one's error is like the step, and L two's is like the step squared. {s3} Shrink the step ten times, and L two's error drops a hundred times. {s4} Keep one more Taylor term, and the error falls from the size of the step to its square.

*Animation, slide S15-4 · W: (c), sort the terms*
- s1 (0.00 s): strip with tab (c) lit; line (1) sets. On "minus" (2.08 s) its `\|A\|^{-3}(A + U)` lights; on "G" (5.12 s) it splits into `\|A\|^{-3}A = G(A)` and, on "L" (6.32 s), `\|A\|^{-3}U = L_1(U)`. On "everything" (7.44 s) the rest of the line tints red, *large*; on "factor" (8.56 s) its u is ringed amber, and on "big" (10.40 s) `|u| \le (2\|A\| + \|U\|)\|U\|`: *order ‖U‖*.
- s2 (11.76 s): line (2) sets under it. On "two" (13.44 s) the `2A\cdot U` part of its middle term lights; on "exactly" (16.28 s) that piece, times A, becomes `-3(A\cdot U)A/\|A\|^5`, and on "piece" (17.20 s) it slides next to `U/\|A\|^3`, closing `L_2(U)`. On "every" (19.04 s) the leftovers tint green, and on "twice." (20.96 s) each gets a small tag showing where U appears twice: `\|U\|^2`, `(A\cdot U)U`, `u^2`: *small, order ‖U‖²*.
- **`MovingCameraScene` zoom, the video's only camera move.** On "So" (22.08 s) the formulas shrink to the left and are pinned to the camera frame from here on, with the chrome, the strip and the toolkit chip. A graph sets at the right, along the line through A = (1, 0, 0) (the setup's own numbers): the size of G, `1/(1 + u)^2`, amber, with `1 + u` (G(A) + L₁, red dashed) and `1 - 2u` (G(A) + L₂, green), both through u = 0. On "step," (24.00 s) a red gap segment at u = 1/10 is tagged *0.33*; on "squared." (26.48 s) the green one *0.03* (relative errors, *‖G − approximation‖ / ‖G‖*).
- s3 (27.68 s): on "Shrink" (27.68 s) the camera zooms ×10 onto the point u = 0 over 1.6 s (stroke widths held constant by an updater), and new gap segments mark u = 1/100. L₁'s red gap fills the zoomed frame just as the old one filled the first, and on "error" (30.40 s) it is tagged *0.03*; L₂'s green line now lies on the curve, and on "hundred" (31.12 s) its gap is tagged *0.0003*: *÷ 100*.
- s4 (32.56 s): on "Keep" (32.56 s) the banner (pinned).

---

## S16. Outro (~0.1 min)

**S16.1: Twelve answers**
- That's all twelve.
- If one tripped you up, go back to its four seconds and try it again before you watch the answer.
- The title, *Pause and Map: Level Sets and Linear Maps*, with the ring as its logo.

*Voiceover (recorded, F34, 6.9 s; cues s1 0.16 · s2 1.60):*
> {s1} [warm] That's all twelve. {s2} If one tripped you up, go back to its four seconds and try it again before you watch the answer.

*Animation, slide S16-1 · Twelve answers*
- **The device: the twelve answer boxes filing into a grid.** s1 (0.16 s): on "That's" (0.16 s) the frame clears, and on "all" (0.48 s) twelve small green answer boxes, each a miniature of its problem's final box (`C = (1, 2)`, `\ell = 2x + 3y - z`, `f - g = \|U\|^2`, …), fly in from the edges into a 3 × 4 grid, each carrying its ✓ (`LaggedStart`, 1.0 s).
- s2 (1.60 s): on "back" (3.04 s) one cell (*for example*, problem 10's) turns over to show a miniature countdown ring, which runs once round (1.0 s) and turns back.
- On "answer." (6.16 s) the grid fades and the title card sets, the full amber ring as its logo (0.6 s).

---

## Appendix A: Facts and corrections

**Carried from the old outline (errata in the source and its key):**
1. **Problem 10 [2.21]: the key's answer is wrong.** The printed key (book p. 430, PDF p. 436) says "The right half-plane goes into the unit disk. The unit disk goes into the left half-plane." For L(x, y, z) = (x, z, −y) as printed, that is wrong. The composite is `S⁻¹LS(x, y) = (2x, x² + y² − 1)/(x² + (y + 1)²)` (as a complex map, z ↦ i(z − i)/(z + i)). Its first coordinate has the sign of x, so **the right half-plane goes onto itself**. For example (1, −5) is in the right half-plane, but its image (2/17, 25/17) is outside the unit disk. It is the *upper* half-plane that goes onto the unit disk (and the unit disk goes onto the lower half-plane). The video shows the corrected answer and the upper-half-plane aside, and never mentions the key.
2. **Problem 12 [2.23 a]: a misprint.** The middle term of the second Taylor form is printed `(3/2)(a² + u)^(−5/2)u`; it must be `(3/2)a⁻⁵u` (the derivative at 0, which is how part (b) uses it). The card and S15.2 show the correct form. The source also asks for u > 0, but the application has u = 2A · U + ‖U‖², which can be negative; Taylor's theorem only needs a² + u > 0, so the card says that (checked: for a = 1, u = −0.3 both θ's exist in (−0.3, 0): θ₁ ≈ −0.166, θ₂ ≈ −0.114; for u = 0.5, θ₁ ≈ 0.221, θ₂ ≈ 0.142).
3. **Problem 2 [2.5].** The key's "the plane z = 2y + 3y" is a typo for z = 2x + 3y. No effect on the answer.
4. **Problem 7 [2.17].** The key says "R³ − {0}" though the problem is in ℝⁿ. The screen says *all of ℝⁿ except the origin*.
5. **Problem 8 [2.9].** "Rework Example 2.8 by assuming y ≠ 0" is replaced by the function and the y ≠ 0 instruction on the card, with the hint *divide top and bottom by y²*. The c = 1 level set (the x-axis) has no points with y ≠ 0; the voice and screen say so.
6. **Cross-references replaced by content:** 2.9's Example 2.8 (the function on the card); 2.21's Problem 2.20 and Figure 2.15 (S and S⁻¹ on the card, the cross-section redrawn); 2.23's Problem 2.22 (G, L₁, L₂ on the card; the numbers A = (1, 0, 0), U = (1/10, 0, 0) and (1/100, 0, 0) come from 2.22 (b), (c) and are used in S15.4).

**Every number on screen, checked** (by hand, with `../tools/ch2calc_check.py`, and with a short Python run for 7–15):
1. **Problem 1:** (a) (1, 2); (b) (1, 2, 0); (c) [1 0; 1 2]; (d) [1 0 0; 1 2 0]; (e) rows from x₄ − x₂ = (0, −1, 0, 1), x₃ − x₁ = (−1, 0, 1, 0), x₂ + 5x₁ = (5, 1, 0, 0), x₁ + x₂ + x₃ + x₄ = (1, 1, 1, 1); (f) rows (1, 0), (5, 0), (0, −1), (−2, 0), (0, 1); (g) the same rows with three zero columns. All match the key (book p. 429). Input counts on the chips: 2, 3, 2, 3, 4, 2, 5.
2. **Toolkit A instances** (*for example*): x₁ − 4x₂ = (1, −4) · X; (x₂ − x₃, 3x₁ + x₃) has rows (0, 1, −1) and (3, 0, 1); (3, 5) = 3E₁ + 5E₂. None is a problem's answer.
3. **Problem 2:** ℓ = 2x + 3y − z; at the plane's points ℓ = 0 (e.g. (1, 0, 2): 2 − 2 = 0; (0, 1, 3): 3 − 3 = 0). The stalks: 2x + 3y on {−1, 0, 1}² runs from −5 to 5. C = (2, 3, −1) is normal to the plane: (1, 0, 2) · C = 0 and (0, 1, 3) · C = 0. ‖C‖ = √14 ≈ 3.74, drawn at 1/2 scale.
4. **Problem 3:** [1 2; 0 1; 3 0][4; 5]: 4(1, 0, 3) + 5(2, 1, 0) = (4 + 10, 0 + 5, 12 + 0) = (14, 5, 12); by rows, 1·4 + 2·5 = 14, 0·4 + 1·5 = 5, 3·4 + 0·5 = 12.
5. **Problem 4:** f's range inside the ball is [0, 1). Tracker readouts: √0.15 ≈ 0.387 (shown 0.39), √0.90 ≈ 0.949 (shown 0.95); the readouts are computed live from c.
6. **Problem 5:** radii √c, c, 1/√c at c = 0, 1, 2: (a) 0, 1, √2 ≈ 1.41; (b) 0, 1, 2; (c) none, 1, 1/√2 ≈ 0.71.
7. **Problem 6:** (a) √(1/2) = 1/√2 ≈ 0.707, 1, √2 ≈ 1.414; (b) 1/2, 1, 2; (c) 1/√(1/2) = √2, 1, 1/√2. (d) U · (aU + V) = a‖U‖² + 0 = a.
8. **Problem 7:** ‖X/‖X‖‖ = 1; ‖X/‖X‖³‖ = 1/‖X‖²; 1/r² = 1, 2, 4 at r = 1, 1/√2, 1/2.
9. **Problem 8:** slopes m = √((1 + c)/(1 − c)) for the fan's c = −1, −3/4, −1/2, −1/4, 0, 1/4, 1/2, 3/4, 9/10: 0, 0.378, 0.577, 0.775, 1, 1.291, 1.732 (= √3), 2.646, 4.359; f evaluated on each line returns its c exactly.
10. **Problem 9:** F(t, θ) = (t cos θ, t sin θ). The slice spans 2 radians ≈ 114.6°, from −57.3° to 57.3°.
11. **Problem 10:** S(1, 1) = (2, 2, 1)/3; L of it = (2/3, 1/3, −2/3); S⁻¹ of that = (2/3, 1/3)/(5/3) = (2/5, 1/5), matching the formula (2·1, 1 + 1 − 1)/(1 + 4) = (2/5, 1/5). The ray from N through (2/3, 1/3, −2/3) meets z = 0 at t = 3/5, at (2/5, 1/5). (0, −1) ↦ S = (0, −1, 0) ↦ L = (0, 0, 1) = N. `Rotate(-PI/2, axis=RIGHT)` sends (x, y, z) to (x, z, −y), which is L. Aside points: (0, 1) ↦ (0, 0); (1, 1) ↦ (2/5, 1/5), ‖·‖² = 0.2; (−2, 1/2) ↦ (−4, 13/4)/(25/4) = (−16/25, 13/25), ‖·‖² = 0.68; all inside the unit disk.
12. **Problem 11:** for y = x², tangent at a = 1 is y = 2x − 1; at x = 3/2 the gap is 9/4 − 2 = 1/4 = (1/2)².
13. **Problem 12 (a):** (−3/2)(−5/2) = 15/4; (1/2)(15/4) = 15/8. **(c), the zoom:** along A = (1, 0, 0), U = (u, 0, 0): G(A + U) = (1 + u)/(1 + u)³ = 1/(1 + u)²; L₁(U) = U, so G(A) + L₁ = 1 + u; L₂(U) = U − 3uA = −2u, so G(A) + L₂ = 1 − 2u. At u = 1/10: G = 0.8264, relative errors 0.331 (shown ≈ 0.33) and 0.032 (≈ 0.03); absolute gaps 0.274 and 0.026. At u = 1/100: 0.0303 (≈ 0.03) and 0.000302 (≈ 0.0003); absolute gaps 0.0297 and 0.000296. Zoomed ×10, L₁'s gap is 0.297 frame units against 0.274 before (the same size), L₂'s 0.003 against 0.026. The voice's "drops a hundred times" is the ratio 0.032 / 0.000302 ≈ 106.
14. **Problem 12, the question picture** (*illustration*): A = (1, 0, 0), U = (1/4, 1/4, 0): G(X) ≈ (0.603, 0.121), G(A) + L₁(U) = (1.25, 0.25), G(A) + L₂(U) = (0.5, 0.25); errors ≈ 0.66 and ≈ 0.17. No number is shown; only the arrows.
15. **Toolkit C instance:** the radius at θ = 1 (*for example*): (cos 1, sin 1) ≈ (0.540, 0.841).

**Drawn here, not in the source, and labelled on screen:** the toolkit instances (S1-1, S5-1, S11-1); the Machine's example (S1-1); the 3 × 3 floor grid and stalks (S3-1); C at half scale (S3-2); the ℝ³ inset (S6-2); the fields as planar arrow pictures (S9-1, S9-2, *drawn in the plane*); the fan's extra c values (S10-2); the fixed θ = 0.6 radius (S12-1); the point P = (1, 1) and the aside's three points (S13-2, S13-3); the one-variable parabola at a = 1 (S14-2); the gravity picture with A = (1, 0), U = (1/4, 1/4) (S15-1). The token, the gates, the stencil, the ruler and the strip are presentation, not data.

## Appendix B: Pronunciation (as recorded)

A record of what the voice already says, not a to-do. From `narration/main/F*.txt`; the spoken forms are the written ones below.

| On screen | Recorded as |
|---|---|
| ℝ³, ℝ⁴, ℝ⁵, ℝⁿ | "R three", "R four", "R five" (ℝⁿ is not spoken) |
| (1, 2, 0), (2, 3, −1) | "one, two, zero", "two, three, minus one" |
| 5 × 2 | "five by two" |
| x₂ + 5x₁, Eⱼ, L(Eₙ) | "x two plus five x one", "E j", "L of E n" |
| ℓ | "ell" |
| U · X, ‖X‖, ‖X‖² | "U dot X", "its length", "the length of X squared" |
| √c, 1/√c, 1/√2 | "root c", "one over root c", "one over root two" |
| 1/2 (a level) | "one half" |
| x/y, (1 + c)/(1 − c) | "x over y", "one plus c, over one minus c" |
| F(t, θ), (cos θ, sin θ) | "F of t and theta", "cos theta, sin theta" |
| S⁻¹ ∘ L ∘ S | "S inverse after L after S" |
| s₃, 1 − s₃ | "s three", "one minus s three" |
| 10⁻⁴, 10⁻² | "ten to the minus four", "a hundredth" |
| (a² + u)^(−3/2), a⁻³ | "a squared plus u, to the minus three halves", "a to the minus three" |
| 15/4, 15/8 | "fifteen quarters", "fifteen eighths" |
| θ₁, θ₂ | "theta one", "theta two" |
| L₁, L₂ | "L one", "L two" |
| stereographic projection | as written ("Stereographic projection") |
| Taylor's theorem | as written |

Audio tags: `[warm]` at the start of F01 and F34, and a `[clear, steady voice]` reset in F01 after `{s1}`. No `[whispers]`.

## Appendix C: Build plan for Manim CE

A Manim project in `products/pause-and-map/part1/manim/`, using the recorded audio. **No TTS is run.** It reuses the *Arrows and Angles* kit and tools (`products/arrows-and-angles/manim/`); nothing new is invented.

```
manim/
  kit.py             copied from arrows-and-angles, adapted (below)
  timing.json        built from deck/audio/FNN.js
  audio/F01.mp3 … F34.mp3     copied unchanged from deck/audio/
  sfx/               tick, chime, pop, whoosh, blip, snip, copied from deck/sfx/
  fonts/             Figtree, JetBrains Mono, Noto Sans TTFs (copied from arrows-and-angles/manim/fonts)
  scenes/f01.py … f34.py      one Scene class per frame: F01 … F34
  tools/render.sh, stills.py, concat.py, meta.py, timing.mjs, words.py   copied, adapted
  out/pause-and-map-part1.mp4, chapters.txt, pause-and-map-part1.srt
```

1. **Environment.** Manim CE 0.22.1 (the scratchpad `manimenv` or a project venv). LaTeX is TinyTeX in `~/Library/TinyTeX`, **not on the default PATH**: every manim command runs after `export PATH="$PATH:$HOME/Library/TinyTeX/bin/universal-darwin"`. `tools/render.sh` sets it first.
2. **Copy, then change.**
   - `tools/timing.mjs`: loop `1..34`.
   - `tools/stills.py`, `tools/meta.py`: `SECTIONS` becomes the 17 groups `("Intro", 1), ("Toolkit · Linear functions and matrices", 1), ("Problem 1 of 12", 3), ("Problem 2 of 12", 2), ("Problem 3 of 12", 2), ("Toolkit · Level sets", 1), ("Problem 4 of 12", 2), ("Problem 5 of 12", 2), ("Problem 6 of 12", 3), ("Problem 7 of 12", 2), ("Problem 8 of 12", 2), ("Toolkit · Maps and approximations", 1), ("Problem 9 of 12", 2), ("Problem 10 of 12", 3), ("Problem 11 of 12", 2), ("Problem 12 of 12", 4), ("Outro", 1)`; `SLUG = "pause-and-map-part1"`; `FIDS` 1..34; the player deck goes to `../remake/deck`.
   - `tools/concat.py`: `fids` 1..34, output `out/pause-and-map-part1.mp4`.
   - `kit.py`: the palette, fonts, `T`/`N`/`X`/`mixed`/`note`, `check`/`cross`, `card`/`boxed`, `chrome`, `plane`, `vec`/`dot`, the `Machine` class (S1-1, and its box style for S13-3's gates), and the whole `Kit` mixin (`at`, `room`, `fit`, `sfx`, `ring`, `countdown`, `finish`) are kept unchanged. `SECTIONS` as above, with the pill text *Problem k of 12 · short title*. Drop `Pair4` and `protractor`; keep `Cells` for S14-1's four-cell rows. The stills variable becomes `PM_STILL`.
3. **Added to the kit** (recurring elements 3 and 4):
   - `problem_card(lines)` → a card at the left that builds line by line; `card.to_strip(lit=[…])` → the 0.6 s shrink to a strip along the top, below the pill, with the lit parts in ink and the rest dim;
   - `answer_box(mob)` → the green rounded box; `banner(text)` → the bottom banner, its right edge stopping short of the toolkit chip;
   - `Toolkit(title, rows)` with `.chip()` (the 0.7 s shrink to the bottom-right corner, above the progress bar) and `.glow(i)` (row i's dot amber for the scene). The chip's contents carry from scene to scene by rebuilding it statically at each scene's start.
   - `ring()` and `countdown()` unchanged: the ring at (SAFE_X − 0.5, 3.12), top-right, which nothing else uses. Every question scene's single gap is `gaps[0]`; its recorded length is 3.997 s.
4. **Scene bases.** `Base` (2-D) for most; `Base3D` (`ThreeDScene`, chrome via `add_fixed_in_frame_mobjects`) for S3-1, S3-2, S8-1, S8-3 (fixed camera) and S13-2 (the `Surface`); a new `BaseMC(Kit, MovingCameraScene)` for S15-4, with `pin(m)`: an updater that keeps a mobject's size and place relative to `self.camera.frame` (tested: a pinned label stayed put through a ×10 zoom). In `BaseMC`, `add_chrome` pins the chrome.
5. **Showpieces.**
   - S4-2: `Matrix([[1, 2], [0, 1], [3, 0]])`, `get_columns()[j].copy()` lifted and scaled-labelled, `get_rows()` for the sweep; the dimming is `set_opacity` on the other entries.
   - S6-2: `c = ValueTracker(0.15)`; `always_redraw` for the level line, the two `Dot`s at `ax.c2p(±sqrt(c), c)` (hidden for c ≥ 1 or c ≤ 0), the inset `Circle(radius=sqrt(c))` with its equator ellipse, and two `DecimalNumber`s; `c.animate.set_value(…)` on the cues in the slide.
   - S12-2: `ApplyPointwiseFunction(f, grid_copy, run_time=2.4)` with `f` mapping the copy's scene point back to (t, θ) and out to `centre + R·(t cos θ, t sin θ)`; `insert_n_curves(40)` on every line first. **Tested** (`-ql -s`): a 6 × 9 grid with a filled rectangle mapped to a clean slice with curved arcs and straight radii.
   - S13-2: `Surface(lambda u, v: (cos u cos v, cos u sin v, sin u), resolution=(12, 24))`, `Rotate(sphere, -PI/2, axis=RIGHT, about_point=ORIGIN, run_time=1.8)`; the point as `Dot3D` with `TracedPath`, moved by `MoveAlongPath` on the two rays and `Rotate` for the turn. **Tested:** the sphere renders as a clean wireframe, and a point at (0, 1.5, 0) turned with it landed at (0, 0, −1.5), confirming the sign of the turn. Cairo's 3-D depth sorting is approximate (`MANIM_CE_REPORT.md` §4.3): keep the fill opacity low (≤ 0.15) and draw the point with `set_z_index`.
   - S15-4: `self.camera.frame.animate.scale(0.1).move_to(ax.c2p(0, 1))`, run_time 1.6. **Tested:** the zoom shows the curve and L₂ merging while L₁ stays apart, and the pinned label holds. **Found in testing:** stroke widths and axis ticks scale up with the zoom (lines became ten times as thick); give each curve an updater `set_stroke(width=w0 * frame.width / W0)`, and draw the axes without ticks for this scene.
   - **These parameters are unchecked at full size**; each showpiece is tested on a 1920×1080 still before its scene is built.
6. **Not used:** `TransformMatchingTex` (and so its `key_map` bug), `LinearTransformationScene`, `ApplyMatrix`, `ShowPassingFlash`, `move_camera`.
7. **Render.** `tools/render.sh preview|full F01 …`: one MP4 per frame, the scene's audio on its timeline (`add_sound` at 0), sfx by `self.sfx(...)`: tick and chime in the countdown, a soft pop when a green answer box closes.
8. **Assembly.** `tools/concat.py` joins the 34 clips with the bundled ffmpeg (`products/sketches-are-cheap/video/node_modules/@remotion/compositor-darwin-arm64`, `DYLD_LIBRARY_PATH` set to that folder), each clip ending at audio + 0.3 s plus a 0.3 s hold: ~0.6 s gaps, no transitions. Expected length about 14:11.
9. **Captions and sidecars.** `tools/meta.py` writes `out/chapters.txt` (one line per section), `out/pause-and-map-part1.srt` (from `timing.json`'s words) and the local player deck.
10. **Order.** Stills first (`PM_STILL` at every cue and every quoted word, low quality; the five showpieces at full size). Review against this outline and the restraint rules: one moving idea; nothing moving in silence or during a gap; the top-right clear while the ring is up; the toolkit chip and banner never colliding; real subscripts, 1/2 not ½, ⇒ not ⟹. Then render all 34, then assemble.
11. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Same frames, new pictures.** Every slide keeps its recorded frame; the screen is redrawn in Manim, one device per slide (Appendix F).
- **A per-part outline.** This file replaces nothing: the series outline stays as it is. Its production frame, frame template, toolkit cards and motifs are carried over here, adapted.
- **The toolkit chip lives bottom-right, not top-right.** The old deck put the shrunken toolkit in the top-right corner, which the countdown ring needs on every question slide. The voice only says "the corner", so the chip moves to the bottom-right, above the progress bar; banners stop short of it.
- **The old motifs are retired as recurring elements** (the Machine, Floor and Surface, the Nested Shells, the Coordinate Map): each became one slide's device, so no two problems share a picture.
- **Problem 10 shows the corrected answer** (Appendix A, 1). The voice already gives it ("the right half-plane goes onto itself"); the upper-half-plane aside stays, as in the old outline's default.
- **Problem 12's question picture** (S15-1) is an *illustration* in the plane: two dashed guesses and the true arrow, no numbers. The zoom in S15-4 uses the source's own A = (1, 0, 0) and U along A.
- **S6-2's ℝ³ inset and S9's planar fields** are drawn as illustrations; past three dimensions (ℝ⁴, ℝ⁵) only lists and the algebra are shown.
- **S14-2 avoids a matching-term transform** for the expansion of ‖A + U‖², because Arrows and Angles' signature showpiece is exactly that for ‖U − V‖². The stencil shows the same fact as a different picture.
- **The old deck's 3 × 4 grid of ticks** (outro) is kept, but the ticks are the twelve answer boxes themselves.
- **Recorded lines that break a rule, or are loose, left as recorded:**
  - **F21:** "Every value from minus one up to one is taken" means up to but not including 1 among points with y ≠ 0 (c = 1 would be the x-axis, which was left out). The screen shows `−1 ≤ c < 1` on the c line.
  - **F33:** "L two's error drops a hundred times": the relative errors go from 0.032 to 0.000302, a factor of about 106. The screen shows the source's rounded 0.03 and 0.0003 and *÷ 100*.
  - **F33:** "everything else carries a factor u, which is about as big as U": u = 2A · U + ‖U‖² is of order ‖U‖, not its size. The screen shows the bound `|u| ≤ (2‖A‖ + ‖U‖)‖U‖`.
  - **F12:** "a sphere in R five" is the set ‖X‖ = √c in ℝ⁵ (a four-dimensional sphere); the screen writes the set, no picture.
  - **F02, F10, F22:** "We'll keep these in the corner" / "Into the corner": the bottom-right corner (above).
  - **F27:** "S inverse divides by one minus s three, which is positive" holds everywhere except at N, where S⁻¹ isn't defined; the screen adds *(s₃ < 1 away from N)*.
  - No recorded line mentions the book, a chapter, a part, another video, or a numbered source result. "Problem one" … "Problem twelve" count within this video, as the series outline intends.
- **Build notes (Manim storyboard, 2026-12-10).** What the Manim scenes (`manim/scenes/f01.py` … `f34.py`) show that differs from the animation notes above:
  - **Throughout:** the strip keeps only the lines the slide needs (for example P1 keeps (a)–(d), then (e)–(g); P10 keeps S, S⁻¹ and L; P12 keeps the lit part), at 0.8 scale. Card text sizes and widths vary per problem so every line fits. Banners often wrap to two lines, because the bottom-right toolkit chip is 4.6 units wide. Pictures that a toolkit or answer slide no longer needs fade as the next one writes (never during a pause).
  - **F02:** the Machine's formula sits above the box; the matrix caption is two lines; the card's instance reads "C is m × n, one row per output".
  - **F04:** in (a) the 1 and 2 drop into the slots on "one, two"; in (b) they fill on "one," before the box closes.
  - **F05:** (e) dims in place instead of sliding up; the 5 × 2 size tag sits beside "(f)".
  - **F06, F07:** camera θ = −80° (not −50°), so the plane reads as a plane; the plane patch is drawn wide along its level direction; C is drawn at full scale, not half; the ℓ = 0 tag is fixed in frame. F07: z hops the = sign first, then the 0 rises and the line rearranges to 2x + 3y − z = 0 on "zero."
  - **F10:** toolkit rows reworded to fit ("domain: wherever the formula makes sense"); the sphere is a projected point scatter.
  - **F12:** the inset is labelled *ℝ³, illustration*; the readouts follow c live; ∅ sits under the readouts; the ✕ for c = 1 sits right of the f-axis at height 1.15, clear of the axis label and the 1 tick.
  - **F14:** the floors move right; each profile sits at the left of its floor; the slots fill with the radii.
  - **F16:** each nest's tags are listed as a c row and an r row under it.
  - **F17:** an extra line `U·X = c ⇔ X = cU + V, V ⟂ U` in a green box; the X box is dimmed.
  - **F18, F19:** the fields are drawn as polar rings of arrows (not `ArrowVectorField`), tails at the points, G to scale; the P7 card puts "Lengths f = ‖F‖, g = ‖G‖." and "Describe …" on one row; the formulas sit in a right column; the note *drawn in the plane as circles* is inside the answer box; the f and g chips fade as the banner comes in; the ring radii are read from the answer box (no tags on the rings).
  - **F20, F21:** the c line's *for example* sits at its right end; *c = 1: left out* sits left of the plane.
  - **F22:** the four toolkit pictures appear one at a time in one place at the right (set and image, unit circle, tiled square, θ interval), each fading as the next row writes; the interval with θ₁, θ₂ sits at the right, not under the card's rows.
  - **F23, F24:** *for example, θ = 0.6* sits above the `(cos θ, sin θ)` tag; F's arrow and `?` fade at s2. In F24 the lit line of fixed t is drawn heavier blue (the grid is pale blue), and a dot at t = 0.55 marks "a fraction t".
  - **F25:** the card's first line is shortened to "Stereographic projection, plane to sphere:"; the top view is labelled *the plane, from above*; a *cross-section* label sits under the line.
  - **F26:** the point's labels (*P = (1, 1), for example* and `S⁻¹LS(P) = (2/5, 1/5)`) sit outside the sphere with dashed leaders; after the quarter turn the swung N stays on the sphere and the ray is drawn to the fixed pole.
  - **F27:** the gates' formulas sit under the gates; the green box *the right half-plane goes onto itself* sits at the left under the gates, the aside formula under it.
  - **F28:** the card splits (a) and (b) over two lines each; the U row's tag reads `= X − A`, *the step*; the dashed `?` arrow curves left of the ruler.
  - **F29:** the parabola's labels form a legend at the plot's upper left (`y = x²`, `y = 2x − 1`, *for example, a = 1*); `h² = 1/4` sits right of the gap.
  - **F30:** the P12 card is nine lines (G, the X = A + U line, L₁ and L₂, (a) with its two forms, (b), (c) over two lines), and the tabs are slate chips "(a) ▸" in place of each part; the picture is labelled *illustration, to scale*, and its labels sit above the arrows.
  - **F31:** h, h(0), h′, h″ in a left column, the two Taylor forms in a right column; the interval [0, u] with θ₁ sits beside the first form; `½·15/4` sets under the second form's last term.
  - **F32:** `= a² + u` sets beneath with its a² and u under the braces' terms; on "Put" two copies of the slotted line move down while the two Taylor forms slide in from the left, then each pair becomes its full formula (1), (2).
  - **F33:** formula (1) is shown multiplied out, `‖A‖⁻³(A + U) − (3/2)(‖A‖² + θ₁)^(−5/2) u (A + U)`, with G(A) and L₁(U) split into a line under it; formula (2) likewise with `(2A·U + ‖U‖²)` written out. On "So" the long formulas do not shrink (they would fall below the minimum text size): they become two readable summary lines, *(1) G(A) + L₁(U) + large, order ‖U‖* and *(2) G(A) + L₂(U) + small, order ‖U‖²*, which are pinned with the chrome, the strip, the *along A = (1, 0, 0), U = (u, 0, 0)* caption and the *relative errors* note, on an opaque backing. The u = 1/10 labels fade as the zoom starts; after it the dashed L₁ line is redrawn with finer dashes, the gaps at u = 1/100 are tagged, and a *zoomed ×10* note is added. The toolkit chip does not glow (its pin updater would undo it). The gap numbers sit right of their bars, clear of the tangent lines. Two opaque bands, one above the graph and one below it, keep the magnified curves out of the strip, the title and the progress bar.
  - **F34:** the toolkit chip fades as the frame clears; the turned-over cell (problem 10) is labelled *for example*; the title card puts the ring at the left of the title.

## Appendix E: Coverage

| Frame | Slide | Old beat | Source | Book pp. | PDF pp. |
|---|---|---|---|---|---|
| F01 | S0.1 How this works | 1.S0 | (intro) | — | — |
| F02 | S1.1 Toolkit: linear functions and matrices | 1.A | §2.1 Def. 2.3, Thm 2.1 | 64–65 | 73–74 |
| F03 | S2.1 Q: seven functions as matrices | 1.P1.Q | 2.1 | 73 | 82 |
| F04 | S2.2 W: (a)–(d), read off the coefficients | 1.P1.W1 | 2.1; key | 73; 429 | 82; 435 |
| F05 | S2.3 W: (e)–(g), one row per output | 1.P1.W2, 1.P1.T | 2.1; key | 73; 429 | 82; 435 |
| F06 | S3.1 Q: a plane as a level set | 1.P2.Q | 2.5 | 73 | 82 |
| F07 | S3.2 W: bring z across | 1.P2.W, 1.P2.T | 2.5; key | 73; 429 | 82; 435 |
| F08 | S4.1 Q: the output is a combination of columns | 1.P3.Q | 2.15 | 75 | 84 |
| F09 | S4.2 W: linearity picks out the columns | 1.P3.W, 1.P3.T | 2.15 | 75 | 84 |
| F10 | S5.1 Toolkit: level sets | 1.B | §2.1 Def. 2.1, Def. 2.5, Examples 2.7–2.10 | 63, 66–68 | 72, 75–77 |
| F11 | S6.1 Q: a function that switches off | 1.P4.Q | 2.3 | 73 | 82 |
| F12 | S6.2 W: zero, a sphere, or nothing | 1.P4.W, 1.P4.T | 2.3; key | 73; 429 | 82; 435 |
| F13 | S7.1 Q: three rings of level sets | 1.P5.Q | 2.11 | 74 | 83 |
| F14 | S7.2 W: circles, and one empty set | 1.P5.W, 1.P5.T | 2.11; key | 74; 430 | 83; 436 |
| F15 | S8.1 Q: spheres and planes | 1.P6.Q | 2.13 | 75 | 84 |
| F16 | S8.2 W: (a)–(c), nested spheres | 1.P6.W1 | 2.13; key | 75; 430 | 84; 436 |
| F17 | S8.3 W: (d), parallel planes | 1.P6.W2, 1.P6.T | 2.13; key | 75; 430 | 84; 436 |
| F18 | S9.1 Q: two vector fields, measured | 1.P7.Q | 2.17 | 75 | 84 |
| F19 | S9.2 W: one length is constant, the other falls off | 1.P7.W, 1.P7.T | 2.17; key | 75; 430 | 84; 436 |
| F20 | S10.1 Q: lines through a missing point | 1.P8.Q | 2.9 (Example 2.8) | 74 (67–68) | 83 (76–77) |
| F21 | S10.2 W: divide by y², get lines | 1.P8.W, 1.P8.T | 2.9; key | 74; 430 | 83; 436 |
| F22 | S11.1 Toolkit: maps and approximations | 1.C | §2.1 Def. 2.1, Def. 2.6; 2.7's formula; Taylor (2.23) | 63, 73, 74, 78 | 72, 82, 83, 87 |
| F23 | S12.1 Q: running out along radii | 1.P9.Q | 2.19 | 75–76 | 84–85 |
| F24 | S12.2 W: the polar map, and a slice of the disk | 1.P9.W, 1.P9.T | 2.19; key | 75–76; 430 | 84–85; 436 |
| F25 | S13.1 Q: turn the sphere, move the plane | 1.P10.Q | 2.21 (2.20, Figs 2.14–2.15) | 76–77 | 85–86 |
| F26 | S13.2 W: L turns the sphere | 1.P10.W1 | 2.21 | 76–77 | 85–86 |
| F27 | S13.3 W: follow the sign of x | 1.P10.W2, 1.P10.T | 2.21; key (corrected) | 77; 430 | 86; 436 |
| F28 | S14.1 Q: the error is the square of the step | 1.P11.Q | 2.7 | 74 | 83 |
| F29 | S14.2 W: expand the square | 1.P11.W, 1.P11.T | 2.7 | 74 | 83 |
| F30 | S15.1 Q: where the gravity approximations come from | 1.P12.Q | 2.23 (2.22) | 77–78 | 86–87 |
| F31 | S15.2 W: (a), Taylor in one variable | 1.P12.W1 | 2.23 (a); key | 78; 430 | 87; 436 |
| F32 | S15.3 W: (b), put in the vectors | 1.P12.W2 | 2.23 (b); key | 78; 431 | 87; 437 |
| F33 | S15.4 W: (c), sort the terms | 1.P12.W3, 1.P12.T | 2.23 (c), 2.22 (b)–(c); key | 77–78; 431 | 86–87; 437 |
| F34 | S16.1 Twelve answers | 1.S1 | (summary) | — | — |

Not covered, as in the old deck: the even problems of §2.1, and §2.1's worked examples beyond the facts on the toolkit cards.

## Appendix F: Device ledger

One line per slide: its main device, and its showpiece if any. The recurring elements (chrome, countdown ring, problem card with strip, answer box and banner, toolkit card with its corner chip) are not counted as devices; named callbacks are marked.

| Slide | Main device | Showpiece |
|---|---|---|
| S0-1 | a four-chip strip a token walks along; a miniature ring's demo count | — |
| S1-1 | a machine whose output wires spell out a matrix's rows | — |
| S2-1 | every function's inputs counted onto a chip | — |
| S2-2 | coefficients lifting off the formula into slots; a ghost 0x₃ term for the unused input | — |
| S2-3 | an out-of-order term swapped into input order; outputs and inputs numbered down and across | — |
| S3-1 | a plane built from its equation, point by point on height stalks | — |
| S3-2 | z hopping the equals sign; the left-behind coefficients standing up as the normal | — |
| S4-1 | the matrix split into a rack of column slabs | — |
| S4-2 | columns lifted out of the matrix, weighted 4 and 5, summed; rows checked | `Matrix` entry highlights |
| S5-1 | points at one distance multiplying with the dimension: two, a ring, a sphere | — |
| S6-1 | the graph drawn in two strokes, the jump marked with hollow and filled dots | — |
| S6-2 | the level c sweeping the switch-off graph, ±√c and the sphere riding along to nothing | `ValueTracker` + `always_redraw` |
| S7-1 | three blank floors with nine empty slots; an ∅ chip that settles nowhere | — |
| S7-2 | each ring found where a level meets a profile f(r), then swept by its radius | — |
| S8-1 | X as the diagonal of a box with one side along U | — |
| S8-2 | nested shells, the third nest a copy of the first with its c-tags reversed | — |
| S8-3 | many X's with one shadow cU, their tips spreading into a plane; box callback to S8-1 | — |
| S9-1 | the two fields side by side as arrow fields, with a ruler | — |
| S9-2 | the ruler measuring arrows; equal-length arrows lighting up together on circles | — |
| S10-1 | the plane with its forbidden line struck out and a hollow origin | — |
| S10-2 | the c line as a dial, each value sending its pair of lines through the hollow origin | — |
| S11-1 | the square of a sum as a tiled square | — |
| S12-1 | one radius run end to end by a dot; the (t, θ) rectangle | — |
| S12-2 | the polar map bending the rectangle into a 2-radian slice, its t = 0 edge to a point | `ApplyPointwiseFunction` |
| S13-1 | rays from the north pole wrapping plane points onto the sphere, edge-on | — |
| S13-2 | a wireframe sphere's quarter turn; a point wrapped, turned and unwrapped | `ThreeDScene` + `Surface` |
| S13-3 | a sign token passed through three gates; aside points sliding into the unit disk | — |
| S14-1 | a logarithmic ruler with the two tolerances; ℝ⁴ as rows of four cells | — |
| S14-2 | g laid over the expansion like a stencil, ‖U‖² left uncovered | — |
| S15-1 | two dashed guesses aimed at one true gravity arrow | — |
| S15-2 | each exponent dropping down in front as the next takes its place | — |
| S15-3 | braces turning a long sum into a² + u; the Taylor forms docking into h's slot (callback to S15-2) | — |
| S15-4 | a ×10 zoom: L₁'s gap keeps its size, L₂'s vanishes | `MovingCameraScene` zoom |
| S16-1 | the twelve answer boxes filing into a 3 × 4 grid; the ring as the logo | — |
