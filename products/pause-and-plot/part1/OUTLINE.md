# Pause and Plot: In the Plane
### Sixteen worked problems on vectors in the plane: pairs of numbers, combinations, linear functions, length and the dot product
*A remake outline for part 1 of a worked-problems series on Peter D. Lax & Maria Shea Terrell, Multivariable Calculus with Applications (Springer UTM, 2017; `material/Mult-calc-w-apps.pdf`), Chapter 1: the odd problems of the first two problem sets, 1.1, 1.3, …, 1.19 (two-dimensional vectors) and 1.21, 1.23, …, 1.31 (norm and dot product). Book pp. 6–9 and 13–15, PDF pp. 15–18 and 22–24 (PDF page = book page + 9); the answer key is on PDF p. 428. Every answer and every number on screen is checked in Appendix A. The series-level outline, `products/pause-and-plot/OUTLINE.md`, is unchanged and still covers all three parts.*

A rendered video (Manim Community Edition 0.22.1, 1920×1080, 30 fps) of 39 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 39 files `F01.mp3` … `F39.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** The screen never says "the book", "the chapter", "section", "figure", "Part 1", "Part 2", "next video", or a Theorem, Example or source problem number (1.x). Problems are numbered within this video only (*Problem 7 of 16*), as the voice numbers them. The voice is fixed and says none of the forbidden words either. Named results would be fine, but none is needed: "the identity" for the length of a difference is written out wherever it is used.
- **No people.** The recorded voice names nobody, and the screen names nobody.
- **Every number is exact** and checked by hand or by a short Python computation (Appendix A). Numbers rounded for display carry ≈. Pictures that are not in the source carry a small *for example*, *illustration* or *redrawn* label.
- **The voiceover is fixed.** Same 39 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (*s2 (7.36 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "parallelogram," (12.64 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after the audio, then a 0.3 s hold; no end holds).
- **Sixteen pause beats,** one per problem, on every question slide (S2.1, S3.1, S4.1, S5.1, S6.1, S7.1, S8.1, S9.1, S10.1, S11.1, S13.1, S14.1, S15.1, S16.1, S17.1, S18.1), found by the `<gap 4>` at the end of each question's recorded voiceover. Each has the 4-second countdown ring top-right, with a tick each second and a chime when it empties. During the gap only the ring moves: the question stays still on screen, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-2 · …*). The rules:
  - Each one **solves the problem visibly**: the method made visible, not a slideshow of equations. An address walked out on a grid, a walker's net trip shrinking to nothing as it comes home, two squared entries filling a gauge to the mark at 1, a right-angle mark carried into the algebra where it zeroes a term. None is decoration.
  - At most one moving idea at a time, and it moves only while the narration is on it. Nothing moves while nothing is said.
  - **No device is used twice** in this video, except the five recurring elements below and the callbacks named as callbacks: the address grid (born in S3-2, recalled in S3-3 and S17-3), the 120° turn (born in S10-2, recalled in S10-3), and the sixteen tiles (born in S0-1, recalled in S19-1). With sixteen problems, **no two problems share a main device** (Appendix F).
  - **Nothing repeats another video's signature device.** Not from *Arrows and Angles* (no plane folded onto a red line: problem 8's dependence is shown in the plane of its addresses instead; no copy of U carried to V's tip; no surveyor's chain; no cells fusing into a dot product; no two pulses racing), and not from `REMOTION_GUIDE.md` §11 (no conveyor, no glow on outliers, no line-to-curve morph, no staircase, no stamp). "Stamp green / red" is never a slide's main idea: the green answer box is the frame template's, and verdicts are small ✓ and ✗ marks.
- **Showpiece moves** (the Manim stand-in for the Remotion "heavy effects"): exactly five, each used once, for one meaning, on the slide where it means most. Chosen against the shared calculus ledger, so that none does the same thing for the same meaning as another video's:
  - **`ApplyMatrix`** (S3-2): the matrix with columns U and V carries a square (a, b) address grid onto the U, V grid, a square grid turned 45°, and the address (−1, 3) lands on (2, 4).
  - **`TracedPath`** (S6-2): a walker goes round the triangle U, then V, then W, leaving a trail; its net-trip arrow stretches to U + V and shrinks to nothing as it comes home.
  - **A `ValueTracker` driving an `always_redraw` family** (S10-3): θ sweeps a full turn, three points 120° apart drive three sine bars, and the sum readout never leaves 0.00.
  - **`Homotopy`** (S11-2): the input (−0.5, 0) is scaled continuously from 1 times itself to −1 times itself, through the origin, and its output bar of 100 scales with it, through 0 to −100.
  - **`TransformMatchingTex`** (S17-2): `C · U = a‖C‖²` is solved for a, its terms gliding across the equals sign into `a = C · U / ‖C‖²`.

  Everything else is plain Manim motion: `Create`, `Write`, `FadeIn`/`FadeOut`, `.animate`, `GrowArrow`, `GrowFromEdge`, `Rotate`, `MoveAlongPath`, `ReplacementTransform`, `TransformFromCopy`, `LaggedStart`, `Indicate`, `Circumscribe`, `Swap`, and the rate functions. No other slide drives a figure from a tracker (labels and rungs that follow a moving dot use plain position updaters), no other slide moves the camera, and no other slide uses a matching transform. Showpiece parameters are unchecked at full size (Appendix C).
- **Labels:** anything drawn that is not in the source is labelled on screen (*illustration*, *for example*, *redrawn*). Appendix A lists them.
- **Maths on screen:** 1/2 or `\tfrac12`, never the ½ glyph in a mono font; ⇒ (`\Rightarrow`), never ⟹; real subscripts and superscripts (`u_1`, `x^2` in `MathTex`); norms as `\|U\|`, set by LaTeX, never a mono ‖ glyph; `\sqrt2/2` as `\tfrac{\sqrt2}{2}`.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 14:49 of recorded speech (889.3 s over 39 frames), about **15:13** with ~0.6 s per scene for tails and gaps. 20 sections, 39 slides. |
| **Assumed audience** | Someone who has just met vectors in the plane: pairs of numbers, combinations and independence, linear functions, length and the dot product. Each problem set opens with a Toolkit card that recaps every fact its problems need; nothing is taught from scratch. |
| **Thesis** | Every problem in the plane comes down to two habits. Work entry by entry: a vector equation is two number equations, and every rule for vectors is a rule for numbers. And remember what two numbers decide: two independent vectors give each point one address, two values pin down a linear function, and the dot product measures length and angle in a way that turning the axes cannot change. |
| **One-line answer** | Write it out entry by entry, and let the picture tell you why: combinations are addresses, linear functions are `px + qy = C · U`, and perpendicular means dot product 0. |

**Terminology (all already in the recorded voiceover; each gets a plain caption the first time):**
- **Vector** `U = (u₁, u₂)`, its two **entries**; **scaling** `cU` and **adding** `U + V`, entry by entry. The arrow **from P to Q** is `Q − P`.
- **Combination** `aU + bV`, **coefficients** a, b; **independent:** only `0U + 0V` gives 0; **dependent** otherwise. A combination is the point's **address** on the grid U and V lay down.
- **Linear function** ℓ from ℝ² to ℝ: `ℓ(cU) = cℓ(U)` and `ℓ(U + V) = ℓ(U) + ℓ(V)`; every one is `px + qy`.
- **Norm** `‖U‖`, the length; **unit vector**, norm 1. **Dot product** `U · V`. **Perpendicular**, or **orthogonal:** `U · V = 0`.

### Notation on screen
- **Vectors are capital letters** (U, V, W, C, D, E₁′, E₂′), numbers lower case. Components are real subscripts: `u_1`, `v_2` in `MathTex`, never `u1`.
- **Formulas:** `cU = (cu₁, cu₂)`; `U + V = (u₁ + v₁, u₂ + v₂)`; `ℓ(x, y) = px + qy`; `‖U‖ = √(u₁² + u₂²)`; `U · V = u₁v₁ + u₂v₂`; `U · U = ‖U‖²`; `‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V`; `U · V = ‖U‖ ‖V‖ cos θ`; `ℓ(U) = C · U`.
- **Working:** one line per beat, never more than ~6 lines at once; a step's reason sits in small grey text to its right; longer working scrolls up and the oldest line fades.
- **Fractions** as `\tfrac{11}{8}`, `\tfrac35`, or `/2` in mono, never ½.

### Visual language
- **Ground and type:** near-black ground `#16181d`, warm ink `#ebe7e0`, dim ink `#8b919c`, hairline `#343a46`, grid lines `#262b34`, axes `#4a505c`. Prose in **Figtree**; numbers in cells, tags and readouts in **JetBrains Mono**; maths in **`MathTex`** (LaTeX, TinyTeX). Noto Sans covers any symbol Figtree lacks (ℝ, ⟂, ≈, ′ in captions).
- **Colour code, kept from the series** (the series outline's code, as *Arrows and Angles* maps it to Manim colours):
  - **paper `#c9ced6`:** plain numbers, coordinates, axes; **slate `#9aa3b5`:** the question card, the Toolkit card, grids;
  - **blue `#6aa9ff`:** vectors, as arrows and as points;
  - **amber `#ffbf5e`:** scalars and coefficients (a, b, c, p, q, θ), and the countdown ring;
  - **teal `#5fd3e0`:** measurement: norms, dot products, angle arcs, right-angle marks, distances;
  - **lilac `#b39dff`:** linear functions (the Linear Machine) and their values;
  - **red `#ff6b6b`:** dependence (a line where a plane was expected), and failure (✗);
  - **green `#5fd99a`:** the final answer box, ✓.
  - Gold (the determinant) belongs to part 3 of the series and is not used here.
- **Layout:** the question card fills the left two-thirds on a question slide; on a work slide it shrinks to a strip along the top, the working builds on the left, the picture sits on the right, the takeaway banner rises along the bottom.

### Recurring elements
1. **The chrome:** a section pill top-left (*Problem 7 of 16 · A vector equation as a system*, or the Toolkit's or intro's name, in Figtree on a slate pill with an opaque backing) and a segmented progress bar along the bottom, one segment per scene grouped by section (39 segments in 20 groups), the current one lit. Both static within a scene.
2. **The countdown ring:** amber, 4 s, top-right, a tick per second and a chime when it empties. On the sixteen question slides only (and a 1-second demo in S0-1, inside the strip, not in the corner).
3. **The frame template:** the slate **question card** (it slides in from the left on a question slide; on that problem's first work slide it shrinks to a **strip** along the top and stays for the problem), the **green answer box** (a problem with parts labels each answer (a), (b), …), and the **takeaway banner** (one sentence along the bottom, set on the last work slide's last cue and held to the end).
4. **The Toolkit card and its dock:** a slate card built row by row (S1.1: four rows; S12.1: six rows). At the end it shrinks into a **dock** in the top-right corner, its rows reduced to one-word labels. On every work slide the row that slide uses glows amber on its first step (named in the slide's first bullet). **The dock is never shown on a question slide,** so the ring has the corner to itself.
5. **The Linear Machine:** a lilac rounded box, input slot at the left, output chute at the right, its rule written on its side. Problems 3, 6, 10 and 13 (S4, S7, S11, S15); in each, its main device is different (Appendix F).

### The problems (all answers checked, Appendix A)

| # | Source | Set | Short title | Frames |
|---|---|---|---|---|
| 1 | 1.1 | A | Measure c | F03–F04 |
| 2 | 1.3 | A | A tilted pair | F05–F07 |
| 3 | 1.5 | A | A linear function from two values | F08–F09 |
| 4 | 1.7 | A | Why it's a parallelogram | F10–F11 |
| 5 | 1.9 | A | A triangle of arrows | F12–F13 |
| 6 | 1.11 | A | Is u₁ − 8u₂ linear? | F14–F15 |
| 7 | 1.13 | A | A vector equation as a system | F16–F17 |
| 8 | 1.15 | A | Two addresses for one point | F18–F19 |
| 9 | 1.17 | A | Three points on a circle | F20–F22 |
| 10 | 1.19 | A | One value, one sign | F23–F24 |
| 11 | 1.21 | B | The dot product's two rules | F26–F27 |
| 12 | 1.23 | B | Which are unit vectors? | F28–F29 |
| 13 | 1.25 | B | Find the vector C | F30–F31 |
| 14 | 1.27 | B | The square of a sum | F32–F33 |
| 15 | 1.29 | B | Coefficients by dot product | F34–F36 |
| 16 | 1.31 | B | Turn the axes | F37–F38 |

Set A is "Vectors in the plane" (Toolkit S1.1), set B "Length and the dot product" (Toolkit S12.1). The source numbers and set letters are production notes; on screen there is only *Problem k of 16*.

**Pictures drawn for the problems** (*for example*, Appendix A): the 0, U, cU line at the source picture's exact proportions (P1); U = (3, 1), V = (1, 2) for the parallelogram (P4) and for the diagonals (P14); the triangle U = (4, 0), V = (0.8, 2.4), W = (−4.8, −2.4) (P5, redrawn with the source's directions); U, V, W at 30°, 150°, 270° (P9a), θ = 20° and n = 5 (P9b, c); θ = 40° for (b)'s gauge (P12); the sample point (3, 1) (P2c).

### Pause beats (4 s countdown ring each)
1. **S2.1, Measure c.** −U, 0, U and cU (c > 0) on one line; estimate c with a ruler. *(Take 0 to U as the unit and step it out: cU sits halfway between 3 and 4, so **c ≈ 3.5**.)*
2. **S3.1, A tilted pair.** U = (1, −1), V = (1, 1). (a) All a, b with aU + bV = 0; independent? (b) (2, 4) as a combination. (c) Any (x, y). *(aU + bV = (a + b, −a + b). (a) Adding a + b = 0 and −a + b = 0 gives b = 0, then a = 0: **independent**. (b) Adding gives 2b = 6: b = 3, a = −1, **(2, 4) = −U + 3V**. (c) b = (x + y)/2, a = (x − y)/2: **(x, y) = 1/2 (x − y)U + 1/2 (x + y)V**.)*
3. **S4.1, A linear function from two values.** ℓ linear, ℓ(1, 2) = 3, ℓ(2, 3) = 5. *(ℓ = px + qy: p + 2q = 3, 2p + 3q = 5. Twice the first minus the second: q = 1, then p = 1: **ℓ(x, y) = x + y**.)*
4. **S5.1, Why it's a parallelogram.** 0, U, V not on one line; show 0, U, U + V, V is a parallelogram. *(The line through 0 and U is all cU; the line through V and U + V is all V + dU: same direction. If they met, cU = V + dU, so V = (c − d)U would lie on U's line, which it doesn't. So they are **parallel**; swap U and V for the other pair.)*
5. **S6.1, A triangle of arrows.** U, V, W tip to tail round a triangle. *(U then V goes from the start to the far corner: U + V. W is the same trip backwards: **W = −(U + V)**, so **U + V + W = 0**.)*
6. **S7.1, Is u₁ − 8u₂ linear?** *(ℓ(cU) = cu₁ − 8cu₂ = c(u₁ − 8u₂) = cℓ(U) ✓; ℓ(U + V) = (u₁ + v₁) − 8(u₂ + v₂) = (u₁ − 8u₂) + (v₁ − 8v₂) = ℓ(U) + ℓ(V) ✓: **linear**.)*
7. **S8.1, A vector equation as a system.** (4, 5) = a(1, 3) + b(3, 1). *(The right side is (a + 3b, 3a + b): **a + 3b = 4, 3a + b = 5**. Solving gives a = 11/8, b = 7/8.)*
8. **S9.1, Two addresses for one point.** U = (1, 2), V = (2, 4); two ways to write (4, 8); independent? *(**(4, 8) = 4U = 2V**, and more, like −3U + 7/2 V. Subtracting: 4U − 2V = 0, not all zeros: **dependent**.)*
9. **S10.1, Three points on a circle.** U, V, W split the unit circle into three equal arcs. (a) A 120° turn carries U + V + W to itself, so it is 0. (b) The sine sum. (c) The cosine sum for every n ≥ 2. *(A turn respects adding and just permutes the points, so it fixes the sum; only the origin is fixed, so **U + V + W = 0**. Second entries give **sin θ + sin(θ + 2π/3) + sin(θ + 4π/3) = 0**; n evenly spaced points, turned by 2π/n, give **cos(θ + 2π/n) + … + cos(θ + 2nπ/n) = 0**.)*
10. **S11.1, One value, one sign.** f linear, f(−0.5, 0) = 100; f(0.5, 0)? *((0.5, 0) = −1 · (−0.5, 0), so **f(0.5, 0) = −100**.)*
11. **S13.1, The dot product's two rules.** *((a) U · (V + W) = u₁(v₁ + w₁) + u₂(v₂ + w₂) = (u₁v₁ + u₂v₂) + (u₁w₁ + u₂w₂) = U · V + U · W ✓. (b) u₁v₁ + u₂v₂ = v₁u₁ + v₂u₂ = V · U ✓.)*
12. **S14.1, Which are unit vectors?** (3/5, 4/5), (cos θ, sin θ), (√0.8, √0.2), (0.8, 0.2). *(Norms squared: 1, 1, 1, 0.68: **(a), (b), (c)**.)*
13. **S15.1, Find the vector C.** ℓ(2, 1) = 3, ℓ(1, 1) = 2. *(C = (p, q): 2p + q = 3, p + q = 2; subtract: p = 1, q = 1: **C = (1, 1)**, ℓ(x, y) = x + y.)*
14. **S16.1, The square of a sum.** From ‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V, show ‖U + V‖² = ‖U‖² + ‖V‖² + 2U · V. *(Put −V for V: U − (−V) = U + V, ‖−V‖ = ‖V‖, U · (−V) = −U · V. ✓)*
15. **S17.1, Coefficients by dot product.** C ⟂ D, nonzero, U = aC + bD. *((a) C · U = a‖C‖² + b·0, so **a = C · U / ‖C‖²**; (b) **b = D · U / ‖D‖²**; (c) C = (3/5, 4/5), D = (−4/5, 3/5) are perpendicular unit vectors: **a = C · (8, 9) = 24/5 + 36/5 = 12**; b = −1, and 12C − D = (8, 9).)*
16. **S18.1, Turn the axes.** U = (1, 0), V = (2, 2) in axes turned π/4 counterclockwise. *(New unit axes E₁′ = (√2/2, √2/2), E₂′ = (−√2/2, √2/2); each new coordinate is a dot product: **U = (√2/2, −√2/2), V = (2√2, 0)**. Lengths 1 and 2√2 and U · V = 2 are unchanged. The source's printed answer for U is wrong; Appendix A.)*

---

## S0. Intro (~0.2 min)

**S0.1: How this works**
- Sixteen problems on vectors in the plane.
- For each: the question, four seconds of quiet to pause and try it, then the worked answer, then one line in plain words.

*Voiceover (recorded, F01, 12.6 s; cues s1 3.28 · s2 7.92):*
> [warm] Sixteen problems on vectors in the plane. {s1} [clear, steady voice] For each one, I'll read the question, then give you four seconds of quiet. {s2} That's your cue to pause the video and work it out. Then we'll go through it together.

*Animation, slide S0-1 · How this works*
- On "Sixteen" (0.16 s) sixteen small slate tiles, numbered 1 to 16, set in two rows of eight (`LaggedStart(FadeIn)`, lag 0.06). On "vectors" (1.60 s) the title *Pause and Plot* writes above them, and on "plane." (2.32 s) *In the Plane* under it.
- **The device: one tile unfolds into the four-step strip.** s1 (3.28 s): on "each" (3.52 s) tile 1 lifts and widens into a strip of four empty stations joined by arrows, while the other fifteen dim. On "question," (4.80 s) station 1 fills: *the question*. On "four" (6.28 s) station 2: a small amber ring reading 4, *4 s*; on "quiet." (7.04 s) its caption *quiet: try it*.
- s2 (7.92 s): on "pause" (8.92 s) the small ring runs one quick demo count, 4 → 1 in 1.0 s, a soft tick per number, labelled *demo: the real one takes 4 s* (recurring element 2, here inside the strip, not in the corner).
- On "through" (11.68 s) stations 3 and 4 fill together: *the answer* and *in plain words*.

---

## S1. Toolkit: vectors in the plane (~0.6 min)

**S1.1: Toolkit: vectors in the plane**
- **Vectors:** `U = (u₁, u₂)`; `cU = (cu₁, cu₂)` and `U + V = (u₁ + v₁, u₂ + v₂)`, entry by entry.
- **Picture:** 0, U, U + V, V are the corners of a parallelogram; the arrow from P to Q is `Q − P`.
- **Combinations:** `aU + bV`; independent when only `0U + 0V` gives 0.
- **Linear functions:** `ℓ(cU) = cℓ(U)`, `ℓ(U + V) = ℓ(U) + ℓ(V)`; every one is `ℓ(x, y) = px + qy`.

*Voiceover (recorded, F02, 34.9 s; cues s1 2.40 · s2 7.36 · s3 17.60 · s4 25.84 · s5 32.48):*
> Here's what this first set needs. {s1} Vectors are pairs of numbers, scaled and added entry by entry. {s2} In a picture, zero, U, U plus V and V are the corners of a parallelogram, and the arrow from P to Q is Q minus P. {s3} A combination is a U plus b V, and two vectors are independent when only the zero combination gives zero. {s4} And a linear function respects scaling and adding. Every one of them is p x plus q y. {s5} This card stays in the corner while we work.

*Animation, slide S1-1 · Toolkit: vectors in the plane*
- On "needs." (1.48 s) the slate Toolkit card (recurring element 4) sets at the centre, titled *Vectors in the plane*, with four empty row slots.
- **The device: each row arrives with a pocket-size picture at its right that performs its fact once.** s1 (2.40 s): on "pairs" (3.28 s) row 1 writes `U = (u_1, u_2)`; on "scaled" (4.48 s) `cU = (cu_1, cu_2)`, and in the row's pocket a small arrow (2, 1) doubles to (4, 2); on "added" (5.20 s) `U + V = (u_1 + v_1, u_2 + v_2)`, and on "entry." (6.32 s) its two entries light one after the other.
- s2 (7.36 s): row 2's pocket builds as the voice names the corners: on "zero," (8.48 s) 0, on "U," (9.36 s) U, on "U" (10.08 s) U + V, on "V" (11.28 s) V; on "parallelogram," (12.64 s) the four sides close and fill pale blue. On "arrow" (14.16 s) a dashed arrow draws between two points P and Q (*for example*), and on "minus" (16.24 s) its label `Q - P` sets.
- s3 (17.60 s): on "combination" (17.68 s) row 3 writes `aU + bV`, a and b amber; on "independent" (21.84 s) `aU + bV = 0 \Rightarrow a = b = 0`; on "zero." (24.80 s) a dim note, *otherwise one is a multiple of the other*.
- s4 (25.84 s): on "linear" (26.08 s) row 4, lilac: `\ell(cU) = c\,\ell(U)` and `\ell(U + V) = \ell(U) + \ell(V)`; on "p" (30.24 s) `\ell(x, y) = px + qy`. s5 (32.48 s): on "corner" (33.60 s) the card shrinks into the top-right dock (`.animate.scale(0.28).to_corner(UR)`), its rows now the labels *vectors · picture · combinations · linear functions*.

---

## S2. Problem 1: Measure c (~0.8 min) *[1.1]*

**S2.1: Q: measure c**
- The points −U, 0, U and cU, with c > 0, lie on one line.
- Use a ruler on the picture to estimate c.

*Voiceover (recorded, F03, 17.6 s; cues s1 11.84; gap 4.0 s at 13.64):*
> Problem one. Here are the points zero, U, and c times U, all on one line, with c positive. Use a ruler on the picture to estimate c. {s1} Pause the video and try it. `<gap 4>`

*Animation, slide S2-1 · Q: measure c*
- On "Problem" (0.00 s) the question card (recurring element 3) slides in from the left; the pill reads *Problem 1 of 16 · Measure c*.
- **The device: four points dropped onto one tilted line, at the source picture's exact proportions.** On "points" (1.92 s) a paper line draws across the card at 9.8°. On "zero," (2.88 s) the dot 0 drops onto it (`FadeIn(shift=DOWN)`); on "U," (3.68 s) U, with −U on the other side; on "c" (4.56 s) cU, far out along the line. On "positive." (7.44 s) the tag *c > 0*.
- On "ruler" (9.04 s) the card's prompt sets under the line: *Use a ruler on the picture to estimate c.*
- s1 (11.84 s): on "Pause" (11.84 s) the countdown ring fades in top-right. **Pause:** from 13.64 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S2.2: W: step out the unit**
- Lay a ruler along the line with its zero at the point 0, and take 0 to U as the unit.
- Step it out: 1, 2, 3, 4. cU sits halfway between 3 and 4: **c ≈ 3.5**.
- Check: −U is one unit on the other side.
- *cU sits on U's line, c times as far from 0, so c is just a ratio of two lengths.*

*Voiceover (recorded, F04, 30.9 s; cues s1 1.76 · s2 5.60 · s3 9.12 · s4 14.16 · s5 19.84 · s6 24.00):*
> Here's the line again. {s1} Lay a ruler along it, with its zero at the point zero. {s2} Use the distance from zero to U as your unit. {s3} Step it out along the line: one, two, three, four. {s4} c U sits halfway between three and four, so c is about three and a half. {s5} As a check, minus U is one unit on the other side. {s6} c U sits on U's line, c times as far from zero, so c is just a ratio of two lengths.

*Animation, slide S2-2 · W: step out the unit*
- On "line" (0.52 s) the question card shrinks to the strip; the line and its four points stay and grow to fill the left two-thirds. Dock row *vectors* glows.
- s1 (1.76 s): on "ruler" (2.08 s) an amber ruler slides in along the line's direction, tilted 9.8° with it (`.animate.shift`); on "zero." (4.64 s) its 0 mark settles under the point 0.
- **The device: the unit bracket copied end to end along the ruler.** s2 (5.60 s): on "distance" (6.16 s) a teal bracket draws from 0 to U; on "unit." (8.16 s) it is labelled *1 unit*. s3 (9.12 s): on "one," (11.04 s), "two," (11.84 s), "three," (12.56 s) and "four." (13.28 s) a copy of the bracket lays down end to end along the ruler (`TransformFromCopy`), each with its numbered tick and a soft tick sound.
- s4 (14.16 s): on "halfway" (15.12 s) a half-tick draws midway between 3 and 4, exactly under the cU dot, and the half-bracket from 3 to cU lights amber. On "half." (19.00 s) the green answer box: `c \approx 3.5`.
- s5 (19.84 s): on "minus" (20.80 s) a grey dashed copy of the bracket lays from 0 back to −U, with a small ✓: *the unit is right*. s6 (24.00 s): on "c" (24.00 s) the takeaway banner rises: *cU sits on U's line, c times as far from 0, so c is a ratio of two lengths.* On "ratio" (29.28 s) the long bracket (0 to cU) and the short one (0 to U) lift and stack as a fraction over the banner, `= 3.5`.

---

## S3. Problem 2: A tilted pair (~1.5 min) *[1.3]*

**S3.1: Q: a tilted pair**
- `U = (1, −1)`, `V = (1, 1)`.
- (a) Find all a, b with `aU + bV = 0`, and conclude U and V are independent.
- (b) Write (2, 4) as a combination of U and V. (c) Write any (x, y) as one.

*Voiceover (recorded, F05, 24.0 s; cues s1 19.36; gap 4.0 s at 20.04):*
> Problem two. U is one, minus one, and V is one, one. First find every a and b that make a U plus b V zero, and conclude they're independent. Then write two, four as a combination of them, and finally any point x, y. {s1} Your turn. `<gap 4>`

*Animation, slide S3-1 · Q: a tilted pair*
- On "Problem" (0.00 s) the card slides in; pill *Problem 2 of 16 · A tilted pair*. On "U" (1.52 s) `U = (1, -1)` writes and a small blue arrow grows on a mini grid at the card's right (kept clear of the top-right corner); on "V" (4.00 s) `V = (1, 1)` and its arrow.
- **The device: each part pins its target on the mini grid as it is read.** On "zero," (10.40 s) part (a), `aU + bV = 0`, sets and a small ring pins the origin; on "independent." (12.16 s) *independent?* closes the line.
- On "two," (14.08 s) part (b) and a pin at (2, 4); on "x," (18.00 s) part (c) and a hollow pin labelled `(x, y)`.
- s1 (19.36 s): on "Your" (19.36 s) the ring fades in top-right. **Pause:** from 20.04 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S3.2: W: (a) and (b)**
- `aU + bV = (a + b, −a + b)`.
- (a) `a + b = 0`, `−a + b = 0`; adding gives `2b = 0`, so b = 0 and a = 0: **independent**.
- (b) `a + b = 2`, `−a + b = 4`; adding gives `2b = 6`: b = 3, a = −1: **(2, 4) = −U + 3V**.
- U and V lay down a square grid turned 45°; one step back along U and three along V land on (2, 4).

*Voiceover (recorded, F06, 37.5 s; cues s1 7.20 · s2 18.40 · s3 25.76 · s4 32.00):*
> Work out a U plus b V entry by entry: a plus b, and minus a plus b. {s1} Set that to zero and add the two equations: two b is zero, so b is zero, and then a is zero. Only the zero combination, so they're independent. {s2} For two, four, adding gives two b equals six. So b is three, and a is minus one. {s3} Now picture it. U and V lay down a grid: a square grid, turned forty-five degrees. {s4} Take one step back along U, then three along V, and you land on two, four.

*Animation, slide S3-2 · W: (a) and (b)*
- On "Work" (0.00 s) the card shrinks to the strip; dock row *combinations* glows. On "entry" (2.16 s) `a(1, -1) + b(1, 1)` writes at the left, a and b amber; on "a" (3.76 s) its first entries combine into `a + b`, and on "minus" (5.36 s) its second entries into `-a + b`: `aU + bV = (a + b,\; -a + b)`.
- s1 (7.20 s): on "zero" (7.76 s) `a + b = 0` and `-a + b = 0` stack, aligned on =; on "add" (8.56 s) an amber + and a rule draw under them; on "two" (10.32 s) `2b = 0`; on "b" (12.24 s) `b = 0`; on "a" (13.92 s) `a = 0`. On "independent." (17.28 s) the green box *(a) only 0U + 0V: independent*.
- s2 (18.40 s): the (a) lines scroll up and dim. On "two," (18.64 s) `a + b = 2`, `-a + b = 4`; on "adding" (19.88 s) `2b = 6`; on "three," (23.04 s) `b = 3`; on "minus" (24.48 s) `a = -1`, and the green box *(b)* `(2, 4) = -U + 3V`.
- **`ApplyMatrix`, the video's only one.** s3 (25.76 s): on "picture" (26.08 s) a square `NumberPlane` sets at the right, its axes labelled *a* and *b*, its two unit arrows blue, and an amber dot at the address (−1, 3), titled *addresses (a, b)*; faint fixed x, y axes sit behind it. On "lay" (27.84 s) `ApplyMatrix([[1, 1], [-1, 1]], VGroup(plane, arrows, dot), about_point=plane origin)` runs over 2.0 s: the unit arrows ride onto U = (1, −1) and V = (1, 1), the square grid becomes the U, V grid, and the amber dot lands on (2, 4). On "forty-five" (30.48 s) a teal arc marks 45° between a grid line and the x axis.
- s4 (32.00 s): the address walked out on the new grid (*the address grid*, called back in S3-3 and S17-3). On "step" (32.56 s) a dashed −U draws from 0; on "three" (34.40 s) three dashed V steps follow it (`LaggedStart(Create)`, lag 0.3); on "land" (35.92 s) the dot at (2, 4) turns green.

**S3.3: W: (c), any point**
- The same two equations with x and y on the right: adding gives `b = (x + y)/2`, subtracting gives `a = (x − y)/2`.
- Green box: **(x, y) = 1/2 (x − y)U + 1/2 (x + y)V**.
- Check: x = 2, y = 4 gives a = −1, b = 3, the answer to (b).
- *Two independent vectors give every point of the plane exactly one address.*

*Voiceover (recorded, F07, 27.5 s; cues s1 4.88 · s2 8.88 · s3 13.28 · s4 16.96 · s5 22.64):*
> Part c is the same pair of equations, with x and y on the right. {s1} Adding them gives b: half of x plus y. {s2} Subtracting gives a: half of x minus y. {s3} So every point x, y has an address on the grid. {s4} Put in two and four, and you get back minus one and three, the answer to b. {s5} Two independent vectors give every point of the plane exactly one address.

*Animation, slide S3-3 · W: (c), any point*
- The U, V grid from S3-2 stays at the right (callback). On "equations," (1.84 s) `a + b = x` and `-a + b = y` write at the left, stacked.
- **The device: the two equations stacked and fused, once added and once subtracted.** s1 (4.88 s): on "Adding" (4.88 s) the lower equation slides up into the upper and the pair fuses into `2b = x + y`; on "half" (6.72 s) it halves: `b = \tfrac12(x + y)`.
- s2 (8.88 s): on "Subtracting" (8.88 s) a fresh copy of the pair drops in, the lower one's signs flip (an amber −1 sweeps across it), and the pair fuses into `2a = x - y`; on "half" (10.88 s) `a = \tfrac12(x - y)`. The two results set in the green box: `(x, y) = \tfrac12(x - y)\,U + \tfrac12(x + y)\,V`.
- s3 (13.28 s): on "every" (13.52 s) a point pops on the grid, labelled *(x, y), for example (3, 1)*; on "address" (15.60 s) dashed lines through it, parallel to U and to V, meet the U and V lines at 1U and 2V: `a = 1, b = 2`.
- s4 (16.96 s): on "two" (17.56 s) copies of 2 and 4 drop into the box's x and y slots (`TransformFromCopy`); on "minus" (19.44 s) `a = -1` and on "three," (20.56 s) `b = 3`, with a grey ✓ *as in (b)* on "answer" (21.28 s). s5 (22.64 s): on "Two" (22.64 s) the banner: *Two independent vectors give every point of the plane exactly one address.*

---

## S4. Problem 3: A linear function from two values (~0.7 min) *[1.5]*

**S4.1: Q: a linear function from two values**
- Find a linear function ℓ from ℝ² to ℝ with `ℓ(1, 2) = 3` and `ℓ(2, 3) = 5`.

*Voiceover (recorded, F08, 12.2 s; cues s1 7.64; gap 4.0 s at 8.20):*
> Problem three. Find a linear function that sends one, two to three, and two, three to five. {s1} Try it. `<gap 4>`

*Animation, slide S4-1 · Q: a linear function from two values*
- On "Problem" (0.00 s) the card slides in; pill *Problem 3 of 16 · A linear function from two values*.
- **The device: the Linear Machine's debut, fed twice, with nothing yet on its side.** On "linear" (2.00 s) the lilac machine (recurring element 5) sets on the card with a `?` on its side. On "one," (3.76 s) a two-cell row (1, 2) slides into the slot, and on "three," (4.76 s) a 3 drops from the chute.
- On "two," (5.68 s) (2, 3) goes in, and on "five." (6.56 s) a 5 drops. The two records stay beside the machine: `\ell(1, 2) = 3`, `\ell(2, 3) = 5`.
- s1 (7.64 s): on "Try" (7.64 s) the ring fades in. **Pause:** from 8.20 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S4.2: W: two values, two equations**
- Every linear function is `px + qy`, so the two values give `p + 2q = 3` and `2p + 3q = 5`.
- Twice the first minus the second: `q = 1`. Then `p = 1`.
- Green box: **ℓ(x, y) = x + y**. Checks: 1 + 2 = 3 ✓, 2 + 3 = 5 ✓.
- *A linear function on the plane is two numbers, and two values pin them down.*

*Voiceover (recorded, F09, 32.5 s; cues s1 6.56 · s2 14.40 · s3 18.32 · s4 20.16 · s5 22.80 · s6 27.36):*
> Every linear function on the plane is p x plus q y, for some numbers p and q. {s1} So the two values give two equations: p plus two q is three, and two p plus three q is five. {s2} Take twice the first minus the second, and q is one. {s3} Then p is one too. {s4} The function is just x plus y. {s5} Check: one plus two is three, and two plus three is five. {s6} A linear function on the plane is just two numbers, and two values pin them down.

*Animation, slide S4-2 · W: two values, two equations*
- On "Every" (0.00 s) the card shrinks to the strip; the machine stays at the right; dock row *linear functions* glows. On "p" (2.32 s) the machine's `?` becomes `px + qy`; on "numbers" (4.72 s) its p and q light amber.
- s1 (6.56 s): on "p" (9.28 s) `p + 2q = 3` writes at the left as the (1, 2) feed replays through the slot; on "two" (11.76 s) `2p + 3q = 5` under it as (2, 3) replays.
- **The device: the first equation doubled in place, the second laid under it and taken away.** s2 (14.40 s): on "twice" (14.64 s) the first equation's three numbers double where they stand, 1, 2, 3 becoming 2, 4, 6 (`2p + 4q = 6`), each swelling as it changes. On "minus" (15.60 s) the second equation slides up under it and a minus rule draws. On "q" (17.12 s) the two 2p's strike through and fade, and `q = 1` drops out below.
- s3 (18.32 s): on "p" (18.64 s) `q = 1` slides into the first equation: `p + 2 = 3`, `p = 1`. s4 (20.16 s): on "function" (20.24 s) the machine's side `px + qy` becomes `x + y`, and the green box `\ell(x, y) = x + y`.
- s5 (22.80 s): on "one" (23.60 s) (1, 2) passes through once more, `1 + 2 = 3` ✓; on "two" (25.44 s) (2, 3), `2 + 3 = 5` ✓. s6 (27.36 s): on "linear" (27.52 s) the banner: *A linear function on the plane is two numbers, and two values pin them down.*

---

## S5. Problem 4: Why it's a parallelogram (~0.9 min) *[1.7]*

**S5.1: Q: why it's a parallelogram**
- 0, U and V are not on one line. Show that 0, U, U + V, V form a parallelogram:
  - (a) the line through 0 and U is parallel to the line through V and U + V;
  - (b) the line through 0 and V is parallel to the line through U and U + V.

*Voiceover (recorded, F10, 19.5 s; cues s1 14.72; gap 4.0 s at 15.49):*
> Problem four. Zero, U and V are not on one line. Show that zero, U, U plus V, and V make a parallelogram: each side is parallel to the side across from it. {s1} Your turn. `<gap 4>`

*Animation, slide S5-1 · Q: why it's a parallelogram*
- On "Problem" (0.00 s) the card slides in; pill *Problem 4 of 16 · Why it's a parallelogram*.
- **The device: corners plotted as they are named, then opposite sides paired by tick marks.** On "Zero," (1.60 s) the dot 0; on "U" (2.56 s) U; on "V" (3.12 s) V (*for example*). On "line." (4.64 s) a faint dashed line through 0 and U shows V off it: *not on one line*.
- On "U" (7.84 s) the fourth corner U + V pops; on "parallelogram:" (10.08 s) the four sides draw round 0, U, U + V, V.
- On "side" (11.76 s) one pair of opposite sides gets single tick marks, and on "across" (13.36 s) the other pair double ones, each pair tagged *parallel?*; (a) and (b) set on the card beside them.
- s1 (14.72 s): on "Your" (14.72 s) the ring fades in. **Pause:** from 15.49 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S5.2: W: same direction, never meeting**
- The line through 0 and U is all `cU`; the line through V and U + V is all `V + dU`. Both run along U.
- If they met, `cU = V + dU`, so `V = (c − d)U` would lie on U's line ✗. They never meet: **parallel**.
- (b): swap the roles of U and V. Green box: **both pairs of opposite sides are parallel**.
- Or by slopes: `((u₂ + v₂) − v₂)/((u₁ + v₁) − v₁) = u₂/u₁`, the slope of U.
- *Opposite sides are copies of the same vector, so they're parallel.*

*Voiceover (recorded, F11, 36.0 s; cues s1 5.68 · s2 15.76 · s3 22.96 · s4 26.16 · s5 32.16):*
> Compare the side from zero to U with the side from V to U plus V. {s1} The line through zero and U is all multiples of U. The line through V and U plus V is V plus multiples of U. Same direction. {s2} And they can't meet: if they did, V would be a multiple of U, and it isn't. So they're parallel. {s3} Swap the roles of U and V for the other pair. {s4} Or use slopes: the side from V to U plus V has exactly the slope of U. {s5} Opposite sides are copies of the same vector, so they're parallel.

*Animation, slide S5-2 · W: same direction, never meeting*
- On "Compare" (0.00 s) the card shrinks to the strip; the parallelogram (U = (3, 1), V = (1, 2), *for example*) sits at the left-centre; dock row *picture* glows. On "zero" (1.28 s) the side 0 → U lights blue; on "V" (3.44 s) the side V → U + V.
- s1 (5.68 s): on "multiples" (8.08 s) the side 0 → U extends edge to edge into its full line, labelled `cU`; on "V" (12.48 s) the side V → U + V extends into its line, labelled `V + dU`; on "Same" (14.56 s) matching arrowheads set on both.
- **The device: a rigid rung, V itself, riding along both lines like a ladder step; the gap never closes.** s2 (15.76 s): on "can't" (16.08 s) a teal rung from cU to V + cU rides along the pair, one end on each line (`MoveAlongPath` on a shared parameter, 1.0 s, `there_and_back`): its length and direction never change. On "V" (18.24 s) `cU = V + dU \Rightarrow V = (c - d)\,U` writes; on "multiple" (18.96 s) a red ghost of V slides onto U's line, and on "isn't." (20.40 s) it is struck ✗ and fades back. On "parallel." (21.76 s) the green box *(a) parallel*.
- s3 (22.96 s): on "Swap" (22.96 s) the same rung, now U, rides along the other pair, slate and dashed; the green box adds *(b) parallel: both pairs of opposite sides*.
- s4 (26.16 s): on "slopes:" (26.68 s) a small rise-over-run triangle sets on U (run u₁, rise u₂); on "exactly" (30.20 s) a copy of it lifts onto the side from V to U + V and fits: `\frac{(u_2 + v_2) - v_2}{(u_1 + v_1) - v_1} = \frac{u_2}{u_1}`. s5 (32.16 s): on "Opposite" (32.16 s) the banner: *Opposite sides are copies of the same vector, so they're parallel.*

---

## S6. Problem 5: A triangle of arrows (~0.7 min) *[1.9]*

**S6.1: Q: a triangle of arrows**
- Three arrows go tip to tail round a triangle: U along the bottom, V up the right side, W back along the long side to U's tail.
- Write W in terms of U and V, and show `U + V + W = 0`.

*Voiceover (recorded, F12, 18.7 s; cues s1 13.92; gap 4.0 s at 14.68):*
> Problem five. Three arrows go around a triangle: U, then V, then W, back to the start. Write W in terms of U and V, and show the three add to zero. {s1} Your turn. `<gap 4>`

*Animation, slide S6-1 · Q: a triangle of arrows*
- On "Problem" (0.00 s) the card slides in; pill *Problem 5 of 16 · A triangle of arrows*.
- **The device: three arrows drawn tip to tail as they are named, the start marked as home.** On "triangle:" (3.12 s) three faint corner dots (*redrawn*). On "U," (4.32 s) U grows along the bottom; on "V," (5.20 s) V grows up the right side from U's tip; on "W," (6.08 s) W grows back along the long side; on "start." (7.36 s) the start corner gets a small home mark.
- On "Write" (8.40 s) the card's first line, *Write W in terms of U and V*; on "zero." (12.80 s) the second, *show* `U + V + W = 0`.
- s1 (13.92 s): on "Your" (13.92 s) the ring fades in. **Pause:** from 14.68 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S6.2: W: the same trip backwards**
- Follow U, then V: from the start to the far corner. That trip is `U + V`.
- W makes the same trip backwards: **W = −(U + V)**, so **U + V + W = 0**.
- *Arrows that go around a closed loop add up to zero.*

*Voiceover (recorded, F13, 21.6 s; cues s1 1.60 · s2 8.40 · s3 16.16 · s4 18.24):*
> Here's the triangle. {s1} Follow U and then V, and you've gone from the start to the far corner: that's U plus V. {s2} W goes from that corner back home, the same trip backwards. So W is minus, U plus V. {s3} And the three add to zero. {s4} Arrows that go around a closed loop add up to zero.

*Animation, slide S6-2 · W: the same trip backwards*
- On "triangle." (0.48 s) the card shrinks to the strip; the triangle stays, larger; dock row *picture* glows. A walker dot waits at home.
- **`TracedPath`, the video's only one.** s1 (1.60 s): the walker carries a teal trail (`TracedPath(walker.get_center)`) and a thin net-trip arrow from home to the walker (a plain updater). On "Follow" (1.60 s) the walker runs along U (`MoveAlongPath`, 1.0 s), and on "V," (3.04 s) up V (1.0 s); the trail draws behind it, and the net-trip arrow stretches and swings to follow. On "corner:" (5.52 s) it stops; on "U" (6.72 s) the net-trip arrow sets as a dashed teal `U + V`.
- s2 (8.40 s): on "W" (8.40 s) the walker sets off along W (1.8 s); a second net-trip arrow from home follows it and shrinks as it nears home. On "home," (10.32 s) it arrives: the trail closes the loop, and the net trip is nothing at all, a dot labelled *net trip: 0*.
- On "backwards." (11.68 s) the dashed `U + V` turns end for end (`Rotate` by π about its midpoint) and lies along W; on "minus," (13.92 s) `W = -(U + V)` writes, and the green box takes it.
- s3 (16.16 s): on "zero." (17.36 s) the green box adds `U + V + W = 0`. s4 (18.24 s): on "Arrows" (18.24 s) the banner: *Arrows that go around a closed loop add up to zero.*

---

## S7. Problem 6: Is u₁ − 8u₂ linear? (~0.6 min) *[1.11]*

**S7.1: Q: is u₁ − 8u₂ linear?**
- Show that `ℓ(U) = u₁ − 8u₂` is linear.

*Voiceover (recorded, F14, 11.1 s; cues s1 6.40; gap 4.0 s at 7.08):*
> Problem six. Show that u one minus eight u two is a linear function. {s1} Try it. `<gap 4>`

*Animation, slide S7-1 · Q: is u₁ − 8u₂ linear?*
- On "Problem" (0.00 s) the card slides in; pill *Problem 6 of 16 · Is u₁ − 8u₂ linear?*
- **The device: the machine relabelled with its rule, two unlit test lamps on its roof.** On "u" (2.16 s) the Linear Machine (recurring element 5) sets with `\ell(U) =` on its side and `u_1` writes after it; on "minus" (2.96 s) `-`; on "eight" (3.44 s) `8u_2`.
- On "linear" (4.96 s) two unlit grey lamps appear on the machine's roof, tagged *scaling* and *adding*.
- s1 (6.40 s): on "Try" (6.40 s) the ring fades in. **Pause:** from 7.08 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S7.2: W: two feeds, two passes**
- Scaling: `ℓ(cU) = cu₁ − 8cu₂ = c(u₁ − 8u₂) = cℓ(U)` ✓.
- Adding: `ℓ(U + V) = (u₁ + v₁) − 8(u₂ + v₂) = (u₁ − 8u₂) + (v₁ − 8v₂) = ℓ(U) + ℓ(V)` ✓.
- Green box: **linear**.
- *It's px + qy with p = 1, q = −8, and every function of that form passes the same two tests.*

*Voiceover (recorded, F15, 24.8 s; cues s1 3.20 · s2 7.36 · s3 10.88 · s4 14.00 · s5 16.80):*
> A linear function has to pass two tests. {s1} Scale the input by c, and c factors straight out. {s2} Now add two inputs, and write out what comes out. {s3} Regroup, and you get the two outputs added. {s4} Both tests pass, so it's linear. {s5} It's p x plus q y, with p one and q minus eight, and every function of that form passes the same two tests.

*Animation, slide S7-2 · W: two feeds, two passes*
- On "linear" (0.24 s) the card shrinks to the strip; the machine with its two lamps stays at the right; dock row *linear functions* glows. On "tests." (2.08 s) the two lamps pulse once.
- **The device: each test is one feed, and each feed lights one lamp.** s1 (3.20 s): on "Scale" (3.20 s) a scaled input `cU` (c amber) slides into the slot, and `\ell(cU) = cu_1 - 8cu_2` writes at the left. On "factors" (5.68 s) the two amber c's lift out of their terms and settle as one c in front: `= c(u_1 - 8u_2) = c\,\ell(U)`. On "out." (6.48 s) the *scaling* lamp lights green.
- s2 (7.36 s): on "add" (7.68 s) two inputs, U and V, slide into the slot side by side; on "write" (9.12 s) `\ell(U + V) = (u_1 + v_1) - 8(u_2 + v_2)`.
- s3 (10.88 s): on "Regroup," (10.88 s) the u-terms tint blue and the v-terms teal, and the next line writes below them, sorted by colour: `= (u_1 - 8u_2) + (v_1 - 8v_2)`; on "added." (13.12 s) `= \ell(U) + \ell(V)`.
- s4 (14.00 s): on "pass," (14.96 s) the *adding* lamp lights green; on "linear." (15.84 s) the green box *linear*. s5 (16.80 s): on "p" (17.16 s) `px + qy` writes under the rule on the machine's side, p and q amber; on "one" (19.60 s) p becomes 1, and on "eight," (20.72 s) q becomes −8. On "every" (21.52 s) the banner: *It's px + qy with p = 1, q = −8, and every function of that form passes the same two tests.*

---

## S8. Problem 7: A vector equation as a system (~0.7 min) *[1.13]*

**S8.1: Q: a vector equation as a system**
- Write `(4, 5) = a(1, 3) + b(3, 1)` as a system of two equations for a and b.

*Voiceover (recorded, F16, 11.8 s; cues s1 7.04; gap 4.0 s at 7.81):*
> Problem seven. Turn this one vector equation into two ordinary equations for a and b. {s1} Your turn. `<gap 4>`

*Animation, slide S8-1 · Q: a vector equation as a system*
- On "Problem" (0.00 s) the card slides in; pill *Problem 7 of 16 · A vector equation as a system*.
- **The device: one equation above two empty equation slots.** On "vector" (2.48 s) `(4, 5) = a(1, 3) + b(3, 1)` writes, a and b amber. On "two" (3.84 s) two empty slots, `\underline{\quad} = \underline{\quad}`, appear under it, tagged *equation 1* and *equation 2*.
- On "a" (5.60 s) and on "b." (6.16 s) the a and the b flash amber in turn (`Indicate`).
- s1 (7.04 s): on "Your" (7.04 s) the ring fades in. **Pause:** from 7.81 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S8.2: W: one equation per entry**
- Write the vectors as columns. The right side is `(a + 3b, 3a + b)`.
- First entries: `a + 3b = 4`. Second entries: `3a + b = 5`.
- Green box: **a + 3b = 4, 3a + b = 5**. Solving it (grey): a = 11/8, b = 7/8.
- *One vector equation in the plane is two number equations, one per entry.*

*Voiceover (recorded, F17, 29.1 s; cues s1 2.32 · s2 9.20 · s3 13.84 · s4 17.92 · s5 19.28 · s6 24.24):*
> Write the vectors as columns. {s1} Work out the right side entry by entry: a plus three b, and three a plus b. {s2} The first entries must match: a plus three b is four. {s3} And the second entries: three a plus b is five. {s4} There's the system. {s5} If you go on to solve it, a is eleven eighths and b is seven eighths. {s6} One vector equation in the plane is two number equations, one per entry.

*Animation, slide S8-2 · W: one equation per entry*
- On "Write" (0.00 s) the card shrinks to the strip, leaving the equation; dock row *vectors* glows.
- **The device: the vectors stood upright as columns, so each row across the equation is one equation.** On "columns." (1.28 s) each of the three pairs, set as a two-cell row, pivots a quarter turn into a column (`Rotate` −90° about its centre, the digits counter-rotated so they stay upright).
- s1 (2.32 s): on "Work" (2.32 s) the two columns on the right side slide together; on "a" (5.28 s) their top cells merge into `a + 3b`, and on "three" (7.36 s) their bottom cells into `3a + b`.
- s2 (9.20 s): on "first" (9.36 s) an amber band sweeps across the top row of the whole equation; on "four." (13.12 s) `a + 3b = 4` slides out of the band to the right. s3 (13.84 s): on "second" (14.08 s) a teal band across the bottom row; on "five." (16.96 s) `3a + b = 5`.
- s4 (17.92 s): on "system." (18.32 s) a brace joins the two, and the green box takes them. s5 (19.28 s): on "eleven" (21.20 s) grey `a = \tfrac{11}{8}`, on "seven" (22.96 s) `b = \tfrac78`. s6 (24.24 s): on "One" (24.24 s) the banner: *One vector equation in the plane is two number equations, one per entry.*

---

## S9. Problem 8: Two addresses for one point (~0.8 min) *[1.15]*

**S9.1: Q: two addresses for one point**
- `U = (1, 2)`, `V = (2, 4)`. Find two ways to write `(4, 8) = aU + bV`. Are U and V independent?

*Voiceover (recorded, F18, 17.2 s; cues s1 12.64; gap 4.0 s at 13.24):*
> Problem eight. U is one, two and V is two, four. Find two different ways to write four, eight as a combination of them. Then say whether they're independent. {s1} Try it. `<gap 4>`

*Animation, slide S9-1 · Q: two addresses for one point*
- On "Problem" (0.00 s) the card slides in; pill *Problem 8 of 16 · Two addresses for one point*. On "U" (1.52 s) `U = (1, 2)` writes and its arrow grows on a mini grid; on "V" (3.52 s) `V = (2, 4)` and its arrow.
- **The device: one target with two blank address tags hanging from it.** On "four," (7.60 s) the target (4, 8) pins, and two blank tags, `\underline{\ \ }\,U + \underline{\ \ }\,V`, hang from it.
- On "independent." (11.44 s) *independent?* sets on the card.
- s1 (12.64 s): on "Try" (12.64 s) the ring fades in. **Pause:** from 13.24 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S9.2: W: two addresses, so dependent**
- `(4, 8) = 4U` and `(4, 8) = 2V`. There are more, like `−3U + 7/2 V`.
- Subtract the first two: `4U − 2V = 0`, a combination that isn't all zeros. Green box: **dependent**.
- U, V and (4, 8) all lie on one line.
- *If one point has two different addresses, the vectors are dependent.*

*Voiceover (recorded, F19, 30.6 s; cues s1 2.80 · s2 5.36 · s3 12.48 · s4 20.24 · s5 26.48):*
> Here are U and V on the grid. {s1} Four, eight is four times U. {s2} It's also two times V. And there are more addresses, like minus three U plus seven halves of V. {s3} Subtract the first two, and you get four U minus two V equals zero: a combination that isn't all zeros. {s4} So U and V are dependent. They, and four, eight, all lie on one line. {s5} If one point has two different addresses, the vectors are dependent.

*Animation, slide S9-2 · W: two addresses, so dependent*
- On "Here" (0.00 s) the card shrinks to the strip; U and V on the grid at the left, the target (4, 8) with its two blank tags; dock row *combinations* glows. A small (a, b) plane sets at the right, titled *addresses of (4, 8)*.
- **The device: every address of (4, 8) plotted as a point in the plane of addresses, where they line up.** s1 (2.80 s): on "four" (3.84 s) the first tag fills, `4U + 0V`; 4U reaches (4, 8) on the grid, and a dot pops at (4, 0) in the address plane.
- s2 (5.36 s): on "two" (6.00 s) the second tag, `0U + 2V`; 2V reaches (4, 8) too, and a dot pops at (0, 2). On "minus" (9.36 s) a third tag, `-3U + \tfrac72 V`, and a dot at (−3, 7/2). On "halves" (11.12 s) a dashed line draws through the three dots and on across the address plane: `a + 2b = 4`, *every point on it is an address*.
- s3 (12.48 s): on "Subtract" (12.48 s) an amber arrow in the address plane runs from (0, 2) to (4, 0); on "four" (14.32 s) it reads `4U - 2V`, and on "zero:" (16.64 s) `= 0`. On "zeros." (19.12 s) *coefficients 4 and −2: not all zero*.
- s4 (20.24 s): on "dependent." (21.52 s) the green box *dependent*. On "line." (25.60 s) the line y = 2x through 0, U, V and (4, 8) draws red on the grid (`Create`). s5 (26.48 s): on "If" (26.48 s) the banner: *If one point has two different addresses, the vectors are dependent.*

---

## S10. Problem 9: Three points on a circle (~1.4 min) *[1.17]*

**S10.1: Q: three points on a circle**
- U, V, W on the unit circle split it into three equal arcs.
- (a) Show a 120° turn about the origin carries `U + V + W` to itself; conclude `U + V + W = 0`.
- (b) Conclude `sin θ + sin(θ + 2π/3) + sin(θ + 4π/3) = 0` for all θ.
- (c) Show `cos(θ + 2π/n) + cos(θ + 4π/n) + … + cos(θ + 2nπ/n) = 0` for all θ and every n ≥ 2.

*Voiceover (recorded, F20, 23.7 s; cues s1 18.96; gap 4.0 s at 19.72):*
> Problem nine. Three points split the unit circle into three equal arcs. Show that a turn of a hundred and twenty degrees doesn't change their sum, and conclude that the sum is zero. Then use that to show a sum of three sines is zero, and a sum of n cosines too. {s1} Your turn. `<gap 4>`

*Animation, slide S10-1 · Q: three points on a circle*
- On "Problem" (0.00 s) the card slides in; pill *Problem 9 of 16 · Three points on a circle*.
- **The device: the circle cut into three equal arcs as the cut points land.** On "unit" (2.96 s) the unit circle draws (`Create`). On "three" (4.08 s) U, V and W drop onto it at 30°, 150° and 270° (*redrawn*). On "equal" (4.48 s) the three arcs between them tint in turn, and on "arcs." (4.88 s) each is tagged 120°.
- On "turn" (6.48 s) a curved amber arrow of 120° draws just outside the circle. On "zero." (12.00 s) part (a) sets on the card: `U + V + W = 0`.
- On "sines" (15.04 s) part (b): `\sin\theta + \sin(\theta + \tfrac{2\pi}{3}) + \sin(\theta + \tfrac{4\pi}{3}) = 0`; on "cosines" (17.36 s) part (c): `\cos(\theta + \tfrac{2\pi}{n}) + \dots + \cos(\theta + \tfrac{2n\pi}{n}) = 0`, *every n ≥ 2*.
- s1 (18.96 s): on "Your" (18.96 s) the ring fades in. **Pause:** from 19.72 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S10.2: W: (a), a sum a turn can't move**
- Turn everything 120°: the three points trade places.
- Turning respects adding, so the sum turns into the sum of the same three points: itself.
- A turn moves every point except the origin. So **U + V + W = 0**.

*Voiceover (recorded, F21, 22.2 s; cues s1 1.68 · s2 7.20 · s3 13.68 · s4 16.96):*
> Here are the three points. {s1} Turn everything a hundred and twenty degrees, and the three points just trade places. {s2} Turning respects adding, so the sum turns into the sum of the same three points: itself. {s3} But a turn moves every point except the origin. {s4} So the sum is the origin: U plus V plus W is zero.

*Animation, slide S10-2 · W: (a), a sum a turn can't move*
- On "Here" (0.00 s) the card shrinks to the strip; the circle with U, V and W, larger, at the left; dock row *picture* glows. Faint ghost marks hold the three original spots.
- **The device: the whole picture turned rigidly by 120° (`Rotate` about the centre): the points trade places, and anything off the centre would move.** s1 (1.68 s): on "Turn" (1.68 s) the circle and its three labelled points turn 120° counterclockwise over 1.6 s: U arrives on V's ghost, V on W's, W on U's. On "places." (6.08 s) the ghosts read *the same three points*.
- s2 (7.20 s): on "respects" (7.68 s) a small parallelogram on two of the arrows, with its diagonal, turns by 120° as one rigid piece: the turned diagonal is the diagonal of the turned arrows (*a turn respects adding*). On "sum" (9.36 s) `U + V + W \;\to\; V + W + U` writes, and on "itself." (12.52 s) `= U + V + W`.
- s3 (13.68 s): on "every" (14.80 s) a dashed arrow S from the centre (*illustration: if the sum were not 0*) turns 120° with everything else and lands somewhere new, struck ✗; the centre dot alone stays put.
- s4 (16.96 s): on "origin:" (18.16 s) the centre dot turns green; on "zero." (21.52 s) the green box *(a)* `U + V + W = 0`.

**S10.3: W: (b) and (c), trigonometry for free**
- (b) Put U at angle θ: `U = (cos θ, sin θ)`; V and W sit at θ + 2π/3 and θ + 4π/3. The second entries of `U + V + W = 0` are the sine sum.
- (c) n points at θ + 2kπ/n, k = 1, …, n. A turn of 2π/n shuffles them, so they add to 0; their first entries give the cosine sum.
- n ≥ 2, so the turn by 2π/n really moves things.
- *Symmetry did the trigonometry: a sum that a turn can't change must be zero.*

*Voiceover (recorded, F22, 35.9 s; cues s1 6.32 · s2 11.04 · s3 15.76 · s4 24.24 · s5 30.80):*
> For b, put U at angle theta, so U is cos theta, sin theta. {s1} Then V and W sit a third and two thirds of a turn further round. {s2} The second entries of the zero sum are zero, and that's the sine sum. {s3} For c, space n points evenly round the circle. A turn of one n-th of a circle shuffles them, so they add to zero too. {s4} Their first entries give the cosine sum. With n at least two, that turn really does move things. {s5} Symmetry did the trigonometry: a sum that a turn can't change must be zero.

*Animation, slide S10-3 · W: (b) and (c), trigonometry for free*
- On "For" (0.00 s) the circle sits at the left; dock row *vectors* glows (a vector's entries). On "theta," (2.40 s) U moves to angle θ = 20° with a teal arc from the x axis (*for example θ = 20°*); on "cos" (4.32 s) `U = (\cos\theta, \sin\theta)`.
- s1 (6.32 s): on "third" (8.00 s) V appears at θ + 2π/3, and on "two" (8.64 s) W at θ + 4π/3, each with its angle.
- **`ValueTracker` + `always_redraw`, the video's only tracker.** s2 (11.04 s): θ becomes a `ValueTracker`; the three points, three dashed leaders and three vertical bars at the right of the circle (heights sin θ, sin(θ + 2π/3), sin(θ + 4π/3), blue above the line and red below) are rebuilt from it every frame, with a `DecimalNumber` readout under them, *sum = 0.00*. On "second" (11.20 s) leaders and bars draw. On "zero," (13.12 s) θ sweeps one full turn, 20° → 380°, over 1.6 s (linear): the points go round, the bars rise and fall, and the readout never leaves 0.00. On "sum." (14.80 s) the green box *(b)* `\sin\theta + \sin(\theta + \tfrac{2\pi}{3}) + \sin(\theta + \tfrac{4\pi}{3}) = 0`.
- s3 (15.76 s): on "c," (16.00 s) the bars and readout fade; on "space" (16.84 s) five points set evenly round the circle (*for example n = 5*). On "turn" (19.80 s) one amber arc marks 2π/n; on "shuffles" (21.44 s) the five turn by 72° (the 120° turn of S10-2, called back), each landing on the next one's spot. On "zero" (23.04 s) `\sum_{k=1}^{n} \big(\cos(\theta + \tfrac{2k\pi}{n}),\ \sin(\theta + \tfrac{2k\pi}{n})\big) = 0`.
- s4 (24.24 s): on "first" (24.48 s) the first entries in the sum light; on "cosine" (25.52 s) the green box *(c)* `\cos(\theta + \tfrac{2\pi}{n}) + \dots + \cos(\theta + \tfrac{2n\pi}{n}) = 0`. On "two," (27.76 s) a grey note: *n ≥ 2, so a turn of 2π/n is not a full turn*. s5 (30.80 s): on "Symmetry" (30.80 s) the banner: *Symmetry did the trigonometry: a sum that a turn can't change must be zero.*

---

## S11. Problem 10: One value, one sign (~0.5 min) *[1.19]*

**S11.1: Q: one value, one sign**
- f is linear and `f(−0.5, 0) = 100`. Find `f(0.5, 0)`.

*Voiceover (recorded, F23, 13.4 s; cues s1 8.80; gap 4.0 s at 9.40):*
> Problem ten. A linear function sends minus a half, zero to a hundred. Where does it send a half, zero? {s1} Try it. `<gap 4>`

*Animation, slide S11-1 · Q: one value, one sign*
- On "Problem" (0.00 s) the card slides in; pill *Problem 10 of 16 · One value, one sign*.
- **The device: an input with its output standing over it as a bar; its mirror spot waits with a question mark.** On "linear" (1.76 s) a short x axis sets on the card, tagged *f linear*. On "minus" (3.20 s) an arrow from 0 to (−0.5, 0); on "hundred." (5.08 s) a lilac bar rises over it to 100, labelled `f(-0.5, 0) = 100`.
- On "half," (7.28 s) the spot (0.5, 0) is marked, with `f(0.5, 0) = ?` beside it.
- s1 (8.80 s): on "Try" (8.80 s) the ring fades in. **Pause:** from 9.40 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S11.2: W: scale by −1**
- `(0.5, 0) = −1 · (−0.5, 0)`.
- Scaling comes straight out: `f(0.5, 0) = −1 · f(−0.5, 0)`. Green box: **−100**.
- *Scaling the input scales the output, even when the scale is −1.*

*Voiceover (recorded, F24, 15.2 s; cues s1 5.52 · s2 8.24 · s3 10.64):*
> A half, zero is minus one times minus a half, zero. {s1} Scaling comes straight out of a linear function, {s2} so the answer is minus a hundred. {s3} Scaling the input scales the output, even when the scale is minus one.

*Animation, slide S11-2 · W: scale by −1*
- On "half," (0.16 s) the card shrinks to the strip; the axis, the input arrow and its 100 bar stay, larger; dock row *linear functions* glows. On "minus" (1.92 s) `(0.5, 0) = -1\cdot(-0.5, 0)` writes, the −1 amber.
- s1 (5.52 s): on "Scaling" (5.52 s) `f(0.5, 0) = -1\cdot f(-0.5, 0)` writes under it.
- **`Homotopy`, the video's only one.** On "comes" (6.16 s) two homotopies run together over 1.9 s with one scale s = 1 − 2t (t from 0 to 1, `smooth`): the input arrow is scaled about 0 by s, shrinking to nothing at the origin and growing out the other side to (0.5, 0); the bar stands on the arrow's tip and is scaled by s about the axis, shrinking to nothing at the origin and growing downward to −100. Its label fades as it passes 0.
- s2 (8.24 s): on "minus" (9.28 s) the bar's label sets, `-100`; on "hundred." (9.80 s) the green box `f(0.5, 0) = -100`. s3 (10.64 s): on "Scaling" (10.64 s) the banner: *Scaling the input scales the output, even when the scale is −1.*

---

## S12. Toolkit: length and the dot product (~0.5 min)

**S12.1: Toolkit: length and the dot product**
- **Norm** `‖U‖ = √(u₁² + u₂²)`; a **unit vector** has norm 1.
- **Dot product** `U · V = u₁v₁ + u₂v₂`; `U · U = ‖U‖²`.
- **The identity** `‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V`.
- **Angle:** `U · V = ‖U‖ ‖V‖ cos θ`; **orthogonal** means `U · V = 0`.
- Every linear function is `ℓ(U) = C · U` for a fixed C. Turning the axes changes none of this.

*Voiceover (recorded, F25, 32.6 s; cues s1 2.56 · s2 7.04 · s3 14.32 · s4 17.28 · s5 24.32 · s6 27.92 · s7 30.80):*
> The second set is about measuring. {s1} The norm is a vector's length, and a unit vector has length one. {s2} The dot product multiplies entry by entry and adds, and a vector dotted with itself is its length squared. {s3} The length of a difference obeys this identity. {s4} The dot product is the two lengths times the cosine of the angle, so perpendicular means dot product zero. {s5} Every linear function is a dot product with a fixed vector. {s6} And turning the axes changes none of this. {s7} This card goes in the corner too.

*Animation, slide S12-1 · Toolkit: length and the dot product*
- **The device: the first card comes back out of the dock and turns over; the new set is on its back.** On "second" (0.16 s) the docked card *Vectors in the plane* grows back to the centre; on "measuring." (1.52 s) it turns over about its vertical axis (its width eases to 0, then the back face eases out from 0), showing *Length and the dot product* in teal, six empty rows.
- s1 (2.56 s): on "norm" (2.72 s) row 1, `\|U\| = \sqrt{u_1^2 + u_2^2}`; on "unit" (4.80 s) *unit vector:* `\|U\| = 1`. s2 (7.04 s): on "dot" (7.24 s) row 2, `U\cdot V = u_1v_1 + u_2v_2`; on "itself" (11.88 s) `U\cdot U = \|U\|^2`.
- s3 (14.32 s): on "identity." (16.16 s) row 3, *the identity:* `\|U - V\|^2 = \|U\|^2 + \|V\|^2 - 2\,U\cdot V`. s4 (17.28 s): on "cosine" (19.68 s) row 4, `U\cdot V = \|U\|\,\|V\|\cos\theta`; on "perpendicular" (21.44 s) *orthogonal:* `U\cdot V = 0`, with a small right-angle mark.
- s5 (24.32 s): on "fixed" (26.80 s) row 5, lilac: `\ell(U) = C\cdot U`. s6 (27.92 s): on "turning" (28.20 s) row 6: *turning the axes changes no length and no dot product*.
- s7 (30.80 s): on "corner" (31.68 s) the card shrinks into the dock, its rows now *norm · dot product · identity · angle · ℓ = C · U · turning*.

---

## S13. Problem 11: The dot product's two rules (~0.6 min) *[1.21]*

**S13.1: Q: the dot product's two rules**
- For vectors in the plane, prove (a) `U · (V + W) = U · V + U · W` and (b) `U · V = V · U`.

*Voiceover (recorded, F26, 12.4 s; cues s1 7.60; gap 4.0 s at 8.36):*
> Problem eleven. Prove that the dot product distributes over addition, and that it doesn't care about order. {s1} Your turn. `<gap 4>`

*Animation, slide S13-1 · Q: the dot product's two rules*
- On "Problem" (0.00 s) the card slides in; pill *Problem 11 of 16 · The dot product's two rules*.
- **The device: the two rules written with amber question marks on their equals signs.** On "dot" (2.40 s) *For U, V, W in the plane, prove:*; on "distributes" (3.28 s) (a) `U\cdot(V + W) \overset{?}{=} U\cdot V + U\cdot W`.
- On "order." (6.56 s) (b) `U\cdot V \overset{?}{=} V\cdot U`.
- s1 (7.60 s): on "Your" (7.60 s) the ring fades in. **Pause:** from 8.36 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S13.2: W: write it out in entries**
- (a) `U · (V + W) = u₁(v₁ + w₁) + u₂(v₂ + w₂) = (u₁v₁ + u₂v₂) + (u₁w₁ + u₂w₂) = U · V + U · W` ✓.
- (b) `U · V = u₁v₁ + u₂v₂ = v₁u₁ + v₂u₂ = V · U` ✓.
- *The dot product gets its rules from ordinary multiplication, one entry at a time.*

*Voiceover (recorded, F27, 23.8 s; cues s1 6.08 · s2 8.64 · s3 12.08 · s4 18.96):*
> For a, write U dot, V plus W, out in entries. {s1} Multiply out the brackets and regroup. {s2} That's U dot V plus U dot W. {s3} For b, each product of two numbers can be swapped, so U dot V is V dot U. {s4} The dot product gets its rules from ordinary multiplication, one entry at a time.

*Animation, slide S13-2 · W: write it out in entries*
- On "For" (0.00 s) the card shrinks to the strip; dock row *dot product* glows. On "write" (0.72 s) `U\cdot(V + W)` writes at the left; on "entries." (4.88 s) `= u_1(v_1 + w_1) + u_2(v_2 + w_2)`.
- **The device: each outside factor reaches over its bracket with two amber arcs, one to each term inside.** s1 (6.08 s): on "Multiply" (6.08 s) u₁ throws two amber arcs, to v₁ and to w₁, then u₂ to v₂ and w₂ (`Create`, lag 0.4), and the line under them writes `= u_1v_1 + u_1w_1 + u_2v_2 + u_2w_2`. On "regroup." (7.68 s) its v-products tint blue and its w-products teal, and the next line writes sorted by colour: `= (u_1v_1 + u_2v_2) + (u_1w_1 + u_2w_2)`.
- s2 (8.64 s): on "That's" (8.64 s) a brace under the blue pair, `U\cdot V`; on "plus" (10.16 s) one under the teal pair, `U\cdot W`; on "W." (11.04 s) a ✓ and the green box *(a)*.
- s3 (12.08 s): on "b," (12.32 s) `U\cdot V = u_1v_1 + u_2v_2`; on "swapped," (14.88 s) the two factors in each product change places (`Swap`, 0.6 s): `= v_1u_1 + v_2u_2`; on "V" (17.52 s) `= V\cdot U` ✓, green box *(b)*. s4 (18.96 s): on "The" (18.96 s) the banner: *The dot product gets its rules from ordinary multiplication, one entry at a time.*

---

## S14. Problem 12: Which are unit vectors? (~0.7 min) *[1.23]*

**S14.1: Q: which are unit vectors?**
- Which are unit vectors? (a) `(3/5, 4/5)` (b) `(cos θ, sin θ)` (c) `(√0.8, √0.2)` (d) `(0.8, 0.2)`.

*Voiceover (recorded, F28, 10.5 s; cues s1 5.84; gap 4.0 s at 6.53):*
> Problem twelve. Here are four vectors. Which of them have length one? {s1} Try it. `<gap 4>`

*Animation, slide S14-1 · Q: which are unit vectors?*
- On "Problem" (0.00 s) the card slides in; pill *Problem 12 of 16 · Which are unit vectors?*
- **The device: four vectors dealt onto the card from a stack.** On "four" (2.36 s) (a) `(\tfrac35, \tfrac45)`, (b) `(\cos\theta, \sin\theta)`, (c) `(\sqrt{0.8}, \sqrt{0.2})` and (d) `(0.8, 0.2)` deal out from a small stack into a row (`LaggedStart`, lag 0.15).
- On "length" (4.48 s) the question *Which have length 1?* with a small teal unit-circle icon.
- s1 (5.84 s): on "Try" (5.84 s) the ring fades in. **Pause:** from 6.53 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S14.2: W: square the norm**
- Square each norm, so there's no square root: `‖U‖² = u₁² + u₂²`.
- (a) 9/25 + 16/25 = 1 ✓ (b) cos²θ + sin²θ = 1 ✓ (c) 0.8 + 0.2 = 1 ✓ (d) 0.64 + 0.04 = 0.68 ✗.
- Green box: **(a), (b), (c)**.
- *A vector is a unit vector exactly when its entries' squares add to 1.*

*Voiceover (recorded, F29, 30.5 s; cues s1 3.84 · s2 8.64 · s3 12.48 · s4 16.16 · s5 22.56 · s6 25.76):*
> Square each norm, so there's no square root to take. {s1} For a: nine twenty-fifths plus sixteen twenty-fifths is one. {s2} For b: cos squared plus sin squared is one. {s3} For c: point eight plus point two is one. {s4} But d gives point six four plus point oh four: point six eight. Not a unit vector. {s5} So a, b and c are the unit vectors. {s6} A vector is a unit vector exactly when its entries' squares add to one.

*Animation, slide S14-2 · W: square the norm*
- On "Square" (0.00 s) the card shrinks to the strip; dock row *norm* glows. On "norm," (0.80 s) `\|U\| = \sqrt{u_1^2 + u_2^2}` writes; on "root" (2.56 s) the root sign lifts off and fades, leaving `\|U\|^2 = u_1^2 + u_2^2`.
- **The device: a gauge for each vector, marked at 1 and filled by its two squared entries stacked end to end.** Four empty horizontal gauges set, one per vector, each with a teal mark at 1. s1 (3.84 s): on "nine" (4.88 s) (a)'s gauge fills to 9/25; on "sixteen" (6.24 s) a second bar of 16/25 stacks on it; on "one." (7.92 s) it meets the mark exactly ✓.
- s2 (8.64 s): on "cos" (9.60 s) (b)'s `\cos^2\theta`, on "sin" (10.64 s) `\sin^2\theta`, meeting the mark on "one." (11.68 s) ✓ (drawn at θ = 40°, *for example; true for every θ*). s3 (12.48 s): on "point" (13.52 s) (c)'s 0.8, on "two" (14.72 s) its 0.2, on "one." (15.36 s) ✓.
- s4 (16.16 s): on "six" (17.60 s) (d)'s 0.64; on "oh" (18.80 s) 0.04; on "eight." (20.24 s) the bar stops at 0.68, short of the mark, the 0.32 gap red; on "Not" (21.00 s) ✗.
- s5 (22.56 s): on "a," (22.88 s) the green box *(a), (b), (c)*. s6 (25.76 s): on "vector" (25.92 s) the banner: *A vector is a unit vector exactly when its entries' squares add to 1.*

---

## S15. Problem 13: Find the vector C (~0.8 min) *[1.25]*

**S15.1: Q: find the vector C**
- ℓ is linear with `ℓ(2, 1) = 3` and `ℓ(1, 1) = 2`. Find C with `ℓ(U) = C · U`.

*Voiceover (recorded, F30, 16.4 s; cues s1 11.68; gap 4.0 s at 12.43):*
> Problem thirteen. A linear function sends two, one to three, and one, one to two. Find the vector C so that the function is dot with C. {s1} Your turn. `<gap 4>`

*Animation, slide S15-1 · Q: find the vector C*
- On "Problem" (0.00 s) the card slides in; pill *Problem 13 of 16 · Find the vector C*.
- **The device: the values hung on their input points as lilac tags, and a blank arrow for C.** On "two," (3.36 s) a dot at (2, 1) on a small grid; on "three," (4.64 s) a lilac tag *3* hangs from it. On "one," (5.36 s) a dot at (1, 1); on "two." (6.36 s) a tag *2*.
- On "vector" (7.68 s) a dashed arrow from 0 labelled `C = ?`; on "dot" (9.92 s) `\ell(U) = C\cdot U` on the card.
- s1 (11.68 s): on "Your" (11.68 s) the ring fades in. **Pause:** from 12.43 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S15.2: W: two values, two equations again**
- Call `C = (p, q)`, so `ℓ(x, y) = px + qy`. The values give `2p + q = 3` and `p + q = 2`.
- Subtract: `p = 1`, so `q = 1`. Green box: **C = (1, 1)**, `ℓ(x, y) = x + y`.
- Checks: 2 + 1 = 3 ✓, 1 + 1 = 2 ✓.
- *Every linear function on the plane is "dot with some fixed vector".*

*Voiceover (recorded, F31, 28.8 s; cues s1 5.20 · s2 11.76 · s3 15.52 · s4 19.84 · s5 24.72):*
> Call C p, q, so the function is p x plus q y. {s1} The two values give two p plus q is three, and p plus q is two. {s2} Subtract: p is one, and so q is one. {s3} C is one, one, and the function is x plus y. {s4} Check: two plus one is three, and one plus one is two. {s5} Every linear function on the plane is dot with some fixed vector.

*Animation, slide S15-2 · W: two values, two equations again*
- On "Call" (0.00 s) the card shrinks to the strip; the grid with the tagged points stays at the right; dock row *ℓ = C · U* glows. On "p," (0.72 s) `C = (p, q)`, p and q amber; on "function" (2.48 s) `\ell(x, y) = px + qy`.
- s1 (5.20 s): on "two" (7.20 s) `2p + q = 3`; on "p" (9.76 s) `p + q = 2` under it.
- **The device: the difference of the two inputs read as an input in its own right.** s2 (11.76 s): on "Subtract:" (11.76 s) an amber arrow draws on the grid from (1, 1) to (2, 1), labelled `(1, 0)`, and the two tags subtract beside it, `3 - 2 = 1`; the equations subtract at the left. On "p" (12.88 s) `p = \ell(1, 0) = 1`. On "q" (14.32 s) `q = 1`.
- s3 (15.52 s): on "C" (15.52 s) the dashed `C = ?` arrow becomes the solid arrow (1, 1), and the green box `C = (1, 1)`; on "x" (18.32 s) `\ell(x, y) = x + y`.
- s4 (19.84 s): on "two" (20.72 s) `C\cdot(2, 1) = 2 + 1 = 3` ✓; on "one" (22.64 s) `C\cdot(1, 1) = 1 + 1 = 2` ✓. s5 (24.72 s): on "Every" (24.72 s) the banner: *Every linear function on the plane is "dot with some fixed vector".*

---

## S16. Problem 14: The square of a sum (~0.7 min) *[1.27]*

**S16.1: Q: the square of a sum**
- Given `‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V` (written out, never cited), show `‖U + V‖² = ‖U‖² + ‖V‖² + 2U · V`.

*Voiceover (recorded, F32, 13.2 s; cues s1 8.56; gap 4.0 s at 9.25):*
> Problem fourteen. You know the identity for the length of a difference. Use it to get the identity for the length of a sum. {s1} Try it. `<gap 4>`

*Animation, slide S16-1 · Q: the square of a sum*
- On "Problem" (0.00 s) the card slides in; pill *Problem 14 of 16 · The square of a sum*.
- **The device: the known identity and the target set one above the other, their two differences lit amber.** On "identity" (2.32 s) *Given:* `\|U - V\|^2 = \|U\|^2 + \|V\|^2 - 2\,U\cdot V`.
- On "sum." (7.60 s) *Show:* `\|U + V\|^2 = \|U\|^2 + \|V\|^2 + 2\,U\cdot V` under it, and the two signs where they differ (inside the norm, and before the 2) light amber in both lines.
- s1 (8.56 s): on "Try" (8.56 s) the ring fades in. **Pause:** from 9.25 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S16.2: W: put −V in place of V**
- Put −V in place of V: `U − (−V) = U + V`, `‖−V‖ = ‖V‖`, `U · (−V) = −U · V`.
- So `‖U + V‖² = ‖U‖² + ‖V‖² + 2U · V` ✓. That's the whole proof.
- In the picture, U + V and U − V are the two diagonals of the parallelogram.
- *Swap V for −V, and the identity for a difference becomes the identity for a sum.*

*Voiceover (recorded, F33, 29.9 s; cues s1 2.80 · s2 9.92 · s3 20.00 · s4 24.08):*
> Put minus V in place of V. {s1} The difference becomes a sum, minus V has the same length as V, and the dot product changes sign. {s2} So the length of U plus V, squared, is the length of U squared, plus the length of V squared, plus twice U dot V. That's the whole proof. {s3} In the picture, these are the two diagonals of the parallelogram. {s4} Swap V for minus V, and the identity for a difference becomes the identity for a sum.

*Animation, slide S16-2 · W: put −V in place of V*
- On "Put" (0.00 s) the card shrinks to the strip, the given identity moving to the left; dock row *identity* glows.
- **The device: an amber −V chip dropped into every V slot of the identity.** On "V" (0.72 s) an amber chip `-V` sets above the identity; on "place" (1.28 s) three copies fly into its three V slots (`TransformFromCopy`): `\|U - (-V)\|^2 = \|U\|^2 + \|-V\|^2 - 2\,U\cdot(-V)`.
- s1 (2.80 s): on "difference" (2.88 s) `U - (-V)` rewrites to `U + V`; on "minus" (4.80 s) `\|-V\|` to `\|V\|`; on "dot" (7.68 s) `-2\,U\cdot(-V)` lights, and on "changes" (8.48 s) its minus sign gains a vertical stroke and becomes a plus: `+2\,U\cdot V`.
- s2 (9.92 s): the clean identity writes below in green as it is read: on "length" (10.16 s) `\|U + V\|^2 =`, on "length" (12.96 s) `\|U\|^2`, on "length" (14.84 s) `+ \|V\|^2`, on "twice" (16.48 s) `+ 2\,U\cdot V`; on "proof." (19.04 s) ✓.
- s3 (20.00 s): on "picture," (20.24 s) a parallelogram on U and V at the right (*for example*); on "diagonals" (21.76 s) its two diagonals draw in teal, U + V from 0 and U − V from V to U, each labelled with its identity, the ± amber. s4 (24.08 s): on "Swap" (24.08 s) the banner: *Swap V for −V, and the identity for a difference becomes the identity for a sum.*

---

## S17. Problem 15: Coefficients by dot product (~1.2 min) *[1.29]*

**S17.1: Q: coefficients by dot product**
- C and D are orthogonal and nonzero, and `U = aC + bD`.
- (a) Dot both sides with C to show `a = C · U / ‖C‖²`. (b) Find a formula for b.
- (c) If `(8, 9) = a(3/5, 4/5) + b(−4/5, 3/5)`, find a.

*Voiceover (recorded, F34, 20.9 s; cues s1 16.32; gap 4.0 s at 16.93):*
> Problem fifteen. C and D are perpendicular, and U is a C plus b D. Dot both sides with C to find a formula for a, then find one for b. Then use it to find a for this example. {s1} Your turn. `<gap 4>`

*Animation, slide S17-1 · Q: coefficients by dot product*
- On "Problem" (0.00 s) the card slides in; pill *Problem 15 of 16 · Coefficients by dot product*.
- **The device: two perpendicular arrows and their right-angle mark, with U hung with its unknown recipe.** On "C" (1.92 s) C and D grow from 0 (*for example*); on "perpendicular," (3.20 s) a teal right-angle mark draws between them. On "U" (4.56 s) U grows, and on "a" (5.28 s) the tag `U = aC + bD` hangs from its tip, a and b amber.
- On "Dot" (7.68 s) part (a): *Dot both sides with C to show* `a = \dfrac{C\cdot U}{\|C\|^2}`; on "b." (12.24 s) part (b): *Find a formula for b*. On "example." (14.96 s) part (c): `(8, 9) = a(\tfrac35, \tfrac45) + b(-\tfrac45, \tfrac35)`, *find a*.
- s1 (16.32 s): on "Your" (16.32 s) the ring fades in. **Pause:** from 16.93 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S17.2: W: (a) and (b), dot and divide**
- Dot with C: `C · U = a C · C + b C · D`. C · D = 0 (perpendicular), C · C = ‖C‖².
- Green box (a): **a = C · U / ‖C‖²**.
- Green box (b): dot with D instead, **b = D · U / ‖D‖²**.

*Voiceover (recorded, F35, 17.8 s; cues s1 1.76 · s2 9.68 · s3 14.64):*
> Dot both sides with C. {s1} The C dot D term is zero, because they're perpendicular, and C dot C is the length of C, squared. {s2} Divide, and a is C dot U, over the length of C squared. {s3} Dot with D instead, and you get b the same way.

*Animation, slide S17-2 · W: (a) and (b), dot and divide*
- On "Dot" (0.00 s) the card shrinks to the strip; the picture of C, D and U stays at the right; dock row *angle* glows. On "sides" (0.64 s) both sides of `U = aC + bD` take a `C\cdot`: `C\cdot U = a\,C\cdot C + b\,C\cdot D`.
- s1 (1.76 s): on "zero," (3.92 s) a copy of the teal right-angle mark lifts off the picture and settles on the `b\,C\cdot D` term, which collapses to 0 and falls away; on "perpendicular," (5.04 s) the grey reason *C ⟂ D*. On "squared." (8.64 s) `C\cdot C` becomes `\|C\|^2`: `C\cdot U = a\,\|C\|^2`.
- **`TransformMatchingTex`, the video's only matching transform.** s2 (9.68 s): on "Divide," (9.68 s) the equation, set as the parts `C\cdot U`, `=`, `a`, `\|C\|^2`, re-forms as `a`, `=`, `{C\cdot U`, `\over`, `\|C\|^2}` over 1.0 s (`key_map` pairing the two numerator parts and the two denominator parts): a glides to the left of the equals sign, C · U rises into the numerator and ‖C‖² drops under it. On "squared." (13.60 s) the green box *(a)* `a = \dfrac{C\cdot U}{\|C\|^2}`.
- s3 (14.64 s): on "D" (15.12 s) the same steps run again in grey miniature with D in place of C; on "way." (17.28 s) the green box *(b)* `b = \dfrac{D\cdot U}{\|D\|^2}`.

**S17.3: W: (c), one dot product**
- `C = (3/5, 4/5)`, `D = (−4/5, 3/5)`: both have length 1 and `C · D = 0`, so no dividing is needed.
- `a = C · (8, 9) = 24/5 + 36/5 = 12`. Green box: **a = 12**.
- b = −1, and `12C − D = (8, 9)` ✓. On the grid: twelve steps along C, one back along D.
- *With perpendicular directions, each coefficient is one dot product. There's no system to solve.*

*Voiceover (recorded, F36, 33.7 s; cues s1 6.56 · s2 11.28 · s3 17.60 · s4 22.96 · s5 27.68):*
> Here C is three fifths, four fifths, and D is minus four fifths, three fifths. {s1} Both have length one, and they're perpendicular, so no dividing is needed. {s2} a is C dot eight, nine: twenty-four fifths plus thirty-six fifths, which is twelve. {s3} b comes out to minus one, and twelve C minus D is eight, nine. {s4} On the grid, that's twelve steps along C, and one back along D. {s5} With perpendicular directions, each coefficient is one dot product. There's no system to solve.

*Animation, slide S17-3 · W: (c), one dot product*
- On "Here" (0.00 s) a plane sets at the right, drawn small so that (8, 9) fits; dock row *dot product* glows. On "C" (0.40 s) `C = (\tfrac35, \tfrac45)` and its arrow; on "D" (3.28 s) `D = (-\tfrac45, \tfrac35)` and its arrow.
- s1 (6.56 s): on "length" (6.96 s) a teal unit circle draws through both tips; on "perpendicular," (8.32 s) the right-angle mark. On "dividing" (9.76 s) the `\|C\|^2` under the formula from S17-2 becomes 1 and drops away: `a = C\cdot U`.
- **The device: a coordinate as a shadow: (8, 9) dropped perpendicularly onto C's line lands 12 C-lengths out.** s2 (11.28 s): on "eight," (12.56 s) the point (8, 9) pops, C's line extends through the plane, and a dashed perpendicular drops from (8, 9) onto it. On "twenty-four" (13.80 s) `\tfrac{24}{5}` and on "thirty-six" (15.04 s) `+ \tfrac{36}{5}` write; on "twelve." (16.56 s) a teal brace from 0 to the foot reads 12, and the green box `a = 12`.
- s3 (17.60 s): on "minus" (18.56 s) a second dashed perpendicular drops onto D's line and lands one D-length behind 0: `b = -1`. On "twelve" (19.92 s) `12C - D = (8, 9)` writes, ✓ on "nine." (22.08 s).
- s4 (22.96 s): on "grid," (23.20 s) the grid of lines parallel to C and D fades in (the address grid of S3-2, called back); on "twelve" (24.08 s) the path 12C lights along C's line; on "back" (26.16 s) one step back along D lands on (8, 9). s5 (27.68 s): on "With" (27.68 s) the banner: *With perpendicular directions, each coefficient is one dot product. There's no system to solve.*

---

## S18. Problem 16: Turn the axes (~0.8 min) *[1.31]*

**S18.1: Q: turn the axes**
- Write `U = (1, 0)` and `V = (2, 2)` in the coordinate system turned π/4 (45°) counterclockwise.

*Voiceover (recorded, F37, 16.2 s; cues s1 11.60; gap 4.0 s at 12.20):*
> Last one, problem sixteen. Turn the coordinate axes forty-five degrees counterclockwise. What are the new coordinates of one, zero, and two, two? {s1} Try it. `<gap 4>`

*Animation, slide S18-1 · Q: turn the axes*
- On "Last" (0.00 s) the card slides in; pill *Problem 16 of 16 · Turn the axes*.
- **The device: the new axes drawn over the old at 45°, with a curved arrow for the turn.** On "Turn" (2.80 s) the old axes x, y set on the card (kept clear of the top-right corner); on "forty-five" (4.32 s) dashed teal axes x′ and y′ draw at 45°; on "counterclockwise." (5.52 s) a curved amber arrow runs from x to x′, labelled `\tfrac{\pi}{4}`.
- On "one," (8.88 s) U = (1, 0) grows; on "two," (10.40 s) V = (2, 2). The card reads *Write U and V in the turned coordinates*.
- s1 (11.60 s): on "Try" (11.60 s) the ring fades in. **Pause:** from 12.20 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S18.2: W: dot with the new axes**
- The new unit axes `E₁′ = (√2/2, √2/2)`, `E₂′ = (−√2/2, √2/2)` are perpendicular unit vectors, so each new coordinate is a dot product (as in problem 15).
- U: `x′ = √2/2`, `y′ = −√2/2`, 45° below the new axis. V: `x′ = 2√2`, `y′ = 0`, right on it.
- Green box: **U = (√2/2, −√2/2), V = (2√2, 0)**. Check: lengths 1 and 2√2; U · V = 2 in both systems.
- *Turning the axes changes coordinates, but never lengths or dot products.*

*Voiceover (recorded, F38, 34.6 s; cues s1 3.36 · s2 11.68 · s3 19.92 · s4 25.04 · s5 27.12 · s6 29.92):*
> Here are the old axes, with U and V. {s1} The new axes point along these two perpendicular unit vectors, so each new coordinate is a dot product, just like the last problem. {s2} One, zero comes out as root two over two, minus root two over two: it's now forty-five degrees below the new axis. {s3} And two, two lands exactly on the new x axis, at two root two. {s4} So those are the new coordinates. {s5} The lengths and the dot product haven't changed. {s6} Turning the axes changes coordinates, but never lengths or dot products.

*Animation, slide S18-2 · W: dot with the new axes*
- On "Here" (0.00 s) the card shrinks to the strip; on "old" (0.56 s) the old axes with U and V, the dashed new axes over them, fill the right half; dock row *turning* glows.
- s1 (3.36 s): on "unit" (6.08 s) `E_1' = (\tfrac{\sqrt2}{2}, \tfrac{\sqrt2}{2})` and `E_2' = (-\tfrac{\sqrt2}{2}, \tfrac{\sqrt2}{2})` grow along x′ and y′ in teal; on "dot" (8.96 s) `x' = X\cdot E_1',\ \ y' = X\cdot E_2'` writes, with the grey reason *as in problem 15*.
- s2 (11.68 s): on "One," (11.68 s) U lights; on "root" (13.28 s) `x' = U\cdot E_1' = \tfrac{\sqrt2}{2}`; on "minus" (14.64 s) `y' = U\cdot E_2' = -\tfrac{\sqrt2}{2}`.
- **The device: the whole picture turned back by 45° so the new axes stand square.** On "forty-five" (17.04 s) everything on the plane (old axes, new axes, U and V) turns −45° about the origin (`Rotate`, 1.0 s) until x′ is horizontal: U now hangs visibly 45° below it, its dashed feet on x′ and y′ at √2/2 and −√2/2.
- s3 (19.92 s): on "two," (20.24 s) V lights; on "exactly" (21.28 s) a teal glow runs along it, lying flat on x′; on "root" (24.00 s) `x' = 2\sqrt2,\ \ y' = 0`. s4 (25.04 s): on "coordinates." (26.00 s) the green box `U = (\tfrac{\sqrt2}{2}, -\tfrac{\sqrt2}{2}),\ \ V = (2\sqrt2, 0)`.
- s5 (27.12 s): on "lengths" (27.36 s) the teal check `\|U\| = 1,\ \|V\| = 2\sqrt2` in both systems; on "product" (28.36 s) `U\cdot V:\ 1\cdot2 + 0\cdot2 = 2 = \tfrac{\sqrt2}{2}\cdot2\sqrt2 + (-\tfrac{\sqrt2}{2})\cdot0`. s6 (29.92 s): on "Turning" (29.92 s) the banner: *Turning the axes changes coordinates, but never lengths or dot products.*

---

## S19. Outro (~0.1 min)

**S19.1: Sixteen answers**
- That's all sixteen.
- If one tripped you up, go back to its four seconds and try it again before you watch the answer.
- *Pause and Plot: In the Plane*, with the ring as its logo.

*Voiceover (recorded, F39, 7.2 s; cues s1 0.16 · s2 4.72):*
> {s1} [warm] That's all sixteen. If one tripped you up, go back to its four seconds, {s2} and try it again before you watch the answer.

*Animation, slide S19-1 · Sixteen answers*
- **The device: the sixteen tiles of S0-1 return, now green, each with its ✓ (callback), and each gets its ring back.** s1 (0.16 s): on "That's" (0.16 s) sixteen small green tiles, numbered 1 to 16, each with a ✓, fill a 4 × 4 grid in order (`LaggedStart(FadeIn)`, lag 0.06, 1.2 s).
- On "back" (3.28 s) a thin amber ring draws round every tile, row by row (`LaggedStart(Create)`, lag 0.1): *its four seconds*.
- s2 (4.72 s): on "try" (4.96 s) the grid dims and the title card sets: *Pause and Plot: In the Plane*, with the countdown ring as its logo.
- On "answer." (6.56 s) the logo ring's arc draws full once (0.5 s), then everything holds to the end.

---

## Appendix A: Facts and corrections

**The source's answer key has one wrong answer in this part:**
1. **Problem 16 (1.31, S18).** The printed key (PDF p. 428) gives `U = (−1/√2, 1/√2)`, `V = (2√2, 0)`. The V is right; the U is not. Turning the axes π/4 counterclockwise makes the new unit axes `E₁′ = (√2/2, √2/2)` and `E₂′ = (−√2/2, √2/2)`, and the new coordinates of (1, 0) are `(1, 0) · E₁′ = √2/2` and `(1, 0) · E₂′ = −√2/2`: U sits 45° *below* the new x′ axis. The key's U also breaks the toolkit's own rule: with it, `U · V = (−1/√2)(2√2) + (1/√2)(0) = −2` in the new axes, but `U · V = 1 · 2 + 0 · 2 = 2` in the old ones. The video shows the corrected answer, **U = (√2/2, −√2/2)**, using the same convention that gives the key's own V, and never mentions the key (as the voice already does).

**Carried from the series outline:**
2. **Problem 1 (1.1)** is a ruler estimate on a picture. The picture is redrawn to the exact proportions of the source figure (Figure 1.2), read from the PDF's vector data: U at (41.10, 7.09) and cU at (143.85, 24.80) from 0, so c = 143.85/41.10 = 3.50 (by x), 24.80/7.09 ≈ 3.498 (by y), and the line's slope is 9.8°. The source draws −U at (−40.39, −7.09), 0.983 of U's length; here −U is drawn at exactly −U, a difference no ruler on the picture would show, so the check "−U is one unit on the other side" (S2.2) is exact.
3. **Problem 5 (1.9)** depends on its picture: U, then V, then W run tip to tail round the triangle. Redrawn with that direction (S6.1, *redrawn*), using U = (4, 0), V = (0.8, 2.4), W = (−4.8, −2.4), so W is the long side (‖W‖ = √28.8 ≈ 5.37 against 4 and √6.4 ≈ 2.53).
4. **Problem 9 (c)** needs n ≥ 2, so that the turn by 2π/n is not a full turn. The card and the note in S10.3 say so; the voice says "with n at least two".
5. **Problem 14 (1.27)** cites "equation (1.8)" in the source. The card writes the identity out instead.
6. **No source numbers on screen:** only *Problem k of 16*; "problem fifteen" in F38's voice points back within this video.

**Every number on screen, checked** (exact fractions in Python, `fractions.Fraction`, and floats where noted):
1. **P1:** 143.85/41.10 = 3.5000; ‖cU‖/‖U‖ = 3.49994; slope atan(7.09/41.10) = 9.79°, atan(24.80/143.85) = 9.78°. The answer is an estimate, shown as `c ≈ 3.5`.
2. **P2:** aU + bV = (a + b, −a + b). (a): b = 0, a = 0. (b): 2b = 6, b = 3, a = −1; −(1, −1) + 3(1, 1) = (−1 + 3, 1 + 3) = (2, 4) ✓. (c): a = (x − y)/2, b = (x + y)/2; at (2, 4), a = −1, b = 3 ✓; at the sample point (3, 1), a = 1, b = 2, and 1(1, −1) + 2(1, 1) = (3, 1) ✓. The matrix with columns U and V is `[[1, 1], [−1, 1]]`: √2 times a turn of −45°, so its grid is square and turned 45°; it sends (−1, 3) to (2, 4).
3. **P3:** p + 2q = 3, 2p + 3q = 5; twice the first is 2p + 4q = 6; minus the second gives q = 1; p = 3 − 2 = 1. Checks 1 + 2 = 3, 2 + 3 = 5.
4. **P4** (*for example* U = (3, 1), V = (1, 2)): slope of the side from V to U + V = ((1 + 2) − 2)/((3 + 1) − 1) = 1/3 = slope of U.
5. **P5:** U + V + W = (4 + 0.8 − 4.8, 0 + 2.4 − 2.4) = (0, 0).
6. **P6:** p = 1, q = −8.
7. **P7:** a = 11/8, b = 7/8: a + 3b = 11/8 + 21/8 = 4; 3a + b = 33/8 + 7/8 = 5.
8. **P8:** 4(1, 2) = (4, 8); 2(2, 4) = (4, 8); −3(1, 2) + 7/2 (2, 4) = (−3 + 7, −6 + 14) = (4, 8). All three addresses satisfy a + 2b = 4: 4, 0 + 4, −3 + 7. 4U − 2V = (4 − 4, 8 − 8) = 0.
9. **P9:** U, V, W at 30°, 150°, 270°: (√3/2, 1/2), (−√3/2, 1/2), (0, −1), summing to 0. The sine sum at θ = 0.3, 1.1, 2.0 and the five-point cosine sum: |sum| < 4 × 10⁻¹⁶ (float). The readout in S10.3 is clamped to show 0.00 when |sum| < 0.005, so float noise never prints −0.00. The 72° turn is 2π/5.
10. **P10:** (0.5, 0) = −1 · (−0.5, 0); f(0.5, 0) = −100. In S11.2 the bar over each point is f along the x axis, f(t, 0) = −200t, which the homotopy keeps exact at every instant (the bar scales by the same s as the input).
11. **P12:** (3/5)² + (4/5)² = 9/25 + 16/25 = 1; 0.8 + 0.2 = 1; 0.64 + 0.04 = 0.68 (= 17/25), short of 1 by 0.32. Gauge (b) drawn at θ = 40°: cos² 40° ≈ 0.587, sin² 40° ≈ 0.413.
12. **P13:** 2p + q = 3, p + q = 2 ⇒ p = 1, q = 1. (2, 1) − (1, 1) = (1, 0); 3 − 2 = 1 = ℓ(1, 0) = p. C · (2, 1) = 3, C · (1, 1) = 2.
13. **P14** (*for example* U = (3, 1), V = (1, 2)): ‖U + V‖² = ‖(4, 3)‖² = 25 = 10 + 5 + 2 · 5; ‖U − V‖² = ‖(2, −1)‖² = 5 = 10 + 5 − 2 · 5.
14. **P15:** C · C = 9/25 + 16/25 = 1; D · D = 16/25 + 9/25 = 1; C · D = −12/25 + 12/25 = 0. a = C · (8, 9) = 24/5 + 36/5 = 60/5 = 12; b = D · (8, 9) = −32/5 + 27/5 = −1; 12C − D = (36/5 + 4/5, 48/5 − 3/5) = (8, 9). C's direction is atan(4/3) ≈ 53.13°; ‖(8, 9)‖ = √145 ≈ 12.04.
15. **P16:** E₁′ · E₂′ = −1/2 + 1/2 = 0, each of length 1. U · E₁′ = √2/2, U · E₂′ = −√2/2; V · E₁′ = 2√2, V · E₂′ = 0. ‖U‖ = 1, ‖V‖ = 2√2 ≈ 2.83; U · V = 2 in both systems ((√2/2)(2√2) + (−√2/2)(0) = 2).
16. **Runtime:** 889.27 s of speech over 39 frames; with 39 × 0.6 s ≈ 23.4 s of tails and holds, ≈ 912.7 s ≈ 15:13.

**Drawn here, not in the source, and labelled on screen:** the pocket pictures on the Toolkit card and its P, Q (S1.1, *for example*); U = (3, 1), V = (1, 2) (S5.1–S5.2, S16.2, *for example*); the sample point (3, 1) (S3.3); the address plane and its line a + 2b = 4 (S9.2); the hypothetical sum arrow S (S10.2, *illustration*); θ = 20° and n = 5 (S10.3, *for example*); θ = 40° on gauge (b) (S14.2); the C, D, U picture (S17.1–S17.2, *for example*). The triangle (S6.1) and the three points at 30°, 150°, 270° (S10.1) are *redrawn* from the source's pictures. The ruler, the test lamps, the gauges, the rung and the walker are presentation, not data.

## Appendix B: Pronunciation (as recorded)

A record of what the voice already says, not a to-do. From `narration/main/F*.txt`; the spoken forms are the written ones below.

| On screen | Recorded as |
|---|---|
| (2, 4), (x, y) | "two, four", "x, y" (a comma pause, no brackets) |
| U = (1, −1) | "U is one, minus one" |
| aU + bV, cU | "a U plus b V", "c U", "c times U" |
| u₁ − 8u₂ | "u one minus eight u two" |
| px + qy | "p x plus q y" |
| (x + y)/2, (x − y)/2 | "half of x plus y", "half of x minus y" |
| 11/8, 7/8, 7/2 V | "eleven eighths", "seven eighths", "seven halves of V" |
| 9/25, 16/25 | "nine twenty-fifths", "sixteen twenty-fifths" |
| 0.8, 0.64, 0.04, 0.68 | "point eight", "point six four", "point oh four", "point six eight" |
| −0.5, 0.5 | "minus a half", "a half" |
| 3/5, −4/5, 24/5, 36/5 | "three fifths", "minus four fifths", "twenty-four fifths", "thirty-six fifths" |
| U · V, U · (V + W) | "U dot V", "U dot, V plus W" |
| ‖U‖², ‖C‖² | "the length of U squared", "the length of C squared" |
| cos θ, sin θ, cos² + sin² | "cos theta", "sin theta", "cos squared plus sin squared" |
| √2/2, 2√2 | "root two over two", "two root two" |
| 120°, 45° | "a hundred and twenty degrees", "forty-five degrees" |
| 2π/n | "one n-th of a circle" |
| −U + 3V | "one step back along U, then three along V" |

Audio tags: `[warm]` at the start of F01 and in F39, followed in F01 by the neutral reset `[clear, steady voice]`. No `[whispers]`.

## Appendix C: Build plan for Manim CE

A Manim project in `products/pause-and-plot/part1/manim/`, built by copying the *Arrows and Angles* kit and tools and adapting them. **No TTS is run.**

```
manim/
  kit.py             copied from arrows-and-angles/manim/kit.py, adapted (below)
  timing.json        built from deck/audio/FNN.js by tools/timing.mjs
  audio/F01.mp3 … F39.mp3     copied unchanged from deck/audio/
  sfx/               tick, chime, pop, … copied from deck/sfx/
  fonts/             Figtree, JetBrains Mono, Noto Sans TTFs + OFL.txt (copied)
  scenes/f01.py … f39.py      one Scene class per frame: F01 … F39
  tools/render.sh, timing.mjs, stills.py, concat.py, meta.py   (copied)
  out/pause-and-plot-part1.mp4, chapters.txt, pause-and-plot-part1.srt
```

1. **Environment.** Manim CE 0.22.1 (the scratchpad `manimenv`). LaTeX is TinyTeX, **not on the default PATH**: every manim command runs after `export PATH="$PATH:$HOME/Library/TinyTeX/bin/universal-darwin"`, which `tools/render.sh` already does.
2. **Copy unchanged:** `fonts/`, `tools/render.sh`, `tools/words.py`, the palette, the text helpers (`T`, `N`, `X`, `mixed`, `note`, `check`, `cross`, `card`, `boxed`), `plane`, `vec`, `pvec`, `dot`, `Cells`, `Machine`, and the `Kit` mixin's timing (`at`, `room`, `fit`, `key_time`), `sfx`, `ring`, `countdown` and `finish`. `countdown()` reads `gaps[0]`, which is right for every question slide here (one gap each, at the end).
3. **Change in `kit.py`:**
   - `SECTIONS`: the 20 sections of this outline with their frame counts (1, 1, 2, 3, 2, 2, 2, 2, 2, 2, 3, 2, 1, 2, 2, 2, 2, 3, 2, 1 = 39). The pill text for a problem is *Problem k of 16 · short title*.
   - `chrome()`: the progress bar computes its segment width from the frame total (39) and the group count (20) instead of the hard-coded 30 and 9.
   - Drop the *Arrows and Angles* elements this video doesn't use (`Pair4`, `protractor`); keep `Machine` and add a `lamps(machine, labels)` helper for S7.
   - **Add the frame template** (recurring element 3): `qcard(*lines, pic=None)` (slides in from the left; keeps the top-right corner clear), `to_strip(card)` (the shrink to a strip along the top, 0.6 s), `answer(tex, label=None)` (the green box), and `banner(text)` (rises from the bottom, above the progress bar).
   - **Add the Toolkit card and dock** (recurring element 4): `Toolkit(title, rows)` with `.dock()` (scale 0.28 to the top-right) and `.glow(row)`; `dock(rows, lit)` builds the docked card directly for work scenes, with the given row glowing amber. `Base` subclasses for question slides never add it.
   - The ring's demo variant for S0-1: `ring(center, demo=True)` counts 4 → 1 in 1.0 s.
4. **Scene bases:** `Base(Kit, Scene)` for all 39 scenes. No `ThreeDScene`, no `MovingCameraScene` and no `LinearTransformationScene` is needed: S3-2's `ApplyMatrix` runs on a plain `NumberPlane` in a plain `Scene` (a test confirmed the transform is exact there, see 6), which also avoids the *Arrows and Angles* build note that `LinearTransformationScene.apply_matrix` failed on its grid.
5. **Audio and timing.** Copy `deck/audio/F01.mp3 … F39.mp3` to `manim/audio/`. In `tools/timing.mjs` change the loop to 39. Each scene adds its audio at t = 0, then `self.at(key)` before each `play`, with key a cue (`'s2'`) or a recorded word time (`'15.12s'`), exactly as written in this outline; `self.finish()` ends each scene at its audio + 0.3 s and fails if any motion ran past the recorded end.
6. **Showpieces, and what the small tests showed** (scratchpad `pause-and-plot-part1-mtest/`, `-ql -s` stills only):
   - **S3-2 `ApplyMatrix`:** `ApplyMatrix([[1, 1], [-1, 1]], VGroup(plane, arrows, dot), about_point=plane.c2p(0, 0))` on a `NumberPlane` placed off-centre at the right. **Tested:** the dot at plane coordinates (−1, 3) landed exactly on the scene point of (2, 4) (printed positions equal), and the grid came out square and turned 45°. The axis labels *a*, *b* ride along as part of the group.
   - **S6-2 `TracedPath`:** `TracedPath(walker.get_center, stroke_color=TEAL, stroke_width=4)` added before the walk; the net-trip arrow is `always_redraw`-free: an `Arrow` with an `add_updater` that `put_start_and_end_on(home, walker)` and hides itself under 0.05 units. After the walk the trace is replaced by a static polyline of the three sides so later fades are clean.
   - **S10-3 `ValueTracker`:** θ as a `ValueTracker`; points, leaders and bars rebuilt with `always_redraw`; the readout a `DecimalNumber(num_decimal_places=2)` whose updater sets `0` when |sum| < 0.005 (float noise would otherwise flicker to −0.00).
   - **S11-2 `Homotopy`:** two `Homotopy` animations in one `play`, sharing s = 1 − 2t: the input arrow `h(x, y, z, t) = (x₀ + (x − x₀)s, y, z)` about the origin x₀, and the bar `h = (x₀ + (x_c − x₀)s + (x − x_c), y₀ + (y − y₀)s, z)` so it stays on the arrow's tip. **Tested:** at t = 1 the arrow points to +0.5 with its tip flipped correctly, and the bar hangs below the axis at full height.
   - **S17-2 `TransformMatchingTex`:** source `MathTex(r"C\cdot U", "=", "a", r"\,", r"\|C\|^2")`, target `MathTex("a", "=", r"{C\cdot U", r"\over", r"\|C\|^2}")`, with `key_map={r"C\cdot U": r"{C\cdot U", r"\|C\|^2": r"\|C\|^2}"}`. **Tested:** the split `\over` target renders as a proper fraction, and with this `key_map` (equal glyph counts on each side, 3 and 4) it builds without the `zip()` error *Arrows and Angles* met; the key-mapped parts move as `FadeTransformPieces`, `a` and `=` as matched `Transform`s.
   - **Also tested and then dropped:** a `MovingCameraScene` zoom for S2-2 with the chrome riding the frame by updater (it works: the pill stays put on screen at 0.3×). It was dropped because the series ledger already has three zooms; S2-2 is plain.
   - All showpiece parameters are unchecked at full size; each is checked on a 1920×1080 still before its scene is built.
7. **Render.** `tools/render.sh preview F01 …` for the storyboard (960×540, 15 fps), `tools/render.sh full F01 … F39` for the final (1920×1080, 30 fps), one MP4 per frame with its audio on the timeline.
8. **Assembly.** `tools/concat.py` with `fids` for 39 frames and the output name `out/pause-and-plot-part1.mp4`: each clip ends at its audio + 0.3 s and gets a further 0.3 s hold, so scene-to-scene gaps are ~0.6 s; expected length about 15:13. ffmpeg is the bundled binary at `products/sketches-are-cheap/video/node_modules/@remotion/compositor-darwin-arm64/ffmpeg` with `DYLD_LIBRARY_PATH` set to that folder (already in the copied tools).
9. **Captions and sidecars.** `tools/meta.py` (renamed outputs): `out/chapters.txt` (one line per section, from the cumulative scene starts: *Intro*, *Toolkit: vectors in the plane*, *Problem 1: Measure c*, …), `out/pause-and-plot-part1.srt` from `timing.json`'s words, the thumbnail, and the local player deck in `../remake/deck`.
10. **Order.** Stills first (`tools/stills.py extract`): at every cue and every quoted word in this outline, and once mid-gap on each question slide to confirm only the ring moves. Review them against this outline and the rules: one moving idea, nothing moving in silence or during a gap, the top-right clear under the ring and no dock on question slides, real subscripts, 1/2 not ½, ⇒ not ⟹. Then render all 39, then assemble.
11. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Same frames, new pictures.** Every slide keeps its recorded frame; the screen is redrawn in Manim, one device per slide (Appendix F).
- **One outline per part.** This file covers part 1 only. The series outline (`../OUTLINE.md`) is left as it was; its frame template, Toolkit cards, colour code and motifs are carried over here.
- **The series motifs, reworked for variety:**
  - **The Skewed Grid** is no longer a recurring element. It is born once, as S3-2's showpiece (a square address grid carried onto the U, V grid), and called back by name in S3-3 and S17-3.
  - **Problem 8 does not collapse a grid onto a red line.** That is *Arrows and Angles*' signature showpiece (its S2-2). Here the dependence shows in the plane of addresses, where the addresses of (4, 8) form a whole line; the line y = 2x is simply drawn red at the end.
  - **List, Point, Arrow** is not a recurring element; S8-2 stands its cell rows upright as columns, and nothing else uses cell rows.
  - **The Linear Machine** stays recurring, but its four problems each have their own main device: two feeds and an empty side (S4-1), doubling and subtracting equations (S4-2), test lamps (S7), a homotopy through 0 (S11-2), and the difference of two inputs as an input (S15-2).
- **The dock is never on a question slide.** The deck kept the mini toolkit in the top-right corner throughout, where the countdown ring also sits. Here the dock appears only on work slides, so the ring has the corner to itself.
- **No "stamp".** The green answer box is the frame template's; it is never a slide's main idea. Verdicts are small ✓ and ✗ marks.
- **S2-2 has no camera zoom.** A zoom onto the half-tick was tested and works, but three other videos in the series already zoom; S2-2 shows the half-tick at full size instead.
- **S2.1:** −U is drawn at exactly −U, not at the source picture's 0.983 of U's length (Appendix A, 2).
- **S7-2's regrouping** is written as a new line under colour-sorted terms, not glided, because gliding terms is S17-2's showpiece; S13-2 likewise writes its regrouped line rather than gliding it.
- **S11-2:** the output bar stands over its input point, so the picture is f along the x axis (f(t, 0) = −200t); this is the source's single value turned into a picture, labelled with the two values only.
- **Recorded lines that break a rule, or are loose, left as recorded:**
  - **F01** and **F39** carry a `[warm]` tag; F01 resets it with `[clear, steady voice]`, F39 is one short sentence. Allowed.
  - **F38:** "just like the last problem" points back within this video (problem 15). Allowed; the screen says *as in problem 15*.
  - **F22:** "space n points evenly round the circle" and "a turn of one n-th of a circle" say nothing about where the points start; the screen sets them at θ + 2kπ/n as the problem does.
  - **F21:** "a turn moves every point except the origin" is true of the 120° turn about the origin, which is the only turn on screen.
  - **F04:** "c U sits on U's line, c times as far from zero" holds because c > 0 here (the card says so).
  - No recorded line mentions the book, a chapter, a part, another video, a source problem number or a numbered result.
- **Build notes (Manim storyboard, 2026-12-10).** All 39 scenes are built in `manim/scenes/` and match the recorded audio (15:13). The five showpieces are each used once, where planned: ApplyMatrix (F06), TracedPath (F13), ValueTracker + always_redraw (F22), Homotopy (F24) and TransformMatchingTex (F35). The countdown ring (and its demo in F01) is also drawn with a ValueTracker and always_redraw; that is the shared ring, not a reuse of F22's device. Where the screen differs from the outline:
  - **Strips:** the one-line question strips on the work slides of F13, F21–F22, F29, F33 and F38 are shorter than their question cards, so they keep a readable size. F33's reads *From the ‖U − V‖² identity, show …*.
  - **F02:** rows 3 and 4 of the Toolkit card have no small picture (the outline names none).
  - **F06:** the a and b labels fade out during the ApplyMatrix rather than travel with the grid, because the matrix would tilt them. The 45° arc is measured below the x axis, from the x axis down to U.
  - **F07:** the 2 and 4 copies lift from the green dot's "(2, 4)" label. There is no "1U" tag, since it would sit on U's tip.
  - **F11:** the rung rides along with UpdateFromAlphaFunc, not MoveAlongPath. The green box has three lines.
  - **F13:** the two answer boxes swap by a fade.
  - **F15:** the c's dim rather than lift.
  - **F17:** the a and b scalars fade as the columns merge.
  - **F19:** the third tag sits under the two blank tags.
  - **F21:** the points rotate, but their labels stay upright and ride with them.
  - **F22:** the float check uses a bound of 1e-14, not 4e-16. F21 ends with U at 150°, so U first turns back to 20°.
  - **F25:** the front of the Toolkit card is a shorter version, one line per row.
  - **F27:** the (a) box sits at the right of the second line, scaled down to fit.
  - **F29:** the root sign lifts and fades.
  - **F31:** the dashed C = ? arrow turns into the solid C arrow. The (1, 1) label sits to the left of its point and (1, 0) sits under the difference arrow.
  - **F33:** the minus becomes a plus when a short amber vertical stroke is drawn through it. In the parallelogram, the U − V label sits at U's tip and *for example* sits by the origin.
  - **Label fixes after review:** in F33's parallelogram, U's label sits under the middle of its arrow, clear of the *U − V* label at U's tip. In F36, the C and D labels are larger (maths size 32). They sit just beyond each tip, outside the unit circle, on a dark backing that covers the lines and ladder ticks beneath them.
  - **F34:** the card's first line is shortened to *C ⟂ D, both nonzero, and U = aC + bD* so that it fits the card.
  - **F35:**
    - `U = aC + bD` fades in while the card shrinks. On "sides" it fade-transforms into the dotted equation.
    - The right-angle mark settles just above the b C · D term. The term then turns into a teal 0 and drops away.
    - The reason reads *C ⟂ D, so C · D = 0*.
    - The grey D steps are one line: D · U = a D · C + b D · D ⇒ D · U = b‖D‖².
  - **F36:**
    - The plane uses 0.4 units per step, so C and D are short. Their labels are small.
    - The C, D address grid called back on "grid" is a strip covering only the path (C-steps 0 to 12, D-steps −1 to 0). This keeps it clear of the dock. The dashed feet and the brace fade out as it comes in.
    - The (8, 9) dot flashes on arrival.
  - **F37:** the first card line (*Turn the coordinate axes π/4 (45°) counterclockwise.*) arrives on "Turn". The second line (*Write U = (1, 0) and V = (2, 2) in the new coordinates.*) arrives with V on "two,".
  - **F38:**
    - The picture moves into the right half while the card shrinks, from 0.00 s, not on "old".
    - On "coordinates." the three coordinate rows fade-transform into the green box, to make room for the two checks.
    - The axis labels stay upright while the picture turns −45°.

## Appendix E: Coverage

| Frame | Slide | Old beat | Source problem | Book pp. | PDF pp. |
|---|---|---|---|---|---|
| F01 | S0.1 How this works | 1.S0 | (intro) | — | — |
| F02 | S1.1 Toolkit: vectors in the plane | 1.A | §1.1 summary | 1–6 | 10–15 |
| F03 | S2.1 Q: measure c | 1.P1.Q | 1.1 (Fig. 1.2) | 6 | 15 |
| F04 | S2.2 W: step out the unit | 1.P1.W, 1.P1.T | 1.1 | 6 | 15 |
| F05 | S3.1 Q: a tilted pair | 1.P2.Q | 1.3 | 6 | 15 |
| F06 | S3.2 W: (a) and (b) | 1.P2.W1 | 1.3 (a), (b) | 6 | 15 |
| F07 | S3.3 W: (c), any point | 1.P2.W2, 1.P2.T | 1.3 (c) | 6 | 15 |
| F08 | S4.1 Q: a linear function from two values | 1.P3.Q | 1.5 | 6 | 15 |
| F09 | S4.2 W: two values, two equations | 1.P3.W, 1.P3.T | 1.5 | 6 | 15 |
| F10 | S5.1 Q: why it's a parallelogram | 1.P4.Q | 1.7 | 7 | 16 |
| F11 | S5.2 W: same direction, never meeting | 1.P4.W, 1.P4.T | 1.7 | 7 | 16 |
| F12 | S6.1 Q: a triangle of arrows | 1.P5.Q | 1.9 (Fig. 1.5) | 7 | 16 |
| F13 | S6.2 W: the same trip backwards | 1.P5.W, 1.P5.T | 1.9 | 7 | 16 |
| F14 | S7.1 Q: is u₁ − 8u₂ linear? | 1.P6.Q | 1.11 | 7 | 16 |
| F15 | S7.2 W: two feeds, two passes | 1.P6.W, 1.P6.T | 1.11 | 7 | 16 |
| F16 | S8.1 Q: a vector equation as a system | 1.P7.Q | 1.13 | 8 | 17 |
| F17 | S8.2 W: one equation per entry | 1.P7.W, 1.P7.T | 1.13 | 8 | 17 |
| F18 | S9.1 Q: two addresses for one point | 1.P8.Q | 1.15 | 8 | 17 |
| F19 | S9.2 W: two addresses, so dependent | 1.P8.W, 1.P8.T | 1.15 | 8 | 17 |
| F20 | S10.1 Q: three points on a circle | 1.P9.Q | 1.17 | 9 | 18 |
| F21 | S10.2 W: (a), a sum a turn can't move | 1.P9.W1 | 1.17 (a) | 9 | 18 |
| F22 | S10.3 W: (b) and (c), trigonometry for free | 1.P9.W2, 1.P9.T | 1.17 (b), (c) | 9 | 18 |
| F23 | S11.1 Q: one value, one sign | 1.P10.Q | 1.19 | 9 | 18 |
| F24 | S11.2 W: scale by −1 | 1.P10.W, 1.P10.T | 1.19 | 9 | 18 |
| F25 | S12.1 Toolkit: length and the dot product | 1.B | §1.2 summary | 9–13 | 18–22 |
| F26 | S13.1 Q: the dot product's two rules | 1.P11.Q | 1.21 | 13 | 22 |
| F27 | S13.2 W: write it out in entries | 1.P11.W, 1.P11.T | 1.21 | 13 | 22 |
| F28 | S14.1 Q: which are unit vectors? | 1.P12.Q | 1.23 | 13 | 22 |
| F29 | S14.2 W: square the norm | 1.P12.W, 1.P12.T | 1.23 | 13 | 22 |
| F30 | S15.1 Q: find the vector C | 1.P13.Q | 1.25 | 14 | 23 |
| F31 | S15.2 W: two values, two equations again | 1.P13.W, 1.P13.T | 1.25 | 14 | 23 |
| F32 | S16.1 Q: the square of a sum | 1.P14.Q | 1.27 | 14 | 23 |
| F33 | S16.2 W: put −V in place of V | 1.P14.W, 1.P14.T | 1.27 | 14 | 23 |
| F34 | S17.1 Q: coefficients by dot product | 1.P15.Q | 1.29 | 14 | 23 |
| F35 | S17.2 W: (a) and (b), dot and divide | 1.P15.W1 | 1.29 (a), (b) | 14 | 23 |
| F36 | S17.3 W: (c), one dot product | 1.P15.W2, 1.P15.T | 1.29 (c) | 14 | 23 |
| F37 | S18.1 Q: turn the axes | 1.P16.Q | 1.31 | 15 | 24 |
| F38 | S18.2 W: dot with the new axes | 1.P16.W, 1.P16.T | 1.31; key PDF p. 428 (corrected) | 15 | 24 |
| F39 | S19.1 Sixteen answers | 1.S1 | (outro) | — | — |

Not covered, as in the old deck: the even problems of both sets, and the odd problems of the later sets (parts 2 and 3 of the series).

## Appendix F: Device ledger

One line per slide: its main device, and its showpiece if any. The recurring elements (chrome, countdown ring, frame template with question card, strip, green box and banner, Toolkit card and dock, Linear Machine) are not counted as devices; named callbacks are marked. No two problems share a main device.

| Slide | Main device | Showpiece |
|---|---|---|
| S0-1 | sixteen tiles; one unfolds into the four-step strip; a 1-second demo ring | — |
| S1-1 | Toolkit rows, each with a pocket-size picture that performs its fact once | — |
| S2-1 | four points dropped onto one tilted line at the source's exact proportions | — |
| S2-2 | the unit bracket copied end to end along a ruler; cU on the half-tick | — |
| S3-1 | each part pins its target on a mini grid as it is read | — |
| S3-2 | a square address grid carried onto the U, V grid; the address walked out | `ApplyMatrix` |
| S3-3 | two equations stacked and fused (add, subtract); parallels through a point read its address; address grid (callback) | — |
| S4-1 | the Linear Machine's debut, fed twice with a blank side | — |
| S4-2 | the first equation doubled in place, the second laid under it and taken away | — |
| S5-1 | corners plotted as named; opposite sides paired by tick marks | — |
| S5-2 | a rigid rung riding along both lines like a ladder step; a red ghost of V that can't be on U's line | — |
| S6-1 | three arrows drawn tip to tail as named; the start marked home | — |
| S6-2 | a walker's trail closing the loop; its net-trip arrow shrinking to nothing at home | `TracedPath` |
| S7-1 | the machine relabelled with its rule; two unlit test lamps | — |
| S7-2 | each test a feed, each feed lighting one lamp; the c's lifted out in front | — |
| S8-1 | one equation above two empty equation slots | — |
| S8-2 | vectors stood upright as columns; a band across each row reads one equation | — |
| S9-1 | one target with two blank address tags | — |
| S9-2 | every address of (4, 8) plotted in the plane of addresses, lining up on a + 2b = 4 | — |
| S10-1 | the circle cut into three equal arcs as the points land | — |
| S10-2 | the whole picture turned rigidly by 120°; a hypothetical sum swings away, only the centre stays | — |
| S10-3 | θ sweeping a full turn under three sine bars whose sum stays 0.00; the 120° turn (callback) for n points | `ValueTracker` + `always_redraw` |
| S11-1 | an input with its output standing over it as a bar; the mirror spot with a question mark | — |
| S11-2 | the input scaled through the origin to its mirror image, the output bar following through 0 to −100 | `Homotopy` |
| S12-1 | the first Toolkit card brought back from the dock and turned over to the new set | — |
| S13-1 | the two rules with amber question marks on their equals signs | — |
| S13-2 | each outside factor reaching over its bracket with two amber arcs; factors swapped in each product | — |
| S14-1 | four vectors dealt from a stack | — |
| S14-2 | a gauge per vector, marked at 1, filled by its two squared entries | — |
| S15-1 | values hung on their input points as lilac tags; a blank arrow for C | — |
| S15-2 | the difference of two inputs read as an input: (1, 0) and 3 − 2 give p | — |
| S16-1 | the known identity over the target, their two differences lit amber | — |
| S16-2 | an amber −V chip dropped into every V slot; a minus that grows into a plus; the parallelogram's two diagonals | — |
| S17-1 | two perpendicular arrows and their right-angle mark; U hung with its unknown recipe | — |
| S17-2 | the right-angle mark carried into the algebra to zero C · D; the terms gliding across the equals sign | `TransformMatchingTex` |
| S17-3 | a coordinate as a shadow: (8, 9) dropped onto C's line lands 12 out; address grid (callback) | — |
| S18-1 | new axes drawn over the old at 45°, with a curved arrow for the turn | — |
| S18-2 | the whole picture turned back by 45° so the new axes stand square | — |
| S19-1 | the sixteen tiles return green with ✓ (callback to S0-1), each given back its ring; the title with the ring logo | — |
