# Pause and Map: Round Coordinates
### Seven worked problems on polar, cylindrical and spherical coordinates, ending with a proof that every polynomial has a root
*A remake outline for part 3 of a worked-problems series on Peter D. Lax & Maria Shea Terrell, Multivariable Calculus with Applications (Springer UTM, 2017; `material/Mult-calc-w-apps.pdf`), Chapter 2, "Functions", §2.3 "Other coordinate systems": the odd problems 2.45, 2.47, 2.49, 2.51, 2.53, 2.55 and 2.57, with three toolkit cards drawn from §2.3 and §2.2. Book pp. 89, 94–102, PDF pp. 98, 103–111 (PDF page = book page + 9). The series-level outline is `products/pause-and-map/OUTLINE.md`; this file covers part 3 only. Every number on screen is checked in Appendix A.*

A rendered video (Manim Community Edition 0.22.1, 1920×1080, 30 fps) of 24 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 24 files `F01.mp3` … `F24.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** The screen never says "the book", "the chapter", "section", "figure", "exercise", "Part 3", "next video", or a Theorem, Example or source problem number. Problems are numbered within this video only (*Problem 3 of 7*), as the voice numbers them. The voice is fixed and doesn't say any of those either. Named results are named: the Extreme Value Theorem, the triangle inequality, the Fundamental Theorem of Algebra.
- **No people** beyond what the recorded voice already names, and it names none: no portraits, no dates, no citations.
- **Every number is exact** and checked by hand or by a short Python computation (Appendix A). Numbers rounded for display carry ≈. Pictures that are not in the source carry a small *for example* or *illustration* label.
- **The voiceover is fixed.** Same 24 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (*s2 (5.92 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "strip" (10.56 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after the audio, then the next scene; no end holds, not even on the last title).
- **Seven pause beats,** one per problem, S2.1, S3.1, S4.1, S6.1, S7.1, S8.1 and S10.1, found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring top-right, with a tick each second and a chime when it empties. During the gap only the ring moves, and nothing else sits in the top-right corner while it is up (the docked toolkit card is hidden on question slides).
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-2 · …*). The rules for those animations:
  - Each one **solves the problem visibly**: a ray sweeping only the angles where sin θ > 0, circles unbending into bars, a polar radius tracing out an ellipse, a door swinging through a half-space, contour lobes inside a double cone, a wedge fanning open to make a cube root, a landscape rising at its rim. None is decoration.
  - At most one moving idea at a time, and it moves only while the narration is on it. Nothing moves while nothing is said. During a question's pause, the question stays still and only the ring moves.
  - **No device is used twice** in this video, except the five recurring elements below and the callbacks named as callbacks: the seven tiles (born in S0-1, recalled in S11-1), the quick ring count (S0-1, recalled in S11-1), the eight dots of r = 1/(2 + cos θ) (born in S4-1, recalled in S4-2 and S4-3), the two pinned points on the unit sphere (S7-1 carried into S7-2), the multiplication rule and its instance (born in S9-1, recalled in S10-2), the seven stones of the plan (born in S10-1, recalled as a small row in S10-2 to S10-5), and the landscape of |p| (S10-3, recalled as a slice in S10-5).
  - **No two problems share a main device.** Problem 1 sweeps, Problem 2 unbends, Problem 3 traces, Problem 4 carves, Problem 5 factors and slides along a parallel, Problem 6 reads level lines then contours, Problem 7 fans, rises, fences and steps.
  - **Nothing repeats an earlier video's signature device** (`REMOTION_GUIDE.md` §11; *Arrows and Angles*' Appendix F; the calculus ledger): no conveyor, no glow on outliers, no line-to-curve morph, no staircase, no stamp, no plane folding onto a line, no angle opening to 90°, no edge-on camera swing, no passing-flash race, and no polar map bending a rectangle into a ring piece (the explainer's and Part 1's showpiece; here ring pieces are drawn, never morphed). Verdicts are small ✓ and ✗ marks; "stamp green / red" is never a slide's main idea.
- **Showpiece moves:** exactly five, each used once, for one meaning, on the slide where it means most:
  - **A `ValueTracker` driving an `always_redraw` pair** (S2-2): one angle θ turns a ray through the x–y plane and lifts a level line through the r–θ panel; only while sin θ > 0 do the ray and the line paint, so the upper half-plane and the strip 0 < θ < π fill together.
  - **`TracedPath`** (S4-3): an arm from the origin turns once with length 1/(2 + cos θ), and the trail of its tip closes exactly on the Cartesian ellipse centred at (−1/3, 0): the polar curve is that ellipse, with a focus at the origin.
  - **An `ImplicitFunction` contour family** (S8-3): the level curves of d₃ in a slice through the z-axis, amber lobes up and down the axis inside the double cone, blue lobes round the equator outside it.
  - **The complex map z ↦ z³ applied to a wedge** (S10-2, `ApplyComplexFunction`, run as `ApplyPointwiseFunction` through the plane's `p2n`/`n2p`): a 40° wedge of radius 2 fans open to 120° and radius 8, and the cube root's tip lands on w.
  - **A `Surface` under an ambient camera rotation** (S10-3): the landscape |z² + 1| over the disk |z| ≤ 2 turns slowly, rising at its rim.

  Everything else is plain Manim motion: `Create`, `Write`, `FadeIn`/`FadeOut`, `.animate`, `GrowArrow`, `GrowFromPoint`, `GrowFromEdge`, `Rotate`, `MoveAlongPath`, `ReplacementTransform`, `TransformFromCopy`, `LaggedStart`, `Indicate`, `Circumscribe`, `UpdateFromAlphaFunc`, and the rate functions. The 3-D slides S5-1, S6-2, S7-1 and S7-2 use a fixed oblique camera; only S10-3 moves it. No other slide drives a figure from a tracker (S4-3's arm turns by `UpdateFromAlphaFunc`, S8-2's level line slides by `.animate`), no other slide uses a contour family, and no other slide pushes a shape through a function. Showpiece parameters are unchecked at full size (Appendix C).
- **Labels:** anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A lists them.
- **Maths on screen:** 1/2 or `\tfrac12`, never ½; ⇒, never ⟹; real subscripts and superscripts (`\varphi_1`, `z^{n-1}`, `p_n` in `MathTex`); norms as `\|(x, y)\|`, set by LaTeX, never a mono ‖ glyph.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 9:29 of recorded speech (569.2 s over 24 frames), about **9:43** with ~0.6 s per scene for tails and gaps. 12 sections, 24 slides, 7 pause beats. |
| **Assumed audience** | Viewers who have just met polar, cylindrical and spherical coordinates, level sets, continuity and the Extreme Value Theorem, and who know complex numbers as x + iy. The toolkit cards recap what each problem needs; they do not teach it from scratch. |
| **Thesis** | Round coordinates turn round shapes into boxes. A half-plane, a disk and a quadrant become rectangles in r and θ; a polar equation turns out to be an ellipse with a focus at the origin; each spherical coordinate, fixed or bounded, cuts space along its own kind of surface; the dot product of two directions comes straight out of their angles; and an orbital's size is read from ρ, its shape from φ. Then complex numbers, as points with a polar form, carry a proof that every polynomial has a root. |
| **One-line answer** | *Fix or bound one round coordinate and you cut along its own surface; and a polynomial's size can always be pushed lower unless it is already zero, so its lowest point is a root.* |

**Terminology (all already in the recorded voiceover; each gets a plain-English caption the first time):**
- **Polar coordinates** (r, θ): `x = r\cos\theta`, `y = r\sin\theta`, r the distance from the origin. The **polar map** `(r,\theta)\mapsto(r\cos\theta,\ r\sin\theta)`, from the **r–θ plane** to the **x–y plane**.
- **Cylindrical coordinates** (r, θ, z): polar in the floor, plus the height. **Spherical coordinates** (ρ, φ, θ): ρ the distance from the origin, φ the angle down from the z-axis, θ the polar angle.
- **Open** (edge left out, drawn dashed), **closed** (edge included, drawn solid), **half-plane**, **half-space**, **open ball**, **cone**, **meridian**, **equator**, **double cone**, **level set**, **focus**.
- **Complex number** `z = x + iy`, the point (x, y); its **size** `|z|`; **polar form** `z = r(\cos\theta + i\sin\theta)`; a **k-th root**; a **polynomial** `p(z)` and its **root**.

### Notation on screen
- **Coordinates** as `(r, \theta)`, `(r, \theta, z)`, `(\rho, \varphi, \theta)`; φ is set as `\varphi`, always. Points in space are capitals P, P₁, P₂ with real subscripts.
- **Formulas:** `x = r\cos\theta`, `y = r\sin\theta`, `r = \sqrt{x^2+y^2}`; `x = \rho\sin\varphi\cos\theta`, `y = \rho\sin\varphi\sin\theta`, `z = \rho\cos\varphi`; `r = \dfrac{1}{a + b\cos\theta}`; `a\sqrt{x^2+y^2} + bx = 1`; `\dfrac{(x-\alpha)^2}{c^2} + \dfrac{(y-\beta)^2}{d^2} = 1`; `P_1\cdot P_2 = \cos(\varphi_2-\varphi_1) - \sin\varphi_2\sin\varphi_1(1 - \cos(\theta_2-\theta_1))`; `s_1 = e^{-\rho}`, `s_2 = (1-\rho)\rho e^{-\rho}`, `d_3 = (3\cos^2\varphi - 1)\rho^2e^{-\rho}`; `(x+iy)(u+iv) = (xu - yv) + i(yu + xv)`; `p(z) = p_0 + p_1z + \dots + p_nz^n`.
- **Never more than ~6 lines of working** on screen at once; each step's reason sits in small grey text to its right. Lists build one item at a time.
- **Above three dimensions, show the numbers and the algebra, never a fake picture.** (Nothing in this video goes past three.)

### Visual language
- **Ground and type:** near-black ground `#16181d`, warm ink `#ebe7e0`, dim ink `#8b919c`, hairline `#343a46`, grid lines `#262b34`, axes `#4a505c`. Prose in **Figtree**; numbers in readouts and tiles in **JetBrains Mono**; maths in **`MathTex`** (LaTeX, TinyTeX), with `Typst`/`MathTypst` kept as a fallback. Noto Sans covers any symbol Figtree lacks (ℝ, ⇒, ≈, ∞ in captions).
- **Colour code, kept from the series** (*Close Enough*'s code), as Manim colours:
  - **paper `#c9ced6`:** plain numbers, coordinates, axes; **slate `#9aa3b5`:** grids, cards, the docked toolkit card, unlit stones;
  - **blue `#6aa9ff`:** inputs: points of the domain, the regions being described (half-plane, disk, quadrant, ball, half-space), r held fixed;
  - **amber `#ffbf5e`:** outputs and values: graphs, curves, level values c, the positive contours, θ held fixed; also the countdown ring and a toolkit row's glow;
  - **lilac `#b39dff`:** maps and functions: the polar map's arrow, the match links, the cube root z and its wedge;
  - **teal `#5fd3e0`:** measurement: r and ρ arms, distances, radii, angle arcs, half-widths;
  - **red `#ff6b6b`:** failure: angles that paint nothing, a removed half-ball, a value below the minimum, the contradiction;
  - **green `#5fd99a`:** the answer box, ✓, the takeaway banner.
- **3-D** is light wireframe in a fixed oblique view (`phi = 70°`, `theta = −50°`), never shaded renders, except the one moving camera in S10-3.
- **Motion:** one step of working per spoken step; formulas change in place, never cut; every general statement is followed at once by a worked instance with real numbers.

### Recurring elements
1. **The chrome:** a section pill top-left and a segmented progress bar along the bottom, 24 segments in 12 groups, the current one lit. On problem slides the pill reads *Problem k of 7 · short title*; on toolkit slides *Toolkit · topic*. Both are static within a scene.
2. **The countdown ring:** amber, 4 s, top-right, a tick per second and a chime when it empties, on the seven question slides. In S0-1 and S11-1 it also runs one quick demo count (0.4 s a number, no tick sound), larger, at the centre of the screen.
3. **The question-and-answer template:** a slate question card at centre-left on question slides; on work slides it shrinks to a strip along the top, the working builds line by line in the left column with grey reasons, the answer lands in a green box, and the last work slide of a problem ends with a one-sentence takeaway banner along the bottom.
4. **The toolkit card:** a slate card titled by topic that builds row by row, each row with a small sketch at the card's right; then it docks as a compact card at the bottom-right corner for its group of problems (hidden on question slides, so the ring's corner and the question stay clear). When a step uses a row, that row glows amber. Three cards: polar (S1-1), cylindrical and spherical (S5-1), complex numbers as points (S9-1).
5. **The Coordinate Map:** an r–θ panel (r across, θ up, θ marked at 0, π/2, π, 2π) on the left, a lilac arrow `(r,\theta)\mapsto(r\cos\theta,\ r\sin\theta)`, and an x–y panel on the right. Born in S1-1; used in S2-1, S2-2 and S3-2.

### The seven problems (all answers machine-checked, Appendix A)

| # | Source | Card | Short title | Answer on screen |
|---|---|---|---|---|
| 1 | 2.45 | polar | The upper half-plane, unrolled | `r > 0,\ 0 < \theta < \pi`: a strip of height π, running right forever |
| 2 | 2.47 | polar | A disk and a quadrant in polar | (a) `0 \le r < 1`, any θ; (b) `r > 0,\ 0 < \theta < \tfrac{\pi}{2}` |
| 3 | 2.49 | polar | An ellipse in disguise | (a) `a\sqrt{x^2+y^2} + bx = 1`; (b) `\alpha = -\tfrac{b}{a^2-b^2}`, `\beta = 0`, `c = \tfrac{a}{a^2-b^2}`, `d = \tfrac{1}{\sqrt{a^2-b^2}}` |
| 4 | 2.51 | cyl. & sph. | Match the formulas to the shapes | (i)–(b), (ii)–(c), (iii)–(a), (iv)–(d) |
| 5 | 2.57 | cyl. & sph. | The dot product on a sphere | the identity, by two angle-difference formulas |
| 6 | 2.53 | cyl. & sph. | Shapes of orbitals | (a) max 1 at the origin, level sets spheres `\rho = \ln(1/c)`; (b) s₂, on ρ = 1; (c) all → 0; (d) inside the double cone of half-angle ≈ 54.7°; (e) negative outside it |
| 7 | 2.55 | complex | Every polynomial has a root | by steps (a)–(g); `m = 0`, so p has a root |

**Worked instances drawn on screen** (*for example* unless the source gives them):
- **Polar point** (S1-1): r = 2, θ = 50°. **Polar rectangle** (S1-1, S2-1): 1 ≤ r ≤ 2, π/6 ≤ θ ≤ π/3 and its ring piece.
- **Problem 1 lines:** r = 1.5 ↦ the half circle of radius 1.5; θ = π/4 ↦ a ray.
- **Problem 2:** circles r = 1/4, 1/2, 3/4 (solid) and r = 1 (dashed); rays at 15°, 30°, 45°, 60°, 75°.
- **Problem 3** with a = 2, b = 1: `r = 1/(2 + \cos\theta)`, from 1/3 at θ = 0 to 1 at θ = π; eight dots at θ = 0°, 45°, …, 315°; α = −1/3, c = 2/3, d = 1/√3; foci at 0 and −2/3.
- **Spherical point** (S5-1): ρ = 2, φ = 50°, θ = 35°. **Problem 5 points:** φ₁ = 40°, θ₁ = 20°; φ₂ = 75°, θ₂ = 80°.
- **Problem 6:** level c = 0.3 ↦ ρ = ln(1/0.3) ≈ 1.20; c = 0.1 ↦ ρ ≈ 2.30. d₃ on the z-axis `2\rho^2e^{-\rho}`, largest ≈ 1.08 at ρ = 2. Contours c = 0.1, 0.4, 0.8 and −0.1, −0.3, −0.5.
- **Complex numbers** (S9-1): z = 1 + i, w = 1 + 2i: `(1+i)(1+2i) = -1 + 3i`; |z| = √2, |w| = √5, |zw| = √10; angles 45° + ≈ 63.4° = ≈ 108.4°; z + w = 2 + 3i.
- **Cube root** (S10-2): w = 8(cos 120° + i sin 120°), k = 3, z = 2(cos 40° + i sin 40°); radii 1, 1.5, 2 ↦ 1, 3.375, 8.
- **Landscape** (S10-3): p(z) = z² + 1, n = 2, P = 1, `|p(z)| \ge |z|(|z| - 1)`; on |z| = 2, |p| runs from 3 to 5.

### Pause beats (4 s countdown ring each)
1. **S2.1, The upper half-plane, unrolled.** Sketch the region of the r, θ plane that the polar map sends onto the upper half-plane y > 0. *(y = r sin θ > 0 needs r > 0 and sin θ > 0, so **r > 0, 0 < θ < π**: a strip of height π running off to the right forever. Vertical lines in the strip become half circles; horizontal lines become rays.)*
2. **S3.1, A disk and a quadrant in polar.** Describe (a) the open unit disk x² + y² < 1 and (b) the first quadrant x > 0, y > 0 in polar coordinates. *((a) **0 ≤ r < 1**, any θ. (b) **r > 0, 0 < θ < π/2**.)*
3. **S4.1, An ellipse in disguise.** With 0 < b < a, the points satisfy r = 1/(a + b cos θ). (a) Show that 1 = a√(x² + y²) + bx. (b) Complete the square to show it is an ellipse `1 = (x − α)²/c² + (y − β)²/d²`. *((a) r(a + b cos θ) = 1 ⇒ ar + br cos θ = 1 ⇒ **a√(x² + y²) + bx = 1**. (b) a√(x² + y²) = 1 − bx; square: (a² − b²)x² + 2bx + a²y² = 1; complete the square: (a² − b²)(x + b/(a² − b²))² + a²y² = a²/(a² − b²). So **α = −b/(a² − b²), β = 0, c = a/(a² − b²), d = 1/√(a² − b²)**. With a = 2, b = 1: centre (−1/3, 0), half-widths 2/3 and 1/√3, and the origin at a focus.)*
4. **S6.1, Match the formulas to the shapes.** (i) ρ < 1, (ii) φ = 2π/3, (iii) 0 < θ < π, (iv) ρ > 1 and π/2 < φ, with (a) a half-space, (b) an open ball, (c) a cone surface, (d) a half-space with the points within one unit of the origin removed. *(**(i)–(b)**: closer than 1. **(ii)–(c)**: 120° from the z-axis, a cone opening downward. **(iii)–(a)**: sin θ > 0, the half-space y > 0. **(iv)–(d)**: below the xy-plane and outside the unit ball.)*
5. **S7.1, The dot product on a sphere.** Points (1, φ₁, θ₁) and (1, φ₂, θ₂) on the unit sphere: show their dot product is cos(φ₂ − φ₁) − sin φ₂ sin φ₁ (1 − cos(θ₂ − θ₁)). *(Points (sin φᵢ cos θᵢ, sin φᵢ sin θᵢ, cos φᵢ). Dot: sin φ₁ sin φ₂ (cos θ₁ cos θ₂ + sin θ₁ sin θ₂) + cos φ₁ cos φ₂ = sin φ₁ sin φ₂ cos(θ₂ − θ₁) + cos φ₁ cos φ₂. Use cos φ₁ cos φ₂ = cos(φ₂ − φ₁) − sin φ₁ sin φ₂ ✓. Check: θ₁ = θ₂ leaves cos(φ₂ − φ₁).)*
6. **S8.1, Shapes of orbitals.** s₁ = e^(−ρ), s₂ = (1 − ρ)ρe^(−ρ), d₃ = (3 cos² φ − 1)ρ²e^(−ρ): (a) the maximum of s₁ and its lower level sets; (b) which is zero on a sphere about the origin; (c) the limits as ρ → ∞; (d) where d₃ ≥ 0; (e) its sign outside. *((a) **max 1, at the origin**; the level set c (0 < c < 1) is **the sphere ρ = ln(1/c)**. (b) **s₂, on the sphere ρ = 1**. (c) **all three tend to 0**. (d) d₃ ≥ 0 ⇔ cos² φ ≥ 1/3 ⇔ φ ≤ 54.7° or φ ≥ 125.3°: **inside the double cone of half-angle ≈ 54.7° about the z-axis**. (e) **negative outside it** (0 at the origin).)*
7. **S10.1, Every polynomial has a root.** p(z) = p₀ + p₁z + ⋯ + pₙzⁿ, n > 0, pₙ ≠ 0: prove p has a root, through (a) continuity, (b) k-th roots, (c) sizes, (d) growth far out, (e) a smallest value, (f) an expansion about it, (g) a contradiction; try (d) or (g). *((d) For |z| > 1, |pₙ₋₁zⁿ⁻¹ + ⋯ + p₀| ≤ P|z|ⁿ⁻¹ with P = |pₙ₋₁| + ⋯ + |p₀|, so |p(z)| ≥ |z|ⁿ⁻¹(|pₙ||z| − P) → ∞. (g) With p(z) = p(a) + c(z − a)ᵏ + ⋯ and hᵏ = −p(a)/c, p(a + εh) = p(a)(1 − εᵏ) + ⋯, so |p(a + εh)| < m for small ε: a contradiction, so **m = 0 and p has a root**.)*

---

## S0. Intro (~0.3 min)

**S0.1: How this works**
- *Pause and Map: Round Coordinates.* Seven problems on polar, cylindrical and spherical coordinates, ending with a proof that every polynomial has a root.
- The rhythm: the question, 4 seconds to try, the answer, and the idea in plain words.

*Voiceover (recorded, F01, 17.4 s; cues s1 8.03 · s2 12.64):*
> [warm] Seven problems on polar, cylindrical and spherical coordinates, ending with a proof that every polynomial has a root. {s1} [clear, steady voice] For each one, I'll read the question, then give you four seconds of quiet. {s2} That's your cue to pause the video and work it out. Then we'll go through it together.

*Animation, slide S0-1 · How this works*
- On "Seven" (0.24 s) the title *Pause and Map* writes at the top with *Round Coordinates* under it, and **the seven tiles** (callback in S11-1) set as empty slate outlines on a circle round the screen's centre, numbered 1–7 clockwise from the top (placed by polar angle, 90° − k · 360°/7). On "polar," (1.44 s) tiles 1–3 take a blue edge; on "spherical" (2.92 s) tiles 4–6 a teal edge.
- On "polynomial" (6.00 s) tile 7 takes a lilac edge, and on "root." (7.20 s) a small `p(z) = 0` writes inside it.
- **The device: the four steps as the four quarters of the ring.** s1 (8.03 s): the tiles dim and the countdown ring (recurring element 2), large, draws its grey track in the circle's middle. On "read" (9.20 s) its top quarter is labelled *the question*. On "four" (10.92 s) its right quarter is labelled *4 s to try*, and the ring runs its quick demo count, 4, 3, 2, 1 in 1.6 s with no tick sound, empty by "That's" (12.64 s).
- s2 (12.64 s): on "pause" (13.56 s) an amber pause glyph (two bars) fades into the ring's centre. On "Then" (15.72 s) the bottom quarter is labelled *the answer* and the left quarter *in plain words*; on "together." (16.64 s) a thin arrow runs once round the ring through the four labels, clockwise (`Create` of a `CurvedArrow` chain, 0.6 s).

---

## S1. Toolkit: polar coordinates (~0.4 min) *[§2.3]*

**S1.1: Toolkit: polar coordinates**
- `x = r\cos\theta`, `y = r\sin\theta`, and r = √(x² + y²) is the distance from the origin.
- Hold r fixed and you get a circle; hold θ fixed and you get a ray.
- The polar map sends rectangles in r and θ to pieces of rings.

*Voiceover (recorded, F02, 22.3 s; cues s1 1.52 · s2 10.40 · s3 15.92 · s4 20.80):*
> First toolkit. {s1} In polar coordinates, x is r cos theta and y is r sin theta, and r is the distance from the origin. {s2} Hold r fixed and you get a circle; hold theta fixed and you get a ray. {s3} And the polar map sends rectangles in r and theta to pieces of rings. {s4} We'll keep these in the corner.

*Animation, slide S1-1 · Toolkit: polar coordinates*
- On "toolkit." (0.40 s) the toolkit card (recurring element 4) opens at the left, titled *Polar coordinates*, and a small plane sets at the right with a point P at r = 2, θ = 50° (*for example*).
- s1 (1.52 s): row 1 writes, `x = r\cos\theta,\ y = r\sin\theta,\ r = \sqrt{x^2+y^2}`. On "polar" (1.68 s) a teal arm grows from the origin to P, with an amber arc for θ. On "x" (3.04 s) a dashed drop from P to the x-axis, its foot labelled `r\cos\theta`; on "y" (5.28 s) a dashed drop to the y-axis, `r\sin\theta`. On "distance" (8.76 s) the arm brightens and takes the label `r = \sqrt{x^2+y^2}`.
- **The device: the point that runs round when r is held, and runs out when θ is held.** s2 (10.40 s): row 2 writes. On "fixed" (11.12 s) P runs once round the origin (`Rotate` by 2π about the origin, 1.0 s), the arm turning with it, while a blue circle of radius 2 draws behind it in the same play, closed on "circle;" (12.24 s). On "theta" (13.44 s) P slides along its own direction from r = 0.5 to the plane's edge (`.animate.move_to`), an amber ray drawing behind it, done by "ray." (14.96 s).
- s3 (15.92 s): row 3 writes. On "map" (16.56 s) the plane gives way to the Coordinate Map (recurring element 5, its debut): the r–θ panel, the lilac arrow `(r,\theta)\mapsto(r\cos\theta,\ r\sin\theta)`, the x–y panel. On "rectangles" (17.20 s) a blue rectangle 1 ≤ r ≤ 2, π/6 ≤ θ ≤ π/3 (*for example*) sets in the r–θ panel; on "pieces" (19.44 s) its ring piece draws edge by edge in the x–y panel (`Create`: inner arc, rays, outer arc; drawn, not morphed), and both fill pale blue on "rings." (19.84 s).
- s4 (20.80 s): on "keep" (21.04 s) the sketches fade and the card shrinks into its dock at the bottom-right corner (`.animate.scale(0.38).to_corner(DR)`, 0.8 s).

---

## S2. Problem 1: the upper half-plane, unrolled (~0.7 min) *[2.45]*

**S2.1: Q: the upper half-plane, unrolled**
- The polar map, from the r–θ plane to the x–y plane, redrawn on the card.
- *Sketch the region of the r, θ plane that the polar map sends onto the upper half-plane y > 0.*
- Pause beat 1.

*Voiceover (recorded, F03, 18.4 s; cues s1 12.64; gap 4.0 s at 14.45):*
> Problem one. Here's the polar map, from the r theta plane to the x y plane. Sketch the region of the r theta plane that maps onto the upper half-plane, y greater than zero. {s1} Pause the video and try it. `<gap 4>`

*Animation, slide S2-1 · Q: the upper half-plane, unrolled*
- On "Problem" (0.00 s) the question card (recurring element 3) slides in at the left; the pill reads *Problem 1 of 7*. The dock is hidden.
- On "map," (2.32 s) the Coordinate Map (recurring element 5) sets to the right of the card, carrying the toolkit's rectangle and ring piece, faint. On "r" (3.28 s) the r–θ panel's axes brighten; on "x" (4.64 s) the x–y panel's.
- **The device: the picture is given, its preimage is a blank.** On "Sketch" (6.16 s) a dashed empty frame with a *?* sets in the r–θ panel. On "upper" (9.52 s) the upper half of the x–y panel fills pale blue, and its edge, the x-axis, draws dashed: *open, the axis is left out*. On "greater" (11.12 s) `y > 0` writes over it.
- s1 (12.64 s): on "Pause" (12.64 s) the countdown ring (recurring element 2) sets top-right; the corner is clear. **Pause:** from 14.45 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S2.2: W: a strip of height π**
- y = r sin θ > 0 needs r > 0 and sin θ > 0: θ between 0 and π.
- Answer: **r > 0, 0 < θ < π**, a strip of height π that runs off to the right forever.
- Each vertical line in the strip becomes a half circle, and each horizontal line a ray.
- Takeaway: *A half-plane is a rectangle in polar coordinates, just an infinitely long one.*

*Voiceover (recorded, F04, 24.6 s; cues s1 0.00 · s2 5.92 · s3 14.08 · s4 19.52):*
> {s1} y is r sin theta, so we need r positive and sin theta positive. {s2} That's theta between zero and pi. In the r theta plane, it's a strip of height pi that runs off to the right forever. {s3} Each vertical line in the strip becomes a half circle, and each horizontal line a ray. {s4} A half-plane is a rectangle in polar coordinates, just an infinitely long one.

*Animation, slide S2-2 · W: a strip of height π*
- s1 (0.00 s): the question card shrinks to a strip along the top and the dock returns bottom-right. The Coordinate Map stands at the right, the upper half-plane still pale blue, the r–θ panel empty. On "y" (0.00 s) `y = r\sin\theta > 0` writes in the left column; on "r" (3.04 s) `r > 0`, and on "sin" (4.24 s) `\sin\theta > 0`, joined by *and*.
- **`ValueTracker`, the video's only one.** s2 (5.92 s): θ becomes a tracker. A ray at angle θ in the x–y panel and a horizontal line at height θ in the r–θ panel are rebuilt from it every frame (`always_redraw`), each trailing a blue fill, the swept sector and the swept band, but only while sin θ > 0. On "between" (6.56 s) θ runs from 0 to π (linear, 1.1 s), so by "pi." (7.68 s) the ray has swept the upper half-plane and the line has painted a band of height π. θ runs on from π to 2π (0.9 s) with the ray and the line now red and dashed: they sweep the lower half and paint nothing. Then both fade.
- On "strip" (10.56 s) the painted band's edges set: θ = 0, θ = π and r = 0 dashed (left out). On "height" (10.96 s) a teal brace, *height π*. On "forever." (13.04 s) the band's right end runs off the panel's edge under a fading arrow *r → ∞*, and the green answer box sets in the left column: **r > 0, 0 < θ < π**.
- s3 (14.08 s): on "vertical" (14.32 s) a blue vertical line r = 1.5 lights in the strip, and on "half" (16.08 s) its partner draws in the x–y panel, the half circle of radius 1.5 from θ = 0 to π. On "horizontal" (17.44 s) an amber line θ = π/4 lights in the strip, and on "ray." (18.64 s) its ray draws out from the origin. The dock's rows *circles · rays* and *polar map* glow amber in turn.
- s4 (19.52 s): on "half-plane" (19.68 s) the takeaway banner sets along the bottom: *A half-plane is a rectangle in polar coordinates, just an infinitely long one.* On "infinitely" (23.20 s) the runoff arrow pulses once (`Indicate`).

---

## S3. Problem 2: a disk and a quadrant in polar (~0.6 min) *[2.47]*

**S3.1: Q: a disk and a quadrant**
- *Describe in polar coordinates: (a) the open unit disk x² + y² < 1; (b) the first quadrant x > 0, y > 0.*
- Each line has a small sketch, with dashed edges where the set leaves its edge out.
- Pause beat 2.

*Voiceover (recorded, F05, 13.2 s; cues s1 8.48; gap 4.0 s at 9.25):*
> Problem two. Describe the open unit disk, and the open first quadrant, with polar equations and inequalities. {s1} Your turn. `<gap 4>`

*Animation, slide S3-1 · Q: a disk and a quadrant*
- On "Problem" (0.00 s) the question card slides in; the pill reads *Problem 2 of 7*.
- **The device: the edges a set leaves out, drawn as dashes.** On "open" (2.32 s) the word *open* in line (a) underlines; on "disk," (3.04 s) a small disk beside it fills pale blue and its edge draws as dashes chasing once round (`Create` of a `DashedVMobject` circle). On "quadrant," (4.72 s) a small quadrant beside line (b) fills, and its two edges draw dashed outward from a hollow corner dot.
- On "polar" (5.72 s) a dim tag under the card: `r = ?,\ \theta = ?`.
- s1 (8.48 s): on "Your" (8.48 s) the countdown ring sets top-right. **Pause:** from 9.25 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S3.2: W: two rectangles**
- (a) The disk is every point closer than 1: **0 ≤ r < 1**, at any angle (0 ≤ θ ≤ 2π).
- (b) The quadrant needs cos θ > 0 and sin θ > 0: **r > 0, 0 < θ < π/2**.
- Takeaway: *Polar coordinates turn round shapes into rectangles.*

*Voiceover (recorded, F06, 21.1 s; cues s1 0.00 · s2 8.00 · s3 17.60):*
> {s1} The disk is every point closer than one: r from zero up to, but not including, one, at any angle. {s2} The first quadrant needs cos theta and sin theta both positive: every positive r, with theta strictly between zero and pi over two. {s3} Polar coordinates turn round shapes into rectangles.

*Animation, slide S3-2 · W: two rectangles*
- s1 (0.00 s): strip at the top, dock bottom-right (row *polar*), the Coordinate Map at the right. On "disk" (0.24 s) the open unit disk sets in the x–y panel, pale blue, edge dashed.
- **The device: circles unbend into bars, and rays lie down.** On "closer" (1.52 s) circles of radius 1/4, 1/2 and 3/4 draw solid inside the disk, over its dashed edge r = 1. On "zero" (3.60 s) the centre dot's copy flies to the r–θ panel and stretches into the whole left edge r = 0, from θ = 0 to 2π (*the origin: r = 0 at every θ*). On "up" (4.00 s) each solid circle in turn lifts a copy that unbends into a vertical bar at its own r (`TransformFromCopy` of the circle, started at θ = 0, into a `Line` of height 2π, so each point lands at its own θ; lag 0.3); on "not" (4.96 s) the edge circle r = 1 unbends into a dashed bar: left out. On "any" (6.64 s) a teal brace up the rectangle's side, `0 \le \theta \le 2\pi`, and on "angle." (6.96 s) answer box (a): `0 \le r < 1,\ 0 \le \theta \le 2\pi`.
- s2 (8.00 s): the disk and its rectangle dim to a thumbnail at the left. On "quadrant" (8.40 s) the open first quadrant sets in the x–y panel, edges dashed. On "cos" (9.28 s) `\cos\theta > 0` writes, on "sin" (10.32 s) `\sin\theta > 0`, and on "both" (11.20 s) a small unit circle beside them lights its arc from 0 to π/2, teal, where both hold.
- On "every" (12.56 s) five rays in the quadrant, at 15°, 30°, 45°, 60° and 75°, lie down one after another as horizontal lines at their own height θ in the r–θ panel (`TransformFromCopy`, the ray's foot staying at r = 0; lag 0.25), stacking into a strip. On "strictly" (14.64 s) its edges θ = 0 and θ = π/2 draw dashed, and on "two." (16.80 s) answer box (b): `r > 0,\ 0 < \theta < \tfrac{\pi}{2}`.
- s3 (17.60 s): on "Polar" (17.60 s) the takeaway banner: *Polar coordinates turn round shapes into rectangles.*

---

## S4. Problem 3: an ellipse in disguise (~1.4 min) *[2.49]*

**S4.1: Q: an ellipse in disguise**
- *0 < b < a, and points satisfy r = 1/(a + b cos θ).*
- *(a) Show that a√(x² + y²) + bx = 1. (b) Complete the square to show it is an ellipse, 1 = (x − α)²/c² + (y − β)²/d².*
- Pause beat 3.

*Voiceover (recorded, F07, 24.9 s; cues s1 20.32; gap 4.0 s at 20.92):*
> Problem three. b is between zero and a, and the points satisfy r equals one over a plus b cos theta. Show that in x and y this says a root of x squared plus y squared, plus b x, equals one. Then complete the square to show it's an ellipse. {s1} Try it. `<gap 4>`

*Animation, slide S4-1 · Q: an ellipse in disguise*
- On "Problem" (0.00 s) the question card slides in; the pill reads *Problem 3 of 7*. On "between" (2.24 s) `0 < b < a` writes; on "r" (5.52 s) `r = \dfrac{1}{a + b\cos\theta}`.
- **The device: spokes measured off the formula, leaving only their tips.** On "cos" (8.00 s) a small polar sketch sets at the right, *for example a = 2, b = 1*: eight teal spokes grow from the origin at θ = 0°, 45°, …, 315°, each to its own length 1/(2 + cos θ), from 1/3 at θ = 0 to 1 at θ = π (`LaggedStart(GrowFromPoint)`, 1.0 s). On "Show" (9.44 s) the spokes fade and leave **the eight dots** (amber; recalled in S4-2 and S4-3). No curve is drawn: which curve they lie on is the question.
- On "root" (12.32 s) line (a) builds as read, `a\sqrt{x^2+y^2}`, then `+\,bx` on "plus" (14.68 s), then `= 1` on "equals" (15.88 s). On "complete" (17.68 s) line (b), `\dfrac{(x-\alpha)^2}{c^2} + \dfrac{(y-\beta)^2}{d^2} = 1`, and on "ellipse." (19.56 s) a dim *?* beside the dots.
- s1 (20.32 s): on "Try" (20.32 s) the countdown ring sets top-right. **Pause:** from 20.92 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S4.2: W1: (a) into x and y**
- Multiply through by the bottom: r(a + b cos θ) = 1, that is ar + br cos θ = 1.
- r = √(x² + y²) and r cos θ = x, so **a√(x² + y²) + bx = 1**: part (a).

*Voiceover (recorded, F08, 17.2 s; cues s1 0.00 · s2 5.92 · s3 10.08):*
> {s1} Multiply through by the bottom: r times a plus b cos theta is one. {s2} That's a r plus b r cos theta equals one. {s3} And r is root x squared plus y squared, while r cos theta is just x. That's part a.

*Animation, slide S4-2 · W1: (a) into x and y*
- s1 (0.00 s): strip at the top, dock bottom-right (row *polar*), the eight dots at the right (callback). On "Multiply" (0.00 s) `r = \dfrac{1}{a + b\cos\theta}` sets in the left column.
- **The device: the bottom climbs up, r walks into both terms, and one dot gives r and x away.** On "bottom:" (1.28 s) the denominator lifts off and arcs up beside r (`.animate(path_arc=…)`), the fraction bar dissolving, so the line reads `r\,(a + b\cos\theta) = 1`; on "one." (5.04 s) its `= 1` lights.
- s2 (5.92 s): on "a" (6.32 s) a copy of r flies onto a, `ar`; on "b" (7.44 s) another lands beside b, `br\cos\theta`; on "equals" (8.88 s) the new line closes, `ar + br\cos\theta = 1`.
- s3 (10.08 s): on "r" (10.40 s) the dot at θ = 135° gets a teal arm from the origin; on "root" (11.12 s) the arm is labelled `r = \sqrt{x^2+y^2}` and, in the line, `r` after a becomes `\sqrt{x^2+y^2}` (`ReplacementTransform`). On "r" (13.68 s) a dashed drop runs from the dot to the x-axis, and on "theta" (14.24 s) its foot is labelled `x = r\cos\theta`; on "x." (15.28 s) `br\cos\theta` becomes `bx`. On "part" (16.44 s) the result `a\sqrt{x^2+y^2} + bx = 1` takes a ✓ and the tag *(a)*.

**S4.3: W2: (b) complete the square**
- Move bx across and square: a²(x² + y²) = 1 − 2bx + b²x², so (a² − b²)x² + 2bx + a²y² = 1.
- Complete the square in x and divide by the right side: **α = −b/(a² − b²), β = 0, c = a/(a² − b²), d = 1/√(a² − b²)**.
- With a = 2, b = 1: an ellipse centred at (−1/3, 0), half-widths 2/3 and 1/√3, with the origin at one focus.
- Takeaway: *This polar curve is an ellipse with a focus at the origin: the shape of a planet's orbit.*

*Voiceover (recorded, F09, 42.0 s; cues s1 0.00 · s2 3.20 · s3 5.04 · s4 14.32 · s5 18.32 · s6 28.32 · s7 36.16):*
> {s1} For b, move b x across. {s2} Square both sides. {s3} Collect terms: a squared minus b squared, times x squared, plus two b x, plus a squared y squared, equals one. {s4} Complete the square in x, and divide through by the right side. {s5} The centre is at minus b over a squared minus b squared, and the half-widths are a over a squared minus b squared, and one over its square root. {s6} With a equals two and b equals one, that's an ellipse centred at minus one third, with the origin at one focus. {s7} So this polar curve is an ellipse with a focus at the origin: the shape of a planet's orbit.

*Animation, slide S4-3 · W2: (b) complete the square*
- s1 (0.00 s): strip at the top; (a)'s result heads the left column. On "move" (0.64 s) `bx` arcs over the = sign (`path_arc`) and lands on the right as `-\,bx`: `a\sqrt{x^2+y^2} = 1 - bx`, settled by "across." (2.16 s).
- s2 (3.20 s): on "Square" (3.20 s) a small ² grows on each side; on "sides." (3.92 s) the next line writes, `a^2(x^2+y^2) = 1 - 2bx + b^2x^2`.
- s3 (5.04 s): the next line assembles as read: on "a" (6.48 s) `(a^2-b^2)`, the `b^2x^2` flying over from the right side and changing sign; on "times" (8.48 s) `x^2`; on "plus" (9.80 s) `+\,2bx`; on "plus" (11.24 s) `+\,a^2y^2`; on "equals" (13.16 s) `= 1`.
- s4 (14.32 s): on "Complete" (14.32 s) `(a^2-b^2)\Big(x + \dfrac{b}{a^2-b^2}\Big)^2 + a^2y^2 = \dfrac{a^2}{a^2-b^2}`, the added `\dfrac{b^2}{a^2-b^2}` flashing amber on both sides as it appears (grey: *add the same to both sides*). On "divide" (16.08 s) the right side's fraction drops under every term, and on "side." (17.36 s) the line resolves to `\dfrac{(x-\alpha)^2}{c^2} + \dfrac{y^2}{d^2} = 1`. Older lines dim; never more than six on screen.
- s5 (18.32 s): the green answer box builds: on "centre" (18.60 s) `\alpha = -\dfrac{b}{a^2-b^2},\ \beta = 0`; on "half-widths" (22.72 s) `c = \dfrac{a}{a^2-b^2}`; on "one" (26.24 s) `d = \dfrac{1}{\sqrt{a^2-b^2}}`.
- s6 (28.32 s): a plane sets at the right with the eight dots (callback), *for example a = 2, b = 1*. On "two" (29.20 s) and "one," (30.48 s) the numbers drop into a copy of the box: `\alpha = -\tfrac13,\ c = \tfrac23,\ d = \tfrac{1}{\sqrt3}`. On "ellipse" (31.68 s) the Cartesian ellipse draws dashed from those numbers, and on "minus" (32.48 s) its centre (−1/3, 0) pops, with teal half-width braces 2/3 and 1/√3.
- **`TracedPath`, the video's only one.** On "origin" (34.08 s) an amber arm leaves the origin at θ = 0 and turns once round (`UpdateFromAlphaFunc`, θ = 2πα, its length kept at 1/(2 + cos θ), 1.9 s), while a `TracedPath` of its tip lays a solid amber trail: it passes through all eight dots and closes exactly on the dashed ellipse by 35.98 s.
- s7 (36.16 s): the arm fades; the trail stays. On "So" (36.16 s) the takeaway banner: *This polar curve is an ellipse with a focus at the origin: the shape of a planet's orbit.* On "focus" (38.52 s) the origin takes a small sun mark and the label *focus* (the other focus, (−2/3, 0), a dim dot); on "planet's" (40.96 s) a small planet dot sets on the trail at (−1, 0). Both marks are labelled *illustration*.

---

## S5. Toolkit: cylindrical and spherical (~0.4 min) *[§2.3]*

**S5.1: Toolkit: cylindrical and spherical**
- Cylindrical: polar in the floor, plus the height, `(r\cos\theta,\ r\sin\theta,\ z)`.
- Spherical: `x = \rho\sin\varphi\cos\theta`, `y = \rho\sin\varphi\sin\theta`, `z = \rho\cos\varphi`, with ρ ≥ 0, 0 ≤ φ ≤ π, 0 ≤ θ ≤ 2π.
- ρ is the distance from the origin, φ the angle down from the z-axis, θ the polar angle.
- ρ constant is a sphere, φ constant a cone, θ constant a half-plane.

*Voiceover (recorded, F10, 26.6 s; cues s1 1.68 · s2 6.08 · s3 10.88 · s4 18.64 · s5 25.52):*
> Second toolkit. {s1} Cylindrical coordinates are polar in the floor, plus the height. {s2} Spherical coordinates write x, y and z with three numbers: {s3} rho, the distance from the origin, phi, the angle down from the z axis, and theta, the polar angle. {s4} Rho constant is a sphere, phi constant a cone, and theta constant a half-plane. {s5} Into the corner.

*Animation, slide S5-1 · Toolkit: cylindrical and spherical*
- A `ThreeDScene` with a fixed oblique camera; the card and all text are fixed in frame. On "toolkit." (0.48 s) the card opens at the left, titled *Cylindrical and spherical*, and 3-D axes x, y, z set at the right with a point P at ρ = 2, φ = 50°, θ = 35° (*for example*).
- s1 (1.68 s): row 1 writes. On "polar" (3.24 s) P's shadow appears on the floor with a teal r arm and an amber θ arc; on "height." (5.04 s) a blue post rises from the shadow to P, labelled z.
- s2 (6.08 s): row 2 builds as read: on "x," (7.76 s) `x = \rho\sin\varphi\cos\theta`, on "y" (8.24 s) `y = \rho\sin\varphi\sin\theta`, on "z" (8.80 s) `z = \rho\cos\varphi`; on "numbers:" (9.76 s) the ranges. The post and the floor arm dim.
- **The device: P reached by a rod that grows, tilts and swings.** s3 (10.88 s): on "rho," (10.88 s) a teal rod of length 2 grows straight up the z-axis; on "phi," (13.36 s) it tilts down from the z-axis by 50° in the x–z plane (`Rotate` about the y-axis, about the origin), a teal arc φ opening behind it; on "theta," (16.40 s) it swings round the z-axis by 35° (`Rotate` about z), its floor shadow sweeping the amber θ arc, and its tip lands on P. Row 3's three meanings write in step.
- s4 (18.64 s): through P, on "sphere," (19.76 s) a teal wireframe sphere ρ = 2 fades in; on "cone," (21.84 s) the amber cone φ = 50°; on "half-plane." (23.92 s) a blue half-plane θ = 35°, hinged on the z-axis. All three pass through P. Row 4 writes.
- s5 (25.52 s): on "Into" (25.52 s) the 3-D sketch fades and the card docks bottom-right (0.8 s).

---

## S6. Problem 4: match the formulas to the shapes (~0.8 min) *[2.51]*

**S6.1: Q: match the formulas to the shapes**
- Match (i) ρ < 1, (ii) φ = 2π/3, (iii) 0 < θ < π, (iv) ρ > 1 and π/2 < φ with (a) a half-space, (b) an open ball, (c) a cone surface, (d) a half-space with the points within one unit of the origin removed.
- Unstated coordinates take their full ranges.
- Pause beat 4.

*Voiceover (recorded, F11, 14.1 s; cues s1 9.52; gap 4.0 s at 10.11):*
> Problem four. Match the four spherical-coordinate formulas to the four shapes. Any coordinate that isn't mentioned takes its full range. {s1} Try it. `<gap 4>`

*Animation, slide S6-1 · Q: match the formulas to the shapes*
- On "Problem" (0.00 s) the question card slides in, wide; the pill reads *Problem 4 of 7*.
- **The device: two columns with empty sockets between them.** On "formulas" (3.52 s) the left column deals in, (i) `\rho < 1`, (ii) `\varphi = \tfrac{2\pi}{3}`, (iii) `0 < \theta < \pi`, (iv) `\rho > 1,\ \tfrac{\pi}{2} < \varphi` (`LaggedStart(FadeIn(shift=RIGHT))`). On "shapes." (4.72 s) the right column deals in from the other side, (a) *a half-space*, (b) *an open ball*, (c) *a cone surface*, (d) *a half-space with the points within one unit of the origin removed*, and a row of four empty lilac sockets sets between the columns.
- On "full" (8.24 s) a dim note under the card: *unstated: ρ ≥ 0, 0 ≤ φ ≤ π, 0 ≤ θ ≤ 2π*.
- s1 (9.52 s): on "Try" (9.52 s) the countdown ring sets top-right. **Pause:** from 10.11 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S6.2: W: four matches**
- (i)–(b): every point closer than 1, the open ball.
- (ii)–(c): a fixed angle of 120° from the z-axis, a cone opening downward.
- (iii)–(a): y > 0, a half-space. (iv)–(d): below the floor and outside the unit ball.
- Takeaway: *Each spherical coordinate, fixed or bounded, cuts space along its own kind of surface.*

*Voiceover (recorded, F12, 32.0 s; cues s1 0.00 · s2 5.20 · s3 13.44 · s4 18.72 · s5 26.16):*
> {s1} Rho less than one is every point closer than one: the open ball. {s2} Phi equal to two pi over three is a fixed angle of a hundred and twenty degrees from the z axis: a cone opening downward. {s3} Theta between zero and pi is where y is positive: a half-space. {s4} And rho greater than one, with phi past pi over two, is below the floor and outside the unit ball. {s5} Each spherical coordinate, fixed or bounded, cuts space along its own kind of surface.

*Animation, slide S6-2 · W: four matches*
- A `ThreeDScene` with a fixed oblique camera. The two columns from S6-1 sit compactly at the left (fixed in frame), the strip at the top, the dock bottom-right (row *surfaces*); 3-D axes at the right.
- **The device: each formula carves its own shape in one 3-D view: a cone swept by a turning line, a half-space swept by a swinging door.** s1 (0.00 s): on "closer" (2.40 s) a teal wireframe unit sphere fades in at low opacity with its inside tinted blue: *open: the sphere itself is left out*. On "ball." (4.32 s) a lilac link joins (i) to (b) through its socket.
- s2 (5.20 s): the ball fades. On "two" (6.16 s) one amber line draws from the origin at 120° from the +z-axis, in the x–z plane, and on "hundred" (8.68 s) a teal arc from the z-axis labels it 120°. On "axis:" (10.40 s) the line swings once round the z-axis (`Rotate` by 2π about z, 1.0 s) while the amber cone surface draws in behind it (`Create` in the same play), complete by "cone" (11.52 s). On "downward." (12.40 s) the link (ii)–(c).
- s3 (13.44 s): the cone fades. On "Theta" (13.44 s) a translucent blue half-plane θ = 0 sets, hinged on the z-axis; on "between" (13.92 s) it swings round to θ = π (`Rotate` by π about z, 1.2 s), leaving the half-space it swept tinted blue, while its start and end positions (together the plane y = 0) stay as dashed outlines: left out. On "y" (15.92 s) an arrow points along +y; on "half-space." (17.52 s) the link (iii)–(a).
- s4 (18.72 s): the half-space fades. On "greater" (19.28 s) the unit sphere returns as a red dashed outline; on "past" (21.04 s) the floor z = 0 draws as a slate square and the space under it tints blue; on "outside" (24.00 s) the half-ball under the floor lifts out of the tint and fades (`FadeOut(shift=DOWN)`), leaving a red dashed bowl. On "ball." (24.96 s) the link (iv)–(d).
- s5 (26.16 s): on "Each" (26.16 s) the takeaway banner: *Each spherical coordinate, fixed or bounded, cuts space along its own kind of surface.* On "surface." (31.20 s) the dock's row *ρ = c sphere · φ = c cone · θ = c half-plane* glows.

---

## S7. Problem 5: the dot product on a sphere (~0.9 min) *[2.57]*

**S7.1: Q: the dot product on a sphere**
- Two points on the unit sphere, with spherical coordinates (1, φ₁, θ₁) and (1, φ₂, θ₂).
- *Show that their dot product is cos(φ₂ − φ₁) − sin φ₂ sin φ₁ (1 − cos(θ₂ − θ₁)).*
- Pause beat 5.

*Voiceover (recorded, F13, 24.3 s; cues s1 19.60; gap 4.0 s at 20.35):*
> Problem five. Two points on the unit sphere, with angles phi one, theta one and phi two, theta two. Show that their dot product is cos of phi two minus phi one, minus sin phi two sin phi one, times one minus cos of theta two minus theta one. {s1} Your turn. `<gap 4>`

*Animation, slide S7-1 · Q: the dot product on a sphere*
- A `ThreeDScene`, fixed camera; card and text fixed in frame. On "Problem" (0.00 s) the question card slides in; the pill reads *Problem 5 of 7*. On "sphere," (2.96 s) a teal wireframe unit sphere sets at the right, with its z-axis, below the ring's corner.
- **The device: two pins set on the sphere, and the formula assembled in its three spoken pieces.** On "phi" (4.32 s) P₁ (blue) pops onto the sphere at φ₁ = 40°, θ₁ = 20°, labelled `(1, \varphi_1, \theta_1)`; on "phi" (6.40 s) P₂ (amber) at φ₂ = 75°, θ₂ = 80°, `(1, \varphi_2, \theta_2)` (*for example*). On "Show" (8.40 s) arrows grow from the origin to both.
- On "dot" (9.12 s) `P_1\cdot P_2 =` writes; on "cos" (10.16 s) `\cos(\varphi_2-\varphi_1)`; on "minus" (12.80 s) `-\,\sin\varphi_2\sin\varphi_1`; on "times" (15.60 s) `(1 - \cos(\theta_2-\theta_1))`.
- s1 (19.60 s): on "Your" (19.60 s) the countdown ring sets top-right. **Pause:** from 20.35 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S7.2: W: two identities**
- Each point is (sin φᵢ cos θᵢ, sin φᵢ sin θᵢ, cos φᵢ).
- Multiply and add: the first two products share sin φ₁ sin φ₂, and what's left is cos θ₁ cos θ₂ + sin θ₁ sin θ₂ = cos(θ₂ − θ₁).
- Trade cos φ₁ cos φ₂ for cos(φ₂ − φ₁) − sin φ₁ sin φ₂, collect: the formula ✓. On one meridian it is cos(φ₂ − φ₁).
- Takeaway: *The dot product of two unit vectors is the cosine of the angle between them.*

*Voiceover (recorded, F14, 30.6 s; cues s1 0.00 · s2 1.84 · s3 8.00 · s4 12.88 · s5 21.76 · s6 26.24):*
> {s1} Write both points out. {s2} Multiply and add: the first two products share sin phi one sin phi two, {s3} and what's left pairs up into cos of theta two minus theta one. {s4} Then trade cos phi one cos phi two for cos of the difference, minus the sine product. Collect, and that's the formula. {s5} On the same meridian, it's just cos of the angle between them, as it should be. {s6} The dot product of two unit vectors is the cosine of the angle between them.

*Animation, slide S7-2 · W: two identities*
- A `ThreeDScene`, fixed camera. The strip at the top, the dock bottom-right (row *spherical*), the sphere with P₁ and P₂ at the right (carried from S7-1). On "points" (0.72 s) `P_i = (\sin\varphi_i\cos\theta_i,\ \sin\varphi_i\sin\theta_i,\ \cos\varphi_i)` writes.
- **The device: a shared factor pulled out front, a pair folded into one cosine, and a trade-in.** s2 (1.84 s): on "Multiply" (1.84 s) the dot product writes as three products, `\sin\varphi_1\sin\varphi_2\cos\theta_1\cos\theta_2 + \sin\varphi_1\sin\varphi_2\sin\theta_1\sin\theta_2 + \cos\varphi_1\cos\varphi_2`. On "share" (4.88 s) the two copies of `\sin\varphi_1\sin\varphi_2` glow and slide together out front into one (`ReplacementTransform` of both copies into a single factor), leaving `(\cos\theta_1\cos\theta_2 + \sin\theta_1\sin\theta_2)`.
- s3 (8.00 s): on "pairs" (8.88 s) the bracket folds into `\cos(\theta_2-\theta_1)` (`ReplacementTransform`), grey reason: *cos(A − B) = cos A cos B + sin A sin B*.
- s4 (12.88 s): on "trade" (13.12 s) `\cos\varphi_1\cos\varphi_2` lifts out of the line; on "difference," (16.96 s) `\cos(\varphi_2-\varphi_1)` drops into its place, and on "minus" (17.68 s) `-\,\sin\varphi_1\sin\varphi_2` follows. On "Collect," (19.44 s) the two `\sin\varphi_1\sin\varphi_2` terms merge into `-\,\sin\varphi_2\sin\varphi_1\,(1 - \cos(\theta_2-\theta_1))`, and on "formula." (20.72 s) the green box closes round the result with a ✓.
- s5 (21.76 s): on "meridian," (22.24 s) P₁'s meridian draws on the sphere, pole to pole through P₁, and P₂ slides along its own circle of latitude onto it (`Rotate` about z by θ₁ − θ₂, 1.0 s), while in the box `(1 - \cos(\theta_2-\theta_1))` reads 0 and fades. On "angle" (23.92 s) a teal arc runs along the meridian from P₁ to P₂, labelled `\varphi_2-\varphi_1`; on "should" (25.28 s) `P_1\cdot P_2 = \cos(\varphi_2-\varphi_1)` with a ✓.
- s6 (26.24 s): on "dot" (26.40 s) the takeaway banner: *The dot product of two unit vectors is the cosine of the angle between them.*

---

## S8. Problem 6: shapes of orbitals (~1.2 min) *[2.53]*

**S8.1: Q: shapes of orbitals**
- `s_1 = e^{-\rho}`, `s_2 = (1-\rho)\rho e^{-\rho}`, `d_3 = (3\cos^2\varphi - 1)\rho^2e^{-\rho}`, functions of the kind used to describe electron orbitals.
- (a) The maximum of s₁, and its level sets below it? (b) Which is zero on a sphere about the origin? (c) Limits as ρ → ∞? (d) d₃ ≥ 0 on the z-axis and inside a double cone around it: sketch it. (e) Is d₃ positive or negative outside?
- Pause beat 6.

*Voiceover (recorded, F15, 22.9 s; cues s1 18.32; gap 4.0 s at 18.91):*
> Problem six. Three functions in spherical coordinates, like the ones that describe electron orbitals. Find the maximum of the first, and its level sets. Which one vanishes on a sphere? What happens far out? And where is the third one positive or negative? {s1} Try it. `<gap 4>`

*Animation, slide S8-1 · Q: shapes of orbitals*
- On "Problem" (0.00 s) the question card slides in; the pill reads *Problem 6 of 7*. On "functions" (1.84 s) the three functions set across the card's top, one after another (`LaggedStart(Write)`); on "orbitals." (5.92 s) a dim tag: *the kind used to describe electron orbitals*.
- **The device: each question pinned by thin leaders to the functions it asks about.** On "maximum" (7.60 s) question (a) writes, and a leader runs up to s₁. On "vanishes" (11.28 s) (b), with leaders to all three; on "far" (13.76 s) (c), with leaders to all three; on "third" (15.52 s) (d), with a leader to d₃, and on "negative?" (17.28 s) (e), with a leader to d₃.
- s1 (18.32 s): on "Try" (18.32 s) the countdown ring sets top-right. **Pause:** from 18.91 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S8.2: W1: (a)–(c) the size**
- (a) s₁ = e^(−ρ) is largest at the origin, where it is 1; each lower level set is a sphere, `\rho = \ln(1/c)`.
- (b) s₂ is zero on the unit sphere ρ = 1, where its factor 1 − ρ vanishes.
- (c) Far out, all three go to 0: the exponential beats any power.

*Voiceover (recorded, F16, 20.5 s; cues s1 0.00 · s2 4.40 · s3 9.84 · s4 15.24):*
> {s1} e to the minus rho is largest at the origin, where it's one. {s2} Each lower level set is a sphere: rho equals the log of one over c. {s3} s two is zero on the unit sphere, where its factor one minus rho vanishes. {s4} And far out, all three go to zero, because the exponential beats any power.

*Animation, slide S8-2 · W1: (a)–(c) the size*
- s1 (0.00 s): strip at the top, dock bottom-right (row *ρ = c sphere*); at the right, axes with ρ across from 0 to 7 and values from −0.4 to 1.2. On "e" (0.00 s) `s_1 = e^{-\rho}` plots amber (`Create`, 1.2 s); on "largest" (1.52 s) its start (0, 1) pops; on "one." (3.44 s) answer (a) sets: `\max s_1 = 1`, at the origin.
- **The device: a level line on the graph, and beside it the sphere it cuts out, in a slice.** s2 (4.40 s): on "level" (5.04 s) a dashed amber line at c = 0.3 (*for example*) crosses the curve, and a drop marks ρ ≈ 1.20. On "sphere:" (6.16 s) beside the axes a teal circle of radius 1.20 draws round a dot for the origin (*slice through the origin*). On "log" (7.92 s) `\rho = \ln(1/c)` writes. On "c." (8.88 s) the level line slides down to c = 0.1 and, in the same move, the circle grows to ρ ≈ 2.30 (`.animate` and `Transform`, 0.9 s): lower level, bigger sphere.
- s3 (9.84 s): on "two" (10.08 s) `s_2 = (1-\rho)\rho e^{-\rho}` plots teal; on "zero" (10.72 s) a dot pops where it crosses 0, at ρ = 1; on "unit" (11.36 s) the slice circle becomes a dashed teal circle of radius 1, *ρ = 1*; on "factor" (12.64 s) `(1-\rho)` lights in its formula. Answer (b): *s₂, on the sphere ρ = 1*.
- s4 (15.24 s): on "far" (15.48 s) d₃ on the z-axis, `2\rho^2e^{-\rho}` (φ = 0), plots lilac, peaking near 1.08 at ρ = 2. On "zero," (17.40 s) three small arrows at the right end of the axis point each tail at 0: `\to 0`. On "exponential" (18.36 s) a grey note, *e^(−ρ) beats any power of ρ*, and answer (c): *all three → 0*.

**S8.3: W2: (d)–(e) the shape**
- ρ²e^(−ρ) > 0, so d₃ has the sign of 3 cos² φ − 1.
- Positive when cos² φ > 1/3: within about 54.7° of the z-axis, up or down. **(d) inside a double cone.**
- **(e) negative outside it**, around the equator.
- Takeaway: *In spherical coordinates, a factor of ρ sets the size, and a factor of φ sets the shape.*

*Voiceover (recorded, F17, 29.6 s; cues s1 0.00 · s2 8.48 · s3 16.24 · s4 19.76 · s5 23.68):*
> {s1} The factor rho squared e to the minus rho is positive, so d three has the sign of three cos squared phi minus one. {s2} That's positive when cos squared phi is more than a third: within about fifty-five degrees of the z axis, up or down. {s3} So d three is positive inside a double cone. {s4} Outside it, around the equator, d three is negative. {s5} In spherical coordinates, a factor of rho sets the size, and a factor of phi sets the shape.

*Animation, slide S8-3 · W2: (d)–(e) the shape*
- s1 (0.00 s): strip at the top, dock bottom-right; at the right a slice through the z-axis, x across and z up, each from −7.5 to 7.5, labelled *slice through the z-axis*. On "factor" (0.36 s) `d_3 = (3\cos^2\varphi - 1)\,\rho^2e^{-\rho}` writes at the left; on "positive," (2.96 s) `\rho^2e^{-\rho} > 0` (for ρ > 0) under it, that factor underlined teal; on "sign" (5.20 s) the other factor is boxed: `\operatorname{sign} d_3 = \operatorname{sign}(3\cos^2\varphi - 1)`.
- s2 (8.48 s): on "positive" (8.80 s) `3\cos^2\varphi - 1 > 0`; on "third:" (11.36 s) `\cos^2\varphi > \tfrac13`; on "fifty-five" (12.80 s) `\varphi < 54.7^\circ` or `\varphi > 125.3^\circ` (≈), and the double cone's two dashed lines draw through the origin in the slice, with a teal arc ≈ 54.7° from the z-axis on "degrees" (13.36 s). On "up" (14.96 s) the upper cone's inside tints faint amber; on "down." (15.48 s) the lower.
- **`ImplicitFunction`, the video's only contour family.** s3 (16.24 s): each level curve of d₃ in the slice, `(2z^2 - x^2)\,e^{-\sqrt{x^2+z^2}} = c` (what d₃ is when y = 0), is an `ImplicitFunction`. On "positive" (17.36 s) the amber family c = 0.1, 0.4, 0.8 draws (`LaggedStart(Create)`, lag 0.3, 1.2 s): nested lobes up and down the z-axis, every one inside the cone. On "double" (18.56 s) a `+` sets in each lobe.
- s4 (19.76 s): on "Outside" (19.76 s) the blue family c = −0.1, −0.3, −0.5 draws the same way: nested lobes left and right, round the equator, every one outside the cone. On "equator," (21.08 s) the x-axis lights as the equator and a `−` sets in each blue lobe. On "negative." (22.64 s) the green box: (d) *inside the double cone of half-angle ≈ 54.7° about the z-axis*; (e) *negative outside it* (0 at the origin). A grey note: *spin the slice round the z-axis for the solid*.
- s5 (23.68 s): on "In" (23.68 s) the takeaway banner: *In spherical coordinates, a factor of ρ sets the size, and a factor of φ sets the shape.* On "size," (26.72 s) the teal underline of ρ²e^(−ρ) pulses; on "shape." (29.04 s) the cone's dashed lines pulse (0.4 s).

---

## S9. Toolkit: complex numbers as points (~0.4 min) *[2.55 preamble; §2.2]*

**S9.1: Toolkit: complex numbers as points**
- `z = x + iy` is the point (x, y), with `(x+iy)(u+iv) = (xu - yv) + i(yu + xv)`.
- Its size `|z| = \|(x, y)\|` is the length of that point; sizes obey the triangle inequality `|z + w| \le |z| + |w|`.
- Polar form `z = r(\cos\theta + i\sin\theta)`: multiplying multiplies the lengths and adds the angles.
- A continuous function on a closed, bounded set has a minimum there (the Extreme Value Theorem).

*Voiceover (recorded, F18, 26.2 s; cues s1 3.12 · s2 10.12 · s3 15.48 · s4 20.28 · s5 25.12):*
> The last toolkit is for the last problem. {s1} A complex number x plus i y is just the point x, y, with this rule for multiplying. {s2} Its size is the length of that point, and sizes obey the triangle inequality. {s3} In polar form, multiplying multiplies the lengths and adds the angles. {s4} And a continuous function on a closed, bounded set has a minimum there. {s5} Into the corner.

*Animation, slide S9-1 · Toolkit: complex numbers as points*
- On "toolkit" (0.48 s) the card opens at the left, titled *Complex numbers as points*, with a small complex plane at the right.
- s1 (3.12 s): row 1 writes. On "point" (6.68 s) z = 1 + i pops as a point, labelled `1 + i` (*for example*). On "rule" (8.32 s) the rule sets in the row, and under it its instance, **the multiplication rule and its instance** (recalled in S10-2): `(1+i)(1+2i) = (1 - 2) + i(1 + 2) = -1 + 3i`.
- s2 (10.12 s): row 2 writes. On "length" (11.24 s) a teal arm from 0 to z, `|1+i| = \sqrt2`. On "triangle" (13.84 s) w = 1 + 2i is carried to z's tip and the sum 2 + 3i closes a triangle; its long side lights teal: `\sqrt{13} \le \sqrt2 + \sqrt5`.
- **The device: multiplying by z as a stretch and a turn.** s3 (15.48 s): row 3 writes; the triangle clears, leaving z and w = 1 + 2i (lilac). On "multiplies" (17.44 s) w stretches by |z| = √2 (`.animate.scale(√2, about_point=origin)`), its length noted `\sqrt5\cdot\sqrt2 = \sqrt{10}`; on "adds" (19.00 s) it turns by z's 45° (`Rotate` about the origin), z's teal 45° arc laid end to end with w's ≈ 63.4° arc, and lands on −1 + 3i at ≈ 108.4°, the very point row 1's rule gave.
- s4 (20.28 s): row 4 writes, headed *Extreme Value Theorem*. On "closed," (22.04 s) a small disk draws with a solid edge (the edge belongs); on "minimum" (23.88 s) a dot drops onto its lowest point (*illustration*).
- s5 (25.12 s): on "Into" (25.12 s) the sketches fade and the card docks bottom-right (0.8 s).

---

## S10. Problem 7: every polynomial has a root (~2.2 min) *[2.55]*

**S10.1: Q: every polynomial has a root**
- `p(z) = p_0 + p_1z + \dots + p_nz^n`, n > 0, pₙ ≠ 0, complex coefficients: prove there is a z with p(z) = 0 (the Fundamental Theorem of Algebra).
- The plan in seven steps: (a) continuity, (b) roots, (c) sizes, (d) growth far out, (e) a smallest value, (f) an expansion around it, (g) a contradiction.
- Try the growth step (d) or the push in (g). Pause beat 7.

*Voiceover (recorded, F19, 26.6 s; cues s1 18.08; gap 4.0 s at 22.60):*
> Last problem, the big one: every polynomial with complex coefficients has a root. Here's the plan in seven steps: continuity, roots, sizes, growth far out, a smallest value, an expansion around it, and a contradiction. {s1} Your turn: try the growth step, d, or the push in g. `<gap 4>`

*Animation, slide S10-1 · Q: every polynomial has a root*
- On "Last" (0.00 s) the question card slides in; the pill reads *Problem 7 of 7*. On "polynomial" (2.88 s) `p(z) = p_0 + p_1z + \dots + p_nz^n,\quad n > 0,\ p_n \ne 0` writes; on "coefficients" (4.40 s) *complex coefficients*; on "root." (5.60 s) the goal: *some z has p(z) = 0*, with a small *Fundamental Theorem of Algebra* tag.
- **The device: the plan as seven stepping stones** (recalled as a small row in S10-2 to S10-5). On "plan" (7.04 s) seven empty slate stones set in a gentle arc under the card, lettered a to g. Each fills with its one-word name as it is said: on "continuity," (9.24 s) a; on "roots," (10.24 s) b; on "sizes," (11.32 s) c; on "growth" (12.16 s) d; on "smallest" (13.60 s) e; on "expansion" (14.96 s) f; on "contradiction." (16.72 s) g, which takes a red edge.
- s1 (18.08 s): on "Your" (18.08 s) the countdown ring sets top-right. On "growth" (19.52 s) stone d glows amber; on "push" (21.44 s) stone g glows. **Pause:** from 22.60 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S10.2: W1: (a)–(c) the tools**
- (a) Multiplication is made of products and sums of the coordinates, so it is continuous, and so is every polynomial.
- (b) A k-th root: the k-th root of the length and a k-th of the angle; multiply it by itself k times and the angles add back up.
- (c) |z| is the norm, so continuous; sizes multiply because lengths multiply: `|zw| = |z|\,|w|`.

*Voiceover (recorded, F20, 23.5 s; cues s1 0.00 · s2 7.28 · s3 16.56):*
> {s1} Multiplication is made of products and sums of the coordinates, so it's continuous, and so is every polynomial. {s2} To take a k-th root, take the k-th root of the length and a k-th of the angle: multiply it by itself k times, and the angles add back up. {s3} And the size of z is just the norm, so it's continuous, while sizes multiply because lengths multiply.

*Animation, slide S10-2 · W1: (a)–(c) the tools*
- s1 (0.00 s): strip at the top, the seven stones as a small row bottom-left (callback), the dock bottom-right (row *points*). On "products" (1.68 s) the multiplication rule from S9-1 (callback) sets as `(xu - yv,\ yu + xv)`, each entry tagged *products and sums*; on "continuous," (4.16 s) a ✓ *continuous*; on "polynomial." (6.08 s) `z^2,\ z^3,\ \dots,\ p(z)` *continuous*, and stone a fills green.
- s2 (7.28 s): a complex plane at the right, *for example k = 3, w = 8(cos 120° + i sin 120°)*; dock row *polar form* glows. On "root," (8.24 s) the amber arrow w grows. On "length" (10.08 s) a teal tick at 2 on the real axis, `\sqrt[3]{8} = 2`; on "angle:" (11.52 s) the lilac arrow z grows at 40° = 120°/3, inside a thin lilac wedge (arcs of radius 1, 1.5, 2 and rays every 10° from 0° to 40°).
- **The complex map z ↦ z³, the video's only function applied to a shape.** On "multiply" (12.40 s) z ↦ z³ is applied to the wedge and to z's arrow over 2.0 s (`ApplyPointwiseFunction` with `p ↦ n2p(p2n(p)³)`, curves densified with `insert_n_curves(40)`): the wedge fans open from 40° to 120°, its arcs swell from radii 1, 1.5, 2 to 1, 3.375, 8, and z's tip lands on w. On "angles" (15.12 s) three equal teal 40° arcs light one after another across the fanned wedge, 40° + 40° + 40° = 120°, and stone b fills.
- s3 (16.56 s): dock row *size* glows. On "norm," (18.32 s) `|z| = \|(x, y)\|`; on "continuous," (19.60 s) a ✓; on "multiply" (21.12 s) `|zw| = r_1r_2 = |z|\,|w|`, and stone c fills.

**S10.3: W2: (d) growth far out**
- Past radius 1, every lower power of |z| is at most |z|ⁿ⁻¹.
- So the lower terms together are at most P|z|ⁿ⁻¹, with P = |pₙ₋₁| + ⋯ + |p₀|.
- The top term is bigger by a whole factor of |z|: `|p(z)| \ge |z|^{n-1}(|p_n||z| - P) \to \infty`.

*Voiceover (recorded, F21, 22.9 s; cues s1 0.00 · s2 6.00 · s3 14.16 · s4 18.72):*
> {s1} Past radius one, every lower power of z is at most the n minus first. {s2} So the lower terms together are at most P times z to the n minus one, where P adds up the sizes of their coefficients. {s3} The top term is bigger by a whole factor of z, so it wins. {s4} Far out, the polynomial's size grows without bound.

*Animation, slide S10-3 · W2: (d) growth far out*
- A `ThreeDScene`; the working, the stones and the dock are fixed in frame at the left and bottom. At the right **the landscape** (recalled in S10-5): |p| for p(z) = z² + 1 (*for example*) as an amber wireframe `Surface` over the disk |z| ≤ 2 (polar-parametrised, heights scaled by 1/2), under the fixed oblique camera.
- s1 (0.00 s): on "radius" (0.52 s) the circle |z| = 1 draws on the floor, teal dashed. On "lower" (2.08 s) `|z| > 1 \Rightarrow |z|^j \le |z|^{n-1}` for `j \le n-1` writes.
- s2 (6.00 s): on "lower" (6.36 s) `|p_{n-1}z^{n-1} + \dots + p_0| \le P\,|z|^{n-1}`; on "P" (11.20 s) `P = |p_{n-1}| + \dots + |p_0|`, and a grey note: *here P = 1*.
- s3 (14.16 s): on "top" (14.44 s) `|p(z)| \ge |p_n||z|^n - P|z|^{n-1}`; on "factor" (16.16 s) `= |z|^{n-1}(|p_n||z| - P)`; on "wins." (17.68 s) `\to \infty`, a grey instance `|z^2 + 1| \ge |z|(|z| - 1)`, and stone d fills.
- **`Surface` under an ambient camera rotation, the video's only moving camera.** s4 (18.72 s): on "Far" (18.72 s) the camera begins a slow turn about the z-axis (`begin_ambient_camera_rotation(rate=0.25)`), and the rim circle |z| = 2 lights amber on the surface, where |p| runs between 3 and 5: the landscape rising at its edge. On "grows" (21.20 s) a caption, *rising at the rim, and on without bound*. The rotation stops as the voice ends (`stop_ambient_camera_rotation` at 22.6 s).

**S10.4: W3: (e) a lowest point**
- Pick R so that |p(z)| > |p(0)| whenever |z| > R.
- On the closed disk |z| ≤ R, |p| has a minimum at some point a (Extreme Value Theorem).
- Outside, |p| > |p(0)| ≥ |p(a)|, so m = |p(a)| is the smallest anywhere. If p has no root, **m > 0**.

*Voiceover (recorded, F22, 20.6 s; cues s1 0.00 · s2 3.84 · s3 8.88 · s4 15.68):*
> {s1} Go far enough out that the size is bigger than at the origin. {s2} On the closed disk inside, the size has a minimum, at some point a. {s3} Outside the disk it's bigger than at zero, so a's value is the smallest anywhere. Call it m. {s4} If there's no root, m is positive. Now we'll show that's impossible.

*Animation, slide S10-4 · W3: (e) a lowest point*
- s1 (0.00 s): strip, stones, dock (row *Extreme Value*). At the right a complex plane seen from above, 0 marked, labelled *illustration*. **The device: fencing in the search.** On "far" (0.32 s) a slate shade closes in from the frame's edges to a dashed circle |z| = R (an `Annulus` whose inner radius shrinks from the edge to R, 1.2 s), and *pick R* writes at the left; on "bigger" (2.04 s) the shade is labelled `|p(z)| > |p(0)|`; on "origin." (2.80 s) the 0 dot lights.
- s2 (3.84 s): on "closed" (4.08 s) the dashed circle redraws solid: the edge belongs. On "disk" (4.48 s) the disk fills pale blue, `|z| \le R`. On "minimum," (6.40 s) a dot drops into the disk, and on "a." (7.92 s) it is labelled `a`.
- s3 (8.88 s): on "Outside" (8.88 s) the shade pulses once; on "bigger" (10.12 s) `|p| > |p(0)| \ge |p(a)|` writes; on "smallest" (12.88 s) a teal ring circles the dot (`Circumscribe`); on "m." (14.88 s) `m = |p(a)|`, *the smallest anywhere*, and stone e fills.
- s4 (15.68 s): on "root," (16.24 s) `\text{no root} \Rightarrow m > 0`; on "impossible." (19.64 s) a small red *?* beside `m > 0`.

**S10.5: W4: (f)–(g) push down**
- (f) Any polynomial can be rewritten in powers of z − a: `p(z) = p(a) + c_1(z-a) + \dots + c_n(z-a)^n`.
- (g) Let c(z − a)ᵏ be the first term after the constant; by (b) pick h with `h^k = -p(a)/c`. Then `p(a+\varepsilon h) = p(a)(1 - \varepsilon^k) + \dots`, so `|p(a+\varepsilon h)| < m` for small ε: a contradiction.
- So m = 0: **p has a root.**
- Takeaway: *A polynomial's size can always be pushed lower unless it's already zero, so its lowest point is a root.*

*Voiceover (recorded, F23, 40.6 s; cues s1 0.00 · s2 4.48 · s3 16.56 · s4 25.68 · s5 29.20 · s6 33.84):*
> {s1} Any polynomial can be rewritten in powers of z minus a. {s2} Let c times z minus a to the k be the first term after the constant. Using roots, pick h so that c times h to the k is exactly minus p of a. {s3} Then stepping a tiny epsilon in the direction h gives p of a times one minus epsilon to the k, plus terms that are even smaller. {s4} That's smaller than m, which was supposed to be the minimum. {s5} The only way out is m equals zero: p has a root. {s6} A polynomial's size can always be pushed lower unless it's already zero, so its lowest point is a root.

*Animation, slide S10-5 · W4: (f)–(g) push down*
- s1 (0.00 s): strip, stones, dock (row *polar form*). At the right, the landscape sliced through a (callback): a bowl whose lowest point a sits at height m > 0, a dashed amber line at m, labelled *illustration: the landscape we are supposing, if p had no root*. On "rewritten" (1.44 s) `p(z) = p(a) + c_1(z-a) + \dots + c_n(z-a)^n` writes, grey reason *put z = a + (z − a) and expand*; on "powers" (2.16 s) its `(z-a)^j` parts light in turn, and stone f fills.
- s2 (4.48 s): on "first" (7.60 s) the first nonzero term after the constant is boxed, giving `p(z) = p(a) + c\,(z-a)^k + \dots` (*c ≠ 0; the dots are higher powers of z − a*). On "roots," (10.24 s) stone b glows (callback: k-th roots exist). On "h" (11.28 s) `h^k = -\dfrac{p(a)}{c}`, and on "exactly" (14.00 s) `c\,h^k = -p(a)`.
- **The device: one small step from a, and the value lands under the floor m.** s3 (16.56 s): on "stepping" (17.12 s) a short amber arrow leaves a in the direction h; on "epsilon" (18.08 s) its length is marked ε. On "gives" (20.00 s) `p(a+\varepsilon h) = p(a) + c\,\varepsilon^kh^k + \dots`; on "times" (21.12 s) `c\,h^k` turns into `-p(a)` and the line resolves to `= p(a)(1 - \varepsilon^k) + \dots` (`ReplacementTransform`); on "smaller." (24.64 s) the dots grey, *higher powers of ε*.
- s4 (25.68 s): on "smaller" (25.92 s) `|p(a+\varepsilon h)| \le m(1 - \varepsilon^k) + \dots < m` writes, and in the slice a red dot drops from the arrow's tip to below the dashed m line, a short red curve dipping from a to it (*not to scale*). On "minimum." (28.16 s) a red ✗, *below the minimum*.
- s5 (29.20 s): on "zero:" (31.28 s) `m = 0` replaces `m > 0`, and the supposed bowl sinks until its lowest point touches the floor at a. On "root." (32.96 s) the green box: **p has a root**, and stone g fills green.
- s6 (33.84 s): on "A" (33.84 s) the takeaway banner: *A polynomial's size can always be pushed lower unless it's already zero, so its lowest point is a root.*

---

## S11. Outro (~0.1 min)

**S11.1: Seven answers**
- All seven answers, back on the seven tiles.
- If one tripped you up, go back to its four seconds and try again before watching the answer.
- *Pause and Map: Round Coordinates.*

*Voiceover (recorded, F24, 6.9 s; cues s1 0.16 · s2 1.60):*
> {s1} [warm] That's all seven. {s2} If one tripped you up, go back to its four seconds and try it again before you watch the answer.

*Animation, slide S11-1 · Seven answers*
- **The device: the seven tiles from S0-1 (callback), filled with their answers.** s1 (0.16 s): the empty tiles return on their circle. On "all" (0.48 s) each fills in turn, clockwise from the top, 0.12 s apart (`LaggedStart`, about 1.0 s), with its answer in miniature and a small ✓: 1 `0 < \theta < \pi`; 2 `r < 1` · `0 < \theta < \tfrac{\pi}{2}`; 3 a small ellipse with a focus dot; 4 *i–b · ii–c · iii–a · iv–d*; 5 `\cos(\varphi_2-\varphi_1) - \dots`; 6 a double cone; 7 `p(z) = 0`.
- s2 (1.60 s): on "back" (3.20 s) tile 3 (*for example*) lifts slightly from the circle. On "four" (3.68 s) the ring at the circle's centre runs its quick demo count, 4, 3, 2, 1 in 1.6 s, no tick sound (callback to S0-1).
- On "answer." (6.24 s) the title *Pause and Map: Round Coordinates* sets under the ring, which stands as its logo (0.6 s).

---

## Appendix A: Facts and corrections

**Carried from the old outline:**
1. **The key's error on 2.21 does not fall in this part.** It belongs to Problem 10 of Part 1 (*turn the sphere, move the plane*), where the series outline gives the correction (it is the upper half-plane that goes onto the unit disk). Nothing in this video refers to it. Every answer here agrees with the source's key (PDF pp. 434–441).
2. **2.45's "Figure 2.24"** is replaced by the polar map redrawn on the card (the Coordinate Map with its rectangle and ring piece).
3. **2.55, step (e)** is done with |p| directly (a minimum on a big closed disk), not the source's 1/|p| (a maximum); it is the same argument with one fewer reciprocal. **Step (f)** is explained by substituting z = a + (z − a) and expanding, not by the source's derivative formula; both give the same coefficients `c_j = p^{(j)}(a)/j!`.
4. **2.55 is long for one pause.** The question's cue narrows the try to step (d) or (g), as recorded.
5. **2.55 (d):** the source writes the bound on the lower terms with a strict `< P|z|^{n-1}` "for some number P". With P = |pₙ₋₁| + ⋯ + |p₀| the bound is ≤ (equality is possible when only pₙ₋₁ is nonzero), which is what the voice says ("at most") and what the screen shows. The conclusion is unchanged.
6. **Regrouped order.** Problems are numbered in the order shown: 2.57 is Problem 5 and 2.53 Problem 6, so the two spherical computations sit together.

**Small exactness notes:**
- **(iii) 0 < θ < π** (S6-2): read literally, the points of the z-axis (where θ is undefined) also have coordinates with 0 < θ < π; the intended set is the open half-space y > 0, which is the match (a). Not raised on screen.
- **s₂** (S8-2) is also 0 at the origin (ρ = 0), a point, not a sphere; the sphere is ρ = 1. **d₃** is 0 on the cone itself and at the origin; (e)'s box says *0 at the origin*.
- **The orbit marks** (S4-3): the sun mark and the planet dot are *illustration*; the source says nothing of orbits beyond the shape.

**Every number on screen, checked** (by hand, and with a short NumPy run for 3, 6, 8 and 10):
1. **Problem 1:** y = r sin θ with r ≥ 0: y > 0 ⇔ r > 0 and sin θ > 0 ⇔ 0 < θ < π (in 0 ≤ θ ≤ 2π). r = 1.5 ↦ the half circle x² + y² = 2.25, y > 0; θ = π/4 ↦ the ray y = x, x > 0.
2. **Problem 2:** x² + y² < 1 ⇔ r < 1, any θ; x > 0, y > 0 ⇔ r > 0, cos θ > 0, sin θ > 0 ⇔ 0 < θ < π/2.
3. **Problem 3:** squaring a√(x² + y²) = 1 − bx gives a²x² + a²y² = 1 − 2bx + b²x², so (a² − b²)x² + 2bx + a²y² = 1. Completing the square adds b²/(a² − b²) to both sides: the right side becomes 1 + b²/(a² − b²) = a²/(a² − b²). Dividing: (x + b/(a² − b²))² · (a² − b²)²/a² + y² (a² − b²) = 1, so c = a/(a² − b²), d = 1/√(a² − b²), α = −b/(a² − b²), β = 0. Squaring adds no points, because on the ellipse x ≤ α + c = 1/(a + b), so 1 − bx ≥ a/(a + b) > 0. Checked on 1,000 random (a, b, θ) with 0 < b < a: every point of r = 1/(a + b cos θ) satisfies the ellipse equation to 10⁻⁸. **a = 2, b = 1:** a² − b² = 3; α = −1/3, c = 2/3, d = 1/√3 ≈ 0.577; c² − d² = 4/9 − 1/3 = 1/9, so the foci are at −1/3 ± 1/3: 0 and −2/3. r = 1/(2 + cos θ) runs from 1/3 (θ = 0, the point (1/3, 0)) to 1 (θ = π, the point (−1, 0)), matching α ± c. The eight spokes: 1/3, 0.369, 1/2, 0.773, 1, 0.773, 1/2, 0.369 at θ = 0°, 45°, …, 315°.
4. **Problem 4:** ρ < 1 is the open ball. φ = 2π/3 = 120° from +z: since cos φ = −1/2 < 0, z < 0 there: a cone opening downward. 0 < θ < π: y = ρ sin φ sin θ > 0 off the z-axis: the half-space y > 0. ρ > 1 and φ > π/2: z = ρ cos φ < 0 and outside the unit ball.
5. **Problem 5:** P₁ · P₂ = sin φ₁ sin φ₂ (cos θ₁ cos θ₂ + sin θ₁ sin θ₂) + cos φ₁ cos φ₂ = sin φ₁ sin φ₂ cos(θ₂ − θ₁) + cos(φ₂ − φ₁) − sin φ₁ sin φ₂, the formula. Checked against the direct dot product on 1,000 random angle pairs (error < 10⁻¹²). Example pins φ₁ = 40°, θ₁ = 20°, φ₂ = 75°, θ₂ = 80°: both sides ≈ 0.5087; after the slide θ₂ = 20°, both give cos 35° ≈ 0.8192 (not shown as numbers).
6. **Problem 6:** s₁ = e^(−ρ) ≤ 1 with equality only at ρ = 0. e^(−ρ) = c ⇔ ρ = ln(1/c): c = 0.3 ↦ 1.204 (shown ≈ 1.20), c = 0.1 ↦ 2.303 (shown ≈ 2.30). s₂ = (1 − ρ)ρe^(−ρ) is 0 at ρ = 0 and ρ = 1, positive between (largest ≈ 0.161 at ρ ≈ 0.38), negative after (lowest ≈ −0.309 at ρ ≈ 2.62); axes from −0.4 to 1.2 hold it. d₃ on the z-axis (φ = 0): 2ρ²e^(−ρ), largest 8e⁻² ≈ 1.083 at ρ = 2 (shown ≈ 1.08). All three → 0 as ρ → ∞. 3 cos² φ − 1 > 0 ⇔ |cos φ| > 1/√3 ⇔ φ < arccos(1/√3) ≈ 54.736° or φ > 125.264° (shown ≈ 54.7° and ≈ 125.3°; the voice says "about fifty-five"). In the slice y = 0, ρ²(3 cos² φ − 1) = 3z² − (x² + z²) = 2z² − x², so d₃ = (2z² − x²)e^(−√(x² + z²)); its zero lines z = ±x/√2 make the angle arctan √2 ≈ 54.7° with the z-axis. Its largest value ≈ 1.083 (on the z-axis at ρ = 2), its lowest −4e⁻² ≈ −0.541 (on the equator at ρ = 2), so the levels 0.1, 0.4, 0.8 and −0.1, −0.3, −0.5 all exist. The outermost contour (c = 0.1) reaches ρ ≈ 6.84 on the z-axis, inside the ±7.5 slice. Rendered in a test (Appendix C).
7. **Complex toolkit:** (1 + i)(1 + 2i): xu − yv = 1 − 2 = −1, yu + xv = 1 + 2 = 3, so −1 + 3i. |1 + i| = √2, |1 + 2i| = √5, |−1 + 3i| = √10 = √2 · √5. Angles 45° and arctan 2 ≈ 63.43°, sum ≈ 108.43° = the angle of −1 + 3i (shown ≈ 63.4°, ≈ 108.4°). Triangle: z + w = 2 + 3i, |z + w| = √13 ≈ 3.606 ≤ √2 + √5 ≈ 3.650.
8. **Cube root:** 8^(1/3) = 2; 120°/3 = 40°; (2∠40°)³ = 8∠120° = −4 + 4√3 i ≈ −4 + 6.928i (checked numerically). Arcs: 1³ = 1, 1.5³ = 3.375, 2³ = 8; rays 0°, 10°, …, 40° ↦ 0°, 30°, …, 120°.
9. **Growth:** for |z| > 1 and j ≤ n − 1, |z|ʲ ≤ |z|ⁿ⁻¹, so |pⱼzʲ| ≤ |pⱼ||z|ⁿ⁻¹. Then |p(z)| ≥ |pₙ||z|ⁿ − P|z|ⁿ⁻¹ = |z|ⁿ⁻¹(|pₙ||z| − P) → ∞. Example p = z² + 1: n = 2, pₙ = 1, P = |p₁| + |p₀| = 0 + 1 = 1: |p(z)| ≥ |z|(|z| − 1). On |z| = 2, |z² + 1| runs from 3 (at z = ±2i) to 5 (at z = ±2), checked on 3,601 points; the bound gives ≥ 2 there. The landscape also touches 0 at ±i, the roots; nothing is said about them.
10. **Lowest point and push:** with h chosen so that hᵏ = −p(a)/c, c(εh)ᵏ = −p(a)εᵏ, so p(a + εh) = p(a)(1 − εᵏ) + (terms in εʲ, j > k); for 0 < ε < 1, |p(a)(1 − εᵏ)| = m(1 − εᵏ), and the higher terms are o(εᵏ), so |p(a + εh)| < m for small ε. The S10-4 disk and the S10-5 bowl are *illustration* (a polynomial with m > 0 cannot exist, which is the point).

**Drawn here, not in the source, and labelled on screen:** the point r = 2, θ = 50° and the rectangle 1 ≤ r ≤ 2, π/6 ≤ θ ≤ π/3 (S1-1, *for example*); the lines r = 1.5 and θ = π/4 (S2-2); the circles and rays of S3-2; a = 2, b = 1 and its eight dots (S4-1 to S4-3; the source asks only in general); the sun and planet marks (S4-3, *illustration*); the spherical point ρ = 2, φ = 50°, θ = 35° (S5-1); the pins of S7-1 (*for example*); c = 0.3 and c = 0.1 (S8-2); the contour levels (S8-3, which show the source's (d)–(e) as level curves); z = 1 + i, w = 1 + 2i (S9-1); the closed disk with a lowest point (S9-1, *illustration*); k = 3, w = 8∠120° (S10-2); p = z² + 1 (S10-3); the fenced disk (S10-4, *illustration*) and the supposed bowl (S10-5, *illustration*, *not to scale*). The seven tiles, the stepping stones and the ring's quarters are presentation, not data.

## Appendix B: Pronunciation (as recorded)

A record of what the voice already says, not a to-do. From `narration/main/F*.txt`; the spoken forms are the written ones below.

| On screen | Recorded as |
|---|---|
| r cos θ, r sin θ | "r cos theta", "r sin theta" |
| √(x² + y²) | "root x squared plus y squared" |
| ρ, φ, θ, ε | "rho", "phi", "theta", "epsilon" |
| π, π/2, 2π/3 | "pi", "pi over two", "two pi over three" |
| 120°, ≈ 54.7° | "a hundred and twenty degrees", "about fifty-five degrees" |
| r = 1/(a + b cos θ) | "r equals one over a plus b cos theta" |
| (a² − b²)x² | "a squared minus b squared, times x squared" |
| −b/(a² − b²), 1/√(a² − b²) | "minus b over a squared minus b squared", "one over its square root" |
| −1/3 | "minus one third" |
| φ₁, θ₂, cos(φ₂ − φ₁) | "phi one", "theta two", "cos of phi two minus phi one" |
| e^(−ρ), ln(1/c) | "e to the minus rho", "the log of one over c" |
| s₁, s₂, d₃ | "s two", "d three" (the first is "the first") |
| x + iy | "x plus i y" |
| k-th root | "k-th root" |
| P\|z\|ⁿ⁻¹, \|z\|ⁿ⁻¹ | "P times z to the n minus one", "the n minus first" |
| hᵏ = −p(a)/c | "c times h to the k is exactly minus p of a" |
| p(a)(1 − εᵏ) | "p of a times one minus epsilon to the k" |
| (a), (b), (d), (g) | "part a", "For b", "d", "g" |

Audio tags: `[warm]` at the start of F01, reset by `[clear, steady voice]` at its s1; `[warm]` at F24's s1. No `[whispers]`.

## Appendix C: Build plan for Manim CE

A Manim project in `products/pause-and-map/part3/manim/`, using the recorded audio. **No TTS is run.** It reuses the *Arrows and Angles* kit and tools (`products/arrows-and-angles/manim/`), copied and adapted; nothing new is invented for the pipeline.

```
manim/
  kit.py             palette, fonts, chrome, ring, template, toolkit card, Coordinate Map, tiles, stones, timing
  timing.json        built from deck/audio/FNN.js
  audio/F01.mp3 … F24.mp3     copied unchanged from deck/audio/
  sfx/               tick, chime, pop, blip, whoosh, snip, shimmer (from deck/sfx/)
  fonts/             Figtree, JetBrains Mono, Noto Sans TTFs (+ OFL.txt), copied from arrows-and-angles/manim/fonts
  scenes/f01.py … f24.py      one Scene class per frame: F01 … F24
  tools/render.sh, stills.py, concat.py, meta.py, timing.mjs
  out/pause-and-map-part3.mp4, chapters.txt, pause-and-map-part3.srt, thumbnail.png
```

1. **Copy as is:** `tools/render.sh` (sets the TinyTeX PATH, `preview` = 960×540 @ 15 fps, `full` = 1920×1080 @ 30 fps), `fonts/`, and the ffmpeg location used by `concat.py`/`stills.py`/`meta.py` (the bundled binary at `products/sketches-are-cheap/video/node_modules/@remotion/compositor-darwin-arm64/ffmpeg`, with `DYLD_LIBRARY_PATH` set to that folder).
2. **Copy and change:**
   - `tools/timing.mjs`: loop to 24 frames, not 30.
   - `tools/stills.py`, `tools/concat.py`, `tools/meta.py`: `SECTIONS` becomes the 12 sections below, `FIDS` F01–F24, `SLUG = "pause-and-map-part3"`; the remake deck goes to `part3/remake/deck`, the storyboard page to `part3/storyboard/manim/`.
   - `kit.py`: `SECTIONS = [("Intro", 1), ("Toolkit · polar coordinates", 1), ("Problem 1 of 7 · The upper half-plane, unrolled", 2), ("Problem 2 of 7 · A disk and a quadrant in polar", 2), ("Problem 3 of 7 · An ellipse in disguise", 3), ("Toolkit · cylindrical and spherical", 1), ("Problem 4 of 7 · Match the formulas to the shapes", 2), ("Problem 5 of 7 · The dot product on a sphere", 2), ("Problem 6 of 7 · Shapes of orbitals", 3), ("Toolkit · complex numbers as points", 1), ("Problem 7 of 7 · Every polynomial has a root", 5), ("Outro", 1)]`. The progress bar's segment width is computed from `len(SECTIONS)` and the frame count (24 segments, 12 groups) instead of the hard-coded 30 and 10.
   - **Keep** from the kit: the palette, `T`/`N`/`X`/`note`/`mixed`, `check`/`cross`, `card`, `boxed`, `bg_rect`, `plane`, `vec`/`pvec`/`dot`, the `Kit` mixin (`at`, `room`, `fit`, `play`, `sfx`, `ring`, `countdown`, `finish`) and `Base`, `Base3D`.
   - **Drop:** `Cells`, `named`, `Machine`, `Pair4`, `protractor`, `BaseLT`.
   - **Add:** `ring_demo(center, radius, run_time=1.6)` (the quick count of S0-1 and S11-1: the same arc and digit, no sfx, not a gap); `QCard` (the question card, with `to_strip()` for work slides); `Working` (a left column with `line(tex)` and `reason(text)`, dimming older lines past six); `answer_box(mob)` (green) and `banner(text)`; `ToolkitCard(title, rows)` with `dock()` (scale 0.38 to the bottom-right corner) and `glow(i)` (the row's amber glow); `CoordMap()` (r–θ panel, lilac arrow, x–y panel, with `rt(r, θ)` and `xy(x, y)` converters and helpers for rectangles, strips, rays and circles); `Tiles7()` (the seven tiles on a circle); `Stones()` (seven stones as an arc and as a small row, with `fill(letter)` and `glow(letter)`).
   - **Ring:** unchanged at top-right (`SAFE_X − 0.5, 3.12`); the dock is hidden on question slides so the corner stays clear.
3. **Scene bases:** `Base` for 2-D slides; `Base3D` (chrome, text, card, dock, stones fixed in frame with `add_fixed_in_frame_mobjects`; camera `phi = 70°, theta = −50°`) for F10, F12, F13, F14 and F21. Only F21 moves the camera.
4. **Timing:** as in the model: `self.add_sound(audio)` at t = 0, `self.at(key)` before each `play` (a cue such as `'s2'`, or a recorded word time such as `'10.56s'`, matched within 0.35 s), each `run_time` cut to end before the next key (`fit`), `self.countdown()` for the gap, and `self.finish()` waiting to `duration + 0.3`. Stills are extracted from preview renders at each cue + 0.5 s and mid-gap by `stills.py`.
5. **Showpieces, and what was tested** (tiny `-ql -s` renders in the scratchpad):
   - **S2-2 (F04):** `ValueTracker` θ; `always_redraw` ray, level line, `Sector` (radius past the panel, angle `min(θ, π)`, clipped to the panel) and band `Rectangle` (height `min(θ, π)`); colour switches to red dashed for θ > π. Not tested (the model's F16 proved the pattern).
   - **S4-3 (F09):** an arm `Line` driven by `UpdateFromAlphaFunc` (θ = 2πα, length 1/(2 + cos θ) in plane units), a `TracedPath(arm.get_end, stroke_color=AMBER)`, run 1.9 s; the dashed `Ellipse(width=2·2/3, height=2/√3)` centred at (−1/3, 0) under it. Not tested.
   - **S8-3 (F17):** six `ImplicitFunction`s of `(2z² − x²)·exp(−√(x² + z²)) − c` on x, z ∈ [−7.5, 7.5], `min_depth=6`, `max_quads=4000`, scaled into the slice axes. **Tested:** all six contours render cleanly in under 2 s at low quality: two nested amber lobe sets on the z-axis, two blue lobe sets on the x-axis, all clear of the dashed cone lines.
   - **S10-2 (F20):** the wedge as `ParametricFunction` arcs and rays with `insert_n_curves(40)`, pushed by `ApplyPointwiseFunction(lambda p: plane.n2p(plane.p2n(p)**3), wedge)` with the z arrow alongside (or rebuilt from its tip, so the tip stays a tip). **Tested:** on a `ComplexPlane` with unit 0.32, the 40° wedge fanned exactly to 120° and radius 8, its edge meeting the arrow w.
   - **S10-3 (F21):** `Surface(lambda u, v: axes.c2p(u cos v, u sin v, 0.5·|(u e^{iv})² + 1|), u_range=[0, 2], v_range=[0, 2π], resolution=(16, 48))`, amber wireframe (fill opacity ≈ 0.1); `begin_ambient_camera_rotation(rate=0.25)` at 18.72 s, `stop_ambient_camera_rotation()` at 22.6 s. Not tested here (the report rendered a `Surface` with a moving camera). Cairo's 3-D depth sorting is approximate (report §4.3): keep the rim circle and floor circle drawn after the surface.
   - **Also tested and dropped:** a `ZoomedScene` inset on S10-5. It works (the inset needs thinner strokes, since stroke widths are magnified), but zoom is already used three times in the series, so S10-5 is plain.
   - **These parameters are unchecked at full size;** each showpiece is tested on a 1920×1080 still before its scene is built.
6. **Render.** `tools/render.sh full F01 … F24`, one MP4 per frame with its audio on the timeline.
7. **Assembly.** `tools/concat.py` joins the 24 MP4s into `out/pause-and-map-part3.mp4`. Each scene ends at its audio + 0.3 s, which gives the ~0.6 s gaps; no transitions. Expected length about 9:43. `tools/meta.py` writes `out/chapters.txt` (one line per section), `out/pause-and-map-part3.srt` (from `timing.json`'s words), the thumbnail and the local player deck.
8. **Order.** Stills first (preview quality) at every cue and quoted word for layout; full size for the five showpieces. Review them against this outline and the restraint rules: one moving idea, nothing moving in silence or during a gap, the top-right clear under the ring, real subscripts, 1/2 not ½, ⇒ not ⟹. Then render all 24, then assemble.
9. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Same frames, new pictures.** Every slide keeps its recorded frame; the screen is redrawn in Manim, one device per slide (Appendix F).
- **The docked toolkit card moves from the top-right to the bottom-right**, and is hidden on question slides, so the ring's corner is always clear.
- **The four-step strip becomes the ring's four quarters** (S0-1), and the outro's row of ticks becomes the seven tiles filled on their circle (S11-1), a callback to the intro.
- **S4-1 shows eight dots, not the curve.** The old card drew the curve for a = 2, b = 1; here only the dots are given, and the curve is traced in S4-3 (the showpiece), where it lands on the Cartesian ellipse.
- **S6-2 uses one 3-D view, shape by shape,** instead of a 2 × 2 grid of small sketches: a single camera shows a cone being swept and a door swinging better than four thumbnails.
- **S8-3 shows d₃'s level curves in a slice** (the contour family), not only tinted regions: the lobes make "positive inside the cone, negative outside" visible, and they are labelled as a slice.
- **S10-4 and S10-5 are illustrations.** A polynomial with a positive minimum cannot exist, so the fenced disk and the supposed bowl are drawn schematically and labelled; S10-3's landscape uses a real polynomial, z² + 1.
- **No end hold.** The old deck held the title ~1.5 s at the end; here the last scene ends at its audio + 0.3 s, like every other.
- **No stamps.** Answers land in green boxes with a small ✓; the contradiction is a small red ✗.
- **Recorded lines that break a rule, or are loose, left as recorded:**
  - **F01:** "Seven problems on polar, cylindrical and spherical coordinates": no problem here uses cylindrical coordinates (they appear on the toolkit card only), and the last problem is about complex numbers, which the same sentence goes on to say.
  - **F21:** "every lower power of z is at most the n minus first" and "P times z to the n minus one" mean sizes, |z|ʲ ≤ |z|ⁿ⁻¹ and P|z|ⁿ⁻¹. The screen writes the absolute values.
  - **F17:** "within about fifty-five degrees" is 54.7°; the screen shows ≈ 54.7°.
  - **F10:** "theta, the polar angle": the source defines θ by the half-plane through the z-axis and the point, measured from the x–z plane; the same angle. Left as recorded.
  - **F19:** "try the growth step, d, or the push in g" names the card's step letters; they are on screen.
  - No recorded line mentions the book, a chapter, a part, another video, a person, or a numbered result.
- **Build notes:** none yet; to be added after the Manim storyboard, as in the model.
- **Build notes (Manim storyboard, 2026-12-10).** Where the Manim scenes in `manim/scenes/` differ from the slides above:
  - **All frames:** the dock is a compact card of short one-line rows (title plus four rows), built at its own size, not the full card scaled by 0.38. The toolkit cards build row by row with no small sketch per row; the sketch for each card sits beside it instead. φ is always set in `MathTex` (the prose font draws it as ϕ). Takeaway banners stop short of the dock: right edge at x = 2.7 beside the polar and complex docks, and x = 2.05 beside the wider spherical dock.
  - **F02:** the card's arm turns by `Rotate`, with the ray following it by an updater.
  - **F04:** a line `0 < \theta < \pi` sets under the band before the runoff arrow, and the runoff arrow sits at θ ≈ 1.12π, clear of the map arrow.
  - **F06:** the closing picture is a small thumbnail of answer (a), not a redrawn map.
  - **F09:** the divide step drops a copy of the right side, which morphs into the final line. The squaring is shown as `\big(\dots\big)^2` on each side, not as marks. The 2/3 brace spans the left half-width, the 1/√3 brace sits on the left, and the focus label sits under the origin. The answer rows and the a = 2, b = 1 numbers are lifted clear of the banner.
  - **F12:** the shapes column reads *a half-space, minus the unit ball* for (d). The half-space is swept as a half-cylinder door. The bowl is drawn as its equator plus its lower silhouette, and the floor box is trimmed to stay clear of the dock.
  - **F13 / F14:** the sphere figure is turned −100° about its z-axis so both pins face the camera. The pin labels have an opaque backing so the wireframe doesn't run through them. In F14 the morphs into the result use copies registered as fixed in frame. F14's banner sits on two lines. **F14, s5:** the answer box keeps the full identity: the factor `(1 - \cos(\theta_2-\theta_1))` turns teal instead of reading 0 and fading, and a teal note *θ₂ = θ₁: that factor is 0* sits beside the final `\cos(\varphi_2-\varphi_1)` line. The labels *P₁* and *φ₂ − φ₁* move off the meridian onto opaque backings.
  - **F15:** no leaders. Each function keeps a colour (s₁ amber, s₂ teal, d₃ lilac, underlined in it), and each question carries coloured chips for the functions it asks about, in three columns at the card's right, so nothing crosses the text.
  - **F16:** the plot axes carry y ticks; the slice of d₃ uses its own scale.
  - **F17:** the slice panel spans ±7.5 at side 3.6, and its label *slice through the z-axis* sits above the panel at the right. The strip is shortened to *Problem 6: where is d₃ positive, and where negative?* The *≈ 54.7°* and *equator* labels sit on opaque backings above the contours. The dim *for ρ > 0* note is enlarged.
  - **F18:** row wording is shortened (*multiplying: lengths multiply, angles add*). The product's label is split: *−1 + 3i* over its tip, *≈ 108.4°* beside the angle. *Im* sits right of its axis. The Extreme Value disk sits at the top right.
  - **F19:** the seven stones sit in a smile-shaped arc under the card.
  - **F20:** the plane runs from −4.5 to 8.5 across and −2 to 8.5 up at unit 0.3, so the fanned wedge (radius 8, 0° to 120°) stays in frame. The two *products and sums* tags are one tag under both entries. *40° + 40° + 40° = 120°* sits left of the origin, and *w* sits left of its tip, clear of the fanned arc.
  - **F21:** the camera's frame centre moves with the turn, so the landscape spins in place about its own vertical axis instead of orbiting the world origin (which would swing it into the dock). The surface is drawn at unit 0.78, and the captions sit above it at the right, under the strip.
  - **F22:** the far region is shaded as the panel minus a disk (a boolean `Difference` redrawn each frame), the disk shrinking to radius R so the shade closes in from the edge. The panel is smaller and higher, clear of the dock.
  - **F23:** *p has a root* sits beside the last inequality, and the stones fade as the banner comes in. The red ✗ and *below m* sit beside the dropped point.
  - **F24:** tile 3 carries its *for example* note as it lifts. Tile 5 reads `\cos(\varphi_2-\varphi_1)` over `-\ \dots` on two lines so it fits inside the tile. The title sits just under the ring.
  - **Small notes:** the dim maths notes in F14, F16, F20, F21 (*for example: |z² + 1| ≥ …*) and F23 are set a size larger than first built. The toolkit scenes (F02, F10, F18) keep their dock shrink on the closing "keep these in the corner" / "Into the corner" line; the empty stage before the end lasts 0.6–0.8 s.

## Appendix E: Coverage

| Frame | Slide | Old beat | Source | Book pp. | PDF pp. |
|---|---|---|---|---|---|
| F01 | S0.1 How this works | 3.S0 | (intro) | — | — |
| F02 | S1.1 Toolkit: polar coordinates | 3.G | §2.3, polar coordinates and the polar map | 94–95 | 103–104 |
| F03 | S2.1 Q: the upper half-plane, unrolled | 3.P1.Q | 2.45 (+ Fig. 2.24 redrawn) | 99, 95 | 108, 104 |
| F04 | S2.2 W: a strip of height π | 3.P1.W, 3.P1.T | 2.45 | 99 | 108 |
| F05 | S3.1 Q: a disk and a quadrant | 3.P2.Q | 2.47 | 99 | 108 |
| F06 | S3.2 W: two rectangles | 3.P2.W, 3.P2.T | 2.47 | 99 | 108 |
| F07 | S4.1 Q: an ellipse in disguise | 3.P3.Q | 2.49 | 99 | 108 |
| F08 | S4.2 W1: (a) into x and y | 3.P3.W1 | 2.49 (a) | 99 | 108 |
| F09 | S4.3 W2: (b) complete the square | 3.P3.W2, 3.P3.T | 2.49 (b) | 99 | 108 |
| F10 | S5.1 Toolkit: cylindrical and spherical | 3.H | §2.3, cylindrical and spherical coordinates | 95–98 | 104–107 |
| F11 | S6.1 Q: match the formulas to the shapes | 3.P4.Q | 2.51 | 99–100 | 108–109 |
| F12 | S6.2 W: four matches | 3.P4.W, 3.P4.T | 2.51 | 99–100 | 108–109 |
| F13 | S7.1 Q: the dot product on a sphere | 3.P5.Q | 2.57 | 102 | 111 |
| F14 | S7.2 W: two identities | 3.P5.W, 3.P5.T | 2.57 | 102 | 111 |
| F15 | S8.1 Q: shapes of orbitals | 3.P6.Q | 2.53 | 100 | 109 |
| F16 | S8.2 W1: (a)–(c) the size | 3.P6.W1 | 2.53 (a)–(c) | 100 | 109 |
| F17 | S8.3 W2: (d)–(e) the shape | 3.P6.W2, 3.P6.T | 2.53 (d)–(e) | 100 | 109 |
| F18 | S9.1 Toolkit: complex numbers as points | 3.I | 2.55 preamble and (b); Extreme Value Theorem (§2.2) | 100–101, 89 | 109–110, 98 |
| F19 | S10.1 Q: every polynomial has a root | 3.P7.Q | 2.55 | 100–102 | 109–111 |
| F20 | S10.2 W1: (a)–(c) the tools | 3.P7.W1 | 2.55 (a)–(c) | 101 | 110 |
| F21 | S10.3 W2: (d) growth far out | 3.P7.W2 | 2.55 (d) | 101 | 110 |
| F22 | S10.4 W3: (e) a lowest point | 3.P7.W3 | 2.55 (e) | 101 | 110 |
| F23 | S10.5 W4: (f)–(g) push down | 3.P7.W4, 3.P7.T | 2.55 (f)–(g) | 101–102 | 110–111 |
| F24 | S11.1 Seven answers | 3.S1 | (summary) | — | — |

Not covered, as in the old deck: the even problems of §2.3 (2.46, 2.48, 2.50, 2.52, 2.54, 2.56), and the source's derivative form of step (f) (shown as the substitution instead, Appendix A).

## Appendix F: Device ledger

One line per slide: its main device, and its showpiece if any. The recurring elements (chrome, countdown ring, question-and-answer template, toolkit card, Coordinate Map) are not counted as devices; named callbacks are marked.

| Slide | Main device | Showpiece |
|---|---|---|
| S0-1 | seven tiles on a circle; the four steps as the four quarters of the ring, with a quick demo count | — |
| S1-1 | the point that runs round when r is held and runs out when θ is held; the Coordinate Map's debut | — |
| S2-1 | the picture given, its preimage a blank; the open half-plane with a dashed edge; countdown ring (recurring) | — |
| S2-2 | one angle sweeping a ray and climbing a line at once; only sin θ > 0 paints | `ValueTracker` + `always_redraw` |
| S3-1 | the edges a set leaves out, drawn as dashes chasing round; countdown ring (recurring) | — |
| S3-2 | circles unbending into vertical bars; rays lying down as horizontal lines | — |
| S4-1 | spokes measured off the formula, leaving eight dots (born here); countdown ring (recurring) | — |
| S4-2 | the denominator climbing up, r walking into both terms, one dot giving r and x away; the eight dots (callback) | — |
| S4-3 | terms crossing the = sign; an arm from the focus tracing the polar curve onto the Cartesian ellipse | `TracedPath` |
| S5-1 | a rod that grows, tilts and swings to reach P; three coordinate surfaces through it | — |
| S6-1 | two columns dealt in, with empty sockets between them; countdown ring (recurring) | — |
| S6-2 | one 3-D view carved four ways: a cone swept by a turning line, a half-space swept by a swinging door, a half-ball scooped out | — |
| S7-1 | two pins on a sphere; the formula assembled in its three spoken pieces; countdown ring (recurring) | — |
| S7-2 | a shared factor pulled out front, a pair folded into one cosine, a trade-in; P₂ sliding along its parallel onto P₁'s meridian (pins: callback) | — |
| S8-1 | questions pinned by leaders to the functions they ask about; countdown ring (recurring) | — |
| S8-2 | a level line on the graph and the sphere it cuts out, in a slice, growing as the level drops | — |
| S8-3 | d₃'s contour lobes in a slice, inside and outside the double cone | `ImplicitFunction` |
| S9-1 | multiplying by z as a stretch and a turn, landing on the rule's own answer | — |
| S10-1 | the plan as seven stepping stones (born here); countdown ring (recurring) | — |
| S10-2 | a wedge fanned open by z ↦ z³ to make a cube root; stones and the multiplication rule (callbacks) | the complex map z ↦ z³ |
| S10-3 | the landscape of \|z² + 1\| turning, rising at its rim | `Surface` + ambient camera rotation |
| S10-4 | fencing in the search: the far region shaded off, the closed disk, the lowest point dropped in | — |
| S10-5 | one small step from a, the value landing under the floor m; the landscape as a slice (callback) | — |
| S11-1 | the seven tiles filled with their answers, the quick count (callbacks); the title under the ring | — |
