# Pause and Plot: Any Number of Dimensions
### Eighteen worked problems on functions of two vectors, vectors in ℝⁿ, and length and angle in ℝⁿ
*A remake outline for part 2 of a worked-problems series on the odd problems of Peter D. Lax & Maria Shea Terrell, Multivariable Calculus with Applications (Springer UTM, 2017; `material/Mult-calc-w-apps.pdf`), Chapter 1, "Vectors and matrices": problems 1.33–1.67 from the problem sets of §1.3 (bilinear functions), §1.4 (n-dimensional vectors) and §1.5 (norm and dot product in n dimensions). Problems on book pp. 17, 23–25 and 30–33, PDF pp. 26, 32–34 and 39–42 (PDF page = book page + 9); the Toolkit cards draw on book pp. 15–30, PDF pp. 24–39; answer key on PDF pp. 428–430. Every number on screen is checked in Appendix A.*

A rendered video (Manim Community Edition 0.22.1, 1920×1080, 30 fps) of 42 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 42 files `F01.mp3` … `F42.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound. The series-level outline (`products/pause-and-plot/OUTLINE.md`) stays as it is; this file covers part 2 only.
- **It is standalone.** The screen never says "the book", "the chapter", "section", "figure", "Part 1", "Part 2", "Part 3", "next video", or a Theorem, Example, Problem or equation number from the source. Problems are numbered within this video only (*Problem 7 of 18*). The voice is fixed and doesn't say any of these either. Named results are named: Cauchy–Schwarz, the triangle inequality, the golden ratio.
- **No people** beyond what the recorded voice already names. The voice names Cauchy and Schwarz only through their inequality, and the screen prints the result's name only: no portraits, no dates, no citations.
- **Every number is exact** and checked by hand or by a short Python computation (Appendix A). Numbers rounded for display carry ≈. Pictures and sample values that are not in the source carry a small *for example* or *illustration* label.
- **The voiceover is fixed.** Same 42 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (*s2 (7.84 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "forces" (20.80 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after the audio, then a 0.3 s hold; no end holds).
- **Eighteen pause beats,** one per problem, on the 18 question slides (S2.1, S3.1, S5.1 … S21.1), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring top-right, with a tick each second and a chime when it empties. During the gap the question stays still and only the ring moves; nothing else sits in the top-right corner while it is up (the docked Toolkit card lives bottom-right).
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-2 · …*). The rules for those animations:
  - Each one **solves the problem visibly**: the method made visible, not a slideshow of equations. A term graph pulls apart into U and V, a solved coefficient is carried up into the row above, two bar profiles fuse into one flat block, a grid's entries trade places with their mirrors, two dials sweep a family of perpendicular vectors. None is decoration.
  - At most one moving idea at a time, and it moves only while the narration is on it. Nothing moves while nothing is said, and nothing but the ring moves in a pause.
  - **Plain worked algebra is the main language.** Lines of working arrive as they are read, in place; the reasons sit in small dim text beside them; never more than about six lines at once.
  - **No device is used twice** in this video, except the five recurring elements below and the callbacks named as callbacks: the two-slot Linear Machine with its clamp (born in S1.1, recalled in S2.1, S2.2, S14.1 and S14.2), the eighteen tiles (born in S0.1, recalled in S22.1), and the cube-and-icosahedron picture (born in S20.1, carried into S20.2 and S20.3). With eighteen problems, **no two problems share a main device** (Appendix F).
  - **Nothing repeats another video's signature device.** No plane folded onto a line, no matching-transform expansion of ‖U − V‖² (S17.2 proves that identity a different way), no angle swept to 90°, no camera tipping edge-on to a plane (S10.2 draws its plane face-on instead), no pulse race (S21.2 compares lengths by laying sides together). No conveyor, no glow on outliers, no line-to-curve morph, no stair-climb (the recorded word "staircase" names the triangular shape of a system; the screen never climbs steps), no stamp. "Stamp green / red" is never a slide's main idea: verdicts are small ✓ and ✗ marks beside a number.
- **Showpiece moves:** exactly five, each used once, for one meaning, on the slide where it means most (also in the shared series ledger):
  - **`Graph` with `change_layout("partite")`** (S3-2): the term graph of `qr + 3rp − sp`, two-coloured, pulls apart into two columns, every edge crossing between them: the four letters sorted into U and V.
  - **Boolean shape ops, `Union` then `Difference`** (S10-2): the bars of (1, 2, 3) with (3, 2, 1) stacked on top fuse into one seamless block four high, which is 4(1, 1, 1); the block minus the stack is empty.
  - **`Matrix` with entry-level moves** (S12-2): four 3 × 3 coefficient grids transpose in place, each entry trading places with its mirror across a dashed diagonal over a ghost of the original. Match means symmetric; a negated copy means antisymmetric.
  - **A `ValueTracker` driving an `always_redraw` family** (S19-2): two free-choice dials v₂ and v₃ drive the cell row `V = (−v₂ − v₃, v₂, v₃, −v₂ − v₃)`, while the readouts `V · W₁` and `V · W₂` never leave 0.
  - **`ThreeDScene` with `begin_ambient_camera_rotation`** (S20-2): one slow turn round the cube 0 ≤ x, y, z ≤ 2 with the icosahedron inside, each face lighting the one edge centred on it.

  Everything else is plain Manim motion: `Create`, `Write`, `FadeIn`/`FadeOut`, `.animate`, `GrowArrow`, `GrowFromEdge`, `Rotate`, `MoveAlongPath`, `ReplacementTransform`, `TransformFromCopy`, `Swap`, `CyclicReplace`, `LaggedStart`, `Indicate`, `Circumscribe`, and the rate functions. The 3-D slides S20.1 and S20.3 use a fixed camera; only S20.2 moves it. No other slide drives a figure from a tracker (the countdown ring's own tracker is part of the kit; S16.2's running tally changes by `ReplacementTransform`), no other slide uses a graph, a boolean op or a matrix mobject. Showpiece parameters are unchecked at full size (Appendix C).
- **Labels:** anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A lists them.
- **Maths on screen:** 1/2 or `\tfrac12`, never the ½ glyph in a mono font; ⇒ (`\Rightarrow`), never ⟹; real subscripts and superscripts (`u_1`, `x_k^2` in `MathTex`); norms as `\|X\|`, set by LaTeX, never a mono ‖ glyph; absolute values as `|a|`.
- **Above three dimensions, the list of numbers and the algebra, never a fake picture.** ℝ⁴ and ℝ⁵ appear only as cell rows and columns; the far-corner problem draws n = 2 and n = 3 and then shows only the list.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 15:59 of recorded speech (958.8 s over 42 frames), about **16:24** with ~0.6 s per scene for tails and gaps. 23 sections, 42 slides. |
| **Assumed audience** | Viewers who have just met bilinear functions, vectors with n entries, independence, the norm and dot product, Cauchy–Schwarz and the triangle inequality. The three Toolkit cards recap what each problem set needs; they don't teach it from scratch. |
| **Thesis** | Eighteen problems, one rhythm: the question, four seconds to try, the worked answer, one line on why it works. In ℝⁿ every argument comes down to the entries: a rule for vectors is a rule for numbers in each entry, a system of equations is solved one entry at a time, and a picture is only available up to three dimensions, after which the list of numbers does the work. |
| **One-line answer** | Look at the entries. Each term of a bilinear function takes one entry from each vector; each equation of a combination is one entry; each dot product is a sum over entries; and a cube's far corner, c in every entry, sits √n edges away. |

**Terminology (all already in the recorded voiceover; each gets a plain-English caption the first time):**
- **Bilinear:** a function b(U, V) of two vectors that is linear in each one while the other is held still. **Symmetric:** `b(U, V) = b(V, U)`. **Antisymmetric:** `b(U, V) = −b(V, U)` ("flip sign when you swap the inputs").
- **ℝⁿ:** lists `U = (u₁, …, uₙ)` of n numbers, its **entries**; added and scaled entry by entry. **Combination** `c₁U₁ + … + cₖUₖ`, with **coefficients** cⱼ; the **trivial** combination has every coefficient 0.
- **Independent:** only the trivial combination gives 0. **Dependent:** some nontrivial combination gives 0.
- **Linear function** on ℝⁿ: `c₁u₁ + … + cₙuₙ`. **Coefficient grid:** the coefficient of uⱼvₖ in row j, column k.
- **Norm** `‖U‖`, the length; **dot product** `U · V`; **orthogonal** (perpendicular): dot product 0; **orthonormal set:** unit vectors, each pair orthogonal; **unit vector** E₄; **unit sphere**, **unit ball**.
- **Cauchy–Schwarz**, the **triangle inequality**, the **far corner** of a cube, a **regular icosahedron**, the **golden ratio**.

### Notation on screen
- **Vectors are capital letters** (U, V, W, X, Y, P, E₄, W₁, W₂, U₁, U₂, U₃), numbers and entries lower case. Entries are real subscripts: `u_1`, `v_k`, `x_n` in `MathTex`, never `u1` and never a printed underscore.
- **The scaling number** is c in S2 and S5, and **t** in S9 (to keep it apart from the fixed coefficients c₁, …, cₙ).
- **Formulas:** `b(U, V) = u₁v₁`; `f(p, q, r, s) = qr + 3rp − sp`; `c₁U₁ + c₂U₂ + c₃U₃ = (c₁ + c₂ + c₃, c₂ + c₃, c₃)`; `ℓ(U) = c₁u₁ + … + cₙuₙ`; `U · V = u₁v₁ + … + uₙvₙ = Σ uₖvₖ`; `‖U‖ = √(u₁² + … + uₙ²)`; `‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V`; `|U · V| ≤ ‖U‖ ‖V‖`; `‖U + V‖ ≤ ‖U‖ + ‖V‖`; `cos θ = U · V / (‖U‖ ‖V‖)`.
- **Never more than ~6 lines of working** on screen at once; longer working scrolls up and the oldest line fades.

### Visual language
- **Ground and type:** near-black ground `#16181d`, warm ink `#ebe7e0`, dim ink `#8b919c`, hairline `#343a46`, grid lines `#262b34`, axes `#4a505c`. Prose in **Figtree**; numbers in cells, tallies and readouts in **JetBrains Mono**; maths in **`MathTex`** (LaTeX, TinyTeX), with `Typst`/`MathTypst` kept as a fallback. Noto Sans covers any symbol Figtree lacks (ℝ, ⊥, ⇒, ≤ in captions).
- **Colour code, the series' (from the deck's `storyboard/draw.js`), as Manim colours:**
  - **paper `#c9ced6`:** plain numbers, coordinates, the entries in cells; **slate `#9aa3b5`:** grids, cards, unlit chips, the question card and the Toolkit card;
  - **blue `#6aa9ff`:** vectors, as cell rows, columns, arrows and points;
  - **amber `#ffbf5e`:** scalars and coefficients (a, b, c, t, cⱼ, the free choices v₂ and v₃), and the countdown ring;
  - **teal `#5fd3e0`:** measurement: norms, dot products, distances, right-angle marks, the third Toolkit card;
  - **lilac `#b39dff`:** linear and bilinear functions and their coefficient grids (the Linear Machine); in S3 only, also V's letters, as in the old deck (Appendix D);
  - **red `#ff6b6b`:** dependence and failure (✗, a mismatched mirror pair, a rejected root);
  - **green `#5fd99a`:** the answer box and ✓.
  - The series' gold (the determinant) does not appear in this part.
- **Motion:** one step of working per beat; formulas change in place, never cut; a step's reason sits in small dim text to its right.

### Recurring elements
1. **The chrome:** a section pill top-left (*Problem 7 of 18 · Linear functions on ℝⁿ*, or *Toolkit · Vectors in ℝⁿ*, in Figtree on a slate pill with an opaque backing) and a segmented progress bar along the bottom, 42 segments in 23 groups, the current one lit. Both are static within a scene.
2. **The countdown ring:** amber, 4 s, top-right, a tick per second and a chime when it empties. It appears on "Your turn" / "Try it" in every question slide and empties over the recorded gap. (S0.1 shows it once at small size for a quick demo count.)
3. **The problem template:** the **question card** (slate, top-left of centre) on each question slide; on the work slide it **shrinks to a strip** along the top. Each answer lands in a **green answer box**; parts are labelled (a), (b), …. The **takeaway banner** rises along the bottom (left of the docked Toolkit card) on the last cue of the last work slide, read by the voice.
4. **The Toolkit card:** three of them (S1.1, S4.1, S13.1). A slate card builds row by row, each row one fact with a short formula, never more than six rows. On "corner" it shrinks and **docks bottom-right**, above the progress bar, and stays for its problem set. When a step uses a row, that row glows (a soft amber underlay for about a second).
5. **The cell row:** a vector written as a row (or column) of rounded number cells in JetBrains Mono, blue-edged. Past three dimensions it is the only form a vector takes.

### The problem list (answers checked, Appendix A)
| # | Slides | Source | Set | Short title | Answer on screen |
|---|---|---|---|---|---|
| 1 | S2.1–S2.2 | 1.33 | Functions of two vectors | Linear in one slot | both tests pass ✓ |
| 2 | S3.1–S3.2 | 1.35 | Functions of two vectors | Sort four variables into two vectors | U = (q, p), V = (r, s); f = u₁v₁ + 3u₂v₁ − u₂v₂ |
| 3 | S5.1–S5.2 | 1.37 | Vectors in ℝⁿ | The rules, n times over | (a)–(d) hold in every entry ✓ |
| 4 | S6.1–S6.2 | 1.39 | Vectors in ℝⁿ | A staircase reaches everything | (x₁, x₂, x₃) = (x₁ − x₂)U₁ + (x₂ − x₃)U₂ + x₃U₃ |
| 5 | S7.1–S7.2 | 1.41 | Vectors in ℝⁿ | A staircase in ℝ⁴ | c₁ = c₂ = c₃ = c₄ = 0: independent |
| 6 | S8.1–S8.2 | 1.43 | Vectors in ℝⁿ | Five equations, two unknowns | 1/2 U − V |
| 7 | S9.1–S9.2 | 1.45 | Vectors in ℝⁿ | Linear functions on ℝⁿ | both tests pass ✓ |
| 8 | S10.1–S10.2 | 1.47 | Vectors in ℝⁿ | Spot the dependence | 4(1, 1, 1) − (1, 2, 3) − (3, 2, 1) = 0 |
| 9 | S11.1–S11.2 | 1.49 | Vectors in ℝⁿ | Bilinear? Symmetric? | bilinear (a), (b), (d); symmetric (d); antisymmetric (b) |
| 10 | S12.1–S12.2 | 1.51 | Vectors in ℝⁿ | Which are symmetric? | (a) and (d) |
| 11 | S14.1–S14.2 | 1.53 | Length and angle in ℝⁿ | The dot product in ℝⁿ | bilinear and symmetric ✓ |
| 12 | S15.1–S15.2 | 1.55 | Length and angle in ℝⁿ | Perpendicular to three vectors | W = (0, 0, 0, 1, 0) (others exist) |
| 13 | S16.1–S16.2 | 1.57 | Length and angle in ℝⁿ | Orthogonal or not | (b) and (c) |
| 14 | S17.1–S17.2 | 1.59 | Length and angle in ℝⁿ | One identity, n times | the identity ✓ |
| 15 | S18.1–S18.2 | 1.61 | Length and angle in ℝⁿ | The far corner of a cube | P = (c, …, c); c = 1/√n; c → 0 |
| 16 | S19.1–S19.2 | 1.63 | Length and angle in ℝⁿ | Two perpendicular directions | (−1, 1, 0, −1) and (−1, 0, 1, −1) |
| 17 | S20.1–S20.3 | 1.65 | Length and angle in ℝⁿ | An icosahedron in a cube | C = (1 − h, 1, 2), D = (1 + h, 1, 2); AB = 2h; AD² = 2h² − 2h + 2; h = (√5 − 1)/2 ≈ 0.618 |
| 18 | S21.1–S21.2 | 1.67 | Length and angle in ℝⁿ | The reverse triangle inequality | (a)–(d) ✓ |

The *[1.x]* tags are production notes only; they never appear on screen.

### Pause beats (4 s countdown ring each; question, then the worked answer as the old outline has it)
1. **S2.1, Linear in one slot.** Show that `b(U, V) = u₁v₁` is linear in U when V is held fixed. *(`b(U + W, V) = (u₁ + w₁)v₁ = u₁v₁ + w₁v₁ = b(U, V) + b(W, V)` ✓; `b(cU, V) = (cu₁)v₁ = c(u₁v₁) = c b(U, V)` ✓. With V fixed, v₁ is just a number.)*
2. **S3.1, Sort four variables into two vectors.** `f(p, q, r, s) = qr + 3rp − sp`: put two variables in U and two in V so that f is bilinear. *(Each term is one entry of U times one of V, so q–r, r–p and s–p must be split. That forces {q, p} and {r, s}: **U = (q, p), V = (r, s)**, `f = u₁v₁ + 3u₂v₁ − u₂v₂`. U = (r, s), V = (q, p) works too.)*
3. **S5.1, The rules, n times over.** For U, V, W in ℝⁿ and numbers c, d: (a) `V + W = W + V`, (b) `(V + U) + W = V + (U + W)`, (c) `c(U + V) = cU + cV`, (d) `(c + d)U = cU + dU`. *(In the k-th entry each is a rule about numbers: `vₖ + wₖ = wₖ + vₖ`, `(vₖ + uₖ) + wₖ = vₖ + (uₖ + wₖ)`, `c(uₖ + vₖ) = cuₖ + cvₖ`, `(c + d)uₖ = cuₖ + duₖ`. It holds in every entry, so it holds for the vectors.)*
4. **S6.1, A staircase reaches everything.** Every vector in ℝ³ is a combination of `U₁ = (1, 0, 0)`, `U₂ = (1, 1, 0)`, `U₃ = (1, 1, 1)`. *(`c₁U₁ + c₂U₂ + c₃U₃ = (c₁ + c₂ + c₃, c₂ + c₃, c₃) = (x₁, x₂, x₃)`; from the bottom, `c₃ = x₃`, `c₂ = x₂ − x₃`, `c₁ = x₁ − x₂`. **(x₁, x₂, x₃) = (x₁ − x₂)U₁ + (x₂ − x₃)U₂ + x₃U₃.** Example: `(1, 3, 5) = −2U₁ − 2U₂ + 5U₃`.)*
5. **S7.1, A staircase in ℝ⁴.** `(1, 1, 1, 1)`, `(0, 1, 1, 1)`, `(0, 0, 1, 1)`, `(0, 0, 0, 1)` are independent. *(The combination is `(c₁, c₁ + c₂, c₁ + c₂ + c₃, c₁ + c₂ + c₃ + c₄) = 0`; from the top, c₁ = 0, then c₂ = 0, c₃ = 0, c₄ = 0. **Only the zero combination: independent.**)*
6. **S8.1, Five equations, two unknowns.** `U = (3, 7, 6, 9, 4)`, `V = (2, 7, 0, 1, −5)`: show that `(−1/2, −7/2, 3, 7/2, 7)` is a combination of U and V. *(Third entry: `6a + 0b = 3`, a = 1/2. Fifth: `4a − 5b = 7`, `2 − 5b = 7`, b = −1. Check the rest: `3/2 − 2 = −1/2` ✓, `7/2 − 7 = −7/2` ✓, `9/2 − 1 = 7/2` ✓. **1/2 U − V.**)*
7. **S9.1, Linear functions on ℝⁿ.** `ℓ(U) = c₁u₁ + … + cₙuₙ`: show (a) `ℓ(tU) = tℓ(U)`, (b) `ℓ(U + V) = ℓ(U) + ℓ(V)`. *((a) `c₁(tu₁) + … + cₙ(tuₙ) = t(c₁u₁ + … + cₙuₙ)` ✓; (b) `c₁(u₁ + v₁) + … = (c₁u₁ + …) + (c₁v₁ + …)` ✓.)*
8. **S10.1, Spot the dependence.** `(1, 1, 1)`, `(1, 2, 3)`, `(3, 2, 1)` are dependent. *(`(1, 2, 3) + (3, 2, 1) = (4, 4, 4) = 4(1, 1, 1)`, so **4(1, 1, 1) − (1, 2, 3) − (3, 2, 1) = 0**, a combination that is not all zeros.)*
9. **S11.1, Bilinear? Symmetric?** X, Y in ℝⁿ, n ≥ 2: (a) `x₁yₙ`, (b) `x₁yₙ − xₙy₁`, (c) `‖X‖‖Y‖`, (d) `x₁y₁ + … + xₙyₙ`. *((a), (b), (d) are combinations of products xⱼyₖ: bilinear. (c) is not: `‖−X‖‖Y‖ = ‖X‖‖Y‖`, but linearity needs the sign to flip. Swap X and Y: (a) becomes xₙy₁, neither; (b) becomes its negative, antisymmetric; (d) is unchanged, symmetric. **Bilinear (a), (b), (d); symmetric (d); antisymmetric (b).**)*
10. **S12.1, Which are symmetric?** U, V in ℝ³: (a) `10u₁v₁`, (b) `u₁v₂ − u₂v₁`, (c) `u₁v₃ + u₂v₂ + 10u₃v₁`, (d) `u₁v₃ + 10u₂v₂ + u₃v₁`. *(In the coefficient grid, symmetric means the grid mirrors across its diagonal: (a) a single 10 on the diagonal ✓; (b) +1 and −1 in mirror spots ✗ (antisymmetric); (c) 1 above, 10 below ✗; (d) 1 and 1 mirror, 10 on the diagonal ✓. **(a) and (d).**)*
11. **S14.1, The dot product in ℝⁿ.** Show `b(U, V) = U · V` is (a) bilinear and (b) symmetric. *((a) `U · (V + W) = Σ uₖ(vₖ + wₖ) = U · V + U · W`, `U · (cV) = c U · V`: linear in V, and by (b) in U too. (b) `Σ uₖvₖ = Σ vₖuₖ = V · U`.)*
12. **S15.1, Perpendicular to three vectors.** Find W in ℝ⁵ orthogonal to `(1, 2, 0, 0, −2)`, `(−2, 1, 2, 0, 0)`, `(0, −2, 1, 0, 2)`. *(All three have 0 in the fourth place, so **W = (0, 0, 0, 1, 0)** dots to 0 with each. Other answers exist; this one needs no algebra.)*
13. **S16.1, Orthogonal or not.** (a) `(1, 1, 1, 1, 1)`, `(−1, −1, −1, −1, −1)`; (b) `(1, 1, 1, 1)`, `(−1, −1, −1, 3)`; (c) `(1, 1, 1)`, `(−1, 2, −1)`. *((a) −5 ✗, opposite directions; (b) `−1 − 1 − 1 + 3 = 0` ✓; (c) `−1 + 2 − 1 = 0` ✓. **(b) and (c).**)*
14. **S17.1, One identity, n times.** Use `(u − v)² = u² − 2uv + v²` n times to prove `‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V` in ℝⁿ. *(One row per entry, `(uₖ − vₖ)² = uₖ² − 2uₖvₖ + vₖ²`; adding the columns gives `‖U − V‖²` on the left and `‖U‖²`, `−2U · V`, `‖V‖²` on the right ✓.)*
15. **S18.1, The far corner of a cube.** The cube 0 ≤ xₖ ≤ c in ℝⁿ: (a) the point P of largest norm; (b) c with ‖P‖ = 1; (c) what happens to c as n grows. *((a) **P = (c, c, …, c)**, `‖P‖ = c√n`; (b) **c = 1/√n**; (c) n = 2: ≈ 0.707, n = 3: ≈ 0.577, n = 100: 0.1, so **c → 0**.)*
16. **S19.1, Two perpendicular directions.** `W₁ = (1, 1, 1, 0)`, `W₂ = (0, 1, 1, 1)`: two independent vectors orthogonal to both. *(`v₁ + v₂ + v₃ = 0`, `v₂ + v₃ + v₄ = 0`, so `v₁ = v₄ = −(v₂ + v₃)` with v₂, v₃ free. (v₂, v₃) = (1, 0) and (0, 1) give **(−1, 1, 0, −1) and (−1, 0, 1, −1)**, independent by their middle entries.)*
17. **S20.1, An icosahedron in a cube.** A regular icosahedron in the cube 0 ≤ x, y, z ≤ 2; `A = (2, 1 − h, 1)`, `B = (2, 1 + h, 1)`, C and D on the top face. (a) C, D; (b) AB; (c) AD; (d) h. *((a) **C = (1 − h, 1, 2), D = (1 + h, 1, 2)**; (b) **AB = 2h**; (c) `D − A = (h − 1, h, 1)`, **AD² = 2h² − 2h + 2**; (d) AD² = AB² gives `h² + h − 1 = 0`, **h = (√5 − 1)/2 ≈ 0.618**; each edge `2h = √5 − 1 ≈ 1.236`; `1/h = (1 + √5)/2`, the golden ratio.)*
18. **S21.1, The reverse triangle inequality.** Prove (a) `|a| ≤ |a − b| + |b|`, (b) `|a| − |b| ≤ |a − b|`, (c) `||a| − |b|| ≤ |a − b|`, (d) `|‖X‖ − ‖Y‖| ≤ ‖X − Y‖`. *((a) `a = (a − b) + b` and the triangle inequality; (b) subtract |b|; (c) swap a and b, `|b| − |a| ≤ |a − b|`, and both signs are bounded; (d) the same three steps from `X = (X − Y) + Y`.)*

---

## S0. Intro (~0.3 min)

**S0.1: How this works**
- Eighteen problems on functions of two vectors, and on vectors with any number of entries.
- For each: the question, four seconds of quiet to pause and try it, then the worked answer together.
- The strip: *the question → 4 s to try → the answer → in plain words*.

*Voiceover (recorded, F01, 15.2 s; cues s1 5.92 · s2 10.52):*
> [warm] Eighteen problems on functions of two vectors, and on vectors with any number of entries. {s1} [clear, steady voice] For each one, I'll read the question, then give you four seconds of quiet. {s2} That's your cue to pause the video and work it out. Then we'll go through it together.

*Animation, slide S0-1 · How this works*
- On "Eighteen" (0.08 s) the title *Pause and Plot* writes at the top. On "problems" (0.64 s) eighteen small slate tiles, numbered 1 to 18, fade in as a 3 × 6 block under it (`LaggedStart`, lag 0.04); they return in S22.1.
- **The device: a vector that won't stop growing.** On "vectors" (3.60 s) a cell row (recurring element 5) `(u_1, u_2)` sets under the tiles; on "any" (4.24 s) it grows cell by cell, u₃, u₄, u₅ (`GrowFromEdge`, lag 0.15), then a `\cdots` cell and a last cell `u_n`; on "entries." (4.88 s) a brace under it reads *n entries*, and the subtitle *Any Number of Dimensions* writes beside the title.
- s1 (5.92 s): the tiles and the row slide up and dim. On "question," (7.60 s) the first box of the strip, *the question*. On "four" (8.80 s) the second, *4 s to try*, holding the countdown ring (recurring element 2) at half size; on "quiet." (9.60 s) the small ring runs one quick count, 4 → 1 in 1.2 s, labelled *demo*, without its ticks.
- s2 (10.52 s): on "pause" (11.48 s) a slate pause sign (two rounded bars) blinks once on box 2. On "work" (12.40 s) box 3, *the answer*; on "through" (14.24 s) box 4, *in plain words*, and three arrows join the boxes left to right.

---

## S1. Toolkit: functions of two vectors (~0.4 min) *[§1.3]*

**S1.1: Toolkit: functions of two vectors**
- **Bilinear:** b(U, V) is linear in U when V is held still, and linear in V when U is held still.
- On the plane, every bilinear function is `e u₁v₁ + f u₁v₂ + g u₂v₁ + h u₂v₂`: a combination of the four products uⱼvₖ.
- A combination of bilinear functions is bilinear.

*Voiceover (recorded, F02, 22.5 s; cues s1 2.56 · s2 9.36 · s3 16.00 · s4 20.00):*
> The first set needs one idea. {s1} A function of two vectors is bilinear when it's linear in each one, while the other is held still. {s2} On the plane, every such function is a combination of the four products, u j times v k. {s3} And a combination of bilinear functions is bilinear too. {s4} This card stays in the corner while we work.

*Animation, slide S1-1 · Toolkit: functions of two vectors*
- On "first" (0.24 s) the Toolkit card (recurring element 4) sets empty at the centre, titled *Functions of two vectors*; on "idea." (1.60 s) one row slot glows.
- **The device: the two-slot Linear Machine and its clamp** (born here; recalled in S2.1, S2.2, S14.1, S14.2). s1 (2.56 s): on "function" (2.72 s) a lilac box b with two input slots, U and V, and an output chute sets at the right of the card. On "bilinear" (4.32 s) row 1 writes. On "each" (6.16 s) an amber clamp closes on the V slot while a small blue arrow slides into the U slot and out; on "other" (7.44 s) the clamp jumps to the U slot and an arrow tries the V slot; on "still." (8.32 s) the clamp springs open and parks beside the machine.
- s2 (9.36 s): on "plane," (9.80 s) row 2 writes, `b(U, V) = e\,u_1v_1 + f\,u_1v_2 + g\,u_2v_1 + h\,u_2v_2`, e, f, g, h amber. On "four" (12.56 s) the four products light in turn (`Indicate`, lag 0.25), and on "u" (13.84 s) a dim note under them, *u_j v_k: one entry of U times one entry of V*.
- s3 (16.00 s): on "combination" (16.24 s) row 3, `a\,b_1 + c\,b_2` *is bilinear*, a and c amber; on "too." (19.04 s) a small ✓.
- s4 (20.00 s): on "corner" (21.12 s) the card, with the machine, shrinks and docks bottom-right above the progress bar (`.animate.scale(0.3).to_corner(DR)`), where it stays for S2–S3.

---

## S2. Problem 1: Linear in one slot (~0.6 min) *[1.33]*

**S2.1: Q: linear in one slot**
- *Show that `b(U, V) = u₁v₁` is linear in U when V is held fixed.* (U = (u₁, u₂), V = (v₁, v₂).)

*Voiceover (recorded, F03, 13.2 s; cues s1 7.36; gap 4.0 s at 9.17):*
> Problem one. Show that u one times v one is linear in U, if you hold V still. {s1} Pause the video and try it. `<gap 4>`

*Animation, slide S2-1 · Q: linear in one slot*
- On "Problem" (0.00 s) the pill reads *Problem 1 of 18 · Linear in one slot*, and the question card (recurring element 3) slides in from the left. On "Show" (1.52 s) its text writes.
- On "u" (2.08 s) `b(U, V) = u_1 v_1` writes large under the card. On "linear" (4.08 s) the U slot of the docked machine glows. On "hold" (5.68 s) the clamp from S1.1 (callback) slides out of the dock and closes on the V in `b(U, V)`; on "still." (6.32 s) the note *V held fixed* sets under it.
- s1 (7.36 s): on "Pause" (7.36 s) the countdown ring sets top-right. **Pause:** from 9.17 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S2.2: W: v₁ is just a number**
- With V held still, v₁ is a constant.
- `b(U + W, V) = (u₁ + w₁)v₁ = u₁v₁ + w₁v₁ = b(U, V) + b(W, V)` ✓; `b(cU, V) = (cu₁)v₁ = c(u₁v₁) = c b(U, V)` ✓.
- **T:** *Hold V still, and u₁v₁ is u₁ times a constant, which is linear.*

*Voiceover (recorded, F04, 23.5 s; cues s1 3.92 · s2 10.48 · s3 14.36 · s4 17.76):*
> With V held still, v one is just a number. {s1} Add two inputs, and u one plus w one, times v one, splits into two outputs. {s2} Scale the input by c, and c comes straight out. {s3} Both tests pass, so it's linear in U. {s4} Hold V still, and u one v one is u one times a constant, which is linear.

*Animation, slide S2-2 · W: v₁ is just a number*
- On "With" (0.00 s) the question card shrinks to the strip along the top, and the docked card's row 1 glows. **The device: v₁ frozen into a constant chip that rides through the working.** On "v" (1.84 s) the v₁ of `u_1 v_1` is wrapped in an amber-edged chip, and on "number." (3.04 s) the chip's caption reads *a number*.
- s1 (3.92 s): on "inputs," (4.48 s) `b(U + W, V)` writes; on "u" (5.60 s) `= (u_1 + w_1)\,v_1`, the chip still on v₁. On "splits" (8.36 s) the chip copies itself onto each term along two short arcs (`TransformFromCopy`): `= u_1v_1 + w_1v_1`. On "outputs." (9.36 s) `= b(U, V) + b(W, V)` and a ✓.
- s2 (10.48 s): on "c," (11.68 s) `b(cU, V) = (c\,u_1)\,v_1`, c amber. On "comes" (12.88 s) the c lifts out of the bracket and walks to the front (`.animate(path_arc=0.8)`): `= c\,(u_1 v_1) = c\,b(U, V)`, and a ✓ on "out." (13.52 s).
- s3 (14.36 s): on "pass," (15.04 s) both ✓ turn green; on "linear" (16.24 s) the green answer box (recurring element 3): *linear in U*.
- s4 (17.76 s): on "Hold" (17.76 s) the takeaway banner rises: *Hold V still, and u₁v₁ is u₁ times a constant, which is linear.*

---

## S3. Problem 2: Sort four variables into two vectors (~1.0 min) *[1.35]*

**S3.1: Q: sort four variables**
- `f(p, q, r, s) = qr + 3rp − sp`.
- *Put two of the variables in a vector U and the other two in V, so that f is a bilinear function b(U, V).*

*Voiceover (recorded, F05, 18.6 s; cues s1 13.84; gap 4.0 s at 14.60):*
> Problem two. Here's a function of four numbers: q r, plus three r p, minus s p. Split the four letters into two vectors of two, so the function becomes bilinear. {s1} Your turn. `<gap 4>`

*Animation, slide S3-1 · Q: sort four variables*
- On "Problem" (0.00 s) the pill reads *Problem 2 of 18*, and the question card slides in. On "function" (1.92 s) `f(p, q, r, s) =` writes; the terms arrive as they are said: on "q" (4.00 s) `qr`, on "plus" (4.96 s) `+ 3rp`, on "minus" (6.80 s) `- sp`, the 3 amber.
- On "Split" (8.56 s) four slate letter chips, p, q, r and s, drop out of the formula into a row under it (`TransformFromCopy`). On "vectors" (10.24 s) two empty bins set below them, `U = (\ \cdot\ ,\ \cdot\ )` and `V = (\ \cdot\ ,\ \cdot\ )`; on "bilinear." (12.56 s) the card's last line, *so that f is bilinear*.
- s1 (13.84 s): on "Your" (13.84 s) the countdown ring sets top-right. **Pause:** from 14.60 s the ring empties over 4.0 s, with its ticks and chime. Nothing else moves.

**S3.2: W: split every term**
- Each term of a bilinear function is one entry of U times one entry of V, so the two letters of each term go to different vectors.
- Draw an edge per term, q–r, r–p, s–p, and colour the letters with two colours so that no edge joins two of one colour: {q, p} and {r, s}.
- **U = (q, p), V = (r, s)**, giving `f = u₁v₁ + 3u₂v₁ − u₂v₂`. Swapping the two works too.
- **T:** *Each product needs one factor from each vector, and that decides the sorting.*

*Voiceover (recorded, F06, 42.2 s; cues s1 5.84 · s2 15.68 · s3 24.48 · s4 35.28 · s5 37.60):*
> In a bilinear function, each term is one entry of U times one entry of V. {s1} So draw one edge for each term: q to r, r to p, and s to p. The two ends of every edge have to go to different vectors. {s2} Colour the letters with two colours, so no edge joins two of the same colour. That forces q and p together, and r and s together. {s3} With U as q, p, and V as r, s, the function is u one v one, plus three u two v one, minus u two v two. {s4} Swapping the two vectors works too. {s5} Each product needs one factor from each vector, and that decides the sorting.

*Animation, slide S3-2 · W: split every term*
- On "bilinear" (0.24 s) the card shrinks to the strip; the docked card's row 2 glows. On "term" (2.00 s) the term `qr` lifts out of f, and on "U" (3.36 s) its q gets a blue underline, on "V." (4.88 s) its r a lilac one: one factor from each vector.
- **`Graph`, the video's only one.** s1 (5.84 s): on "draw" (6.00 s) the four letter chips from S3.1 become the vertices of a `Graph` (circular layout, slate). On "q" (8.44 s) the edge q–r grows, labelled `qr`; on "r," (9.52 s) the edge r–p, labelled `3rp`; on "s" (10.72 s) the edge s–p, labelled `-sp`. On "different" (14.36 s) the two ends of each edge pulse together, edge by edge.
- s2 (15.68 s): on "Colour" (15.68 s) q fills blue. On "colours," (16.96 s) the colouring runs along the edges, each neighbour taking the other colour: r lilac, then p blue, then s lilac (`LaggedStart`, lag 0.3). On "forces" (20.80 s) `g.animate.change_layout("partite", partitions=[["q", "p"], ["r", "s"]])` runs over 1.6 s: the graph pulls apart into two columns, blue on the left and lilac on the right, and every edge now crosses the gap between them. On "together," (22.00 s) the left column is labelled U; on "together." (23.52 s) the right one V.
- s3 (24.48 s): on "U" (24.72 s) `U = (q, p)` fills the first bin, and on "V" (26.56 s) `V = (r, s)` the second. On "u" (29.28 s) `f = u_1v_1` writes, its edge q–r flashing; on "plus" (30.72 s) `+ 3u_2v_1`, with r–p; on "minus" (32.96 s) `- u_2v_2`, with s–p. The green answer box closes round the two bins and the formula.
- s4 (35.28 s): on "Swapping" (35.28 s) the two columns trade sides (`Swap`), their labels riding, and on "works" (36.40 s) the dim caption *U = (r, s), V = (q, p) works too*. s5 (37.60 s): on "Each" (37.60 s) the takeaway banner rises.

---

## S4. Toolkit: vectors in ℝⁿ (~0.5 min) *[§1.4]*

**S4.1: Toolkit: vectors in ℝⁿ**
- **ℝⁿ:** lists `U = (u₁, …, uₙ)`, added and scaled entry by entry. **Combinations** `c₁U₁ + … + cₖUₖ`; **independent:** only the zero combination gives 0.
- **Too many:** more than n vectors in ℝⁿ are dependent. **Just enough:** n independent vectors reach every vector, in exactly one way.
- **Linear functions** are `c₁u₁ + … + cₙuₙ`. **Bilinear functions** are combinations of products uⱼvₖ; symmetric, `b(U, V) = b(V, U)`, or antisymmetric, `b(U, V) = −b(V, U)`.

*Voiceover (recorded, F07, 31.8 s; cues s1 2.24 · s2 8.00 · s3 11.52 · s4 15.48 · s5 20.24 · s6 23.36 · s7 30.16):*
> Now vectors get longer. {s1} A vector in R n is a list of n numbers, added and scaled entry by entry. {s2} Combinations and independence mean the same as before. {s3} More than n vectors in n dimensions are always dependent, {s4} and n independent ones reach every vector, in exactly one way. {s5} Linear functions are the combinations of the entries. {s6} Bilinear ones are combinations of products, and they can be symmetric, or flip sign when you swap the inputs. {s7} Into the corner it goes.

*Animation, slide S4-1 · Toolkit: vectors in ℝⁿ*
- On "Now" (0.00 s) the first Toolkit card leaves the dock (`FadeOut(shift=RIGHT)`) and a fresh card sets at the centre, titled *Vectors in ℝⁿ*, vectors blue, coefficients amber. **The device: the card's own sample vector keeps lengthening as the card fills.** On "longer." (1.20 s) a two-cell row beside the title grows cell by cell to five and then to `\cdots, u_n` (`GrowFromEdge`, lag 0.12).
- s1 (2.24 s): on "list" (3.96 s) row 1, `U = (u_1, \dots, u_n)`; on "n" (4.32 s) a brace under the sample row, *n entries*. On "entry" (6.48 s) a second sample row slides under the first, column to column, *entry by entry*.
- s2 (8.00 s): on "Combinations" (8.00 s) row 2, `c_1U_1 + \cdots + c_kU_k`; on "independence" (8.96 s) its tail, *independent: only the zero combination gives 0*. s3 (11.52 s): on "More" (11.52 s) row 3, *too many: n + 1 vectors in ℝⁿ are dependent*, in red; beside it the sample row, now n cells tall as a column, is joined by n − 1 more columns and then one more, which won't sit flush and turns red on "dependent," (14.48 s).
- s4 (15.48 s): on "independent" (16.00 s) row 4, *just enough: n independent vectors*, and on "exactly" (18.40 s) *reach every vector, in exactly one way*; the red column fades. s5 (20.24 s): on "Linear" (20.24 s) row 5, `c_1u_1 + \cdots + c_nu_n`, lilac.
- s6 (23.36 s): on "Bilinear" (23.36 s) row 6, `\sum_{j,k} b_{jk}\,u_j v_k`; on "symmetric," (26.64 s) the tag `b(U, V) = b(V, U)`; on "flip" (27.76 s) a second tag `b(U, V) = -b(V, U)`, *antisymmetric*. s7 (30.16 s): on "corner" (30.56 s) the card docks bottom-right for S5–S12.

---

## S5. Problem 3: The rules, n times over (~0.5 min) *[1.37]*

**S5.1: Q: the rules, n times over**
- For U, V, W in ℝⁿ and numbers c, d, show: (a) `V + W = W + V`; (b) `(V + U) + W = V + (U + W)`; (c) `c(U + V) = cU + cV`; (d) `(c + d)U = cU + dU`.

*Voiceover (recorded, F08, 12.3 s; cues s1 7.60; gap 4.0 s at 8.28):*
> Problem three. Show that four familiar rules for adding and scaling hold for vectors with n entries. {s1} Try it. `<gap 4>`

*Animation, slide S5-1 · Q: the rules, n times over*
- On "Problem" (0.00 s) the pill reads *Problem 3 of 18*, and the question card slides in. On "four" (2.08 s) the four rules write one under another (`LaggedStart`, lag 0.3), c and d amber.
- On "adding" (3.52 s) a small dim *+* tag sets beside (a) and (b); on "scaling" (4.08 s) a *× c* tag beside (c) and (d). On "n" (6.08 s) the card's head line, *U, V, W in ℝⁿ; c, d numbers*.
- s1 (7.60 s): on "Try" (7.60 s) the countdown ring sets top-right. **Pause:** from 8.28 s the ring empties over 4.0 s, with its ticks and chime. Nothing else moves.

**S5.2: W: one entry at a time**
- In the k-th entry each rule is a rule about numbers: `vₖ + wₖ = wₖ + vₖ`; `(vₖ + uₖ) + wₖ = vₖ + (uₖ + wₖ)`; `c(uₖ + vₖ) = cuₖ + cvₖ`; `(c + d)uₖ = cuₖ + duₖ`.
- It holds in every entry, so it holds for the vectors.
- **T:** *Vector rules are number rules, applied in every entry.*

*Voiceover (recorded, F09, 20.0 s; cues s1 3.60 · s2 7.92 · s3 11.44 · s4 16.16):*
> Look at any single entry: the k-th one. {s1} There, rules a and b are just rules about adding numbers. {s2} And c and d are rules about multiplying numbers. {s3} Since each rule holds in every entry, it holds for the whole vectors. {s4} Vector rules are number rules, applied in every entry.

*Animation, slide S5-2 · W: one entry at a time*
- On "Look" (0.00 s) the card shrinks to the strip; the docked card's row 1 glows. Three cell rows set, `U = (u_1, \dots, u_k, \dots, u_n)`, V and W the same, columns aligned. **The device: one column lifted out, settled as plain arithmetic, then dealt back into every column.** On "k-th" (2.32 s) the k-th column, u_k over v_k over w_k, lifts out of the rows and drops below them, leaving a dashed gap.
- s1 (3.60 s): beside the lifted column, on "a" (4.80 s) `v_k + w_k = w_k + v_k`, on "b" (5.20 s) `(v_k + u_k) + w_k = v_k + (u_k + w_k)`; on "numbers." (7.04 s) a dim *ordinary numbers* with a ✓.
- s2 (7.92 s): on "c" (8.16 s) `c(u_k + v_k) = cu_k + cv_k`, on "d" (8.56 s) `(c + d)u_k = cu_k + du_k`, c and d amber; on "multiplying" (9.84 s) a second ✓.
- s3 (11.44 s): on "every" (12.96 s) the checked column, with its ✓, goes back into its gap, and copies of it slide into every other column slot, 1, 2, …, n (`LaggedStart` of `TransformFromCopy`, lag 0.12), each column gaining a small ✓ above it. On "whole" (14.84 s) brackets close round the three rows and the green answer box: *(a)–(d) hold in ℝⁿ*.
- s4 (16.16 s): on "Vector" (16.16 s) the takeaway banner rises.

---

## S6. Problem 4: A staircase reaches everything (~0.9 min) *[1.39]*

**S6.1: Q: a staircase reaches everything**
- *Show that every vector in ℝ³ is a combination of `U₁ = (1, 0, 0)`, `U₂ = (1, 1, 0)`, `U₃ = (1, 1, 1)`.*

*Voiceover (recorded, F10, 16.4 s; cues s1 11.60; gap 4.0 s at 12.36):*
> Problem four. Show that every vector in three dimensions can be built from these three: one, zero, zero; one, one, zero; and one, one, one. {s1} Your turn. `<gap 4>`

*Animation, slide S6-1 · Q: a staircase reaches everything*
- On "Problem" (0.00 s) the pill reads *Problem 4 of 18*, and the question card slides in. On "every" (2.16 s) a target column of three amber-outlined blank cells, `(x_1, x_2, x_3)`, sets at the right, captioned *every vector*.
- The three vectors stand as columns of cells as they are read: on "one," (6.24 s) U₁ = (1, 0, 0); on "one," (8.08 s) U₂ = (1, 1, 0); on "one," (9.84 s) U₃ = (1, 1, 1). Side by side, the three zeros sit below the diagonal; on "one." (10.69 s) they dim together, leaving a triangle of ones.
- s1 (11.60 s): on "Your" (11.60 s) the countdown ring sets top-right. **Pause:** from 12.36 s the ring empties over 4.0 s, with its ticks and chime. Nothing else moves.

**S6.2: W: solve from the bottom**
- `c₁U₁ + c₂U₂ + c₃U₃ = (c₁ + c₂ + c₃, c₂ + c₃, c₃) = (x₁, x₂, x₃)`: three equations whose left sides shorten row by row.
- From the bottom: `c₃ = x₃`; then `c₂ = x₂ − x₃`; then `c₁ = x₁ − x₂`. **(x₁, x₂, x₃) = (x₁ − x₂)U₁ + (x₂ − x₃)U₂ + x₃U₃**, for every vector.
- Example: `(1, 3, 5) = −2U₁ − 2U₂ + 5U₃`.
- **T:** *A staircase of equations is solved one step at a time, from the bottom up.*

*Voiceover (recorded, F11, 40.1 s; cues s1 9.12 · s2 14.00 · s3 18.88 · s4 23.52 · s5 27.12 · s6 35.44):*
> Write out the combination entry by entry, and set it equal to x one, x two, x three. The equations make a staircase. {s1} The last entry is just c three, so c three is x three. {s2} The middle entry then gives c two: x two minus x three. {s3} And the top entry gives c one: x one minus x two. {s4} That works for any x, so every vector is reached. {s5} For example, one, three, five is minus two U one, minus two U two, plus five U three. {s6} A staircase of equations is solved one step at a time, from the bottom up.

*Animation, slide S6-2 · W: solve from the bottom*
- On "Write" (0.00 s) the card shrinks to the strip; the docked card's row 4 glows. On "combination" (0.56 s) `c_1U_1 + c_2U_2 + c_3U_3 = (c_1 + c_2 + c_3,\ c_2 + c_3,\ c_3)`, c's amber; on "equal" (3.44 s) `= (x_1, x_2, x_3)`. On "equations" (6.88 s) the three entries drop into three stacked equations, right-aligned on their = signs, so each left side is one term shorter than the one above; on "staircase." (7.84 s) the triangle the left sides make tints faintly.
- s1 (9.12 s): on "last" (9.20 s) row 3 lights; on "three." (13.36 s) `c_3 = x_3` boxed amber.
- **The device: a solved left side carried up whole into the row above.** s2 (14.00 s): on "middle" (14.08 s) row 2 lights and its c₃ is outlined; a copy of x₃ rises from row 3 and drops into its place (`TransformFromCopy`); on "x" (16.64 s) the row settles to `c_2 = x_2 - x_3`. s3 (18.88 s): on "top" (19.12 s) row 1 lights, and its block `c_2 + c_3` and row 2's whole left side outline together: they are the same sum. On "x" (21.28 s) row 2's right side, x₂, rises and replaces that block in one move; on "minus" (22.00 s) row 1 settles to `c_1 = x_1 - x_2`.
- s4 (23.52 s): on "any" (24.24 s) the x's light amber, and the green answer box writes `(x_1, x_2, x_3) = (x_1 - x_2)U_1 + (x_2 - x_3)U_2 + x_3U_3`. s5 (27.12 s): on "one," (28.16 s) a dim example line substitutes x = (1, 3, 5) into the box, its coefficients arriving as said: on "minus" (30.24 s) −2, on "minus" (31.92 s) −2, on "plus" (33.64 s) +5, giving `(1, 3, 5) = -2U_1 - 2U_2 + 5U_3`.
- s6 (35.44 s): on "A" (35.44 s) the takeaway banner rises.

---

## S7. Problem 5: A staircase in ℝ⁴ (~0.7 min) *[1.41]*

**S7.1: Q: a staircase in ℝ⁴**
- *Show that `(1, 1, 1, 1)`, `(0, 1, 1, 1)`, `(0, 0, 1, 1)`, `(0, 0, 0, 1)` are independent.*

*Voiceover (recorded, F12, 10.9 s; cues s1 6.36; gap 4.0 s at 6.92):*
> Problem five. Show that these four vectors in four dimensions are independent. {s1} Try it. `<gap 4>`

*Animation, slide S7-1 · Q: a staircase in ℝ⁴*
- On "Problem" (0.00 s) the pill reads *Problem 5 of 18*, and the question card slides in. On "these" (2.16 s) the four vectors set as four columns of four cells (`LaggedStart`, lag 0.2).
- On "four" (3.60 s) the six zeros above the diagonal dim, so the ones make a triangle; on "dimensions" (3.84 s) a dim note, *ℝ⁴: no picture, only the numbers*. On "independent." (4.88 s) the card's last line, *independent?*.
- s1 (6.36 s): on "Try" (6.36 s) the countdown ring sets top-right. **Pause:** from 6.92 s the ring empties over 4.0 s, with its ticks and chime. Nothing else moves.

**S7.2: W: solve from the top**
- The combination is `(c₁, c₁ + c₂, c₁ + c₂ + c₃, c₁ + c₂ + c₃ + c₄)`; set it to 0.
- From the top: c₁ = 0, then c₂ = 0, c₃ = 0, c₄ = 0. **Only the zero combination, so they're independent.**
- **T:** *The same staircase, read from the top: each equation fixes one more coefficient.*

*Voiceover (recorded, F13, 28.3 s; cues s1 5.12 · s2 10.00 · s3 17.52 · s4 22.72):*
> Take a combination, write it out entry by entry, and set it to zero. {s1} The first entry is just c one, so c one is zero. {s2} Then the second entry says c two is zero, the third says c three is zero, and the fourth, c four. {s3} The only combination giving zero is the trivial one, so they're independent. {s4} The same staircase, read from the top: each equation fixes one more coefficient.

*Animation, slide S7-2 · W: solve from the top*
- On "Take" (0.00 s) the card shrinks to the strip; the docked card's row 2 glows. On "combination," (0.40 s) `c_1(1,1,1,1) + c_2(0,1,1,1) + c_3(0,0,1,1) + c_4(0,0,0,1)`; on "entry" (2.08 s) four equations stack, `c_1`, `c_1 + c_2`, `c_1 + c_2 + c_3`, `c_1 + c_2 + c_3 + c_4`, with `= 0` on each on "zero." (4.16 s). Four amber cells, c₁ to c₄, stand in a column at the right.
- **The device: each zero falls through every row below it.** s1 (5.12 s): on "first" (5.28 s) row 1 lights. On "zero." (8.96 s) c₁'s cell clears to a green 0, and in the same move every c₁ in rows 2, 3 and 4 drops out of its row and falls away below the stack (a downward wave, lag 0.1), the rows closing up behind it.
- s2 (10.00 s): row 2 now reads `c_2 = 0`; it lights on "second" (10.32 s), and on "zero," (12.40 s) c₂'s cell turns to a green 0 and the c₂'s below fall away. Row 3 lights on "third" (13.36 s) and clears on "zero," (14.80 s); row 4 lights on "fourth," (15.76 s) and clears on "four." (16.56 s).
- s3 (17.52 s): on "only" (17.68 s) the four green zeros join as `(c_1, c_2, c_3, c_4) = (0, 0, 0, 0)`; on "trivial" (19.76 s) the dim tag *the trivial combination*; on "independent." (21.40 s) the green answer box, *independent*.
- s4 (22.72 s): on "The" (22.72 s) the takeaway banner rises.

---

## S8. Problem 6: Five equations, two unknowns (~0.9 min) *[1.43]*

**S8.1: Q: five equations, two unknowns**
- `U = (3, 7, 6, 9, 4)`, `V = (2, 7, 0, 1, −5)`. *Show that `(−1/2, −7/2, 3, 7/2, 7)` is a combination of U and V.*

*Voiceover (recorded, F14, 14.7 s; cues s1 9.92; gap 4.0 s at 10.68):*
> Problem six. U and V have five entries each. Show that this vector with five entries is a combination of U and V. {s1} Your turn. `<gap 4>`

*Animation, slide S8-1 · Q: five equations, two unknowns*
- On "Problem" (0.00 s) the pill reads *Problem 6 of 18*, and the question card slides in. On "U" (1.68 s) the cell row U = (3, 7, 6, 9, 4); on "V" (2.24 s) V = (2, 7, 0, 1, −5) under it; on "five" (2.96 s) dim column numbers 1–5 above the cells.
- On "this" (5.28 s) the target row sets under them, `(-\tfrac12, -\tfrac72, 3, \tfrac72, 7)` (each fraction a `MathTex` `\tfrac` in its cell). On "combination" (7.44 s) `= a\,U + b\,V\ ?` beside it, a and b amber.
- s1 (9.92 s): on "Your" (9.92 s) the countdown ring sets top-right. **Pause:** from 10.68 s the ring empties over 4.0 s, with its ticks and chime. Nothing else moves.

**S8.2: W: easy entries first**
- `aU + bV`, entry by entry: five equations in two unknowns.
- Third entry: `6a + 0b = 3`, so a = 1/2. Fifth entry: `4a − 5b = 7`, so `2 − 5b = 7` and b = −1.
- The other three check: `3/2 − 2 = −1/2` ✓, `7/2 − 7 = −7/2` ✓, `9/2 − 1 = 7/2` ✓. **1/2 U − V.**
- **T:** *Find the coefficients from the easy entries, then check the rest. With more equations than unknowns, the check is the real test.*

*Voiceover (recorded, F15, 37.3 s; cues s1 5.52 · s2 13.76 · s3 20.64 · s4 26.48 · s5 29.60):*
> Write a U plus b V entry by entry: that's five equations. {s1} The third entry of V is zero, so that equation gives a straight away: six a is three, so a is a half. {s2} The last entry then gives b: two minus five b is seven, so b is minus one. {s3} That's five equations for two unknowns, so the other three have to be checked. They all work. {s4} The vector is half of U, minus V. {s5} Find the coefficients from the easy entries, then check the rest. With more equations than unknowns, the check is the real test.

*Animation, slide S8-2 · W: easy entries first*
- On "Write" (0.00 s) the card shrinks to the strip; the docked card's row 1 glows. On "entry" (2.00 s) five equations stack, one per entry: `3a + 2b = -\tfrac12`, `7a + 7b = -\tfrac72`, `6a + 0b = 3`, `9a + 1b = \tfrac72`, `4a - 5b = 7`; on "equations." (4.28 s) a brace, *5 equations, 2 unknowns*.
- **The device: the zero picks the easy row, and the two answers are then fed to the rows left over as the test.** s1 (5.52 s): on "V" (6.40 s) V's coefficients down the stack, 2, 7, 0, 1, −5, light, and on "zero," (6.96 s) its 0 rings amber. On "gives" (8.64 s) row 3 slides out to the right; on "six" (10.16 s) it reads `6a = 3`, and on "half." (12.80 s) `a = \tfrac12` pops into an amber chip.
- s2 (13.76 s): on "last" (13.92 s) row 5 slides out; the a chip drops into it on "two" (16.00 s): `2 - 5b = 7`; on "minus" (19.36 s) `b = -1`, a second chip.
- s3 (20.64 s): on "three" (23.68 s) both chips copy into rows 1, 2 and 4 (`TransformFromCopy`, lag 0.2). On "checked." (24.52 s) each row evaluates in place: `\tfrac32 - 2 = -\tfrac12`, `\tfrac72 - 7 = -\tfrac72`, `\tfrac92 - 1 = \tfrac72`; on "work." (25.68 s) three teal ✓.
- s4 (26.48 s): on "half" (27.28 s) the green answer box, `\tfrac12\,U - V`. s5 (29.60 s): on "Find" (29.60 s) the takeaway banner rises.

---

## S9. Problem 7: Linear functions on ℝⁿ (~0.6 min) *[1.45]*

**S9.1: Q: linear functions on ℝⁿ**
- `ℓ(U) = c₁u₁ + c₂u₂ + … + cₙuₙ`, with fixed numbers c₁, …, cₙ.
- *Show (a) `ℓ(tU) = tℓ(U)` and (b) `ℓ(U + V) = ℓ(U) + ℓ(V)`.* The scaling number is t, to keep it apart from the c's.

*Voiceover (recorded, F16, 13.9 s; cues s1 9.28; gap 4.0 s at 9.95):*
> Problem seven. Show that a fixed combination of the entries, c one u one, up to c n u n, is a linear function. {s1} Try it. `<gap 4>`

*Animation, slide S9-1 · Q: linear functions on ℝⁿ*
- On "Problem" (0.00 s) the pill reads *Problem 7 of 18*, and the question card slides in. On "fixed" (2.24 s) `\ell(U) =` writes; the terms arrive as said: on "c" (4.24 s) `c_1u_1`, on "up" (5.60 s) `+ \cdots +`, on "c" (6.00 s) `c_nu_n`, the c's amber with a dim note, *fixed numbers*.
- On "linear" (7.76 s) the two tests set under it, (a) `\ell(tU) = t\,\ell(U)` and (b) `\ell(U + V) = \ell(U) + \ell(V)`, t amber with a dim note, *t: the scaling number*.
- s1 (9.28 s): on "Try" (9.28 s) the countdown ring sets top-right. **Pause:** from 9.95 s the ring empties over 4.0 s, with its ticks and chime. Nothing else moves.

**S9.2: W: factor out, split and regroup**
- (a) `ℓ(tU) = c₁(tu₁) + … + cₙ(tuₙ) = t(c₁u₁ + … + cₙuₙ) = tℓ(U)` ✓.
- (b) `ℓ(U + V) = c₁(u₁ + v₁) + … + cₙ(uₙ + vₙ) = (c₁u₁ + … + cₙuₙ) + (c₁v₁ + … + cₙvₙ)` ✓.
- **T:** *So the linear functions on ℝⁿ are exactly the combinations of the entries.*

*Voiceover (recorded, F17, 19.3 s; cues s1 1.84 · s2 6.40 · s3 10.56 · s4 14.56):*
> Here are the two tests. {s1} Scale the input by t, and t factors out of every term. {s2} Add two inputs, split each term in two, and regroup. {s3} Both pass, so every combination of the entries is linear. {s4} So the linear functions on R n are exactly the combinations of the entries.

*Animation, slide S9-2 · W: factor out, split and regroup*
- On "Here" (0.00 s) the card shrinks to the strip; the docked card's row 5 glows. On "tests." (0.80 s) the headings (a) and (b) set one above the other.
- **The device: the t's gathered out of every term; the sum unzipped into two.** s1 (1.84 s): on "t," (3.04 s) `\ell(tU) = c_1(tu_1) + c_2(tu_2) + \cdots + c_n(tu_n)`, every t amber. On "factors" (4.32 s) all the t's lift out of their brackets at once and converge on one point in front, merging into a single t (`LaggedStart` of `.animate.move_to`, lag 0.08): `= t\,(c_1u_1 + \cdots + c_nu_n) = t\,\ell(U)`; on "term." (5.44 s) a ✓.
- s2 (6.40 s): on "inputs," (6.96 s) `\ell(U + V) = c_1(u_1 + v_1) + \cdots + c_n(u_n + v_n)`. On "split" (7.84 s) each bracket splits down the middle, from left to right like a zip opening: the u-halves slide up a line and the v-halves down a line, each keeping its cₖ. On "regroup." (9.52 s) the two lines close into `(c_1u_1 + \cdots + c_nu_n) + (c_1v_1 + \cdots + c_nv_n) = \ell(U) + \ell(V)`, and a ✓.
- s3 (10.56 s): on "pass," (10.88 s) both ✓ turn green; on "linear." (13.68 s) the green answer box, *every c₁u₁ + ⋯ + cₙuₙ is linear*. s4 (14.56 s): on "So" (14.56 s) the takeaway banner rises.

---

## S10. Problem 8: Spot the dependence (~0.6 min) *[1.47]*

**S10.1: Q: spot the dependence**
- *Show that `(1, 1, 1)`, `(1, 2, 3)`, `(3, 2, 1)` are dependent.*

*Voiceover (recorded, F18, 12.3 s; cues s1 7.52; gap 4.0 s at 8.28):*
> Problem eight. Show that one, one, one; one, two, three; and three, two, one are dependent. {s1} Your turn. `<gap 4>`

*Animation, slide S10-1 · Q: spot the dependence*
- On "Problem" (0.00 s) the pill reads *Problem 8 of 18*, and the question card slides in. The three cell rows set as they are read: on "one," (2.08 s) (1, 1, 1); on "one," (3.36 s) (1, 2, 3); on "three," (4.88 s) (3, 2, 1).
- On "dependent." (6.24 s) the card's last line, *dependent?*.
- s1 (7.52 s): on "Your" (7.52 s) the countdown ring sets top-right. **Pause:** from 8.28 s the ring empties over 4.0 s, with its ticks and chime. Nothing else moves.

**S10.2: W: one nontrivial combination**
- `(1, 2, 3) + (3, 2, 1) = (4, 4, 4) = 4(1, 1, 1)`.
- **4(1, 1, 1) − (1, 2, 3) − (3, 2, 1) = 0**, a combination that is not all zeros: dependent.
- In a picture, the three arrows lie in one plane.
- **T:** *To show dependence, one nontrivial combination equal to 0 is all it takes.*

*Voiceover (recorded, F19, 25.0 s; cues s1 1.84 · s2 5.76 · s3 7.84 · s4 15.84 · s5 19.60):*
> Here are the three vectors. {s1} Add the second and the third: four, four, four. {s2} That's four times the first. {s3} So four times the first, minus the other two, is zero: a combination that isn't all zeros. They're dependent. {s4} In a picture, the three arrows all lie in one plane. {s5} To show dependence, one nontrivial combination equal to zero is all it takes.

*Animation, slide S10-2 · W: one nontrivial combination*
- On "Here" (0.00 s) the card shrinks to the strip; the docked card's row 2 glows. On "vectors." (0.80 s) each row's entries stand up as bars over its cells, heights 1, 1, 1; 1, 2, 3; and 3, 2, 1, with a dim note *bars: the entries*.
- **Boolean shape ops, the video's only ones.** s1 (1.84 s): on "Add" (1.84 s) the (3, 2, 1) bars lift and land on top of the (1, 2, 3) bars, column by column; the column totals write as said, 4 on "four," (4.00 s), 4 on "four," (4.56 s), 4 on "four." (5.04 s). Then the six rectangles fuse into a single outline (`Union`): the seams vanish and what is left is one flat-topped block, three wide and four high, `(4, 4, 4)`.
- s2 (5.76 s): on "four" (6.08 s) three dashed cuts slice the block into four equal layers; on "first." (6.88 s) each layer matches the (1, 1, 1) bars, which pulse: `(4, 4, 4) = 4(1, 1, 1)`.
- s3 (7.84 s): on "minus" (9.44 s) the outlines of the (1, 2, 3) and (3, 2, 1) bars are subtracted from the block (`Difference`), and the block empties to nothing but its baseline; on "zero:" (10.96 s) `4(1, 1, 1) - (1, 2, 3) - (3, 2, 1) = 0` writes. On "combination" (11.92 s) its coefficients 4, −1, −1 light amber, *not all zero*; on "dependent." (14.64 s) the green answer box.
- s4 (15.84 s): on "picture," (16.08 s) the bars clear and the three arrows are drawn face-on in the plane they share, true lengths and angles: (1, 1, 1) along a horizontal line, (1, 2, 3) and (3, 2, 1) 22.2° either side of it. On "arrows" (17.20 s) all three turn red and the parallelogram on (1, 2, 3) and (3, 2, 1) fills faintly, its diagonal (4, 4, 4) lying exactly along the line of (1, 1, 1). On "plane." (18.64 s) a faint outline of the plane and the label *drawn in the plane the three share*. s5 (19.60 s): on "To" (19.60 s) the takeaway banner rises.

---

## S11. Problem 9: Bilinear? Symmetric? (~1.0 min) *[1.49]*

**S11.1: Q: bilinear? symmetric?**
- X, Y in ℝⁿ, n ≥ 2. *Which are bilinear? Of those, which are symmetric, and which antisymmetric?*
- (a) `x₁yₙ` (b) `x₁yₙ − xₙy₁` (c) `‖X‖‖Y‖` (d) `x₁y₁ + … + xₙyₙ`

*Voiceover (recorded, F20, 19.1 s; cues s1 14.48; gap 4.0 s at 15.07):*
> Problem nine. Here are four functions of two vectors, X and Y, with at least two entries. Which are bilinear? And of those, which stay the same when you swap the inputs, and which flip sign? {s1} Try it. `<gap 4>`

*Animation, slide S11-1 · Q: bilinear? symmetric?*
- On "Problem" (0.00 s) the pill reads *Problem 9 of 18*, and the question card slides in. On "four" (2.12 s) the four functions set as a list, (a) `x_1y_n`, (b) `x_1y_n - x_ny_1`, (c) `\|X\|\,\|Y\|`, (d) `x_1y_1 + \cdots + x_ny_n` (`LaggedStart`, lag 0.25). On "X" (4.08 s) the x's light blue, on "Y," (4.72 s) the y's; on "least" (5.52 s) the tag *n ≥ 2*.
- On "bilinear?" (7.76 s) a column head *bilinear?* sets beside the list with four empty cells; on "swap" (11.56 s) a second head, *after swapping X and Y*; on "flip" (13.12 s) a third, *same, or sign flipped?*.
- s1 (14.48 s): on "Try" (14.48 s) the countdown ring sets top-right. **Pause:** from 15.07 s the ring empties over 4.0 s, with its ticks and chime. Nothing else moves.

**S11.2: W: a table of four**
- (a), (b), (d) are combinations of products xⱼyₖ: bilinear. (c) isn't: `‖−X‖‖Y‖ = ‖X‖‖Y‖`, but a linear function would flip sign.
- Swap X and Y: (a) becomes xₙy₁, a different function: neither. (b) becomes its negative: antisymmetric. (d) is unchanged: symmetric.
- **Bilinear (a), (b), (d); symmetric (d); antisymmetric (b).**
- **T:** *To test symmetry, swap X and Y and compare.*

*Voiceover (recorded, F21, 40.5 s; cues s1 3.20 · s2 9.44 · s3 17.52 · s4 22.88 · s5 30.88 · s6 36.96):*
> Fill in a table, one row per function. {s1} a, b and d are built from products of one x and one y, so they're bilinear. {s2} c isn't: flip the sign of X, and the product of the lengths doesn't change. A linear function would flip sign too. {s3} Now swap X and Y. a turns into a different function, so it's neither. {s4} b turns into its own negative: antisymmetric. And d, the dot product, doesn't change at all: symmetric. {s5} So a, b and d are bilinear, d is symmetric, and b is antisymmetric. {s6} To test symmetry, swap X and Y and compare.

*Animation, slide S11-2 · W: a table of four*
- On "Fill" (0.00 s) the card shrinks to the strip; the docked card's row 6 glows. On "table," (0.48 s) the list becomes the first column of a four-row grid, drawn line by line, with the heads *bilinear?*, *after the swap* and *verdict*. s1 (3.20 s): on "a," (3.20 s), "b" (3.68 s) and "d" (4.24 s) a ✓ lands in that row's *bilinear?* cell; on "products" (5.36 s) every product xⱼyₖ in those rows gets a small bracket joining its one x to its one y.
- s2 (9.44 s): row (c) lights. On "flip" (10.80 s) a working line under the grid, `\|{-X}\|\,\|Y\|`; on "X," (11.68 s) the minus sign slides into the norm bars and vanishes there, and on "change." (13.76 s) the line reads `= \|X\|\,\|Y\|`. On "linear" (14.96 s) a dim comparison, *linear would need* `-\|X\|\,\|Y\|`, and a red ✗ in (c)'s cell.
- **The device: the swap column, where every x trades places with its y in place.** s3 (17.52 s): on "swap" (17.76 s) copies of rows (a), (b) and (d) slide into the *after the swap* column, and in each copy every x and its y trade places along short arcs (`Swap` on the glyph pairs), then each product's factors reorder to put x first. On "different" (20.56 s) (a)'s copy reads `x_ny_1` against `x_1y_n`, and on "neither." (22.00 s) its verdict, *neither*.
- s4 (22.88 s): on "negative:" (24.24 s) (b)'s copy reads `x_ny_1 - x_1y_n = -(x_1y_n - x_ny_1)`, verdict *antisymmetric* on "antisymmetric." (25.32 s). On "dot" (27.36 s) (d)'s copy reads `x_1y_1 + \cdots + x_ny_n` again, verdict *symmetric* on "symmetric." (29.76 s). s5 (30.88 s): on "So" (30.88 s) the green answer box, *bilinear (a), (b), (d); symmetric (d); antisymmetric (b)*; s6 (36.96 s): on "To" (36.96 s) the takeaway banner rises.

---

## S12. Problem 10: Which are symmetric? (~0.9 min) *[1.51]*

**S12.1: Q: which are symmetric?**
- U, V in ℝ³. *Which have `b(U, V) = b(V, U)`?*
- (a) `10u₁v₁` (b) `u₁v₂ − u₂v₁` (c) `u₁v₃ + u₂v₂ + 10u₃v₁` (d) `u₁v₃ + 10u₂v₂ + u₃v₁`

*Voiceover (recorded, F22, 13.6 s; cues s1 8.80; gap 4.0 s at 9.56):*
> Problem ten. Here are four bilinear functions of U and V in three dimensions. Which of them are symmetric? {s1} Your turn. `<gap 4>`

*Animation, slide S12-1 · Q: which are symmetric?*
- On "Problem" (0.00 s) the pill reads *Problem 10 of 18*, and the question card slides in. On "four" (2.00 s) the four functions set (`LaggedStart`, lag 0.25), every coefficient amber; on "three" (5.12 s) the tag *U, V in ℝ³*.
- On "symmetric?" (7.44 s) the test writes under them, `b(U, V) = b(V, U)\ ?`.
- s1 (8.80 s): on "Your" (8.80 s) the countdown ring sets top-right. **Pause:** from 9.56 s the ring empties over 4.0 s, with its ticks and chime. Nothing else moves.

**S12.2: W: the coefficient grid**
- Each function's coefficients go in a 3 × 3 grid, the coefficient of uⱼvₖ in row j, column k. Swapping U and V flips the grid across its diagonal, so symmetric means the grid is its own mirror image.
- (a) a single 10 on the diagonal ✓; (b) +1 and −1 in mirror spots ✗ (antisymmetric); (c) 1 above, 10 below ✗; (d) 1 and 1 in mirror spots, 10 on the diagonal ✓. **(a) and (d).**
- **T:** *Symmetric means the coefficient of uⱼvₖ equals the coefficient of uₖvⱼ.*

*Voiceover (recorded, F23, 42.5 s; cues s1 15.20 · s2 19.12 · s3 25.36 · s4 33.40 · s5 36.00):*
> Lay out each function's coefficients in a grid, with the coefficient of u j v k in row j, column k. Swapping U and V flips the grid across its diagonal, so symmetric means the grid is its own mirror image. {s1} a is a single ten on the diagonal: it mirrors. {s2} b has plus one and minus one in mirror spots: that's antisymmetric, not symmetric. {s3} In c, the one and the ten don't match. But in d, the two ones mirror each other, and the ten sits on the diagonal. {s4} So a and d are symmetric. {s5} Symmetric means the coefficient of u j v k equals the coefficient of u k v j.

*Animation, slide S12-2 · W: the coefficient grid*
- On "Lay" (0.00 s) the card shrinks to the strip; the docked card's row 6 glows. On "grid," (2.24 s) four 3 × 3 `Matrix` grids set in a row under the labels (a)–(d), each function's coefficients in their cells and the empty cells as dim 0s. On "u" (4.08 s) in grid (c) the 10, the coefficient of u₃v₁, lights; on "row" (5.84 s) row 3 tints and on "column" (6.80 s) column 1.
- **`Matrix` with entry-level moves, the video's only one.** On "flips" (9.36 s) each grid's main diagonal draws as a dashed lilac line; on "diagonal," (10.56 s) a faint ghost copy of each grid is left in place as the reference. On "mirror" (13.84 s) the caption *symmetric: the grid is its own mirror image*. From here, a grid's mirror pass is every off-diagonal entry (j, k) trading places with (k, j) along an arc across the dashed line (`Swap` on each pair from `get_entries()`), the diagonal entries staying put, the result compared with its ghost.
- s1 (15.20 s): grid (a). On "ten" (16.40 s) its 10 lights on the diagonal; the mirror pass runs and nothing that isn't 0 moves; on "mirrors." (18.08 s) a ✓. s2 (19.12 s): grid (b). On "plus" (19.84 s) the +1 at (1, 2) lights, on "minus" (20.72 s) the −1 at (2, 1); on "mirror" (21.60 s) they trade places, and against the ghost both cells now disagree, red. On "antisymmetric," (23.16 s) the tag *the mirror is the negative: antisymmetric* and a ✗ for symmetric.
- s3 (25.36 s): grid (c). On "one" (26.40 s) the 1 at (1, 3) lights, on "ten" (26.96 s) the 10 at (3, 1); they trade places, and on "match." (27.68 s) both cells turn red, ✗. Grid (d): on "two" (29.60 s) its two 1s, at (1, 3) and (3, 1), light, and on "mirror" (30.24 s) trade places, landing on equal values, green; on "ten" (31.44 s) the 10 at (2, 2) lights and stays put on the diagonal; on "diagonal." (32.32 s) a ✓.
- s4 (33.40 s): on "So" (33.40 s) grids (a) and (d) outline green and the green answer box writes *(a) and (d)*. s5 (36.00 s): on "Symmetric" (36.00 s) the takeaway banner rises.

---

## S13. Toolkit: length and angle in ℝⁿ (~0.5 min) *[§1.5]*

**S13.1: Toolkit: length and angle in ℝⁿ**
- **Norm** `‖U‖ = √(u₁² + … + uₙ²)`; **dot product** `U · V = u₁v₁ + … + uₙvₙ`. **Orthogonal:** `U · V = 0`. **Orthonormal set:** unit vectors, each pair orthogonal.
- **Cauchy–Schwarz:** `|U · V| ≤ ‖U‖ ‖V‖`. **Triangle inequality:** `‖U + V‖ ≤ ‖U‖ + ‖V‖`, and for numbers `|a + b| ≤ |a| + |b|`.
- **Angle**, defined by `cos θ = U · V / (‖U‖ ‖V‖)`.

*Voiceover (recorded, F24, 28.2 s; cues s1 2.96 · s2 7.04 · s3 14.32 · s4 17.76 · s5 23.76 · s6 26.48):*
> The last set measures in n dimensions. {s1} Length and dot product are the same formulas, with more terms. {s2} Orthogonal still means dot product zero, and an orthonormal set is unit vectors, each pair orthogonal. {s3} Cauchy–Schwarz bounds the dot product by the lengths. {s4} The triangle inequality says a detour is never shorter, for vectors and for plain numbers. {s5} And the dot product defines the angle. {s6} One more card for the corner.

*Animation, slide S13-1 · Toolkit: length and angle in ℝⁿ*
- On "last" (0.08 s) the vectors card leaves the dock and a fresh card sets at the centre, titled *Length and angle in ℝⁿ*, in teal. **The device: each row arrives with a small teal instrument at its left.** On "measures" (0.80 s) a teal tape measure unrolls beside the title.
- s1 (2.96 s): on "Length" (2.96 s) row 1, `\|U\| = \sqrt{u_1^2 + \cdots + u_n^2}`, and on "dot" (3.52 s) `U\cdot V = u_1v_1 + \cdots + u_nv_n`; on "more" (5.84 s) the `+ \cdots +` in both pulses once. s2 (7.04 s): on "zero," (9.12 s) row 2, *orthogonal:* `U\cdot V = 0`, with a right-angle mark as its instrument; on "orthonormal" (10.16 s) its second half, *orthonormal set: unit vectors, each pair orthogonal*.
- s3 (14.32 s): on "Cauchy–Schwarz" (14.32 s) row 3, `|U\cdot V| \le \|U\|\,\|V\|`, its instrument a short bar with a marker for U · V held between two walls at ±‖U‖‖V‖. s4 (17.76 s): on "triangle" (17.84 s) row 4, `\|U + V\| \le \|U\| + \|V\|`, and on "detour" (19.44 s) its instrument, a two-leg detour beside a straight path; on "numbers." (22.88 s) the row's second half, `|a + b| \le |a| + |b|`.
- s5 (23.76 s): on "defines" (24.80 s) row 5, `\cos\theta = \dfrac{U\cdot V}{\|U\|\,\|V\|}`, *definition*, with a teal arc. s6 (26.48 s): on "corner." (27.52 s) the card docks bottom-right for S14–S21.

---

## S14. Problem 11: The dot product in ℝⁿ (~0.6 min) *[1.53]*

**S14.1: Q: the dot product in ℝⁿ**
- *Show that `b(U, V) = U · V` on ℝⁿ is (a) bilinear and (b) symmetric.*

*Voiceover (recorded, F25, 11.3 s; cues s1 6.76; gap 4.0 s at 7.31):*
> Problem eleven. Show that the dot product in n dimensions is bilinear and symmetric. {s1} Try it. `<gap 4>`

*Animation, slide S14-1 · Q: the dot product in ℝⁿ*
- On "Problem" (0.00 s) the pill reads *Problem 11 of 18*, and the question card slides in. On "dot" (2.32 s) `b(U, V) = U\cdot V` on ℝⁿ writes, and the two-slot machine from S1.1 (callback) sets at the right, relabelled `U\cdot V`, an empty check box on each slot.
- On "bilinear" (4.48 s) the card's line (a) *bilinear*; on "symmetric." (5.44 s) line (b) *symmetric*.
- s1 (6.76 s): on "Try" (6.76 s) the countdown ring sets top-right. **Pause:** from 7.31 s the ring empties over 4.0 s, with its ticks and chime. Nothing else moves.

**S14.2: W: write it as a sum**
- `U · V = Σ uₖvₖ`. (a) `U · (V + W) = Σ uₖ(vₖ + wₖ) = U · V + U · W` and `U · (cV) = c U · V`: linear in V.
- (b) `Σ uₖvₖ = Σ vₖuₖ = V · U`: symmetric. So it is linear in U too: bilinear.
- **T:** *The dot product is the standard symmetric bilinear function.*

*Voiceover (recorded, F26, 23.4 s; cues s1 3.60 · s2 6.08 · s3 10.72 · s4 16.56 · s5 19.60):*
> Write the dot product as a sum of entry products. {s1} The sum splits over an added vector, {s2} and a scale factor comes straight out. So it's linear in V. {s3} Each product of numbers can be swapped, so swapping the inputs changes nothing: it's symmetric. {s4} And that means it's linear in U too. {s5} The dot product is the standard symmetric bilinear function.

*Animation, slide S14-2 · W: write it as a sum*
- On "Write" (0.00 s) the card shrinks to the strip; the docked card's row 1 glows. On "sum" (1.60 s) `U\cdot V = \sum_{k=1}^{n} u_kv_k`.
- s1 (3.60 s): on "splits" (4.16 s) `U\cdot(V + W) = \sum u_k(v_k + w_k)`, and its Σ divides into two Σs side by side (`TransformFromCopy`): `= \sum u_kv_k + \sum u_kw_k = U\cdot V + U\cdot W`; on "vector," (5.60 s) a ✓. s2 (6.08 s): on "scale" (6.32 s) `U\cdot(cV) = \sum u_k(c\,v_k)`, c amber; on "comes" (7.12 s) `= c\sum u_kv_k = c\,U\cdot V`, ✓. On "V." (9.76 s) the machine's V-slot box fills with a ✓: *linear in V*.
- s3 (10.72 s): on "product" (10.96 s) `u_kv_k = v_ku_k` writes small, *numbers commute*; on "nothing:" (14.84 s) `\sum u_kv_k = \sum v_ku_k = V\cdot U`; on "symmetric." (15.60 s) `b(U, V) = b(V, U)` sets between the machine's slots, ✓.
- **The device: the ✓ crosses from one slot to the other through the symmetry.** s4 (16.56 s): on "means" (17.04 s) a copy of the V-slot ✓ lifts and travels along an arc through the = of `b(U, V) = b(V, U)` to the U slot (`TransformFromCopy` with `path_arc`); on "U" (18.24 s) it lands, *linear in U*, and the green answer box writes *bilinear and symmetric*.
- s5 (19.60 s): on "The" (19.60 s) the takeaway banner rises.

---

## S15. Problem 12: Perpendicular to three vectors (~0.6 min) *[1.55]*

**S15.1: Q: perpendicular to three vectors**
- *Find a vector W in ℝ⁵ orthogonal to all of `(1, 2, 0, 0, −2)`, `(−2, 1, 2, 0, 0)`, `(0, −2, 1, 0, 2)`.*

*Voiceover (recorded, F27, 11.7 s; cues s1 6.96; gap 4.0 s at 7.71):*
> Problem twelve. Find a vector in five dimensions that's perpendicular to all three of these. {s1} Your turn. `<gap 4>`

*Animation, slide S15-1 · Q: perpendicular to three vectors*
- On "Problem" (0.00 s) the pill reads *Problem 12 of 18*, and the question card slides in. On "vector" (2.28 s) an empty cell row `W = (\ ?,\ ?,\ ?,\ ?,\ ?\ )` sets low on the card; on "five" (2.80 s) its five cells number 1–5.
- On "perpendicular" (4.24 s) the tag `\cdot\,W = 0` sets at the right; on "three" (5.60 s) the three rows set above W, one under another, columns aligned (`LaggedStart`, lag 0.2).
- s1 (6.96 s): on "Your" (6.96 s) the countdown ring sets top-right. **Pause:** from 7.71 s the ring empties over 4.0 s, with its ticks and chime. Nothing else moves.

**S15.2: W: look at the columns**
- Stack the three vectors and look at the columns: all three have a 0 in the fourth place.
- So E₄ = (0, 0, 0, 1, 0) dots to 0 with each one. **W = (0, 0, 0, 1, 0).** Other answers exist; this one needs no algebra.
- **T:** *Before solving a system, look for an entry every vector ignores.*

*Voiceover (recorded, F28, 24.5 s; cues s1 4.96 · s2 7.92 · s3 12.00 · s4 20.00):*
> Before solving anything, stack the three vectors and look at the columns. {s1} All three have a zero in the fourth place. {s2} So the fourth unit vector dots to zero with every one of them. {s3} W is zero, zero, zero, one, zero. Other answers exist, but this one needs no algebra. {s4} Before solving a system, look for an entry every vector ignores.

*Animation, slide S15-2 · W: look at the columns*
- On "Before" (0.00 s) the card shrinks to the strip; the docked card's row 2 glows. On "stack" (1.92 s) the three rows close up into a tight 3 × 5 block.
- **The device: a scan bar that walks the columns and stops on the one every vector ignores.** On "columns." (3.92 s) a thin amber bar steps across columns 1, 2 and 3, each column's nonzero entries flashing as it passes. s1 (4.96 s): on "zero" (6.00 s) the bar stops on column 4, whose three 0s light amber; on "fourth" (6.72 s) the column's label, *4th*.
- s2 (7.92 s): on "unit" (8.56 s) the row `E_4 = (0, 0, 0, 1, 0)` slides in under the block, its 1 right under the column of zeros. On "dots" (9.36 s) under each pair of matched cells the five products appear, all 0, because each has a 0 factor; on "zero" (9.84 s) row 1's sum lands teal, `= 0`, and on "every" (10.56 s) rows 2 and 3 follow.
- s3 (12.00 s): on "W" (12.00 s) the green answer box, `W = (0, 0, 0, 1, 0)`; on "Other" (16.20 s) the dim caption *other answers exist; this one needs no algebra*. s4 (20.00 s): on "Before" (20.00 s) the takeaway banner rises.

---

## S16. Problem 13: Orthogonal or not (~0.6 min) *[1.57]*

**S16.1: Q: orthogonal or not**
- *Which pairs are orthogonal?* (a) `(1, 1, 1, 1, 1)`, `(−1, −1, −1, −1, −1)`; (b) `(1, 1, 1, 1)`, `(−1, −1, −1, 3)`; (c) `(1, 1, 1)`, `(−1, 2, −1)`.

*Voiceover (recorded, F29, 9.6 s; cues s1 4.88; gap 4.0 s at 5.56):*
> Problem thirteen. Which of these three pairs are perpendicular? {s1} Try it. `<gap 4>`

*Animation, slide S16-1 · Q: orthogonal or not*
- On "Problem" (0.00 s) the pill reads *Problem 13 of 18*, and the question card slides in. On "pairs" (2.80 s) the three pairs set as stacked cell-row pairs (a), (b), (c) (`LaggedStart`, lag 0.25), five, four and three cells wide.
- On "perpendicular?" (3.52 s) each pair gets the tag `\cdot\ = 0\ ?`.
- s1 (4.88 s): on "Try" (4.88 s) the countdown ring sets top-right. **Pause:** from 5.56 s the ring empties over 4.0 s, with its ticks and chime. Nothing else moves.

**S16.2: W: three dot products**
- (a) −5 ✗: the second is −1 times the first, opposite directions, cos θ = −1. (b) `−1 − 1 − 1 + 3 = 0` ✓. (c) `−1 + 2 − 1 = 0` ✓.
- **(b) and (c).**
- **T:** *Orthogonal means a dot product of zero, and opposite vectors are as far from that as possible.*

*Voiceover (recorded, F30, 29.2 s; cues s1 2.00 · s2 9.68 · s3 15.68 · s4 20.88 · s5 23.60):*
> Take the three dot products. {s1} The first is minus five. Those two point in opposite directions, which is as far from perpendicular as you can get. {s2} The second: minus one, minus one, minus one, plus three. Zero. {s3} The third: minus one plus two minus one. Zero too. {s4} So b and c are orthogonal. {s5} Orthogonal means a dot product of zero, and opposite vectors are as far from that as possible.

*Animation, slide S16-2 · W: three dot products*
- On "Take" (0.00 s) the card shrinks to the strip; the docked card's row 2 glows. On "dot" (0.80 s) each pair lines up column by column, with an empty tally cell at its right.
- **The device: a running tally that clicks with each spoken term** (each new value a `ReplacementTransform` of the tally's number, with a soft `blip`). s1 (2.00 s): pair (a). On "minus" (2.88 s) its five products appear together, −1 each, and on "five." (3.28 s) the tally lands on −5. On "opposite" (5.28 s) an amber `-1\,\times` sets between the two rows and every cell of the second shows as the negative of the one above; on "directions," (5.68 s) `\cos\theta = \dfrac{-5}{\sqrt5\,\sqrt5} = -1`, *θ = 180°*; on "far" (7.12 s) a red ✗.
- s2 (9.68 s): pair (b). The tally clicks term by term as the terms are said: on "minus" (10.72 s) −1, on "minus" (11.76 s) −2, on "minus" (12.56 s) −3, on "plus" (13.48 s) the 3 arrives and the tally reads 0; on "Zero." (14.64 s) a ✓.
- s3 (15.68 s): pair (c). On "minus" (16.72 s) −1, on "plus" (17.52 s) +1, on "minus" (18.40 s) 0; on "Zero" (19.60 s) a ✓.
- s4 (20.88 s): on "b" (21.36 s) the green answer box, *(b) and (c)*. s5 (23.60 s): on "Orthogonal" (23.60 s) the takeaway banner rises.

---

## S17. Problem 14: One identity, n times (~0.7 min) *[1.59]*

**S17.1: Q: one identity, n times**
- *Use `(u − v)² = u² − 2uv + v²` n times to prove `‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V` in ℝⁿ.*

*Voiceover (recorded, F31, 13.9 s; cues s1 9.24; gap 4.0 s at 9.95):*
> Problem fourteen. Use the number identity for the square of a difference, n times, to prove the same identity for vectors. {s1} Your turn. `<gap 4>`

*Animation, slide S17-1 · Q: one identity, n times*
- On "Problem" (0.00 s) the pill reads *Problem 14 of 18*, and the question card slides in. On "number" (2.40 s) `(u - v)^2 = u^2 - 2uv + v^2` writes, u and v in paper (numbers); on "n" (5.20 s) a dim `\times\, n` beside it.
- On "same" (7.00 s) the vector identity sets under it, `\|U - V\|^2 = \|U\|^2 + \|V\|^2 - 2\,U\cdot V`, tagged *prove, in ℝⁿ*.
- s1 (9.24 s): on "Your" (9.24 s) the countdown ring sets top-right. **Pause:** from 9.95 s the ring empties over 4.0 s, with its ticks and chime. Nothing else moves.

**S17.2: W: add the rows**
- One row per entry: `(uₖ − vₖ)² = uₖ² − 2uₖvₖ + vₖ²`, for k = 1, …, n.
- Add down the columns: the left gives `‖U − V‖²`; the right gives `‖U‖²`, `−2U · V` and `‖V‖²`. ✓
- **T:** *An identity for numbers, added up n times, becomes an identity for vectors.*

*Voiceover (recorded, F32, 26.2 s; cues s1 3.04 · s2 7.28 · s3 13.20 · s4 20.96):*
> Write the number identity for the first entries. {s1} Then once more for each entry, all the way down to the n-th. {s2} Add down the columns. The left side adds up to the length of U minus V, squared. {s3} On the right, the columns add up to the length of U squared, minus twice the dot product, plus the length of V squared. {s4} An identity for numbers, added up n times, becomes an identity for vectors.

*Animation, slide S17-2 · W: add the rows*
- On "Write" (0.00 s) the card shrinks to the strip; the docked card's row 1 glows. On "first" (1.68 s) row 1, `(u_1 - v_1)^2 = u_1^2 - 2u_1v_1 + v_1^2`, laid out in four aligned columns.
- s1 (3.04 s): the rows drop in under it as they are said: on "once" (3.52 s) row 2, on "each" (4.36 s) row 3, on "down" (5.76 s) a `\vdots` row, on "n-th." (6.40 s) row n.
- **The device: each column folds down like an accordion into its sum.** s2 (7.28 s): on "Add" (7.28 s) a rule draws under the rows. On "left" (9.12 s) the left column compresses downward, its n entries pleating together onto the rule, and on "adds" (9.92 s) it opens out below as one teal term, `\sum_k (u_k - v_k)^2 = \|U - V\|^2`, complete on "squared." (12.24 s).
- s3 (13.20 s): the three right-hand columns fold the same way, one at a time, as they are read: on "U" (15.76 s) `\|U\|^2`, on "minus" (16.80 s) `- 2\,U\cdot V`, on "plus" (18.72 s) `+ \|V\|^2`. On "squared." (19.84 s) the line under the rule is the vector identity, with a green ✓.
- s4 (20.96 s): on "An" (20.96 s) the takeaway banner rises.

---

## S18. Problem 15: The far corner of a cube (~1.0 min) *[1.61]*

**S18.1: Q: the far corner of a cube**
- The cube in ℝⁿ with edge c > 0: all X with `0 ≤ xₖ ≤ c`, k = 1, …, n.
- (a) Find the point P in the cube with the largest norm, the *far corner*. (b) For what c is ‖P‖ = 1? (c) Keeping P on the unit sphere, what happens to c as n grows?

*Voiceover (recorded, F33, 20.4 s; cues s1 15.84; gap 4.0 s at 16.43):*
> Problem fifteen. Take a cube in n dimensions with edge c. Which point is farthest from the origin? How big can c be if that point is on the unit sphere? And what happens to c as the dimension grows? {s1} Try it. `<gap 4>`

*Animation, slide S18-1 · Q: the far corner of a cube*
- On "Problem" (0.00 s) the pill reads *Problem 15 of 18*, and the question card slides in. On "cube" (2.24 s) `0 \le x_k \le c` *for every k* writes; on "edge" (4.24 s) a small slate square of edge c sets at the right of the card, labelled *n = 2, for example*.
- On "farthest" (6.56 s) part (a), *the point P with the largest norm*; on "unit" (10.96 s) part (b), `\|P\| = 1`: *c = ?*; on "dimension" (14.40 s) part (c), *as n grows, c → ?*.
- s1 (15.84 s): on "Try" (15.84 s) the countdown ring sets top-right. **Pause:** from 16.43 s the ring empties over 4.0 s, with its ticks and chime. Nothing else moves.

**S18.2: W: the far corner, then the dimension**
- (a) `‖X‖² = x₁² + … + xₙ²`, each term largest at xₖ = c: **P = (c, c, …, c)**, `‖P‖ = c√n`.
- (b) `c√n = 1`: **c = 1/√n**.
- (c) n = 2: ≈ 0.707; n = 3: ≈ 0.577; n = 100: 0.1. **c → 0.** Only n = 2 and n = 3 can be drawn; after that, only the list.
- **T:** *In high dimensions, a cube that fits in the unit ball is tiny, because its far corner is √n edges away.*

*Voiceover (recorded, F34, 38.1 s; cues s1 3.04 · s2 10.16 · s3 14.08 · s4 26.00 · s5 30.80):*
> The norm squared is a sum of squares. {s1} Each one is biggest at c, so the far corner is c in every entry, at distance c root n. {s2} For that to be one, c is one over root n. {s3} In two dimensions that's about point seven. In three, point five eight. And in a hundred dimensions, a cube with edge one tenth. As n grows, c shrinks to zero. {s4} You can draw the first two. After that, only the list of numbers is left. {s5} In high dimensions, a cube that fits in the unit ball is tiny, because its far corner is root n edges away.

*Animation, slide S18-2 · W: the far corner, then the dimension*
- On "norm" (0.24 s) the card shrinks to the strip; the docked card's row 1 glows; `\|X\|^2 = x_1^2 + x_2^2 + \cdots + x_n^2` writes, and on "squares." (2.00 s) each square term sits in a small cell of its own.
- s1 (3.04 s): on "biggest" (3.68 s) under each cell a short slider, 0 to c, has its knob run to the c end, all at once, and the cells read c²; on "corner" (5.60 s) `P = (c, c, \dots, c)`, green box (a). On "root" (9.04 s) `\|P\|^2 = nc^2`, so `\|P\| = c\sqrt n`. s2 (10.16 s): on "one," (10.88 s) `c\sqrt n = 1`; on "over" (12.64 s) green box (b), `c = 1/\sqrt n`.
- **The device: the corner drawn while it can be, then a list that outgrows the screen.** s3 (14.08 s): on "two" (14.24 s) at the right a unit circle with the square [0, c]² inside it, its far corner on the circle; on "seven." (16.00 s) `n = 2:\ c = 1/\sqrt2 \approx 0.707`. On "three," (17.04 s) beside it a fixed oblique sketch of the cube [0, c]³ inside the unit sphere's first octant, its far corner touching the sphere; on "eight." (18.28 s) `n = 3:\ c = 1/\sqrt3 \approx 0.577`. On "hundred" (19.28 s) below them the cell row `P = (0.1, 0.1, \dots)` starts filling, cell after cell, wrapping into four rows of 25 and scaling down (`.animate.scale`) so all 100 cells fit; on "tenth." (21.84 s) `100 \times 0.1^2 = 1` under it.
- On "shrinks" (24.48 s) a three-row table, n against c: 2, 0.707; 3, 0.577; 100, 0.1; and green box (c), `c \to 0`. s4 (26.00 s): on "draw" (26.24 s) the circle and the cube sketch brighten, tagged *n = 2* and *n = 3*; on "After" (27.60 s) they dim and slide out; on "list" (28.96 s) the 100-cell list stands alone, *n = 100: only the numbers*. s5 (30.80 s): on "In" (30.80 s) the takeaway banner rises.

---

## S19. Problem 16: Two perpendicular directions (~0.8 min) *[1.63]*

**S19.1: Q: two perpendicular directions**
- `W₁ = (1, 1, 1, 0)`, `W₂ = (0, 1, 1, 1)`. *Find two independent vectors orthogonal to both.*

*Voiceover (recorded, F35, 18.8 s; cues s1 13.92; gap 4.0 s at 14.76):*
> Problem sixteen. W one is one, one, one, zero, and W two is zero, one, one, one. Find two independent vectors that are perpendicular to both. {s1} Your turn. `<gap 4>`

*Animation, slide S19-1 · Q: two perpendicular directions*
- On "Problem" (0.00 s) the pill reads *Problem 16 of 18*, and the question card slides in. On "W" (2.08 s) the row `W_1 =` sets with four empty cells, which fill as the entries are read: 1 on "one," (3.52 s), 1 on "one," (4.16 s), 1 on "one," (4.56 s), 0 on "zero," (4.80 s). On "W" (6.00 s) the row `W_2 =`: 0 on "zero," (7.36 s), then 1, 1, 1, the last on "one." (8.48 s).
- On "two" (10.08 s) two empty rows, *V and V′*, set under them, tagged *independent*; on "perpendicular" (11.96 s) the tags `\cdot\,W_1 = 0` and `\cdot\,W_2 = 0`.
- s1 (13.92 s): on "Your" (13.92 s) the countdown ring sets top-right. **Pause:** from 14.76 s the ring empties over 4.0 s, with its ticks and chime. Nothing else moves.

**S19.2: W: two free choices**
- `V · W₁ = v₁ + v₂ + v₃ = 0` and `V · W₂ = v₂ + v₃ + v₄ = 0`, so `v₁ = v₄ = −(v₂ + v₃)` with v₂ and v₃ free: `V = (−v₂ − v₃, v₂, v₃, −v₂ − v₃)`.
- Choose (v₂, v₃) = (1, 0), then (0, 1). **(−1, 1, 0, −1) and (−1, 0, 1, −1).**
- Independent: their middle entries are (1, 0) and (0, 1). The four dot products are 0.
- **T:** *Two equations in four unknowns leave two free choices, and each gives an independent answer.*

*Voiceover (recorded, F36, 31.8 s; cues s1 3.44 · s2 9.12 · s3 12.88 · s4 20.96 · s5 25.76):*
> Perpendicular to both means two equations. {s1} They give v one and v four in terms of v two and v three, which are free. {s2} Choose one, zero, and then zero, one. {s3} That gives two answers: minus one, one, zero, minus one, and minus one, zero, one, minus one. {s4} Their middle entries show they're independent, and the dot products all check out. {s5} Two equations in four unknowns leave two free choices, and each gives an independent answer.

*Animation, slide S19-2 · W: two free choices*
- On "Perpendicular" (0.00 s) the card shrinks to the strip; the docked card's row 2 glows. On "two" (2.00 s) `V\cdot W_1 = v_1 + v_2 + v_3 = 0`, and on "equations." (2.28 s) `V\cdot W_2 = v_2 + v_3 + v_4 = 0` under it.
- s1 (3.44 s): on "v" (3.84 s) `v_1 = -(v_2 + v_3)`, on "four" (4.96 s) `v_4 = -(v_2 + v_3)`; on "three," (7.20 s) `V = (-v_2 - v_3,\ v_2,\ v_3,\ -v_2 - v_3)`, v₂ and v₃ amber.
- **`ValueTracker` + `always_redraw`, the video's only one.** On "free." (8.24 s) v₂ and v₃ become two amber dials, each a `ValueTracker`; the cell row V (one decimal place in motion) and two teal readouts, `V\cdot W_1` and `V\cdot W_2`, are rebuilt from them every frame. The dials swing for 0.8 s, (v₂, v₃) passing (2, 1), where V reads (−3, 2, 1, −3), and (−1, 2), where V reads (−1, −1, 2, −1); both readouts stay at 0 throughout (*for example*).
- s2 (9.12 s): on "one," (9.52 s) the dials settle at (1, 0): V = (−1, 1, 0, −1), and on "zero," (10.32 s) a copy drops into answer slot 1. On "zero," (11.52 s) the dials turn to (0, 1): V = (−1, 0, 1, −1), and on "one." (12.08 s) a copy drops into slot 2; the readouts never leave 0. s3 (12.88 s): on "minus" (14.64 s) answer 1 outlines as it is read, on "minus" (18.00 s) answer 2, and the green answer box closes round both.
- s4 (20.96 s): on "middle" (21.24 s) the middle entries, (1, 0) and (0, 1), light amber; on "independent," (22.40 s) *neither is a multiple of the other*. On "dot" (23.60 s) four teal checks tick in beside the answers, `\cdot W_1 = 0`, `\cdot W_2 = 0` for each, complete on "out." (25.00 s). s5 (25.76 s): on "Two" (25.76 s) the takeaway banner rises.

---

## S20. Problem 17: An icosahedron in a cube (~1.4 min) *[1.65]*

**S20.1: Q: an icosahedron in a cube**
- A regular icosahedron (twenty equilateral triangle faces) sits in the cube `0 ≤ x, y, z ≤ 2`. A and B are on the face x = 2, equally spaced from its centre: `A = (2, 1 − h, 1)`, `B = (2, 1 + h, 1)`, h > 0. C and D are on the top face.
- (a) Find C and D in terms of h. (b) Find AB. (c) Find AD. (d) Find h.

*Voiceover (recorded, F37, 25.6 s; cues s1 21.04; gap 4.0 s at 21.63):*
> Problem seventeen. A regular icosahedron fits snugly in a cube of side two. Two of its corners, A and B, are on the front face, a distance h either side of the centre. Find the corners C and D on the top face, the distances A B and A D, and then h. {s1} Try it. `<gap 4>`

*Animation, slide S20-1 · Q: an icosahedron in a cube*
- On "Problem" (0.00 s) the pill reads *Problem 17 of 18*; the question card slides in at the left (fixed in frame), and the right half becomes a `ThreeDScene` view with a fixed oblique camera (the cube-and-icosahedron picture, born here, carried into S20.2 and S20.3). On "icosahedron" (2.64 s) the icosahedron's 30 edges draw in faint lilac (`LaggedStart(Create)`), its vertices at (1, 1 ± 1, 1 ± h), (1 ± h, 1, 1 ± 1), (1 ± 1, 1 ± h, 1) with h = (√5 − 1)/2. On "cube" (4.88 s) the cube draws round it in slate, with axis labels x, y, z; on "two." (5.84 s) an edge label 2.
- On "A" (8.20 s) A, and on "B," (8.64 s) B, as blue dots on the face x = 2, the face toward the viewer; on "front" (9.60 s) that face tints faintly. On "h" (11.28 s) two small amber braces mark h either side of the face's centre; on "centre." (12.56 s) the card lists `A = (2, 1 - h, 1)` and `B = (2, 1 + h, 1)`.
- On "C" (14.64 s) C and D appear on the top face as hollow dots marked ?; on "distances" (16.88 s) the segments AB and AD draw dashed; on "h." (20.00 s) the card's last line, *h = ?*.
- s1 (21.04 s): on "Try" (21.04 s) the countdown ring sets top-right (fixed in frame). **Pause:** from 21.63 s the ring empties over 4.0 s, with its ticks and chime. Nothing else moves; the camera is still.

**S20.2: W: (a), (b), (c)**
- Each face of the cube holds one edge of the icosahedron, centred on that face. On the front face (x = 2) the edge AB runs along y; on the top face (z = 2) the edge CD runs along x.
- (a) **C = (1 − h, 1, 2), D = (1 + h, 1, 2).** (b) **AB = 2h.**
- (c) `D − A = (h − 1, h, 1)`, so **AD² = (h − 1)² + h² + 1 = 2h² − 2h + 2**.

*Voiceover (recorded, F38, 30.1 s; cues s1 3.52 · s2 14.00 · s3 20.48 · s4 22.96):*
> Here's the cube, with the icosahedron inside. {s1} Each face of the cube holds one edge of the icosahedron, centred on that face. On the front it runs side to side, and on the top it runs front to back. {s2} So C and D are one minus h and one plus h along x, at height two. {s3} A B is just two h. {s4} For A D, subtract the points, and use the length formula: two h squared, minus two h, plus two.

*Animation, slide S20-2 · W: (a), (b), (c)*
- On "Here's" (0.00 s) the question card shrinks to a fixed-in-frame strip; the docked card's row 1 glows; the 3-D picture from S20.1 enlarges to fill the left two-thirds.
- **`ThreeDScene` with ambient camera rotation, the video's only moving camera.** On "cube," (0.48 s) `begin_ambient_camera_rotation(rate=0.5)` starts: the camera makes one slow full turn round the cube (2π in about 12.6 s). s1 (3.52 s): on "face" (3.76 s), as each face comes round, it tints and the one icosahedron edge lying on it lights lilac (`LaggedStart`, six faces); on "centred" (7.04 s) a small dot marks each face's centre, sitting on the middle of its edge.
- On "front" (9.12 s) the face x = 2 tints amber with its edge AB running side to side (along y); on "top" (11.60 s) the face z = 2 tints teal with its edge CD running front to back (along x). On "back." (13.04 s) the rotation stops (`stop_ambient_camera_rotation`) at the starting view.
- s2 (14.00 s): the working writes at the right, fixed in frame. On "C" (14.40 s) C's ? becomes `C = (1 - h, 1, 2)`, and on "D" (14.96 s) `D = (1 + h, 1, 2)`; on "minus" (16.00 s) and "plus" (17.44 s) the 1 − h and 1 + h light; on "height" (19.28 s) the two 2s light, and green box (a). s3 (20.48 s): on "two" (21.84 s) AB lights teal, `AB = 2h`, green box (b).
- s4 (22.96 s): on "subtract" (24.08 s) `D - A = (h - 1,\ h,\ 1)`; on "formula:" (26.08 s) `AD^2 = (h - 1)^2 + h^2 + 1`; on "two" (26.96 s) `= 2h^2 - 2h + 2`, complete on "plus" (29.28 s), green box (c).

**S20.3: W: (d), equal edges**
- The solid is regular, so every edge has the same length: `AD² = AB²`.
- `2h² − 2h + 2 = 4h²`, so `h² + h − 1 = 0`, and `h = (−1 ± √5)/2`; take the positive root.
- **h = (√5 − 1)/2 ≈ 0.618**; each edge is `2h = √5 − 1 ≈ 1.236`. `1/h = (1 + √5)/2`, the golden ratio.
- **T:** *Symmetry placed the corners, and one equal-edges equation found the shape.*

*Voiceover (recorded, F39, 31.0 s; cues s1 3.60 · s2 11.52 · s3 15.68 · s4 18.64 · s5 23.44 · s6 26.40):*
> A B and A D are both edges of the solid. {s1} All twenty faces are equilateral, so every edge has the same length, and A D squared equals A B squared. {s2} That gives h squared plus h minus one equals zero. {s3} Solve the quadratic, and take the positive root. {s4} h is root five minus one, over two: about point six one eight. {s5} Its reciprocal is the golden ratio. {s6} Symmetry placed the corners, and one equal-edges equation found the shape.

*Animation, slide S20-3 · W: (d), equal edges*
- On "A" (0.00 s) the picture holds at the starting view (fixed camera; callback to S20.1). On "B" (0.16 s) AB lights teal, on "D" (1.04 s) AD; on "edges" (2.08 s) the dim tag *both are edges*.
- **The device: one edge laid on the other.** s1 (3.60 s): on "twenty" (4.00 s) the twenty faces flash faint lilac in a quick wave; on "same" (7.16 s) a copy of AD swings about A through 60°, in the plane of the face ABD, until it lies along AB and matches it end to end (`Rotate` about the axis through A normal to that face); on "equals" (9.60 s) `AD^2 = AB^2` writes.
- s2 (11.52 s): on "h" (12.08 s) `2h^2 - 2h + 2 = 4h^2`, and on "zero." (14.72 s) it settles to `h^2 + h - 1 = 0`. s3 (15.68 s): on "quadratic," (16.08 s) `h = \dfrac{-1 \pm \sqrt5}{2}`; on "positive" (17.36 s) the minus root, `\approx -1.618`, is struck through in red: *h > 0*.
- s4 (18.64 s): on "h" (18.64 s) green box (d), `h = \dfrac{\sqrt5 - 1}{2}`; on "about" (21.60 s) `\approx 0.618`, and under it, dim, each edge `2h = \sqrt5 - 1 \approx 1.236`. s5 (23.44 s): on "reciprocal" (23.72 s) the dim caption `1/h = \dfrac{1 + \sqrt5}{2} \approx 1.618`, and on "golden" (24.80 s) *the golden ratio*.
- s6 (26.40 s): on "Symmetry" (26.40 s) the takeaway banner rises.

---

## S21. Problem 18: The reverse triangle inequality (~0.7 min) *[1.67]*

**S21.1: Q: the reverse triangle inequality**
- *Use the triangle inequality to prove:* (a) `|a| ≤ |a − b| + |b|`; (b) `|a| − |b| ≤ |a − b|`; (c) `||a| − |b|| ≤ |a − b|`; (d) `|‖X‖ − ‖Y‖| ≤ ‖X − Y‖`, for X, Y in ℝⁿ.

*Voiceover (recorded, F40, 14.3 s; cues s1 9.52; gap 4.0 s at 10.27):*
> Last one, problem eighteen. Use the triangle inequality to prove these four: three about numbers, and one about vectors. {s1} Your turn. `<gap 4>`

*Animation, slide S21-1 · Q: the reverse triangle inequality*
- On "Last" (0.00 s) the pill reads *Problem 18 of 18*, and the question card slides in. On "triangle" (3.12 s) the given writes at the top of the card, `|a + b| \le |a| + |b|` and `\|U + V\| \le \|U\| + \|V\|`.
- On "four:" (5.28 s) the four targets set (`LaggedStart`, lag 0.25): (a) `|a| \le |a - b| + |b|`, (b) `|a| - |b| \le |a - b|`, (c) `\big|\,|a| - |b|\,\big| \le |a - b|`, (d) `\big|\,\|X\| - \|Y\|\,\big| \le \|X - Y\|`. On "three" (6.28 s) a brace groups (a)–(c), *numbers*; on "one" (7.76 s) (d) gets *vectors in ℝⁿ*.
- s1 (9.52 s): on "Your" (9.52 s) the countdown ring sets top-right. **Pause:** from 10.27 s the ring empties over 4.0 s, with its ticks and chime. Nothing else moves.

**S21.2: W: one detour, read four ways**
- (a) `a = (a − b) + b`, so `|a| ≤ |a − b| + |b|` by the triangle inequality. (b) Subtract |b|.
- (c) Swap a and b in (b): `|b| − |a| ≤ |b − a| = |a − b|`. Both `|a| − |b|` and its negative are at most `|a − b|`, so its absolute value is too.
- (d) The same three steps from `X = (X − Y) + Y`. In the triangle 0, Y, X: two sides can't differ by more than the third.
- **T:** *Two sides of a triangle can't differ by more than the third side.*

*Voiceover (recorded, F41, 30.4 s; cues s1 4.00 · s2 6.96 · s3 10.96 · s4 18.00 · s5 26.64):*
> Write a as a minus b, plus b. {s1} The triangle inequality gives part a. {s2} Subtract the absolute value of b, and that's part b. {s3} Swap a and b to get the other sign, and together they bound the absolute value: part c. {s4} For vectors, the same three steps work word for word. In the triangle, it says two sides can't differ by more than the third. {s5} Two sides of a triangle can't differ by more than the third side.

*Animation, slide S21-2 · W: one detour, read four ways*
- On "Write" (0.00 s) the card shrinks to the strip; the docked card's row 4 glows. On "a" (0.32 s) `a = (a - b) + b` writes; beside it a number line (*for example: a = 4, b = −2*). **The device: one detour on a number line, then the triangle's sides laid together.** On "minus" (1.68 s) an amber hop runs from 0 to b = −2, and on "plus" (2.80 s) a second hop from −2 to 4, of length |a − b| = 6, landing on a.
- s1 (4.00 s): on "triangle" (4.08 s) the direct span from 0 to 4, length |a| = 4, draws above the two hops, whose lengths add to 8; on "part" (5.68 s) (a) `|a| \le |a - b| + |b|` with a ✓. s2 (6.96 s): on "Subtract" (6.96 s) the `+ |b|` slides across the ≤ along an arc and becomes `- |b|` on the left: (b) `|a| - |b| \le |a - b|`, ✓ on "b." (10.08 s).
- s3 (10.96 s): on "Swap" (10.96 s) a and b trade places in a copy of (b): `|b| - |a| \le |b - a| = |a - b|`. On "together" (13.60 s) a teal interval `[-|a - b|,\ |a - b|]`, here [−6, 6], draws on a second line, with |a| − |b| = 2 and its negative −2 both inside it; on "c." (16.72 s) (c) `\big|\,|a| - |b|\,\big| \le |a - b|`, ✓.
- s4 (18.00 s): on "vectors," (18.08 s) (d) writes, with the dim note *the same three steps, from X = (X − Y) + Y*. On "triangle," (22.32 s) the triangle 0, Y, X (*for example*: X = (4, 1), Y = (1, 2)), its sides teal: ‖X‖ ≈ 4.12, ‖Y‖ ≈ 2.24, ‖X − Y‖ ≈ 3.16. On "sides" (23.60 s) copies of the sides ‖X‖ and ‖Y‖ swing down onto one baseline from a common start; on "differ" (24.44 s) the overhang, ≈ 1.89, lights amber; on "third." (25.84 s) a copy of ‖X − Y‖ lays beside the overhang, longer: ✓.
- s5 (26.64 s): on "Two" (26.64 s) the takeaway banner rises.

---

## S22. Outro (~0.1 min)

**S22.1: Eighteen answers**
- That's all eighteen.
- If one tripped you up, go back to its four seconds and try it again before you watch the answer.
- *Pause and Plot: Any Number of Dimensions.*

*Voiceover (recorded, F42, 7.4 s; cues s1 0.16 · s2 4.88):*
> {s1} [warm] That's all eighteen. If one tripped you up, go back to its four seconds, {s2} and try it again before you watch the answer.

*Animation, slide S22-1 · Eighteen answers*
- s1 (0.16 s): the docked card and the last banner fade. **The device: the eighteen tiles from S0.1 return (callback), each now with its answer's ✓.** On "all" (0.48 s) the tiles set in their 3 × 6 block, and on "eighteen." (0.76 s) a ✓ lands on each in order (`LaggedStart`, lag 0.04), the tiles tinting by set: lilac 1–2, blue 3–10, teal 11–18.
- On "tripped" (2.16 s) one tile (*for example*, 17) lifts a little; on "back" (3.28 s) it turns over (a flip done as `stretch` to zero width and back) to show a small countdown ring, which reads 4 on "four" (3.84 s).
- s2 (4.88 s): on "try" (5.04 s) the tiles dim; on "before" (5.88 s) the title *Pause and Plot: Any Number of Dimensions* sets at the centre with the full countdown ring as its logo, complete by "answer." (6.84 s).

---

## Appendix A: Facts and corrections

**Carried from the old outline:**
1. **Every answer was machine-checked for the deck.** `products/pause-and-plot/tools/ch1calc_check.py` runs 79 exact-fraction checks over the series, all passing (re-run for this outline). For this part it covers P2, P4–P6, P8, P12, P13, P15–P17.
2. **The source's answer to 1.31 is wrong** (U = (−1/√2, 1/√2) should be (√2/2, −√2/2)). That problem is in the first part of the series, not here; nothing in this video depends on it.
3. **Problem 9 (1.49) assumes n ≥ 2.** For n = 1, (a) `x₁y₁` would be symmetric. The card and the voice say *at least two entries*.
4. **Problem 12 (1.55) has other answers.** The voice says "Other answers exist", and the screen never claims this one is unique (any vector whose entries solve the three equations works, e.g. any multiple of E₄ plus solutions in the other four entries).
5. **Problem 17 (1.65):** where C and D are comes from the source's figure: on each face of the cube sits one edge of the icosahedron, centred, and on the top face it runs along x. The source's key agrees: C = (1 − h, 1, 2), D = (1 + h, 1, 2).
6. **Problem 7 (1.45)** uses c for both the scaling number and the coefficients; the card renames the scaling number t.
7. **Cross-references** in the source are replaced by content: 1.59's identity is written out; 1.65's figure is redrawn in 3-D; 1.53's references to the distributive and commutative laws are the two tests on screen.

**Found while writing this outline (screen follows the maths, never mentions the key):**
8. **Key 1.33** writes `b(aU, V) = (au₁)v₁ = a(u₁v₁) = b(U, V)`, dropping the factor a at the end. The screen has `= c\,b(U, V)`.
9. **Key 1.65 (c)** says "all edges have the same length, 2h" instead of giving AD in terms of h; it computes ‖D − A‖² only inside (d). The screen answers (c) as asked: `AD² = 2h² − 2h + 2`, so `AD = √(2h² − 2h + 2)`.

**Every number on screen, checked** (by hand, and with a short Python run, exact fractions where possible):
1. **P1:** symbolic; no numbers.
2. **P2:** with U = (q, p), V = (r, s): qr = u₁v₁, 3rp = 3u₂v₁, −sp = −u₂v₂ ✓. Swapped: U = (r, s), V = (q, p) gives qr = v₁u₁, 3rp = 3u₁v₂, −sp = −u₂v₂, still bilinear ✓.
3. **P4:** (c₁ + c₂ + c₃, c₂ + c₃, c₃) with c = (x₁ − x₂, x₂ − x₃, x₃): (x₁, x₂, x₃) ✓. Example: −2(1, 0, 0) − 2(1, 1, 0) + 5(1, 1, 1) = (1, 3, 5) ✓.
4. **P5:** the combination's entries are c₁, c₁ + c₂, c₁ + c₂ + c₃, c₁ + c₂ + c₃ + c₄ ✓.
5. **P6:** 1/2 U = (3/2, 7/2, 3, 9/2, 2); 1/2 U − V = (−1/2, −7/2, 3, 7/2, 7) ✓. Third entry 6 · 1/2 = 3; fifth 4 · 1/2 − 5(−1) = 7 ✓.
6. **P8:** 4(1, 1, 1) − (1, 2, 3) − (3, 2, 1) = (0, 0, 0) ✓. Face-on picture: with e₁ = (1, 1, 1)/√3 and e₂ = (−1, 0, 1)/√2, (1, 1, 1) ↦ (1.732, 0), (1, 2, 3) ↦ (3.464, 1.414), (3, 2, 1) ↦ (3.464, −1.414), (4, 4, 4) ↦ (6.928, 0); the angle between (1, 1, 1) and (1, 2, 3) is arccos(6/√42) ≈ 22.2° ✓.
7. **P9:** (b) swapped: xₙy₁ − x₁yₙ = −(x₁yₙ − xₙy₁) ✓; (c) ‖−X‖ = ‖X‖ ✓.
8. **P10:** grids (rows j, columns k): (a) [[10, 0, 0], [0, 0, 0], [0, 0, 0]] symmetric; (b) [[0, 1, 0], [−1, 0, 0], [0, 0, 0]] antisymmetric; (c) [[0, 0, 1], [0, 1, 0], [10, 0, 0]] neither; (d) [[0, 0, 1], [0, 10, 0], [1, 0, 0]] symmetric. Checked by transposing ✓.
9. **P12:** each of the three rows has fourth entry 0, so each dotted with (0, 0, 0, 1, 0) is 0 ✓.
10. **P13:** (a) 5 · (−1) = −5; ‖(1, 1, 1, 1, 1)‖ = √5, so cos θ = −5/5 = −1, θ = 180° ✓. (b) −1 − 1 − 1 + 3 = 0 ✓, tally −1, −2, −3, 0. (c) −1 + 2 − 1 = 0 ✓, tally −1, 1, 0.
11. **P15:** ‖P‖² = nc²; c = 1/√n: n = 2 → 0.70711 (shown ≈ 0.707), n = 3 → 0.57735 (shown ≈ 0.577), n = 100 → 0.1 exactly; 100 × 0.01 = 1 ✓.
12. **P16:** (−1, 1, 0, −1) · W₁ = −1 + 1 + 0 + 0 = 0, · W₂ = 0 + 1 + 0 − 1 = 0; (−1, 0, 1, −1) · W₁ = −1 + 0 + 1 = 0, · W₂ = 0 + 0 + 1 − 1 = 0 ✓. Dial passes (*for example*): (v₂, v₃) = (2, 1) gives V = (−3, 2, 1, −3); (−1, 2) gives V = (−1, −1, 2, −1); both dot to 0 with W₁ and W₂ ✓.
13. **P17:** with h = (√5 − 1)/2 ≈ 0.6180340: h² + h − 1 = 0 ✓; 2h ≈ 1.2360680 = √5 − 1 ✓; 1/h = (1 + √5)/2 ≈ 1.6180340 ✓; the other root (−1 − √5)/2 ≈ −1.618 ✓. AD² = (h − 1)² + h² + 1 = 2h² − 2h + 2 ≈ 1.5279 = 4h² ✓. Icosahedron vertices (1 + (0, ±1, ±h)), (1 + (±h, 0, ±1)), (1 + (±1, ±h, 0)) give 30 edges of length 2h and 20 faces (checked); A, B on x = 2 along y; C, D on z = 2 along x ✓. ABD is a face (BD² = 2h² − 2h + 2 = 4h²), so AD swings onto AB through 60° ✓.
14. **P18:** example a = 4, b = −2: |a − b| = 6, |b| = 2, 4 ≤ 8 ✓; |a| − |b| = 2 ≤ 6, |b| − |a| = −2 ≤ 6, ||a| − |b|| = 2 ≤ 6 ✓. Triangle example X = (4, 1), Y = (1, 2): ‖X‖ = √17 ≈ 4.123 (shown 4.12), ‖Y‖ = √5 ≈ 2.236 (shown 2.24), difference ≈ 1.887 (shown 1.89), ‖X − Y‖ = √10 ≈ 3.162 (shown 3.16) ✓.

**Drawn here, not in the source, and labelled on screen:** the sample cell rows of S0.1 and S4.1 (*symbolic*); the n = 2 sample square in S18.1 (*n = 2, for example*); the bars of S10.2 (*bars: the entries*); the face-on plane picture in S10.2 (from the old deck; true lengths and angles, labelled *drawn in the plane the three share*); the dial passes (2, 1) and (−1, 2) in S19.2 (*for example*); the number-line values a = 4, b = −2 and the triangle X = (4, 1), Y = (1, 2) in S21.2 (*for example*); the instruments on the third Toolkit card; tile 17 in S22.1 (*for example*). The clamp, the tiles, the scan bar, the tally, the sliders and the dials are presentation, not data.

## Appendix B: Pronunciation (as recorded)

A record of what the voice already says, not a to-do. From `narration/main/F*.txt`; the spoken forms are the written ones below.

| On screen | Recorded as |
|---|---|
| ℝⁿ, ℝ⁴, ℝ⁵ | "R n"; ℝ⁴ and ℝ⁵ as "four dimensions", "five dimensions" |
| u₁v₁, uⱼvₖ, uₖvⱼ | "u one times v one", "u one v one"; "u j times v k", "u j v k", "u k v j" |
| qr + 3rp − sp | "q r, plus three r p, minus s p" |
| f = u₁v₁ + 3u₂v₁ − u₂v₂ | "u one v one, plus three u two v one, minus u two v two" |
| c₁u₁ + … + cₙuₙ | "c one u one, up to c n u n" |
| (1, 0, 0), (x₁, x₂, x₃) | "one, zero, zero"; "x one, x two, x three" |
| −2U₁ − 2U₂ + 5U₃ | "minus two U one, minus two U two, plus five U three" |
| a = 1/2, 1/2 U − V | "a is a half"; "half of U, minus V" |
| k-th, n-th | "k-th", "n-th" (written so) |
| c√n, 1/√n | "c root n", "one over root n" |
| ≈ 0.707, ≈ 0.577, 0.1 | "about point seven", "point five eight", "one tenth" |
| AB, AD, AD² | "A B", "A D", "A D squared" |
| 2h² − 2h + 2, h² + h − 1 = 0 | "two h squared, minus two h, plus two"; "h squared plus h minus one equals zero" |
| (√5 − 1)/2 ≈ 0.618 | "root five minus one, over two: about point six one eight" |
| ‖U − V‖², ‖U‖² | "the length of U minus V, squared", "the length of U squared" |
| \|b\| | "the absolute value of b" |
| Cauchy–Schwarz | "Cauchy–Schwarz" (written so in the script; no respelling) |
| icosahedron, antisymmetric, orthonormal, bilinear | as written |

Audio tags: `[warm]` at the start of F01, then `[clear, steady voice]` as its reset at s1; `[warm]` at the start of F42 (7.4 s, no reset needed). No `[whispers]`.

## Appendix C: Build plan for Manim CE

A Manim project in `products/pause-and-plot/part2/manim/`, built from the *Arrows and Angles* kit and tools, using the recorded audio. **No TTS is run.**

```
part2/manim/
  kit.py             copied from arrows-and-angles/manim/kit.py, then adapted (below)
  timing.json        built from deck/audio/FNN.js
  audio/F01.mp3 … F42.mp3     copied unchanged from deck/audio/
  sfx/               tick, chime, blip, pop, … copied from deck/sfx/
  fonts/             Figtree, JetBrains Mono, Noto Sans TTFs + OFL.txt, copied from arrows-and-angles/manim/fonts/
  scenes/f01.py … f42.py      one Scene class per frame: F01 … F42
  tools/render.sh, stills.py, concat.py, meta.py, timing.mjs, words.py   copied from arrows-and-angles/manim/tools/
  out/pause-and-plot-part2.mp4, chapters.txt, pause-and-plot-part2.srt, thumbnail.png
```

1. **Environment.** Manim CE 0.22.1 (the scratchpad `manimenv` or a project venv). LaTeX is TinyTeX in `~/Library/TinyTeX`, **not on the default PATH**: every manim command runs after `export PATH="$PATH:$HOME/Library/TinyTeX/bin/universal-darwin"`. `tools/render.sh` sets it first (copied as is).
2. **Copy, unchanged:** `tools/render.sh` (preview 960×540 @ 15 fps, full 1920×1080 @ 30 fps), `tools/words.py`, the fonts, the sfx. **Copy and change:**
   - `tools/timing.mjs`: loop to 42 frames.
   - `tools/stills.py`, `tools/concat.py`, `tools/meta.py`: `FIDS` to F01–F42; `SECTIONS` to the 23 sections below; `SLUG = "pause-and-plot-part2"`; the stills page title. Concat keeps `HOLD = 0.3` (with the kit's 0.3 s tail, ~0.6 s gaps); expected length about 16:24.
   - `SECTIONS` (pill name, frame count): Intro 1 · Toolkit: Functions of two vectors 1 · Problem 1 of 18 · Linear in one slot 2 · Problem 2 … 2 · Toolkit: Vectors in ℝⁿ 1 · Problems 3–10, 2 each · Toolkit: Length and angle in ℝⁿ 1 · Problems 11–16, 2 each · Problem 17, 3 · Problem 18, 2 · Outro 1 (= 42).
3. **The kit** (`kit.py`), shared by every scene through the mixin, `class F06(Kit, Scene)`, `class F37(Kit, ThreeDScene)`:
   - **Keep as is:** the palette, the fonts and `T`/`N`/`X`/`mixed`/`note`; `check`/`cross`/`card`/`boxed`/`bg_rect`; `Cells` (recurring element 5, including `set_to`); `Machine` (two slots; add a `clamp(slot)` helper, an amber bracket that closes on a slot); the timing helpers `at(key)` (a cue `'s2'` or a word time `'20.80s'`, within 0.35 s, failing if the clock is past it), `room`, `fit`; `sfx`; `ring()` and `countdown()` (recurring element 2, unchanged: amber arc driven over the recorded gap, ticks each second, chime at the end, top-right at (SAFE_X − 0.5, 3.12)); `finish()` (waits to duration + 0.3 s and fails on motion past the recorded end); the still hook (rename `AA_STILL` to `PP_STILL`).
   - **Change:** `chrome(fid)`: the progress bar is computed for 42 segments in 23 groups (the segment width from the counts, not the hard-coded 30/9/20); the pill shows *Problem k of 18 · title* or *Toolkit · title*.
   - **Drop:** `Pair4`, `protractor`, `pvec`/`plane` (unused here; keep `vec` and `dot` for S10.2 and S21.2).
   - **Add:** `qcard(text, picture=None)` (the question card, with `.to_strip()` for the work slides); `answer_box(mob, label=None)` (green, parts (a), (b), …); `banner(text)` (bottom, left of the dock, x from −SAFE_X to about 2.6); `Toolkit(title, rows, color)` with `.add_row(i)`, `.dock()` (scale 0.3 to the bottom-right corner, above the bar) and `.glow(i)` (amber underlay, 1 s); `tiles18()` for S0.1 and S22.1. The dock is bottom-right so the ring's top-right corner is always clear.
   - **Base classes:** `Base(Kit, Scene)` for 39 scenes; `Base3D(Kit, ThreeDScene)` for F37–F39, whose `add_chrome` uses `add_fixed_in_frame_mobjects` (the ring, card, strip, working and dock are fixed in frame too). `BaseLT` is not needed.
4. **Audio and timing.** Copy `deck/audio/F01.mp3 … F42.mp3` to `manim/audio/`; `node tools/timing.mjs` writes `timing.json` (duration, cues, gaps, words per frame) from the `FNN.js` files. Each scene adds its audio at t = 0 (the kit does it in `setup`).
5. **Showpieces** (tested small, below; **parameters unchecked at full size**: each gets a 1920×1080 still before its scene is built):
   - **S3-2 (F06):** `Graph(["p", "q", "r", "s"], [("q", "r"), ("r", "p"), ("s", "p")], layout="circular", labels=True)`, then `g.animate.change_layout("partite", partitions=[["q", "p"], ["r", "s"]])` over 1.6 s. `change_layout` re-centres the graph (report, §4.2): re-apply the shift in the same `.animate` chain, and set `layout_scale` so the columns sit about 3 units apart.
   - **S10-2 (F19):** six `Rectangle`s for the stacked bars, `Union(*bars)`, then `Difference(block, Union(*bars))`, which is empty; animate the fuse as `ReplacementTransform(VGroup(*bars), union)` and the subtraction as the block's fill dropping to its baseline (`ReplacementTransform` to a zero-height rectangle), since an empty `VMobject` has nothing to morph to.
   - **S12-2 (F23):** four `Matrix` (or `IntegerMatrix`) objects; `get_entries()` indexed j·3 + k; the mirror pass is `Swap(e[j*3+k], e[k*3+j])` for j < k, all pairs of a grid in one `play` (0.8 s); the ghost is `matrix.copy().set_opacity(0.18)`. Keep a separate list of entry references, since `Swap` moves the mobjects but not their slots in `get_entries()`.
   - **S19-2 (F36):** `v2, v3 = ValueTracker(0), ValueTracker(0)`; the row is `always_redraw` of `Cells` built from `DecimalNumber`s (one place while moving, integers when settled); the readouts are `always_redraw` `DecimalNumber`s computed from the four entries, so they show 0 because the arithmetic does, not because they are fixed. Two dials (`Arc` + needle) follow the trackers.
   - **S20-2 (F38):** `ThreeDAxes` in [0, 2.5]³, a `Polyhedron` from the 12 vertices in Appendix A (faces found as the 20 triangles of mutually adjacent vertices), a `Cube` round it; `set_camera_orientation(phi=65°, theta=−30°)`; `begin_ambient_camera_rotation(rate=0.5)` at 0.48 s and `stop_ambient_camera_rotation()` at 13.04 s, then `set_camera_orientation(theta=−30°)` if the angle has drifted (2π at 0.5 rad/s takes 12.57 s). Cairo's depth sorting is approximate (report, §4.3): keep the solid's faces at fill 0.12 and draw edges on top.
6. **Feasibility tests run for this outline** (in the scratchpad, `-ql -s`): the `Graph` partite re-layout put {q, p} in one column and {r, s} in the other ✓; the icosahedron `Polyhedron` from those vertices has 30 edges and 20 faces and renders inside the cube with a fixed-in-frame ring overlay and ambient rotation ✓; `Swap` on two `Matrix` entries moves them ✓; `Union` of the six stacked bars is a single outline and `Difference(block, union)` is empty ✓. A `MovingCameraScene` zoom with the pill pinned to the frame by an updater also worked, but was not used (the series ledger already has three zooms).
7. **Render.** `tools/render.sh preview F01 …` for stills; `tools/render.sh full F01 … F42` for the clips, one MP4 per frame with its audio on the timeline.
8. **Assembly.** `tools/concat.py` joins the 42 clips into `out/pause-and-plot-part2.mp4` with the bundled ffmpeg (`products/sketches-are-cheap/video/node_modules/@remotion/compositor-darwin-arm64`, `DYLD_LIBRARY_PATH` set to that folder); `tools/meta.py` writes `out/chapters.txt` (one chapter per section), `out/pause-and-plot-part2.srt` and the thumbnail.
9. **Order.** Stills first: `PP_STILL` at every cue and every quoted word in this outline, low quality for layout, full size for the five showpieces. Review against this outline and the restraint rules: one moving idea; nothing moving in silence; only the ring moving in a gap; the top-right clear under the ring; the dock clear of the working; real subscripts; 1/2 not ½; ⇒ not ⟹. Then render all 42, then assemble.
10. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Same frames, new pictures.** Every slide keeps its recorded frame; the screen is redrawn in Manim, one device per slide (Appendix F).
- **The Toolkit card docks bottom-right, not top-right.** The old deck shrank it into the top-right corner, which is where the countdown ring sits. The voice only says "the corner", so the dock moves to the bottom-right, above the progress bar, and the takeaway banner stops short of it.
- **The Skewed Grid, the Staircase, the Swap Test and the Coefficient Grid are no longer recurring elements.** Each became one slide's own device: the staircase as a lifted block in S6.2 and a falling cascade in S7.2 (two different mechanisms for back- and forward-substitution); the swap test as a table column in S11.2 and the symmetry crossing in S14.2; the coefficient grid as S12.2's showpiece.
- **No stair-climb.** "Staircase" is the recorded word for a triangular system (F11, F13); the screen tints the triangle the left sides make and never animates steps, a signature device of another video.
- **S10.2 is drawn face-on, not with a moving camera.** The old deck drew the three arrows face-on in their plane; this keeps that, because tipping the camera edge-on to show three vectors in a plane is *Arrows and Angles*' showpiece.
- **S16.2 shows no arrows for pair (a).** The old deck drew "two opposite red arrows" for vectors in ℝ⁵. Above three dimensions only the numbers are shown: the second row as −1 times the first and cos θ = −1.
- **S17.2 does not use a matching transform.** The identity ‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V was *Arrows and Angles*' `TransformMatchingTex` showpiece; here it is proved by folding columns, a different argument.
- **S18.2 does not zoom the camera.** The 100-entry list is scaled down to fit. A camera move was tested and dropped, because the series ledger already has three camera zooms.
- **S3 colours V's letters lilac,** as the old deck did, so the two colours of the colouring read at a glance; lilac otherwise means functions.
- **Added sample values, all labelled *for example*:** the dial passes in S19.2; a = 4, b = −2 and X = (4, 1), Y = (1, 2) in S21.2; the n = 2 square in S18.1; tile 17 in S22.1.
- **S0.1's quick ring count** is labelled *demo* and runs without ticks, so the first real ticks are in S2.1.
- **Mono and maths rules:** the deck's ½U and fractions like −7/2 are set as `\tfrac` in `MathTex`, in cells too; ⇒ everywhere, never ⟹.
- **Recorded lines that break a rule, or are loose, left as recorded:**
  - **F09:** "c and d are rules about multiplying numbers." Each also involves adding (they are distributive laws). The screen just writes them.
  - **F34:** "In two dimensions that's about point seven. In three, point five eight." Rounded; the screen shows ≈ 0.707 and ≈ 0.577.
  - **F02, F24:** "The first set", "The last set" mean the problem sets within this video. Allowed.
  - **F24:** "Cauchy–Schwarz" names people through their result. The screen prints the result's name only.
  - **F04:** "Scale the input by c" uses c as the scaling number, as the card for that problem does; only S9 renames it t.
  - No recorded line mentions the book, a chapter, a part, another video, or a numbered result.
- **Build notes (Manim storyboard, 2026-12-10).** Where the Manim scenes (`manim/scenes/fNN.py`) differ from the Animation blocks above:
  - **All work slides:** the question card shrinks to the strip by a cross-fade of its text (the card's box morphs into the strip's box); a strip too long for the frame is scaled to fit.
  - **The docked Toolkit card (all three toolkits):** on "corner" the full card cross-fades (`FadeTransform`) into a compact corner card, not a scaled-down copy: a bold *Toolkit* title over the card's rows as keywords in two columns, set at the Figtree size floor (cap height about 26 px at 1080p), bottom-right above the progress bar, right of the banner and away from the ring's top-right corner. Keywords: Toolkit 1 *bilinear, on the plane, combinations* (with the small two-slot machine and clamp above the card, still used in F03); Toolkit 2 *vectors in ℝⁿ, combinations, too many, just enough, linear, bilinear*; Toolkit 3 *length, orthogonal, Cauchy–Schwarz, triangle, angle* (teal; the row instruments stay on the full card only). The "row glows" cue on each work slide now highlights the keyword the problem uses (amber text in an amber-edged box) and the highlight stays for the rest of that slide; F39 opens with F38's keyword still highlighted. Question slides show the card with no highlight.
  - **F01:** the brace label reads *n entries* with a dim *symbolic* beside it; the quick demo count sits in box 2 with its *demo* label below the box.
  - **F02, F03:** the clamp parks below the machine after its demonstration and returns in F03 as a bar over the V in `b(U, V)` (jaws either side), not a jaw closing on a slot.
  - **F04:** the working is set on two lines, with *linear in U* as the answer at the right of the first.
  - **F06 (showpiece):** the four variables start in a diamond, not a circle, so the change to the two-column (`partite`) layout reads as a real change; the layout move runs about 1.2 s to land before "terms". The `Graph` edges do not follow moving vertices by themselves, so each edge is redrawn every frame. `change_layout("partite")` gives the two columns, but networkx orders each column through a set, so the order inside a column changed from run to run (one order crossed the −sp and qr edges, and their labels collided); the order is pinned from the partite positions, q over p and r over s, so no edges cross. The s4 `Swap` runs on a shallow arc (π/6) with the labels riding, so the rising label stays under the formula.
  - **F07:** Toolkit 2's longer rows are set on two lines. The card's sample vector demonstrates beside the card (*symbolic*, *entry by entry*, then n columns with a tilted red (n + 1)-th).
  - **F09, F11, F13, F15, F17, F19:** layouts are as built: F09 lifts the k-th column below the rows and deals ✓ copies back; F11 carries each solved value up as a separate solution column at the right; F13 removes each cleared term and closes the row up; F15 stacks the five equations right-aligned on their = signs; F17 regroups the split sum on (b)'s own line; F19 draws the face-on picture at the left inside a faint plane outline fitted round the arrows and their labels, with *(1,1,1)* set up and right of its tip, clear of the (1,2,3) arrow.
  - **F20, F21:** the empty grid sets with the question; in F21 the table moves up under the strip. The swap is shown with the letters trading places while the subscripts stay (`x_1y_n` → `y_1x_n`), then the factors reorder (`x_ny_1`). Row (c) dims when the swap column starts.
  - **F23 (showpiece):** the ✓/✗ marks set beside the (a)–(d) labels above the grids. The ghost copies sit exactly under the live entries; where a landed entry disagrees, the ghost under it flashes red and fades, and the entry turns red. Row 3 and column 1 of grid (c) are labelled *row 3: u₃* and *column 1: v₁*.
  - **F24:** the tape measure beside the title becomes row 1's instrument.
  - **F25, F26:** the machine's check boxes sit inside its body beside each slot, with *linear in V* / *linear in U* written next to them; `b(U, V) = b(V, U)` and its ✓ sit in the body between the two boxes, and the travelling ✓ follows a curve through its =.
  - **F28:** the scan bar is an amber outline round each column. The five products are written as one line per row at the right of the block (`1\cdot 0 + 2\cdot 0 + \cdots`), each ending teal `= 0`. The caption *other answers exist; this one needs no algebra* is set on two lines beside the answer.
  - **F29, F30:** the tag reads *dot product = 0 ?*. At "dot" thin teal lines join each pair's cells column by column; the products appear as small cells between the pair and its tally. For pair (a) the cos θ line replaces the products, `-1\,\times` replaces the (a) label beside the second row, and *θ = 180°* and the ✗ sit right of the tally.
  - **F32:** each folded column stays behind as a dim ghost above the rule, so the rows remain readable.
  - **F34:** the n-against-c table is set as two rows (n, c) at the top left, replacing the cells and sliders; the sliders' 0 and c ends are labelled on the first slider only. At "draw" the n = 2 and n = 3 labels turn teal instead of separate tags. The 100-cell list starts with ten cells in a line before wrapping into 4 × 25.
  - **F35, F36 (showpiece):** *independent* sits under the brace. The dials have five tick marks and read their value below; the answers drop into two plain cell rows (no V labels), with the four `\cdot W = 0` checks set under them.
  - **F37–F39 (showpiece in F38):** the 3-D picture is placed on screen by a fixed offset applied after projection, so the chrome, card and working stay flat in the frame while the camera turns. In F38 the picture moves left and grows only slightly (×1.08), to leave room for the working column and, in F39, the banner. At "front" the four other faces' tints and centre dots fade, leaving the front (amber) and top (teal). F39's fractions are set inline (`(\sqrt5 - 1)/2`), and the golden-ratio caption sits under the picture at the bottom left, fading as the banner rises. Nothing in the picture is opaque (faint face tints, lines and flat labels), so there is no depth sorting to go wrong.
  - **F41:** the hops are drawn above the number line and the direct span below it, labelled `|a| = 4` ≤ 2 + 6 = 8; both number lines fade on "vectors," to make room for the triangle. The sides laid on the baseline are unlabelled bars (‖X‖ teal, ‖Y‖ blue, the overhang amber with ≈ 1.89, ‖X − Y‖ teal below).
  - **F42:** the title and its ring sit on a panel over the dimmed tiles.

## Appendix E: Coverage

| Frame | Slide | Old beat | Source | Book pp. | PDF pp. |
|---|---|---|---|---|---|
| F01 | S0.1 How this works | 2.S0 | (series intro) | — | — |
| F02 | S1.1 Toolkit: functions of two vectors | 2.C | §1.3 | 15–17 | 24–26 |
| F03 | S2.1 Q: linear in one slot | 2.P1.Q | 1.33 | 17 | 26 |
| F04 | S2.2 W: v₁ is just a number | 2.P1.W, 2.P1.T | 1.33 | 17 | 26 |
| F05 | S3.1 Q: sort four variables | 2.P2.Q | 1.35 | 17 | 26 |
| F06 | S3.2 W: split every term | 2.P2.W, 2.P2.T | 1.35 | 17 | 26 |
| F07 | S4.1 Toolkit: vectors in ℝⁿ | 2.D | §1.4 | 17–22 | 26–31 |
| F08 | S5.1 Q: the rules, n times over | 2.P3.Q | 1.37 | 23 | 32 |
| F09 | S5.2 W: one entry at a time | 2.P3.W, 2.P3.T | 1.37 | 23 | 32 |
| F10 | S6.1 Q: a staircase reaches everything | 2.P4.Q | 1.39 | 23 | 32 |
| F11 | S6.2 W: solve from the bottom | 2.P4.W, 2.P4.T | 1.39 (example from 1.38) | 23 | 32 |
| F12 | S7.1 Q: a staircase in ℝ⁴ | 2.P5.Q | 1.41 | 23 | 32 |
| F13 | S7.2 W: solve from the top | 2.P5.W, 2.P5.T | 1.41 | 23 | 32 |
| F14 | S8.1 Q: five equations, two unknowns | 2.P6.Q | 1.43 | 24 | 33 |
| F15 | S8.2 W: easy entries first | 2.P6.W, 2.P6.T | 1.43 | 24 | 33 |
| F16 | S9.1 Q: linear functions on ℝⁿ | 2.P7.Q | 1.45 | 24 | 33 |
| F17 | S9.2 W: factor out, split and regroup | 2.P7.W, 2.P7.T | 1.45 | 24 | 33 |
| F18 | S10.1 Q: spot the dependence | 2.P8.Q | 1.47 | 24 | 33 |
| F19 | S10.2 W: one nontrivial combination | 2.P8.W, 2.P8.T | 1.47 | 24 | 33 |
| F20 | S11.1 Q: bilinear? symmetric? | 2.P9.Q | 1.49 | 24 | 33 |
| F21 | S11.2 W: a table of four | 2.P9.W, 2.P9.T | 1.49 | 24 | 33 |
| F22 | S12.1 Q: which are symmetric? | 2.P10.Q | 1.51 | 25 | 34 |
| F23 | S12.2 W: the coefficient grid | 2.P10.W, 2.P10.T | 1.51 | 25 | 34 |
| F24 | S13.1 Toolkit: length and angle in ℝⁿ | 2.E | §1.5 | 25–30 | 34–39 |
| F25 | S14.1 Q: the dot product in ℝⁿ | 2.P11.Q | 1.53 | 30 | 39 |
| F26 | S14.2 W: write it as a sum | 2.P11.W, 2.P11.T | 1.53 | 30 | 39 |
| F27 | S15.1 Q: perpendicular to three vectors | 2.P12.Q | 1.55 | 31 | 40 |
| F28 | S15.2 W: look at the columns | 2.P12.W, 2.P12.T | 1.55 | 31 | 40 |
| F29 | S16.1 Q: orthogonal or not | 2.P13.Q | 1.57 | 31 | 40 |
| F30 | S16.2 W: three dot products | 2.P13.W, 2.P13.T | 1.57 | 31 | 40 |
| F31 | S17.1 Q: one identity, n times | 2.P14.Q | 1.59 | 31 | 40 |
| F32 | S17.2 W: add the rows | 2.P14.W, 2.P14.T | 1.59 | 31 | 40 |
| F33 | S18.1 Q: the far corner of a cube | 2.P15.Q | 1.61 | 32 | 41 |
| F34 | S18.2 W: the far corner, then the dimension | 2.P15.W, 2.P15.T | 1.61 | 32 | 41 |
| F35 | S19.1 Q: two perpendicular directions | 2.P16.Q | 1.63 | 32 | 41 |
| F36 | S19.2 W: two free choices | 2.P16.W, 2.P16.T | 1.63 | 32 | 41 |
| F37 | S20.1 Q: an icosahedron in a cube | 2.P17.Q | 1.65 (Figure 1.17) | 32–33 | 41–42 |
| F38 | S20.2 W: (a), (b), (c) | 2.P17.W1 | 1.65 | 32–33 | 41–42 |
| F39 | S20.3 W: (d), equal edges | 2.P17.W2, 2.P17.T | 1.65 | 33 | 42 |
| F40 | S21.1 Q: the reverse triangle inequality | 2.P18.Q | 1.67 | 33 | 42 |
| F41 | S21.2 W: one detour, read four ways | 2.P18.W, 2.P18.T | 1.67 | 33 | 42 |
| F42 | S22.1 Eighteen answers | 2.S1 | (outro) | — | — |

Answers compared with the source's key, PDF pp. 428–430. Not covered, as in the old deck: the even problems, and the odd problems of the other six problem sets (the other two parts of the series).

## Appendix F: Device ledger

One line per slide: its main device, and its showpiece if any. The recurring elements (chrome, countdown ring, problem template, Toolkit card, cell row) are not counted as devices; named callbacks are marked. Question slides are the template plus a small entry of their own; no two problems share a main device.

| Slide | Main device | Showpiece |
|---|---|---|
| S0-1 | a vector that won't stop growing; the four-step strip with a demo count; eighteen tiles (born here) | — |
| S1-1 | the two-slot Linear Machine and its clamp (born here) | — |
| S2-1 | question card; the clamp closes on V (callback) | — |
| S2-2 | v₁ frozen into a constant chip that rides through the working; c walking out front | — |
| S3-1 | question card; the four letters drop out as chips beside two empty bins | — |
| S3-2 | the term graph, two-coloured, pulling apart into U and V | `Graph` + `change_layout` |
| S4-1 | the card's sample vector lengthening; n + 1 columns that won't sit flush | — |
| S5-1 | question card; four rules tagged + and × c | — |
| S5-2 | one column lifted out, settled as arithmetic, dealt back into every column | — |
| S6-1 | question card; three columns, zeros dimming to a triangle of ones | — |
| S6-2 | a solved left side carried up whole into the row above (back-substitution) | — |
| S7-1 | question card; four columns of four, *no picture, only the numbers* | — |
| S7-2 | each zero falling through every row below it (forward substitution) | — |
| S8-1 | question card; three rows of five cells and the target | — |
| S8-2 | the zero picks the easy row; the found a and b fed to the leftover rows as the test | — |
| S9-1 | question card; ℓ built term by term, t named apart from the c's | — |
| S9-2 | the t's gathered out of every term; the sum unzipped into two | — |
| S10-1 | question card; three rows set as read | — |
| S10-2 | bars stacked into one flat block, then subtracted to nothing; the plane drawn face-on | `Union` / `Difference` |
| S11-1 | question card; four functions and three empty column heads | — |
| S11-2 | the swap column, every x trading places with its y; the minus swallowed by the norm bars | — |
| S12-1 | question card; four functions and the test b(U, V) = b(V, U)? | — |
| S12-2 | coefficient grids transposed in place over their ghosts | `Matrix` entry moves |
| S13-1 | each row arriving with a teal instrument | — |
| S14-1 | question card; the machine relabelled U · V (callback) | — |
| S14-2 | the ✓ crossing from the V slot to the U slot through the symmetry (callback: machine) | — |
| S15-1 | question card; an empty W row under three rows of five | — |
| S15-2 | a scan bar walking the columns, stopping on the column of zeros | — |
| S16-1 | question card; three pairs tagged · = 0? | — |
| S16-2 | a running tally clicking with each spoken term | — |
| S17-1 | question card; the number identity × n against the vector identity | — |
| S17-2 | each column folding down like an accordion into its sum | — |
| S18-1 | question card; the inequality and a sample square | — |
| S18-2 | sliders run to c; the corner drawn for n = 2 and 3, then a 100-cell list that outgrows the screen | — |
| S19-1 | question card; W₁ and W₂ filling cell by cell as read | — |
| S19-2 | two free-choice dials sweeping V with its dot products pinned at 0 | `ValueTracker` + `always_redraw` |
| S20-1 | question card; the cube and icosahedron drawn in 3-D, fixed camera (picture born here) | — |
| S20-2 | one slow turn round the cube, each face lighting its centred edge | `ThreeDScene` ambient rotation |
| S20-3 | one edge swung onto the other; the negative root struck (picture carried) | — |
| S21-1 | question card; the given inequality and four targets bracketed | — |
| S21-2 | one detour on a number line; the triangle's sides laid together, the overhang against the third | — |
| S22-1 | the eighteen tiles return with ✓ (callback); one turns over to show the ring; title with the ring as logo | — |
