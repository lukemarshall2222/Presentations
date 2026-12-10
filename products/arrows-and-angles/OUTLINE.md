# Arrows and Angles
### Vectors: lists of numbers you can add, scale and measure, in any number of dimensions
*A remake outline for an explainer of Peter D. Lax & Maria Shea Terrell, Multivariable Calculus with Applications (Springer UTM, 2017; `material/Mult-calc-w-apps.pdf`), Chapter 1, "Vectors and matrices", sections §1.1–1.5: two-dimensional vectors, the norm and dot product, bilinear functions, n-dimensional vectors, and norm and dot product in n dimensions. Book pp. 1–33, PDF pp. 10–42 (PDF page = book page + 9). Every number on screen is checked in Appendix A.*

A rendered video (Manim Community Edition 0.22.1, 1920×1080, 30 fps) of 30 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 30 files `F01.mp3` … `F30.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** The screen never says "the book", "the chapter", "section", "figure", "Part 1", "Part 2", "next video", or a Theorem, Example or Problem number. The voice is fixed and doesn't say them either. Named results are named: Pythagoras, the Law of Cosines, Cauchy–Schwarz, the triangle inequality.
- **No people** beyond what the recorded voice already names. The voice names Pythagoras, Cauchy and Schwarz only through their results, and the screen prints the results' names only: no portraits, no dates, no citations.
- **Every number is exact** and checked by hand or by a short Python computation (Appendix A). Numbers that are rounded for display carry ≈. Pictures that are not in the source carry a small *for example* or *illustration* label.
- **The voiceover is fixed.** Same 30 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (*s2 (7.84 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "parallelogram," (15.72 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after the audio, then the next scene; no end holds).
- **Two pause beats,** S2.3 and S4.3, found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring top-right, with a tick each second and a chime when it empties. During the gap only the ring moves, and nothing else sits in the top-right corner while it is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-2 · …*). The rules for those animations:
  - Each one shows the idea the narration is on at that moment: a copy of U carried to V's tip, a plane crushed onto a line by two dependent vectors, an angle opening until the dot product reads 0, a plumb line taking away V's part along U. None is decoration.
  - At most one moving idea at a time, and it moves only while the narration is on it. Nothing moves while nothing is said.
  - **Plain diagram motion is the main language.** Where a slide uses a metaphor, it comes from **surveying and navigation**: a pin on a globe, a protractor, a surveyor's chain, a compass card, a plumb line.
  - **No device is used twice** in this video, except the five recurring elements below and the callbacks named as callbacks: Shrink to a Unit (born in S3.3, recalled in S7.2 and S8.2), the protractor (born in S0.2, recalled in S4.3 and S7.4), the identity card (born in S3.3, recalled in S4.1, S4.2 and S7.1), the product grid (born in S5.1, recalled in S6.4), and the example pair U = (2.4, 0.8), V = (0.6, 2.2) (S4.1 carried into S4.2).
  - **Nothing repeats an earlier video's signature device** (`REMOTION_GUIDE.md` §11): no conveyor, no glow on outliers, no line-to-curve morph, no staircase, no stamp. The old deck's thudding teal *90°* stamp becomes a quiet angle badge with a right-angle mark. "Stamp green / red" is never a slide's main idea: verdicts are small ✓ and ✗ marks beside a number.
- **Showpiece moves** (the Manim stand-in for the Remotion "heavy effects"): exactly five, each used once, for one meaning, on the slide where it means most:
  - **`ApplyMatrix` on a full `NumberPlane`** in a `LinearTransformationScene`, the basis vectors riding along (S2-2): two dependent vectors crush the whole plane onto one red line.
  - **`TransformMatchingTex`** (S3-3): expanding (U − V) · (U − V), the terms gliding into the identity ‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V and on into the weak bound.
  - **A `ValueTracker` driving an `always_redraw` family** (S4-2): the angle θ opens to a right angle, and V, its arc and the readouts cos θ and U · V follow it down to 0.
  - **`ThreeDScene.move_camera`** (S6-3): the camera tips edge-on to three vectors in one plane, and they flatten onto one line.
  - **`ShowPassingFlash`** (S7-3): two pulses race from start to finish, one straight, one by the detour, and the straight one always arrives first.

  Everything else is plain Manim motion: `Create`, `Write`, `FadeIn`/`FadeOut`, `.animate`, `GrowArrow`, `GrowFromEdge`, `Rotate`, `MoveAlongPath`, `ReplacementTransform`, `TransformFromCopy`, `Restore`, `LaggedStart`, `Indicate`, `Circumscribe`, `Swap`, and the rate functions. The 3-D slides S6-1 and S8-2 use a fixed camera; only S6-3 moves it. No other slide drives a figure from a tracker (labels that follow a moving arrow use a plain position updater), and no other slide uses a matching transform. Showpiece parameters are unchecked at full size (Appendix C).
- **Labels:** anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A lists them.
- **Maths on screen:** 1/2, never ½; ⇒, never ⟹; real subscripts and superscripts (`u_1`, `x^2` in `MathTex`); norms as `\|U\|`, set by LaTeX, never a mono ‖ glyph.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 14:17 of recorded speech (857.0 s over 30 frames), about **14:37** with ~0.65 s per scene for tails and gaps. 10 sections, 30 slides. |
| **Assumed audience** | Someone who has done single-variable calculus and basic trigonometry. No linear algebra is assumed. |
| **Thesis** | A list of numbers is a vector. Scaling and adding give linear combinations. Asking whether a combination can vanish gives independence, which decides when two vectors reach every point, and when too many vectors must depend. A linear function is pinned down by what it does to the unit vectors, and so is every bilinear function. The dot product gives length and angle, first in the plane, where we can measure it, then in any number of dimensions, where the dot product *defines* the angle and Cauchy–Schwarz is what makes that definition legal. Orthonormal sets turn coordinates into dot products. |
| **One-line answer** | `U · V = ‖U‖ ‖V‖ cos θ`. In the plane that is a fact about angles. In ℝⁿ it is the definition of the angle, and `|U · V| ≤ ‖U‖ ‖V‖` guarantees it makes sense. |

**Terminology (all already in the recorded voiceover; each gets a plain-English caption the first time):**
- **Vector:** an ordered list of numbers, `U = (u₁, …, uₙ)`; its entries are its **components**. **ℝ², ℝⁿ:** all such lists. The **zero vector** 0.
- **Linear combination** `aU + bV`, with **coefficients** a, b; the **trivial** combination has every coefficient 0.
- **Independent:** only the trivial combination gives 0. **Dependent** otherwise.
- **Linear function:** `ℓ(cU) = cℓ(U)` and `ℓ(U + V) = ℓ(U) + ℓ(V)`. **Bilinear:** linear in each input with the other held fixed. **Symmetric**, and the sign-flipping kind (shown as *antisymmetric*).
- **Norm** `‖U‖`, the length. **Unit vector:** norm 1. **Dot product** `U · V`. **Orthogonal:** dot product 0. **Orthonormal set:** pairwise orthogonal unit vectors. The **unit vectors** E₁, …, Eₙ.
- **k-dimensional plane** `U + t₁U₁ + … + tₖUₖ`; a **hyperplane** when k = n − 1.

### Notation on screen
- **Vectors are capital letters** (U, V, W, C, D, X, Q, E), numbers are lower case, and Eⱼ are the unit vectors. Components are real subscripts: `u_1`, `v_k` in `MathTex`, never `u1` and never a printed underscore.
- **Formulas:** `cU = (cu₁, cu₂)`; `U + V = (u₁ + v₁, u₂ + v₂)`; `ℓ(x, y) = px + qy`; `‖U‖ = √(u₁² + u₂²)`; `U · V = u₁v₁ + u₂v₂`; `‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V`; `U · V = ‖U‖ ‖V‖ cos θ`; `|U · V| ≤ ‖U‖ ‖V‖`; `‖U + V‖ ≤ ‖U‖ + ‖V‖`; `cos θ = U · V / (‖U‖ ‖V‖)`; `X = (V₁ · X)V₁ + … + (Vₙ · X)Vₙ`.
- **Never more than ~3 lines of formal definition** on screen at once. Lists build one item at a time.
- **Above three dimensions, show the list of numbers and the algebra, never a fake picture.**

### Visual language
- **Ground and type:** near-black ground `#16181d`, warm ink `#ebe7e0`, dim ink `#8b919c`, hairline `#343a46`, grid lines `#262b34`, axes `#4a505c`. Prose in **Figtree**; numbers in cells and readouts in **JetBrains Mono**; maths in **`MathTex`** (LaTeX, TinyTeX), with `Typst`/`MathTypst` kept as a fallback. Noto Sans covers any symbol Figtree lacks (ℝ, ⟂, ⇒ in captions).
- **Colour code, kept from the deck** (`storyboard/draw.js`), as Manim colours:
  - **paper `#c9ced6`:** plain numbers, coordinates; **slate `#9aa3b5`:** grids, cards, unlit chips;
  - **blue `#6aa9ff`:** vectors, as arrows and as points;
  - **amber `#ffbf5e`:** scalars and coefficients (the a, b, c, t, p, q in a combination), and the countdown ring;
  - **teal `#5fd3e0`:** measurement: norms, dot products, angle arcs, right-angle marks;
  - **lilac `#b39dff`:** linear and bilinear functions (the Linear Machine);
  - **red `#ff6b6b`:** dependence (a collapse to a line or to zero), and failure;
  - **green `#5fd99a`:** a checked answer.
- **Motion:** one new idea per beat; formulas change in place, never cut; every definition is followed at once by a worked instance with real numbers.

### Recurring elements
1. **The chrome:** a section pill top-left (the section's name in Figtree on a slate pill) and a segmented progress bar along the bottom, one segment per scene grouped by section, the current one lit. Both are static within a scene.
2. **The countdown ring:** amber, 4 s, top-right, a tick per second and a chime when it empties. S2.3 and S4.3 only.
3. **The cell row** (the old List, Point, Arrow): a vector written as a row of rounded number cells in JetBrains Mono. In ℝ² and ℝ³ it can also stand as a dot and an arrow; past three dimensions it is the only form. Its one action is **Clear a Component**: a cell's value drops to 0 with a click (S2.4, S6.2).
4. **The Linear Machine:** a lilac rounded box with an input slot at the left and an output chute at the right; what it does to the unit vectors is written on its side. One slot in S2.5, S3.2, S6.4 and S7.1, two slots in S5.1.
5. **The cold-open pair:** `(1, 1, 1, 1)` and `(1, 1, −1, −1)` as two cell rows with an angle badge between them, first *?*, at last `90°` with a right-angle mark. S0.2, S7.4, S8.1, S9.1.

### Running examples (all arithmetic checked, Appendix A)
- **Sum:** `(3, 5) + (7, 2) = (10, 7)`, the fourth corner of a parallelogram.
- **Scaling:** U = (2, 1): `2U = (4, 2)`, `1/2 U = (1, 1/2)`, `−1.5U = (−3, −1.5)`.
- **Combination:** `(5, 3) = 4(1, 1) − (−1, 1)`.
- **Dependent pair:** `2(1, 2) − (2, 4) = 0`. **Dependent by choice:** `(k, −1)` and `(1, 3)` when k = −1/3 (pause beat).
- **Two independent vectors** (*for example*): C = (2, 1), D = (1, 2); `(4, 5) = 1C + 2D`; `D − 1/2 C = (0, 3/2)`, `C − 2/3 (0, 3/2) = (2, 0)`.
- **A linear function from two values:** `ℓ(1, 1) = 5`, `ℓ(−1, 1) = −1` give p + q = 5, q − p = −1, so `ℓ(x, y) = 3x + 2y = (3, 2) · (x, y)`.
- **Norms:** `‖(1, 2)‖ = √5`; `(√2/2, √2/2)` is a unit vector. **Dot:** `(1, 2) · (3, 1) = 3 + 2 = 5`.
- **The weak bound** (*for example*): U = (3, 1), V = (1/2, 1): U · V = 2.5; `1/2 ‖U‖² + 1/2 ‖V‖² = 5.625`; `‖U‖ ‖V‖ = √12.5 ≈ 3.54`.
- **The turning pair** (*for example*): U = (2.4, 0.8), V = (0.6, 2.2): U · V = 3.20, ‖U‖² = 6.40, ‖V‖² = 5.20, ‖U − V‖² = 5.20; θ ≈ 56.3°.
- **Angle (pause beat):** `(1, 2)` and `(3, 1)`: 5 / (√5 · √10) = 5/√50 = 1/√2, θ = 45°.
- **Bilinear pair:** the dot product is symmetric; `u₁v₂ − u₂v₁` gives 1 on (E₁, E₂) and −1 on (E₂, E₁).
- **In ℝ⁵:** U = (3, 7, 6, 9, 4), V = (2, 7, 0, 1, −5), `2U + 3V = (12, 35, 12, 21, −7)`.
- **Three in ℝ²** (*for example*): U₁ = (1, 2), U₂ = (3, 1), U₃ = (2, 2); `2U₁ + U₂ − 2.5U₃ = 0`.
- **Four in ℝ³:** `2E₁ + 4E₂ + 3E₃ − (2, 4, 3) = 0`.
- **Cauchy–Schwarz checks:** `(1, 1, 0) · (0, 1, 1) = 1`, `(1, −1, 0) · (0, 1, 1) = −1`, both at most √2 · √2 = 2 in size.
- **Triangle** (*for example*): U = (3, 1), V = (−1, 2): ‖U + V‖ = √13 ≈ 3.61 against √10 + √5 ≈ 5.40.
- **Orthonormal set in ℝ⁴:** Q₁ = (1, 1, 1, 1), Q₂ = (1, 1, −1, −1), Q₃ = (1, −1, 1, −1), Q₄ = (−1, 1, 1, −1); each pair dots to 0, each has norm 2, Vⱼ = 1/2 Qⱼ. `(1, 2, 3, 4) = 5V₁ − 2V₂ − V₃ + 0V₄`.

### Pause beats (4 s countdown ring each)
1. **S2.3, When are these dependent?** For which k are `(k, −1)` and `(1, 3)` dependent? *(One must be a multiple of the other. Turning 3 into −1 takes the multiple −1/3, so `(k, −1) = −1/3 (1, 3)` and k = −1/3.)*
2. **S4.3, The angle between (1, 2) and (3, 1).** *(U · V = 5, ‖U‖ = √5, ‖V‖ = √10, so cos θ = 5/√50 = 1/√2, and θ = 45°.)*

---

## S0. Cold open (~0.7 min)

**S0.1: Numbers that come in groups**
- To say where something is on the earth takes two numbers, latitude and longitude. Lift it off the ground and it takes a third, altitude.
- A gas in a box needs its density and temperature; a mixture adds the proportions of its gases.
- One number is never enough: you need a list.

*Voiceover (recorded, F01, 22.2 s; cues s1 2.56 · s2 6.00 · s3 10.16 · s4 14.72):*
> To say where something is on the earth, you need {s1} two numbers: latitude and longitude. {s2} Lift it off the ground, and you need a third: its altitude. {s3} To describe a gas in a box, you need its density and its temperature. {s4} And if it's a mixture of gases, their proportions join the list too. One number is never enough. You need a list.

*Animation, slide S0-1 · Numbers that come in groups*
- **The device: lists that grow one cell per measurement, hanging from a pinned globe and a gas box.** On "earth," (1.60 s) a flat globe draws at the left (`Create`: a slate circle, an equator, two meridian ellipses). s1 (2.56 s): a pin drops onto it (`FadeIn(shift=DOWN)`) and an empty cell row (recurring element 3) hangs from its head. On "latitude" (3.68 s) the first cell fills with the word *latitude*; on "longitude." (4.64 s) the second, *longitude*.
- s2 (6.00 s): on "Lift" (6.00 s) the pin rises off the surface while a `DashedLine` stalk draws under it. On "altitude." (8.88 s) the row grows a third cell, *altitude*, from its right edge (`GrowFromEdge`).
- s3 (10.16 s): a box draws at the right, and on "gas" (10.96 s) forty paper-grey dots fade in inside it, each nudging one short random step (`LaggedStart` of `.animate.shift`), then still. Its own row hangs below: on "density" (12.56 s) *density*, on "temperature." (13.60 s) *temperature*.
- s4 (14.72 s): on "mixture" (15.24 s) half the dots dim to a second tone. On "proportions" (16.64 s) two more cells, *share of gas A* and *share of gas B* (*for example*). On "never" (19.84 s) a lone single cell sets between the rows and dims. On "list." (21.52 s) both rows close with round brackets and the caption *a list of numbers* sets between them.

**S0.2: An angle you can't draw**
- Two lists of four numbers, `(1, 1, 1, 1)` and `(1, 1, −1, −1)`. What's the angle between them?
- There is no picture to measure, and no four-dimensional space to draw one in.
- The answer is exactly 90°, and it is not a figure of speech.

*Voiceover (recorded, F02, 21.5 s; cues s1 4.88 · s2 8.60 · s3 12.00 · s4 15.60):*
> [curious] Here are two lists of four numbers. What's the angle between them? {s1} You'd reach for a protractor, but there's no picture to measure. {s2} There isn't even a four-dimensional space to draw one in. {s3} So what could the angle between them possibly be? {s4} Exactly ninety degrees. By the end, you'll see why that's not just a figure of speech.

*Animation, slide S0-2 · An angle you can't draw*
- On "lists" (0.80 s) the cold-open pair (recurring element 5) sets as two cell rows, `U = (1, 1, 1, 1)` and `V = (1, 1, −1, −1)`, with the empty angle badge between them. On "angle" (3.36 s) the badge shows *?*.
- **The device: a protractor that finds nothing to sit on.** s1 (4.88 s): on "protractor," (5.64 s) a slate protractor (a 180° `AnnularSector` with tick `Line`s every 10°) glides in and tries to lay its baseline along the U row. It tips one way, then the other (`Rotate` ±12°, `there_and_back`), with no second arrow to read. On "measure." (7.84 s) it dims to 30 %.
- s2 (8.60 s): on "four-dimensional" (9.36 s) three perpendicular axes x, y, z draw as an oblique sketch beside the lists. A fourth arrow, *4th?*, tries three directions in turn (`Rotate` about its foot), each one inside the room the first three already fill. On "in." (11.12 s) it turns red, dashed, and fades. The sketch is labelled *illustration: no room for a fourth axis*.
- s3 (12.00 s): the sketch and the protractor clear. On "possibly" (13.84 s) the badge's *?* swells once (`Indicate`).
- s4 (15.60 s): on "ninety" (16.48 s) the *?* becomes a teal `90°` (`ReplacementTransform`) and a small right-angle mark draws in the badge. On "figure" (20.44 s) a dim caption sets under the rows: *exactly 90°, not roughly*.

---

## S1. Vectors in the plane (~1.9 min) *[§1.1]*

**S1.1: A pair of numbers: list, point, arrow**
- A two-dimensional vector is an ordered pair of numbers, written with a capital letter: `U = (u₁, u₂)`. The two numbers are its components.
- `(3, 5)` three ways: as a list, as a point three across and five up, as an arrow from the origin to that point.
- The set of all pairs is ℝ², two-dimensional space.

*Voiceover (recorded, F03, 25.5 s; cues s1 11.68 · s2 13.72 · s3 17.36 · s4 20.56):*
> A two-dimensional vector is just an ordered pair of numbers. We write it with a capital letter, U equals u one, u two, and call the two numbers its components. {s1} Take three, five. {s2} You can see it as a point, three across and five up, {s3} or as an arrow from the origin to that point. {s4} The set of all these pairs is called R two: two-dimensional space.

*Animation, slide S1-1 · A pair of numbers: list, point, arrow*
- On "vector" (0.96 s) `U = (u_1, u_2)` writes at the left, U in blue. On "ordered" (2.24 s) a dim note: *order matters: (3, 5) ≠ (5, 3)*. On "components." (10.40 s) a `Brace` under the two entries, labelled *components*.
- s1 (11.68 s): on "three," (12.16 s) the cell row `(3, 5)` (recurring element 3, here making its debut) sets under the definition.
- **The device: each form is born from the last.** s2 (13.72 s): a `NumberPlane` fades in at the right. On "three" (15.36 s) a copy of the cell's 3 flies out of the row and becomes an amber dashed run three units along the x axis (`TransformFromCopy` onto a `DashedLine`); on "five" (16.32 s) the 5 flies out and becomes a dashed run five units up. A blue dot pops where the runs meet.
- s3 (17.36 s): on "arrow" (18.12 s) an arrow grows from the origin to the dot (`GrowArrow`), and the dot rides its tip.
- s4 (20.56 s): on "pairs" (21.60 s) the plane fills with faint dots at every integer point, rippling out from the origin (`LaggedStart(FadeIn)`): every pair is a point. On "R" (22.72 s) `\mathbb{R}^2` writes at the plane's corner, and on "space." (24.72 s) *two-dimensional space*.

**S1.2: Scaling**
- `cU = (cu₁, cu₂)`: multiply each component by c.
- For U = (2, 1), cU lies on the line through 0 and U, |c| times as far from 0.
- `2U = (4, 2)`: twice as far, same direction. `1/2 U = (1, 1/2)`: halfway. `−1.5U = (−3, −1.5)`: the opposite way, 1.5 times as far.

*Voiceover (recorded, F04, 30.9 s; cues s1 15.60 · s2 20.32 · s3 22.80):*
> Multiply a vector by a number c, and you multiply each component by c. Take U equals two, one. In the picture, c U lies on the line through the origin and U, c times as far away. {s1} Two U is four, two: twice as far, in the same direction. {s2} Half of U stops halfway. {s3} And a negative number flips it to the other side: minus one and a half U points the opposite way, one and a half times as far.

*Animation, slide S1-2 · Scaling*
- On "Multiply" (0.00 s) `cU = (cu_1, cu_2)` writes, every c in amber; on "each" (3.44 s) the two inner c's flash in turn (`Indicate`).
- **The device: the line through 0 and U as a rail, with the multiples sliding along it.** On "Take" (5.68 s) a plane sets at the right with U = (2, 1) as a blue arrow. On "line" (11.04 s) a dashed rail draws through 0 and U, out to both edges. On "times" (13.60 s) small amber ticks set along the rail at the multiples of U for c = −2, −1.5, −1, −1/2, 1/2, 1, 1.5, 2, each labelled with its c.
- s1 (15.60 s): on "Two" (15.60 s) a copy of U stretches along the rail to (4, 2) (`.animate.put_start_and_end_on`), labelled `2U = (4, 2)`; on "twice" (17.76 s) two U-length brackets tick along it.
- s2 (20.32 s): on "Half" (20.32 s) a second copy shrinks to (1, 1/2), labelled `\tfrac{1}{2}U`; on "halfway." (21.60 s) a tick marks U's midpoint.
- s3 (22.80 s): on "negative" (23.12 s) a third copy's tip runs back along the rail, through 0, where for an instant it is only a dot, and out the other side (straight-line interpolation of the tip, so it passes exactly through the origin), arriving at (−3, −1.5) on "minus" (25.92 s), labelled `−1.5U = (−3, −1.5)` with −1.5 in amber. On "far." (30.32 s) the caption *|c| times as far; a negative c flips the direction*.

**S1.3: Adding: a parallelogram**
- `U + V = (u₁ + v₁, u₂ + v₂)`. `(3, 5) + (7, 2) = (10, 7)`.
- Slide a copy of U so it starts where V ends: it lands on the sum. 0, U, U + V and V make a parallelogram, and the sum is its diagonal.
- The moved copy is a second way to draw a vector: the same arrow, starting somewhere else.
- The zero vector, −U, and V − U, the arrow from the tip of U to the tip of V.

*Voiceover (recorded, F05, 33.0 s; cues s1 3.28 · s2 7.84 · s3 14.40 · s4 24.88):*
> To add two vectors, add their components. {s1} Three, five plus seven, two is ten, seven. {s2} In the picture, slide a copy of U so it starts where V ends, and you land right on the sum. {s3} The four points make a parallelogram, and the sum is its diagonal. That moved copy is a second way to draw a vector: the same arrow, starting somewhere else. {s4} There's a zero vector, a minus U that points straight back, and V minus U, the arrow from the tip of U to the tip of V.

*Animation, slide S1-3 · Adding: a parallelogram*
- On "add" (1.52 s) `U + V = (u_1 + v_1, u_2 + v_2)` writes. s1 (3.28 s): `(3, 5) + (7, 2) =` sets under it, and the result's entries write as they are said, on "ten," (6.24 s) 10 and on "seven." (7.08 s) 7.
- **The device: a copy of U carried to V's tip.** s2 (7.84 s): a plane with U = (3, 5) and V = (7, 2) from the origin. On "slide" (8.88 s) a copy of U lifts off and glides until it starts at V's tip (`.animate.shift`), leaving a faint dashed trail of its path. On "land" (12.64 s) a dot pops at (10, 7).
- s3 (14.40 s): on "parallelogram," (15.72 s) the quadrilateral 0, U, U + V, V fills pale blue (`DrawBorderThenFill`); on "diagonal." (17.76 s) the sum arrow grows from 0 to (10, 7). On "same" (22.44 s) the copy and U flash together (`Indicate`), and on "starting" (23.32 s) the copy glides to a third spot and back (*for example*): *the same arrow, another start*.
- s4 (24.88 s): the parallelogram dims. On "zero" (25.36 s) a dot at 0, `0 = (0, 0)`. On "minus" (26.68 s) −U grows from 0 straight back to (−3, −5). On "tip" (31.12 s) the arrow V − U = (4, −3) draws from U's tip to V's tip.

**S1.4: The usual rules**
- Everything you'd hope for about adding and scaling holds, because it holds in each component separately:
  - `U + V = V + U` and `(U + V) + W = U + (V + W)`;
  - `c(U + V) = cU + cV` and `(a + b)U = aU + bU`;
  - `U + (−U) = 0`.
- Above three dimensions there are no pictures, but these rules still hold, and they do the work.

*Voiceover (recorded, F06, 25.3 s; cues s1 7.12 · s2 10.84 · s3 13.88 · s4 16.96):*
> Everything you'd hope is true about adding and scaling is true, because it's true for each component separately. {s1} You can add in any order, and group however you like. {s2} Scaling spreads over adding, both ways round. {s3} And every vector has an opposite that cancels it. {s4} That matters more than the pictures. Above three dimensions there are no pictures at all, but these rules still hold, and they're what does the work.

*Animation, slide S1-4 · The usual rules*
- **The device: each rule drops into two component lanes, where it is plain arithmetic.** On "true" (1.32 s) a slate card sets with two lanes under it; on "separately." (6.00 s) the lanes are labelled *component 1* and *component 2*.
- s1 (7.12 s): on "order," (8.16 s) `U + V = V + U` writes on the card, and copies drop into the lanes as `u_1 + v_1 = v_1 + u_1` and `u_2 + v_2 = v_2 + u_2` (`TransformFromCopy`), each with a small ✓: *ordinary numbers*. On "group" (8.88 s) `(U + V) + W = U + (V + W)` drops into its lanes the same way.
- s2 (10.84 s): on "spreads" (11.20 s) `c(U + V) = cU + cV`, and on "both" (12.60 s) `(a + b)U = aU + bU`, each splitting into its lanes.
- s3 (13.88 s): on "opposite" (15.12 s) `U + (−U) = 0`; on "cancels" (15.84 s) U and −U slide together and vanish, leaving 0, on the card and in both lanes.
- s4 (16.96 s): a small parallelogram thumbnail sits beside the card. On "Above" (19.12 s) it greys and slides off (`FadeOut(shift=RIGHT)`), and the lanes fold away. On "rules" (22.44 s) the five rules stand alone (`Circumscribe` round the card), and on "work." (24.72 s) *these rules do the work*.

---

## S2. Combinations, independence, and linear functions (~2.4 min) *[§1.1]*

**S2.1: Linear combinations**
- Scale two vectors and add: `aU + bV` is a linear combination, and a, b are its coefficients.
- `(5, 3) = 4(1, 1) − (−1, 1)`: four steps along the first, one step back along the second.
- Every `(x, y) = x(1, 0) + y(0, 1)`.
- The question: can any two vectors reach every point?

*Voiceover (recorded, F07, 27.6 s; cues s1 7.12 · s2 10.40 · s3 12.12 · s4 16.72 · s5 23.44):*
> Scale two vectors and add them, and you get a linear combination. The scaling numbers are its coefficients. {s1} Take one, one and minus one, one. {s2} Four steps along the first, {s3} then one step back along the second, and you land on five, three. {s4} And every vector x, y is x times one, zero, plus y times zero, one. {s5} So here's the question: can any two vectors reach every point?

*Animation, slide S2-1 · Linear combinations*
- On "linear" (2.72 s) `aU + bV` writes, a and b amber; on "coefficients." (5.92 s) a and b are labelled *coefficients*.
- s1 (7.12 s): a plane. On "one," (7.60 s) the arrow (1, 1); on "minus" (8.88 s) the arrow (−1, 1).
- **The device: a surveyor's chain, laid link by link.** s2 (10.40 s): on "Four" (10.40 s) four links of (1, 1) lay end to end from the origin (`LaggedStart` of `GrowArrow`, lag 0.25), an amber counter beside them stepping 1, 2, 3, 4.
- s3 (12.12 s): on "back" (12.96 s) a link of (−1, 1) appears at the chain's end, turns end for end (`Rotate` by π about its midpoint) to (1, −1), and settles from (4, 4) to (5, 3). On "five," (15.36 s) the end point pops and `(5, 3) = 4(1, 1) − (−1, 1)` writes.
- s4 (16.72 s): the chain clears. On "x," (17.76 s) a general point (x, y). On "one," (19.84 s) one long link `x(1, 0)` lays along the x axis; on "plus" (20.92 s) a second `y(0, 1)` rises from its end to (x, y), and `(x, y) = x(1, 0) + y(0, 1)` writes. s5 (23.44 s): on "question:" (23.92 s) the card *Can any two vectors reach every point?*; on "every" (26.64 s) faint target rings appear scattered over the plane.

**S2.2: Independent or not**
- Two vectors are independent if the only combination giving 0 is the trivial one, `0U + 0V`.
- `(1, 0)` and `(0, 1)` pass: their grid fills the whole plane.
- `(1, 2)` and `(2, 4)` fail: `2(1, 2) − (2, 4) = 0`.
- Dependent means one is a stretched copy of the other, and together they reach only a line.

*Voiceover (recorded, F08, 25.5 s; cues s1 7.92 · s2 13.04 · s3 19.76):*
> Two vectors are independent if the only combination of them that gives zero is the boring one: zero times each. {s1} One, zero and zero, one pass, and their grid fills the whole plane. {s2} But one, two and two, four don't: two of the first, minus the second, is zero. {s3} Dependent means one is just a stretched copy of the other, and together they can only reach a line.

*Animation, slide S2-2 · Independent or not*
- On "independent" (0.88 s) `aU + bV = 0 \Rightarrow a = b = 0` writes at the top (a, b amber), tagged *independent*. On "boring" (4.80 s) `0U + 0V` sets below, tagged *the trivial combination*.
- **The device: the plane itself, carried by two vectors.** The scene is a `LinearTransformationScene` (both basis arrows blue, `i_hat_color = j_hat_color = #6aa9ff`; the chrome and formulas are foreground mobjects, so they don't move). s1 (7.92 s): on "One," (7.92 s) the full `NumberPlane` and its basis arrows (1, 0) and (0, 1) fade in. On "pass," (9.84 s) a small ✓. On "grid" (11.00 s) the grid lines brighten family by family, and on "plane." (12.08 s) the caption *reaches every point*.
- s2 (13.04 s): dashed target arrows set at (1, 2) on "one," (13.28 s) and at (2, 4) on "two," (14.36 s). **`ApplyMatrix`, the video's only one.** On "don't:" (15.20 s) `apply_matrix([[1, 2], [2, 4]])` runs over 2.4 s: the basis arrows ride onto the two targets, and the whole plane folds onto the line y = 2x, which turns red. When it has stopped, on "zero." (18.40 s), `2(1, 2) − (2, 4) = 0` writes under the definition.
- s3 (19.76 s): on "stretched" (21.52 s) a copy of (1, 2) doubles along the line and lands exactly on (2, 4) (`.animate.scale(2, about_point=ORIGIN)`). On "line." (25.28 s) the red line is labelled *all they can reach*.

**S2.3: Pause: when are these dependent?**
- For which number k are `(k, −1)` and `(1, 3)` dependent?
- Dependent means one is a multiple of the other. Turning the 3 into −1 takes the multiple −1/3, so `(k, −1) = −1/3 (1, 3)` and **k = −1/3**.

*Voiceover (recorded, F09, 22.3 s; cues s1 6.48 · s2 11.23; gap 4.0 s at 7.24):*
> Quick one. For which number k are k, minus one and one, three dependent? {s1} Your turn. `<gap 4>` {s2} Dependent means one is a multiple of the other. To turn the three into minus one, multiply by minus a third. So k is minus a third.

*Animation, slide S2-3 · Pause: when are these dependent?*
- On "which" (1.12 s) the question card sets bottom-left: *For which k are (k, −1) and (1, 3) dependent?*
- **The device: a track where the unknown tip must lie, crossed by the other vector's line.** On "k," (2.64 s) a plane (x from −2 to 2, y from −2 to 4) and an amber dashed horizontal track at y = −1: *(k, −1) ends somewhere on this line*. On "three" (4.88 s) the arrow (1, 3) grows, blue.
- s1 (6.48 s): on "turn." (6.80 s) the countdown ring (recurring element 2) sets top-right. **Pause:** from 7.24 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.
- s2 (11.23 s): on "multiple" (12.99 s) the line through 0 and (1, 3) extends both ways, dashed: every multiple of (1, 3) lies on it. On "three" (15.39 s) the 3 in (1, 3) lights amber, and on "minus" (16.11 s) the −1 in (k, −1).
- On "multiply" (17.31 s) `-\tfrac{1}{3}(1, 3) = (-\tfrac{1}{3}, -1)` writes, and an amber dot pops where the line crosses the track. On "k" (20.35 s) the arrow (k, −1) grows from 0 to that dot, and `k = -\tfrac{1}{3}` writes beside it, with a small ✓ on "third." (21.63 s).

**S2.4: Two independent vectors reach everything, once**
- Any two independent vectors lay down a grid, and every point has exactly one address on it. With C = (2, 1) and D = (1, 2) (*for example*): `(4, 5) = 1C + 2D`.
- Why everything: `D − 1/2 C = (0, 3/2)` clears D's first component; then `C − 2/3 (0, 3/2) = (2, 0)` clears C's second. Two vectors along the axes reach everything.
- Why once: two different addresses would subtract to a nontrivial combination giving 0, which independence rules out.

*Voiceover (recorded, F10, 34.5 s; cues s1 6.48 · s2 12.72 · s3 17.36 · s4 26.40):*
> Any two independent vectors lay down a grid, and every point sits at exactly one address on it. {s1} Here, four, five is one C plus two D. Why can they reach everything? {s2} Subtract half of C from D, and D's first component is gone. {s3} Then subtract a multiple of that from C, and its second component is gone. Now the two point along the axes, and those reach everything. {s4} And why only one address? Two different ones would subtract to a combination that gives zero, and independence says that can't happen.

*Animation, slide S2-4 · Two independent vectors reach everything, once*
- **The device: a grid laid down line by line, and an address walked out on it.** On "lay" (1.92 s) C and D grow from the origin (*for example*). On "grid," (2.48 s) the lines parallel to D through every multiple of C sweep in one after another, then the lines parallel to C (`LaggedStart(Create)`, slate). On "address" (5.28 s) one crossing gets the tag `(a, b)`.
- s1 (6.48 s): on "four," (7.20 s) a dot at (4, 5). An amber walker leaves the origin: on "one" (8.32 s) one step along C (`MoveAlongPath`), on "two" (9.44 s) two steps along D, arriving at (4, 5). `(4, 5) = 1C + 2D` writes, and on "everything?" (11.60 s) a dim *why?*.
- s2 (12.72 s): the cell rows (recurring element 3) set at the right, `C = (2, 1)` and `D = (1, 2)`. On "half" (13.28 s) `D - \tfrac{1}{2}C` writes. **Clear a Component:** on "gone." (16.48 s) D's first cell drops to 0 with a click, giving (0, 3/2), and on the grid D swings to point straight up.
- s3 (17.36 s): on "multiple" (18.24 s) `C - \tfrac{2}{3}(0, \tfrac{3}{2})`; on "gone." (21.28 s) C's second cell drops to 0, giving (2, 0), and C swings down onto the x axis. On "axes," (23.44 s) the two new arrows lie along the axes, and on "everything." (25.28 s) they extend into full axis lines, edge to edge.
- s4 (26.40 s): on "address?" (27.36 s) a second, dashed tag `(a', b')` tries to attach to (4, 5). On "subtract" (29.68 s) the two tags merge into `(1 - a')C + (2 - b')D = 0`; on "independence" (32.24 s) both coefficients are forced to 0, and the dashed tag dissolves into the real one: *one address*.

**S2.5: Linear functions: decided by two numbers**
- A function ℓ that takes a vector and gives a number is linear if `ℓ(cU) = cℓ(U)` and `ℓ(U + V) = ℓ(U) + ℓ(V)`.
- Feed it E₁ = (1, 0) and E₂ = (0, 1), and call the outputs p and q. Then `ℓ(x, y) = ℓ(xE₁ + yE₂) = px + qy`.
- So a function is linear exactly when it has the form px + qy.
- If ℓ(1, 1) = 5 and ℓ(−1, 1) = −1, then p + q = 5 and q − p = −1, so `ℓ(x, y) = 3x + 2y`.

*Voiceover (recorded, F11, 36.4 s; cues s1 6.48 · s2 11.36 · s3 16.64 · s4 22.72):*
> A function that takes a vector and gives a number is called linear if it respects scaling and adding. {s1} Feed one the two axis vectors, and call what comes out p and q. {s2} Then for any x, y, linearity gives p x plus q y. {s3} Two numbers, and you know it everywhere: a function is linear exactly when it has this form. {s4} So if a linear function gives five at one, one, and minus one at minus one, one, then p plus q is five, q minus p is minus one, and the function is three x plus two y.

*Animation, slide S2-5 · Linear functions: decided by two numbers*
- **The device: the Linear Machine (recurring element 4, its debut); what comes out for the axis vectors is written on its side, and that decides everything.** On "function" (0.36 s) the lilac box ℓ sets at the centre, slot at the left, chute at the right. On "number" (2.24 s) a small arrow slides into the slot and a single number cell drops from the chute (*for example*). On "scaling" (4.72 s) `\ell(cU) = c\,\ell(U)` sets above it; on "adding." (5.44 s) `\ell(U + V) = \ell(U) + \ell(V)`.
- s1 (6.48 s): on "axis" (7.52 s) E₁ = (1, 0) slides into the slot; on "p" (9.84 s) p drops out and is written on the machine's side; on "q." (10.48 s) E₂ goes in and q is written under p.
- s2 (11.36 s): on "x," (12.24 s) an input (x, y) arrives and splits into xE₁ + yE₂ before the slot; on "linearity" (13.20 s) `\ell(xE_1 + yE_2) = x\,\ell(E_1) + y\,\ell(E_2)` writes; on "p" (14.32 s) the side's p and q fly into it: `= px + qy`.
- s3 (16.64 s): on "Two" (16.64 s) the side's p and q light; on "exactly" (20.40 s) the result card: *linear exactly when ℓ(x, y) = px + qy*.
- s4 (22.72 s): on "five" (24.56 s) `\ell(1, 1) = 5`; on "minus" (26.40 s) `\ell(-1, 1) = -1`; on "p" (29.12 s) `p + q = 5`; on "q" (31.16 s) `q - p = -1`. On "three" (34.56 s) the side's p and q become 3 and 2, and `\ell(x, y) = 3x + 2y` writes.

---

## S3. Length and the dot product (~1.6 min) *[§1.2]*

**S3.1: Norm: the length**
- The length of U = (1, 2) is the long side of a right triangle with legs 1 and 2: `‖U‖ = √(1² + 2²) = √5`. This length is the norm.
- In general `‖(x, y)‖ = √(x² + y²)`.
- A unit vector has norm 1, like `(√2/2, √2/2)`, on the unit circle.

*Voiceover (recorded, F12, 27.4 s; cues s1 4.96 · s2 8.96 · s3 19.36):*
> The length of a vector comes from Pythagoras. Take one, two. {s1} It's the long side of a right triangle with legs one and two, {s2} so its length, which we call its norm, is the square root of five. In general, the norm of x, y is the square root of x squared plus y squared. {s3} A vector of norm one is called a unit vector, like root two over two, root two over two, sitting on the unit circle.

*Animation, slide S3-1 · Norm: the length*
- On "Pythagoras." (1.84 s) a dim caption *Pythagoras*. On "Take" (3.12 s) a plane, and on "two." (4.24 s) U = (1, 2) grows.
- s1 (4.96 s): on "right" (6.16 s) the triangle 0, (1, 0), (1, 2) shades; on "legs" (7.20 s) its legs are labelled 1 and 2.
- **The device: squares on the sides, the legs' areas poured into the hypotenuse's square.** s2 (8.96 s): on "length," (9.36 s) squares grow outward from the two legs (areas 1 and 4, `GrowFromEdge`), and the square on the hypotenuse draws as an empty outline. On "norm," (10.64 s) the two leg squares slide into it and fill it (`ReplacementTransform`), labelled *1 + 4 = 5*. On "five." (12.48 s) the hypotenuse turns teal: `\|U\| = \sqrt{5}`.
- On "general," (13.76 s) `\|(x, y)\| = \sqrt{x^2 + y^2}` writes, its x² lighting on "squared" (17.24 s) and its y² on "squared." (18.32 s).
- s3 (19.36 s): the squares clear. On "unit" (21.44 s) the unit circle draws (teal, `Create`). On "root" (22.88 s) the arrow (√2/2, √2/2) grows and its tip lands exactly on the circle; on "circle." (26.72 s) it is labelled `(\tfrac{\sqrt2}{2}, \tfrac{\sqrt2}{2})`, norm 1.

**S3.2: The dot product**
- `U · V = u₁v₁ + u₂v₂`: multiply matching components and add. `(1, 2) · (3, 1) = 3 + 2 = 5`.
- It distributes, `U · (V + W) = U · V + U · W`, and commutes, `U · V = V · U`. And `U · U = ‖U‖²`.
- `px + qy = (p, q) · (x, y)`: every linear function is `ℓ(U) = C · U` for some fixed vector C; for the earlier one, C = (3, 2).

*Voiceover (recorded, F13, 30.3 s; cues s1 5.12 · s2 10.24 · s3 18.00):*
> The dot product of two vectors multiplies matching components and adds. {s1} One, two dot three, one is three plus two: five. {s2} It behaves like a product: it distributes, and it commutes. And a vector dotted with itself is its norm squared. {s3} It also tidies up linear functions: p x plus q y is just the vector p, q dotted with x, y. So every linear function is a dot product with some fixed vector, C.

*Animation, slide S3-2 · The dot product*
- On "dot" (0.28 s) `U \cdot V = u_1 v_1 + u_2 v_2` writes; on "multiplies" (1.92 s) each product gets a teal bracket, and on "adds." (4.00 s) the plus lights.
- **The device: matching cells pair up, multiply, and fold into one number.** s1 (5.12 s): the cell rows (1, 2) and (3, 1) stack, one above the other. On "three" (7.92 s) the first column's two cells close on each other and become one teal cell, 3; on "two:" (8.68 s) the second column becomes 2; on "five." (9.28 s) the 3 and the 2 slide together into a single teal cell, 5.
- s2 (10.24 s): on "distributes," (12.08 s) `U \cdot (V + W) = U \cdot V + U \cdot W`; on "commutes." (13.20 s) `U \cdot V = V \cdot U`. On "itself" (15.48 s) `U \cdot U = \|U\|^2`, and on "squared." (16.96 s) the instance from S3.1 under it: `(1, 2) \cdot (1, 2) = 5 = \|(1, 2)\|^2`.
- s3 (18.00 s): the Linear Machine (recurring element 4) slides in from the left with `px + qy` on its side. On "vector" (22.72 s) its side rewrites as `(p, q) \cdot (x, y)`. On "dot" (27.64 s) its label changes from ℓ to *dot with C*, and on "C." (29.76 s) `\ell(U) = C \cdot U` sets under it with the earlier instance, `3x + 2y = (3, 2) \cdot (x, y)`.

**S3.3: An identity, and an inequality made sharp**
- Expanding `(U − V) · (U − V)` gives the identity `‖U − V‖² = ‖U‖² + ‖V‖² − 2U · V`.
- The left side can't be negative, so `U · V ≤ 1/2 ‖U‖² + 1/2 ‖V‖²`. That bound is weak.
- Shrink both vectors to length 1 first: the bound is then 1. Scaling back up gives `U · V ≤ ‖U‖ ‖V‖`.

*Voiceover (recorded, F14, 35.4 s; cues s1 3.60 · s2 15.36 · s3 25.04 · s4 29.84):*
> Expand U minus V, dotted with itself. {s1} You get an identity we'll use again and again: the norm of U minus V, squared, is the norm of U squared plus the norm of V squared, minus twice U dot V. {s2} The left side can't be negative, so U dot V is at most half of each norm squared. That bound is weak, but one trick makes it sharp. {s3} Shrink both vectors to length one first. Then the bound is just one, {s4} and scaling back up gives U dot V at most the norm of U times the norm of V.

*Animation, slide S3-3 · An identity, and an inequality made sharp*
- On "Expand" (0.00 s) `(U - V) \cdot (U - V)` writes at the left, as separate `MathTex` parts.
- **`TransformMatchingTex`, the video's only matching transform.** s1 (3.60 s): on "identity" (4.00 s) the product unfolds: its parts glide into `U\cdot U - U\cdot V - V\cdot U + V\cdot V` (1.2 s). Then, as each term is read, it re-forms in place: on "norm" (6.88 s) the left side `\|U - V\|^2 =` arrives in front; on "norm" (9.68 s) `U\cdot U` becomes `\|U\|^2`; on "norm" (11.52 s) `V\cdot V` becomes `\|V\|^2`; on "twice" (13.44 s) `V\cdot U` slides onto `U\cdot V` and the two merge into `2\,U\cdot V`. The finished identity is boxed as *the identity* (it returns in S4.1, S4.2 and S7.1).
- s2 (15.36 s): on "left" (15.44 s) a teal frame round the left side, `\ge 0`. On "most" (18.88 s) the terms glide into `U\cdot V \le \tfrac12\|U\|^2 + \tfrac12\|V\|^2`. On "weak," (22.08 s) a test pair sets at the right (*for example*: U = (3, 1), V = (1/2, 1)) with a short scale: U · V = 2.5 marked low, the bound 5.625 marked far above it, the gap between them amber.
- **Shrink to a Unit** (first use; recalled in S7.2 and S8.2). s3 (25.04 s): on "Shrink" (25.04 s) the test pair's two arrows slide along their own lines onto a dashed unit circle, with teal ticks at 1. On "one," (29.20 s) the bound reads `\tfrac12 + \tfrac12 = 1`.
- s4 (29.84 s): on "scaling" (30.12 s) the arrows grow back to full length; on "most" (32.40 s) `U\cdot V \le \|U\|\,\|V\|` boxes teal, and the scale's upper mark moves in from 5.625 to `\sqrt{12.5} \approx 3.54`.

---

## S4. What the dot product measures (~1.4 min) *[§1.2]*

**S4.1: Turning the axes changes nothing**
- Turn the axes to any other perpendicular pair. Every point's coordinates change; its distance to the origin doesn't.
- The identity holds in both coordinate systems. Three of its four terms are lengths, which don't change, so the fourth, the dot product, can't change either.
- Defined with coordinates, it doesn't depend on them: a hint that it measures something real.

*Voiceover (recorded, F15, 27.3 s; cues s1 1.68 · s2 6.60 · s3 9.36 · s4 17.24):*
> Now turn the axes. {s1} Pick any other perpendicular pair. The coordinates of every point change, {s2} but its distance to the origin doesn't. {s3} Now look at our identity. It holds in both coordinate systems, and three of its four terms are lengths, which don't change. {s4} So the fourth one, the dot product, can't change either. It was defined with coordinates, but it doesn't depend on them. That's a hint it's measuring something real.

*Animation, slide S4-1 · Turning the axes changes nothing*
- On "turn" (0.24 s) a plane with U = (2.4, 0.8) and V = (0.6, 2.2) (*for example*), their coordinates beside them.
- **The device: a compass card of axes turning under fixed distance rings.** s1 (1.68 s): on "perpendicular" (2.56 s) a second pair of dashed axes, x′ and y′, turns in about the origin by 30° (`Rotate`). On "coordinates" (4.52 s) dashed perpendiculars drop from each tip onto the new axes, and the new coordinates replace the old: `U ≈ (2.48, −0.51)`, `V ≈ (1.62, 1.61)`.
- s2 (6.60 s): on "distance" (7.16 s) teal rings centred on 0 draw through each tip. On "doesn't." (8.32 s) the new axes swing a further 40° and back (`Rotate`, `there_and_back`): the rings stay put, and the tips stay on them.
- s3 (9.36 s): on "identity." (10.32 s) the identity card from S3.3 (callback) writes twice, once headed *x, y* and once *x′, y′*. On "three" (13.72 s) its three norm terms light teal in both copies, joined by = signs, and on "lengths," (15.12 s) thin leaders run from them to the two rings and to the segment between the tips: `6.40`, `5.20`, `5.20` in both systems.
- s4 (17.24 s): on "fourth" (17.60 s) the two `2U · V` terms light amber; on "can't" (19.44 s) an = sign drops between them: `U · V = 3.20` in both. On "real." (26.56 s) *it measures something real*.

**S4.2: The angle**
- Turn the axes until the new x axis runs along U. Then `U = (‖U‖, 0)` and `V = (‖V‖ cos θ, ‖V‖ sin θ)`, θ the angle between them.
- So `U · V = ‖U‖ ‖V‖ cos θ`.
- At a right angle the cosine is 0: perpendicular vectors are exactly those whose dot product is 0. They are called orthogonal.
- Put into the identity, this gives the Law of Cosines: `c² = a² + b² − 2ab cos θ`.

*Voiceover (recorded, F16, 35.3 s; cues s1 6.16 · s2 16.16 · s3 21.52 · s4 31.04):*
> So choose the axes that make it easy: turn them until the new x axis runs along U. {s1} Then U is just its length, zero, and V is its length times cosine theta, its length times sine theta, where theta is the angle between them. {s2} Their dot product is the norm of U, times the norm of V, times cosine theta. {s3} When the angle is a right angle, the cosine is zero, so perpendicular vectors are exactly the ones whose dot product is zero. We call them orthogonal. {s4} And put this into our identity, and out comes the Law of Cosines.

*Animation, slide S4-2 · The angle*
- The S4.1 pair carries on (callback). On "turn" (2.72 s) the axes turn by 18.4° until x′ lies along U, arriving on "U." (5.28 s).
- s1 (6.16 s): on "length," (7.60 s) U's label becomes `(\|U\|, 0)`; on "V" (9.20 s) V's becomes `(\|V\|\cos\theta, \|V\|\sin\theta)`; on "angle" (14.72 s) a teal arc θ opens between them.
- s2 (16.16 s): on "dot" (16.48 s) the product of the two coordinate pairs writes, and on "cosine" (20.08 s) it settles to `U\cdot V = \|U\|\,\|V\|\cos\theta`.
- **`ValueTracker`, the video's only one.** s3 (21.52 s): θ becomes a `ValueTracker`; V, its arc and three readouts are rebuilt from it every frame (`always_redraw`, the readouts as `DecimalNumber`s): `θ ≈ 56.3°`, `cos θ ≈ 0.55`, `U · V ≈ 3.20`. On "When" (21.52 s) θ eases from 56.3° to 90° over 2.4 s, and everything follows, U · V sinking toward 0. At 90° the arc gives way to a right-angle mark (`RightAngle`), and on "zero," (24.00 s) the readouts stand at `cos θ = 0` and `U · V = 0`. On "orthogonal." (29.92 s) the label *orthogonal*.
- s4 (31.04 s): the readouts clear and θ is back at 56.3°. On "identity," (32.24 s) the identity card (callback) slides in; on "Law" (33.84 s) its `U\cdot V` is replaced by `\|U\|\,\|V\|\cos\theta` (`ReplacementTransform` of that one term), and the triangle 0, U, V labels its sides a = ‖U‖, b = ‖V‖, c = ‖U − V‖. On "Cosines." (34.32 s) `c^2 = a^2 + b^2 - 2ab\cos\theta`.

**S4.3: Pause: the angle between (1, 2) and (3, 1)**
- What's the angle between (1, 2) and (3, 1)?
- U · V = 5; the norms are √5 and √10.
- `cos θ = 5/√50 = 1/√2`, so **θ = 45°**.

*Voiceover (recorded, F17, 21.8 s; cues s1 4.24 · s2 8.91 · s3 14.03; gap 4.0 s at 4.91):*
> What's the angle between one, two and three, one? {s1} Your turn. `<gap 4>` {s2} The dot product is five. The norms are root five and root ten. {s3} So cosine theta is five over root fifty, which is one over root two, and the angle is forty-five degrees.

*Animation, slide S4-3 · Pause: the angle between (1, 2) and (3, 1)*
- On "angle" (0.56 s) the arrows (1, 2) and (3, 1) grow on a small plane, with an arc between them marked *?*. On "one?" (3.44 s) the question card sets bottom-left: *What's the angle between (1, 2) and (3, 1)?*
- s1 (4.24 s): on "turn." (4.56 s) the countdown ring (recurring element 2) sets top-right. **Pause:** from 4.91 s the ring empties over 4.0 s, a tick each second and a chime. Nothing else moves.
- s2 (8.91 s): on "five." (10.11 s) `U\cdot V = 1\cdot3 + 2\cdot1 = 5`; on "root" (11.99 s) `\|U\| = \sqrt5`, and on "ten." (13.15 s) `\|V\| = \sqrt{10}`.
- s3 (14.03 s): on "cosine" (14.43 s) `\cos\theta = 5/\sqrt{50}`; on "one" (17.79 s) `= 1/\sqrt2`.
- **The device: the protractor from S0.2 returns (callback), and this time it has a plane to sit on.** On "forty-five" (20.27 s) it glides in, lays its baseline along (3, 1), and its index reads 45° at (1, 2); the arc's *?* becomes `45°`, with a small ✓ on "degrees." (20.83 s).

---

## S5. Functions of two vectors (~0.7 min) *[§1.3]*

**S5.1: Bilinear: linear in each slot**
- A function of two vectors is bilinear if, holding either input fixed, it is linear in the other. `u₁v₁` is one.
- Linearity pins them all down: every bilinear function on ℝ² is `e u₁v₁ + f u₁v₂ + g u₂v₁ + h u₂v₂`.
- The dot product is symmetric: swap the inputs and nothing changes.
- `u₁v₂ − u₂v₁` flips sign when the inputs swap: on (E₁, E₂) it gives 1, on (E₂, E₁) −1. It notices which vector came first.

*Voiceover (recorded, F18, 42.5 s; cues s1 8.24 · s2 10.88 · s3 20.80 · s4 26.80):*
> Some functions take two vectors. Call one bilinear if, holding either input fixed, it's linear in the other. {s1} U one times v one is one of them. {s2} And just as before, linearity pins them all down: every bilinear function is a combination of the four products u i times v j. {s3} The dot product is one of them, and it's symmetric: swap the inputs, and nothing changes. {s4} Here's another: u one v two minus u two v one. Swap the inputs, and it flips sign. On E one, E two it gives one; on E two, E one, minus one. This kind notices which vector came first.

*Animation, slide S5-1 · Bilinear: linear in each slot*
- On "two" (1.20 s) the two-slot Linear Machine (recurring element 4), slots U and V. On "holding" (4.64 s) a small lock clamps the U slot; on "linear" (6.64 s) the V slot glows lilac, *linear in V*; on "other." (7.36 s) the lock moves to V and the U slot glows.
- s1 (8.24 s): on "U" (8.24 s) the side reads `b(U, V) = u_1 v_1`.
- s2 (10.88 s): on "combination" (16.92 s) a 2 × 2 product grid sets beside the machine, rows u₁, u₂ and columns v₁, v₂; on "four" (17.60 s) its cells fill with `u_1v_1`, `u_1v_2`, `u_2v_1`, `u_2v_2` (`LaggedStart`), each taking an amber coefficient, and `e\,u_1v_1 + f\,u_1v_2 + g\,u_2v_1 + h\,u_2v_2` writes under it. (The grid returns, larger, in S6.4.)
- **The device: the two inputs trade slots over the machine.** s3 (20.80 s): the grid moves aside. On "dot" (21.04 s) the side reads `U\cdot V`, fed (1, 2) and (3, 1), output 5. On "swap" (24.08 s) the inputs trade slots along crossing arcs (`Swap`), and on "nothing" (25.44 s) the output still reads 5: *symmetric*.
- s4 (26.80 s): on "another:" (27.04 s) the side reads `u_1v_2 - u_2v_1`; on "flips" (32.80 s) `b(V, U) = -b(U, V)` sets under it. On "E" (34.32 s) E₁ and E₂ go in, and on "one;" (36.00 s) the output is 1. On "E" (36.96 s) they trade slots, and on "minus" (38.56 s) the output flips to −1, in red: *antisymmetric*. On "first." (41.76 s) *it notices the order*.

---

## S6. n dimensions (~1.9 min) *[§1.4]*

**S6.1: Longer lists**
- A list of three numbers is a point, or an arrow, in space. A list of n numbers is a vector in ℝⁿ; we add and scale entry by entry, exactly as before.
- Past three there's no picture, but the algebra doesn't notice.
- In ℝ⁵: U = (3, 7, 6, 9, 4), V = (2, 7, 0, 1, −5), `2U + 3V = (12, 35, 12, 21, −7)`.
- Combinations of k independent vectors added to a starting point make a k-dimensional plane, `U + t₁U₁ + … + tₖUₖ`. When k = n − 1 it is a hyperplane.

*Voiceover (recorded, F19, 36.0 s; cues s1 6.32 · s2 18.00 · s3 21.36 · s4 26.16):*
> Nothing stops at two. A list of three numbers is a point, or an arrow, in space. {s1} A list of n numbers is a vector in R n, and we add and scale entry by entry, exactly as before. Past three, there's no picture, but the algebra doesn't notice. {s2} Two of this five-number vector, plus three of that one, {s3} is twelve, thirty-five, twelve, twenty-one, minus seven. {s4} Combinations of k independent vectors, added to a starting point, make a k-dimensional plane. When k is one less than n, we call it a hyperplane.

*Animation, slide S6-1 · Longer lists*
- A `ThreeDScene` with a fixed camera (φ = 65°, θ = −45°; the camera does not move on this slide). On "three" (2.56 s) the cell row (2, 3, 2) (*for example*) sets, fixed in frame; on "point," (3.80 s) a dot at (2, 3, 2) on `ThreeDAxes`, with dashed guides down to the floor and across to the axes; on "arrow," (4.64 s) an `Arrow3D` grows from 0 to it.
- **The device: the picture falls away while the list keeps going.** s1 (6.32 s): on "n" (6.88 s) the row grows an ellipsis and a last cell, `(u_1, u_2, u_3, \dots, u_n)`; on "R" (8.72 s) `\mathbb{R}^n`. On "Past" (13.92 s) the 3-D picture sinks and fades (`FadeOut(shift=DOWN)`), leaving only the row; on "algebra" (16.40 s) the row slides to the centre.
- s2 (18.00 s): on "Two" (18.00 s) U = (3, 7, 6, 9, 4) as cells, an amber 2 before it; on "three" (20.16 s) V = (2, 7, 0, 1, −5), an amber 3 before it.
- s3 (21.36 s): an empty five-cell result row sets below, and each cell fills as it is said, its small working above it: on "twelve," (21.60 s) 6 + 6 = 12, on "thirty-five," (22.36 s) 14 + 21 = 35, on "twelve," (23.36 s) 12 + 0 = 12, on "twenty-one," (24.08 s) 18 + 3 = 21, on "minus" (24.96 s) 8 − 15 = −7.
- s4 (26.16 s): on "k" (27.04 s) `U + t_1U_1 + \dots + t_kU_k` writes, the t's amber; on "plane." (31.52 s) *a k-dimensional plane*; on "hyperplane." (35.12 s) `k = n - 1`: *a hyperplane*.

**S6.2: Too many vectors must depend**
- In ℝⁿ, any n + 1 vectors are dependent. The proof goes by induction, clearing one component at a time.
- Three vectors in ℝ² (*for example*): U₁ = (1, 2), U₂ = (3, 1), U₃ = (2, 2). U₃'s last component is nonzero; `U₁ − U₃ = (−1, 0)` and `U₂ − 1/2 U₃ = (2, 0)`.
- Drop the zeros: −1 and 2 are two numbers in ℝ¹, and `2(−1) + 1(2) = 0`.
- Undo the clearing: `2(U₁ − U₃) + (U₂ − 1/2 U₃) = 2U₁ + U₂ − 2.5U₃ = 0`.

*Voiceover (recorded, F20, 30.0 s; cues s1 6.88 · s2 16.80 · s3 20.64 · s4 26.40):*
> Here's a fact that does a lot of work: in R n, any n plus one vectors are dependent. {s1} The proof goes by induction, clearing one component at a time. Take three vectors in R two. One of them has a nonzero last component. {s2} Subtract multiples of it to clear the last component of the others. {s3} Drop the zeros, and you have two numbers in R one, and any two numbers are dependent. {s4} Undo the clearing, and you have a dependence among the originals.

*Animation, slide S6-2 · Too many vectors must depend*
- On "fact" (0.48 s) the result card: *in ℝⁿ, any n + 1 vectors are dependent*; on "dependent." (5.76 s) its n + 1 lights.
- s1 (6.88 s): on "induction," (7.88 s) a dim tag *by induction on n*. On "three" (11.76 s) three cell rows (recurring element 3) stack into a 3 × 2 block, U₁ = (1, 2), U₂ = (3, 1), U₃ = (2, 2). On "nonzero" (14.64 s) U₃'s last cell is ringed amber.
- s2 (16.80 s), **Clear a Component** (callback to S2.4): on "clear" (18.32 s) `U_1 - U_3` writes and U₁'s last cell drops to 0, the row now (−1, 0); on "others." (19.76 s) `U_2 - \tfrac12 U_3`, the row now (2, 0).
- **The device: drop a column, settle it in one dimension, then rewind.** s3 (20.64 s): on "Drop" (20.64 s) the column of zeros detaches and falls off the bottom of the frame, leaving two one-cell rows, −1 and 2, tagged *ℝ¹*. On "dependent." (25.36 s) `2(-1) + 1(2) = 0`.
- s4 (26.40 s): on "Undo" (26.40 s) the scene rewinds: the zero column rises back and the cleared cells return to their old values (`Restore` on saved states, 1.2 s). On "dependence" (28.08 s) `2(U_1 - U_3) + (U_2 - \tfrac12 U_3) = 2U_1 + U_2 - 2.5\,U_3 = 0`; on "originals." (29.28 s) its column sums tick in beneath, 2 + 3 − 5 = 0 and 4 + 1 − 5 = 0, with a ✓.

**S6.3: Three in a plane, or not**
- Three vectors lying in one plane are dependent. Lift one out, and they're independent. (Drawn: A = (2, 1, 0), B = (−1, 2, 0), C = (1, 3, 0) = A + B; lifted, C = (1, 3, 2). *For example.*)
- Any four vectors in ℝ³ are dependent, like the three unit vectors and (2, 4, 3): `2E₁ + 4E₂ + 3E₃ − (2, 4, 3) = 0`.

*Voiceover (recorded, F21, 15.2 s; cues s1 5.68 · s2 8.48):*
> In space, you can see it. Three vectors lying in one plane are dependent. {s1} Lift one of them out, and they're independent. {s2} And any four vectors in R three are dependent, like the three unit vectors and two, four, three.

*Animation, slide S6-3 · Three in a plane, or not*
- A `ThreeDScene`, `ThreeDAxes` at φ = 65°, θ = −45°, from "space," (0.24 s). On "Three" (2.32 s) A, B and C grow (`Arrow3D`, *for example*); on "plane" (3.84 s) a translucent red patch of their plane fades in.
- **`move_camera`, the video's only camera move.** On "dependent." (4.48 s) the camera tips to φ = 90° over 1.1 s, edge-on to the patch: the plane and all three arrows flatten onto one line on screen, captioned *edge-on: no depth*.
- s1 (5.68 s): on "Lift" (5.68 s) the camera swings back to φ = 65° while C's tip rises out of the plane to (1, 3, 2). On "independent." (7.28 s) the patch fades, the three arrows turn from red to blue, and the camera turns θ by 40° to show the depth they now enclose.
- s2 (8.48 s): the three clear. On "four" (9.08 s) the equation begins, fixed in frame. On "unit" (12.40 s) E₁, E₂, E₃ grow along the axes, then stretch to 2, 4 and 3 units as amber coefficients appear; on "two," (13.68 s) the arrow (2, 4, 3) grows to the corner they reach; on "three." (14.72 s) `2E_1 + 4E_2 + 3E_3 - (2, 4, 3) = 0` completes.

**S6.4: n independent vectors are coordinates**
- If n vectors in ℝⁿ are independent, every vector X is a combination of them, in exactly one way.
- Why: X and the n vectors make n + 1 vectors, so they are dependent: `a₀X + a₁U₁ + … + aₙUₙ = 0`, not all zero. a₀ can't be 0 (the Uⱼ would then be dependent), so divide by it: `X = −(a₁/a₀)U₁ − … − (aₙ/a₀)Uₙ`.
- Linear functions on ℝⁿ: feed in the n unit vectors, and `ℓ(U) = c₁u₁ + … + cₙuₙ`.
- Bilinear functions on ℝⁿ are combinations of the products uⱼvₖ.

*Voiceover (recorded, F22, 34.2 s; cues s1 9.84 · s2 19.68 · s3 24.68 · s4 29.92):*
> That fact gives us coordinates. If n vectors in R n are independent, every vector X is a combination of them, in exactly one way. {s1} Why? X and the n vectors make n plus one vectors, so they're dependent. X's coefficient can't be zero, so divide by it. {s2} And linear functions work just as in the plane: feed one the n unit vectors, {s3} and it's c one u one, plus and so on, up to c n u n. {s4} Bilinear functions are combinations of the products u j v k.

*Animation, slide S6-4 · n independent vectors are coordinates*
- On "independent," (4.24 s) a row of blue chips U₁, U₂, …, Uₙ with a counter *n* above it. On "X" (6.08 s) an X chip sets apart; on "exactly" (8.00 s) `X = t_1U_1 + \dots + t_nU_n` with *one way*.
- **The device: X joins the line-up and tips the count past n.** s1 (9.84 s): on "X" (10.88 s) the X chip slides into the row, and on "plus" (12.96 s) the counter ticks to *n + 1*. On "dependent." (14.92 s) `a_0X + a_1U_1 + \dots + a_nU_n = 0` writes. On "can't" (16.96 s) `a_0 \ne 0` lights with a small note, *else the Uⱼ would depend*. On "divide" (18.40 s) every other coefficient slides under a₀: `X = -\tfrac{a_1}{a_0}U_1 - \dots - \tfrac{a_n}{a_0}U_n`.
- s2 (19.68 s): the Linear Machine (recurring element 4) returns. On "feed" (22.64 s) E₁, E₂, …, Eₙ go in one after another (`LaggedStart`), and c₁, c₂, …, cₙ are written on its side.
- s3 (24.68 s): `\ell(U) = c_1u_1 + \dots + c_nu_n` builds as it is read: on "c" (25.20 s) the first term, on "so" (27.20 s) the ellipsis, on "c" (28.32 s) the last term.
- s4 (29.92 s): on "products" (32.24 s) the product grid from S5.1 (callback) grows from 2 × 2 to 3 × 3, cells uⱼvₖ (*n = 3, for example*), captioned *combinations of the products uⱼvₖ*.

---

## S7. Measuring in n dimensions (~2.0 min) *[§1.5]*

**S7.1: Norm and dot product, in n dimensions**
- `‖U‖ = √(u₁² + … + uₙ²)`; `U · V = u₁v₁ + … + uₙvₙ`.
- The identity only used distributing and commuting, so it carries over word for word.
- Every linear function on ℝⁿ is a dot product with a fixed vector: `ℓ(U) = C · U`.

*Voiceover (recorded, F23, 20.4 s; cues s1 6.28 · s2 9.92 · s3 15.52):*
> Length and dot product extend the obvious way. The norm is the square root of the sum of the squares, {s1} and the dot product adds up the products of matching entries. {s2} Our identity only used distributing and commuting, so it carries over word for word. {s3} And every linear function on R n is a dot product with some fixed vector.

*Animation, slide S7-1 · Norm and dot product, in n dimensions*
- **The device: the plane's formulas open at their last plus sign and take in n terms.** On "Length" (0.00 s) the two-term formulas from S3 set: `\|U\| = \sqrt{u_1^2 + u_2^2}` and `U\cdot V = u_1v_1 + u_2v_2`. On "norm" (3.28 s) the first splits before its last term: `u_2^2` slides right, `+ \dots +` opens in the gap, and the 2 in the last term becomes n; complete on "squares," (5.36 s).
- s1 (6.28 s): on "dot" (6.48 s) the second opens the same way into `u_1v_1 + \dots + u_nv_n`, and on "matching" (8.40 s) each pair is underlined teal.
- s2 (9.92 s): on "identity" (10.16 s) the identity card from S3.3 (callback) slides in unchanged. On "distributing" (11.44 s) and "commuting," (12.24 s) two tags pin to it, *distributive* and *commutative*; on "word" (14.24 s) a third: *holds in ℝⁿ, word for word*.
- s3 (15.52 s): on "linear" (16.16 s) a small Linear Machine (recurring element 4) with *dot with C* on its side; on "fixed" (19.36 s) `\ell(U) = C\cdot U`, with C = (c₁, …, cₙ).

**S7.2: Cauchy–Schwarz**
- In any dimension, `|U · V| ≤ ‖U‖ ‖V‖`: the Cauchy–Schwarz inequality.
- Check: `(1, 1, 0) · (0, 1, 1) = 1`, `(1, −1, 0) · (0, 1, 1) = −1`; both norms are √2, and √2 · √2 = 2.
- Proof: take U of length 1 and take away from V its part along U, (U · V)U. What's left has a length, and `0 ≤ ‖V − (U · V)U‖² = ‖V‖² − (U · V)²`, so `(U · V)² ≤ ‖V‖²`. Shrinking any U to length 1 does the rest.
- Equality only when one vector is a multiple of the other.

*Voiceover (recorded, F24, 40.3 s; cues s1 9.68 · s2 16.32 · s3 27.52 · s4 33.28):*
> In any dimension, the absolute value of U dot V is at most the norm of U times the norm of V. That's the Cauchy-Schwarz inequality. {s1} Try it: these two dot products are one and minus one, and both norms are root two. {s2} The proof is a picture. Take U of length one, and take away from V its part along U. What's left has some length, and a length squared can't be negative. {s3} Expand it, and you get U dot V, squared, at most the norm of V squared. {s4} Shrinking any U to length one does the rest. And equality only happens when one vector is a multiple of the other.

*Animation, slide S7-2 · Cauchy–Schwarz*
- On "absolute" (1.52 s) `|U\cdot V| \le \|U\|\,\|V\|` writes; on "Cauchy-Schwarz" (7.68 s) a teal box closes round it, labelled *Cauchy–Schwarz*.
- s1 (9.68 s): on "two" (10.88 s) the two checks set as cell rows; on "one" (12.16 s) the first result, 1, and on "minus" (12.96 s) the second, −1; on "root" (15.04 s) `\sqrt2\cdot\sqrt2 = 2`, and each |result| ≤ 2 gets a small ✓.
- **The device: a plumb line from V's tip onto U's line.** s2 (16.32 s): on "picture." (17.20 s) a plane with U along the x axis, and on "length" (19.20 s) a teal tick at 1 on it; V = (1.5, 1.2) (*for example*) above. On "part" (21.60 s) a plumb line drops from V's tip straight down onto U's line, its bob settling at the foot, and a dashed teal arrow from 0 to the foot is labelled `(U\cdot V)\,U`. On "left" (23.44 s) a red arrow runs from the foot up to V's tip, `V - (U\cdot V)\,U`. On "negative." (26.72 s) `\|V - (U\cdot V)U\|^2 \ge 0`.
- s3 (27.52 s): on "Expand" (27.52 s) it is rewritten (`ReplacementTransform`) as `\|V\|^2 - (U\cdot V)^2 \ge 0`, and on "squared," (30.00 s) as `(U\cdot V)^2 \le \|V\|^2`.
- s4 (33.28 s), **Shrink to a Unit** (callback to S3.3): on "Shrinking" (33.28 s) a longer U (length 2, *for example*) slides along its line to length 1, and the boxed inequality relights. On "multiple" (39.24 s) V swings down onto U's line (`Rotate` about 0), the red leftover shrinks to nothing, and *equality* sets beside the box.

**S7.3: The triangle inequality**
- `‖U + V‖ ≤ ‖U‖ + ‖V‖`: going straight from start to finish is never longer than the detour.
- `‖U + V‖² = ‖U‖² + 2U · V + ‖V‖² ≤ ‖U‖² + 2‖U‖ ‖V‖ + ‖V‖² = (‖U‖ + ‖V‖)²`, by Cauchy–Schwarz on the middle term.
- Drawn with U = (3, 1), V = (−1, 2) (*for example*): direct √13 ≈ 3.61, detour √10 + √5 ≈ 5.40.

*Voiceover (recorded, F25, 20.2 s; cues s1 7.52 · s2 10.96 · s3 17.60):*
> One consequence is the triangle inequality: going straight from start to finish is never longer than the detour. {s1} Expand the norm of U plus V, squared. {s2} Use Cauchy-Schwarz on the middle term, and it's at most the square of the norm of U plus the norm of V. {s3} So the direct route is never the longer one.

*Animation, slide S7-3 · The triangle inequality*
- On "triangle" (1.44 s) the triangle draws: U from the start, V from U's tip, and U + V straight across in green (*for example*).
- **`ShowPassingFlash`, the video's only one: the device is a race.** On "going" (3.36 s) two bright pulses leave the start together at the same speed, 1.5 units a second: one along U and then V, one along U + V. The direct pulse reaches the finish about 2.4 s later, just after "never" (5.44 s); the detour's arrives about 1.2 s after it. On "detour." (6.40 s) the lengths label the routes: `\sqrt{13} \approx 3.61` and `\sqrt{10} + \sqrt5 \approx 5.40`.
- s1 (7.52 s): on "Expand" (7.52 s) `\|U + V\|^2 = \|U\|^2 + 2\,U\cdot V + \|V\|^2` writes.
- s2 (10.96 s): on "middle" (12.44 s) `2\,U\cdot V` is framed amber, and a small copy of the Cauchy–Schwarz box from S7.2 slides up to it: `\le 2\|U\|\,\|V\|`. On "square" (14.24 s) the line closes: `= (\|U\| + \|V\|)^2`.
- s3 (17.60 s): on "direct" (17.84 s) the square roots are taken: `\|U + V\| \le \|U\| + \|V\|`; on "longer" (19.36 s) the green side and the detour's two sides are bracketed beside it.

**S7.4: The dot product defines the angle**
- In the plane, we measured an angle and found the dot product. In ℝⁿ there is no protractor, so turn it around: *define* `cos θ = U · V / (‖U‖ ‖V‖)`.
- Cauchy–Schwarz keeps that number between −1 and 1, so there is always an angle that fits.
- The two lists from the start: `(1, 1, 1, 1) · (1, 1, −1, −1) = 1 + 1 − 1 − 1 = 0`, so cos θ = 0 and θ = 90°, exactly.
- The Law of Cosines still holds in ℝⁿ.

*Voiceover (recorded, F26, 36.6 s; cues s1 4.00 · s2 15.44 · s3 22.80 · s4 30.52 · s5 34.24):*
> In the plane, we measured an angle and found the dot product. {s1} In n dimensions there's no protractor, so we turn it around: the dot product defines the angle. Cosine theta is U dot V over the product of the norms. {s2} Cauchy-Schwarz is exactly what keeps that number between minus one and one, so there's always an angle that fits. {s3} Now, the two lists from the start. Their dot product is one plus one minus one minus one: zero. {s4} So the angle between them is ninety degrees, exactly. {s5} And the Law of Cosines still holds.

*Animation, slide S7-4 · The dot product defines the angle*
- **The device: the implication arrow turns round.** On "plane," (0.32 s) `\theta \Rightarrow U\cdot V` sets under the heading *in the plane*; θ lights on "measured" (1.20 s), U · V on "found" (2.44 s).
- s1 (4.00 s): on "protractor," (5.52 s) the heading becomes *in ℝⁿ* and the S0.2 protractor (callback) shows faintly and fades. On "around:" (7.44 s) the ⇒ turns half a turn in place (`Rotate` by π), so the line reads `U\cdot V \Rightarrow \theta`. On "defines" (9.20 s) `\cos\theta = \dfrac{U\cdot V}{\|U\|\,\|V\|}` writes, tagged *definition*.
- s2 (15.44 s): on "Cauchy-Schwarz" (15.44 s) a horizontal number line (numbered axes) with teal walls at −1 and 1, labelled *Cauchy–Schwarz*. On "between" (18.16 s) the ratio's possible values fill the band between the walls. On "angle" (21.40 s) a half circle rises over [−1, 1], and a dashed drop line shows that one point of the band sits under exactly one angle between 0° and 180° (*for example*).
- s3 (22.80 s): the cold-open pair (recurring element 5) returns with its *?* badge. As the products are read, they tick in under the columns, from "one" (26.56 s) to "one:" (28.88 s): 1, 1, −1, −1; on "zero." (29.60 s) they sum to 0.
- s4 (30.52 s): on "ninety" (32.08 s) the ratio's marker drops to 0 on the number line, the half circle's point stands straight up at 90°, and the badge's *?* becomes `90°`; on "exactly." (33.24 s) the badge's right-angle mark draws. s5 (34.24 s): on "Law" (34.48 s) `\|U - V\|^2 = \|U\|^2 + \|V\|^2 - 2\|U\|\,\|V\|\cos\theta` writes under *in ℝⁿ*.

---

## S8. Orthonormal sets (~1.4 min) *[§1.5]*

**S8.1: Orthonormal sets**
- A list of vectors is orthonormal if every pair is perpendicular and every vector has length 1. The unit vectors E₁, …, Eₙ are one.
- In ℝ⁴: Q₁ = (1, 1, 1, 1), Q₂ = (1, 1, −1, −1), Q₃ = (1, −1, 1, −1), Q₄ = (−1, 1, 1, −1). `Q₂ · Q₃ = 1 − 1 − 1 + 1 = 0`, and every pair works out the same way.
- Each has length 2, so `Vⱼ = 1/2 Qⱼ` is an orthonormal set. Q₁ and Q₂ are the pair from the start.

*Voiceover (recorded, F27, 27.4 s; cues s1 6.88 · s2 9.52 · s3 20.48):*
> A list of vectors is orthonormal if every pair is perpendicular and every vector has length one. {s1} The unit vectors are one such list. {s2} Here's another, in R four. Q two dot Q three is one minus one minus one plus one: zero, and every pair works out the same way. {s3} Each has length two, so halving them gives an orthonormal set. And the first two are our pair from the start.

*Animation, slide S8-1 · Orthonormal sets*
- On "orthonormal" (1.28 s) the definition sets in two lines: on "perpendicular" (3.28 s) `V_i\cdot V_j = 0` for i ≠ j; on "length" (5.52 s) `\|V_j\| = 1`.
- s1 (6.88 s): on "unit" (7.04 s) a 4 × 4 block of cells, the rows E₁ … E₄ (1s on the diagonal, 0s elsewhere); on "list." (8.56 s) a small ✓.
- s2 (9.52 s): on "four." (10.88 s) the block's digits turn over into the Q rows. On "Q" (11.96 s) rows Q₂ and Q₃ light, and a product row fills under them as it is read: on "one" (14.00 s) 1, "minus" (14.24 s) −1, "minus" (15.12 s) −1, "plus" (16.00 s) 1, and the sum 0 on "zero," (17.24 s).
- **The device: four nodes and six handshakes.** On "every" (18.16 s) four dots Q₁ … Q₄ set at the corners of a small square beside the block, and its six links (four sides, two diagonals) draw one after another, each with a small 0 (`LaggedStart(Create)`), complete by "way." (19.68 s).
- s3 (20.48 s): on "length" (21.12 s) each row gets `\|Q_j\| = \sqrt4 = 2`; on "halving" (22.24 s) every cell's 1 and −1 become 1/2 and −1/2, and the rows are relabelled `V_j = \tfrac12 Q_j`, with a ✓ on "set." (24.00 s). On "first" (25.20 s) rows 1 and 2 light, and on "start." (26.80 s) the cold-open pair's `90°` badge (recurring element 5) sets beside them.

**S8.2: There are always more**
- Fewer than n vectors in ℝⁿ always have a nonzero vector perpendicular to all of them. (Its proof, an induction on a system of equations, is not shown.)
- So start with any unit vector, find one perpendicular to it, find one perpendicular to both, and keep going, shrinking each to length 1. That builds an orthonormal set.

*Voiceover (recorded, F28, 22.8 s; cues s1 10.80 · s2 13.12 · s3 15.28):*
> There are plenty of orthonormal sets, because of one more fact: fewer than n vectors in R n always have a nonzero vector perpendicular to all of them. {s1} So start with any unit vector. {s2} Find one perpendicular to it. {s3} Find one perpendicular to both, and keep going, shrinking each to length one. You've built an orthonormal set.

*Animation, slide S8-2 · There are always more*
- On "fact:" (3.20 s) the result card: *fewer than n vectors in ℝⁿ: some nonzero vector is perpendicular to all of them*; on "perpendicular" (8.48 s) its ⟂ lights.
- **The device: the room left for the next vector shrinks, from a whole plane to a single line.** s1 (10.80 s): a `ThreeDScene` with a fixed camera (φ = 70°, θ = −40°; the camera does not move). On "unit" (11.92 s) V₁ grows, a teal tick at length 1.
- s2 (13.12 s): on "Find" (13.12 s) a translucent teal disc through 0, perpendicular to V₁, fades in: *everything ⟂ V₁*. On "perpendicular" (13.76 s) a vector grows inside the disc, longer than 1 (*for example*), with a right-angle mark at V₁.
- s3 (15.28 s): on "Find" (15.28 s) the disc narrows to a single line through 0 (`Transform` of the disc into a thin `Line3D`): *everything ⟂ both*. On "both," (16.64 s) a third vector grows along it. On "shrinking" (18.48 s), **Shrink to a Unit** (callback to S3.3): the second and third slide back to length 1, teal ticks, becoming V₂ and V₃. On "set." (22.24 s) the three are labelled *orthonormal set*.

**S8.3: Coordinates for free**
- Orthonormal vectors are independent: dot a relation `c₁V₁ + … + cₘVₘ = 0` with any Vᵢ, and only its own coefficient survives, so cᵢ = 0.
- The same trick finds coordinates: `X = (V₁ · X)V₁ + … + (Vₙ · X)Vₙ`.
- X = (1, 2, 3, 4) with the Vⱼ of S8.1: the four dot products are 5, −2, −1 and 0, so `X = 5V₁ − 2V₂ − V₃`.
- No equations to solve: one dot product each.

*Voiceover (recorded, F29, 34.7 s; cues s1 8.64 · s2 16.00 · s3 23.36):*
> Orthonormal vectors are automatically independent: dot a relation with any one of them, and only its own coefficient survives. {s1} That same trick finds coordinates. Every X is the sum of each V j times V j dot X. {s2} Take one, two, three, four. The four dot products are five, minus two, minus one and zero, {s3} so X is five V one, minus two V two, minus V three. With an orthonormal set, finding coordinates needs no equations at all: one dot product each.

*Animation, slide S8-3 · Coordinates for free*
- **The device: dotting with one Vᵢ is a filter that passes only its own term.** On "independent:" (2.40 s) `c_1V_1 + c_2V_2 + c_3V_3 + c_4V_4 = 0`. On "dot" (3.68 s) `\cdot V_2` attaches to every term, each becoming `c_j\,(V_j\cdot V_2)`. On "only" (5.92 s) the terms with j ≠ 2 turn to 0 and shrink away (`FadeOut(scale=0)`), and on "survives." (7.44 s) `c_2 = 0` is left.
- s1 (8.64 s): on "X" (11.60 s) `X = (V_1\cdot X)\,V_1 + \dots + (V_n\cdot X)\,V_n` writes, the bracketed coefficients amber; on "dot" (14.72 s) they light.
- s2 (16.00 s): on "one," (16.48 s) X = (1, 2, 3, 4) as cells, with the four V rows of S8.1 beside it. Each V row lights as its result is read and the result drops into an amber coefficient cell: on "five," (20.00 s) 5, "minus" (20.72 s) −2, "minus" (21.60 s) −1, "zero," (22.48 s) 0.
- s3 (23.36 s): on "five" (24.48 s) the combination writes term by term, complete as `X = 5V_1 - 2V_2 - V_3` on "three." (27.76 s), with a ✓ beside `(1, 2, 3, 4)`. On "equations" (31.60 s) a ghost system of four equations in four unknowns (*not needed*) fades up and is struck through; on "each." (34.08 s) the four coefficient cells flash once together.

---

## S9. Outro (~0.2 min)

**S9.1: What a list of numbers can do**
- Lists of numbers, added and scaled.
- Functions decided by a handful of values.
- One product that measures length and angle, even between lists in dimensions we'll never see.
- *Arrows and Angles.*

*Voiceover (recorded, F30, 14.4 s; cues s1 0.00 · s2 3.20 · s3 6.32 · s4 9.32 · s5 12.64):*
> {s1} Lists of numbers, added and scaled. {s2} Functions decided by a handful of values. {s3} And one product that measures length and angle, {s4} even between lists in dimensions we'll never see. {s5} Arrows and angles.

*Animation, slide S9-1 · What a list of numbers can do*
- **The device: three cards cut from the video's own pictures, then the title underlined by an arrow and an arc.** s1 (0.00 s): on "Lists" (0.00 s) card 1 sets: a small parallelogram, *added and scaled*.
- s2 (3.20 s): on "Functions" (3.20 s) card 2: the Linear Machine with p and q on its side, *decided by a handful of values*.
- s3 (6.32 s): on "measures" (7.48 s) card 3: an angle arc with `U\cdot V = \|U\|\,\|V\|\cos\theta`, *length and angle*.
- s4 (9.32 s): on "dimensions" (10.48 s) the cold-open pair (recurring element 5) sets under the cards with its `90°` badge.
- s5 (12.64 s): the cards dim. On "Arrows" (12.64 s) *Arrows* writes as a blue arrow grows under it; on "angles." (13.52 s) *and Angles* writes as a teal arc draws under it.

---

## Appendix A: Facts and corrections

**Carried from the old outline:**
1. **Rotating the axes (S4.1)** assumes a rotation keeps each point's distance to the origin. The voice says so ("its distance to the origin doesn't"), and the screen shows it with the fixed rings.
2. **The angle in ℝⁿ (S7.4)** is a definition, not a theorem. The screen tags it *definition*.
3. **The perpendicular-vector result (S8.2)** is proved in the source by induction on a linear system. Only the statement and the build-a-set consequence are shown.
4. **Symmetric versus antisymmetric (S5.1):** the source has `b(U, V) = u₁v₂ − u₂v₁` as a worked example of a bilinear function (book p. 17) and asks about symmetry in its problems (p. 25). The sign flip is correct; it gets no source label.
5. **Example and problem material** (the 45° angle, k = −1/3) gets no source label on screen.

**Every number on screen, checked** (by hand, and with a short NumPy run for 6–9 and 14):
1. **Sum:** (3, 5) + (7, 2) = (10, 7); −U = (−3, −5); V − U = (4, −3).
2. **Scaling:** 2(2, 1) = (4, 2); 1/2 (2, 1) = (1, 1/2); −1.5(2, 1) = (−3, −1.5). The rail's ticks are at c = ±1/2, ±1, ±1.5, ±2.
3. **Combination:** 4(1, 1) − (−1, 1) = (4 + 1, 4 − 1) = (5, 3).
4. **Dependence:** 2(1, 2) − (2, 4) = 0. The matrix with columns (1, 2) and (2, 4), `[[1, 2], [2, 4]]`, has determinant 0 and sends the plane onto the line y = 2x. **k:** (k, −1) = c(1, 3) needs 3c = −1, so c = −1/3 and k = −1/3; the line y = 3x meets y = −1 at x = −1/3.
5. **Two independent vectors** (C = (2, 1), D = (1, 2), *for example*): 1C + 2D = (2 + 2, 1 + 4) = (4, 5). D − 1/2 C = (0, 3/2). C − 2/3 (0, 3/2) = (2, 0).
6. **Linear function:** p + q = 5, q − p = −1 ⇒ q = 2, p = 3; ℓ = 3x + 2y = (3, 2) · (x, y).
7. **Norm and dot:** ‖(1, 2)‖ = √5; ‖(√2/2, √2/2)‖ = √(1/2 + 1/2) = 1; (1, 2) · (3, 1) = 5; (1, 2) · (1, 2) = 5 = ‖(1, 2)‖².
8. **Weak bound** (S3.3, *for example*): U = (3, 1), V = (1/2, 1): U · V = 1.5 + 1 = 2.5; 1/2 · 10 + 1/2 · 1.25 = 5.625; ‖U‖ ‖V‖ = √12.5 ≈ 3.536, shown as ≈ 3.54. Unit vectors U/‖U‖ ≈ (0.949, 0.316), V/‖V‖ ≈ (0.447, 0.894).
9. **Turning pair** (S4.1–S4.2, *for example*): U = (2.4, 0.8), V = (0.6, 2.2). U · V = 1.44 + 1.76 = 3.20; ‖U‖² = 6.40 (‖U‖ ≈ 2.53); ‖V‖² = 5.20 (‖V‖ ≈ 2.28); U − V = (1.8, −1.4), ‖U − V‖² = 5.20; 5.20 = 6.40 + 5.20 − 6.40 ✓. After turning the axes 30°: U ≈ (2.478, −0.507), V ≈ (1.620, 1.605), shown to two places; their dot product is 3.200. U's direction is 18.43°, V's 74.74°, so θ ≈ 56.31° (shown 56.3°), cos θ ≈ 0.5547 (shown 0.55). The tracker readouts are computed live from ‖U‖ ‖V‖ cos θ.
10. **Angle (pause):** 1 · 3 + 2 · 1 = 5; √5 · √10 = √50; 5/√50 = 1/√2; θ = 45° (directions 63.43° and 18.43°).
11. **Bilinear:** with U = E₁, V = E₂: u₁v₂ − u₂v₁ = 1 · 1 − 0 · 0 = 1; swapped, 0 · 0 − 1 · 1 = −1. The symmetric demo: (1, 2) · (3, 1) = (3, 1) · (1, 2) = 5.
12. **ℝ⁵:** 2U = (6, 14, 12, 18, 8), 3V = (6, 21, 0, 3, −15), sum (12, 35, 12, 21, −7).
13. **Three in ℝ²** (*for example*, the deck's own numbers): U₁ − U₃ = (−1, 0); U₂ − 1/2 U₃ = (2, 0); 2(−1) + 1(2) = 0; 2U₁ + U₂ − 2.5U₃ = (2 + 3 − 5, 4 + 1 − 5) = (0, 0).
14. **Three in a plane** (*for example*): A + B = (2 − 1, 1 + 2, 0) = (1, 3, 0) = C. Lifted C = (1, 3, 2) is not in the span of A and B (both have third component 0). **Four in ℝ³:** 2E₁ + 4E₂ + 3E₃ = (2, 4, 3).
15. **Cauchy–Schwarz:** (1, 1, 0) · (0, 1, 1) = 1; (1, −1, 0) · (0, 1, 1) = −1; each norm √2, product 2. Proof picture (*for example*): unit U = (1, 0), V = (1.5, 1.2): (U · V)U = (1.5, 0), leftover (0, 1.2); ‖V‖² − (U · V)² = 3.69 − 2.25 = 1.44 = 1.2².
16. **Triangle** (*for example*): U = (3, 1), V = (−1, 2), U + V = (2, 3). ‖U‖ = √10 ≈ 3.162, ‖V‖ = √5 ≈ 2.236, sum ≈ 5.398 (shown 5.40); ‖U + V‖ = √13 ≈ 3.606 (shown 3.61). At 1.5 units/s the pulses take ≈ 2.40 s and ≈ 3.60 s.
17. **Cold-open pair:** 1 + 1 − 1 − 1 = 0, so cos θ = 0, θ = 90°.
18. **Q-vectors:** all six pairwise dot products are 0 (Q Qᵀ = 4I); each ‖Qⱼ‖ = √4 = 2. X = (1, 2, 3, 4): Vⱼ · X = 10/2, −4/2, −2/2, 0/2 = 5, −2, −1, 0; 5V₁ − 2V₂ − V₃ = (2.5 − 1 − 0.5, 2.5 − 1 + 0.5, 2.5 + 1 − 0.5, 2.5 + 1 + 0.5) = (1, 2, 3, 4).

**Drawn here, not in the source, and labelled on screen:** the share-of-gas cells (S0.1, *for example*); the four-axis sketch (S0.2, *illustration*); the sample input to the machine (S2.5); C = (2, 1), D = (1, 2) (S2.4); the weak-bound pair (S3.3); the turning pair (S4.1–S4.2); the point (2, 3, 2) (S6.1); U₁, U₂, U₃ in ℝ² (S6.2); A, B, C (S6.3); V = (1.5, 1.2) and the length-2 U (S7.2); the triangle (S7.3); the drop line on the half circle (S7.4); the vectors of the 3-D build (S8.2); the 3 × 3 product grid (S6.4, *n = 3, for example*). The globe, the protractor, the chain, the compass card and the plumb line are presentation, not data.

## Appendix B: Pronunciation (as recorded)

A record of what the voice already says, not a to-do. From `narration/main/F*.txt`; `tools/tts.mjs` has no pronunciation table, so the spoken forms are the written ones below.

| On screen | Recorded as |
|---|---|
| ℝ², ℝ³, ℝ⁴, ℝⁿ, ℝ¹ | "R two", "R three", "R four", "R n", "R one" |
| U = (u₁, u₂) | "U equals u one, u two" |
| (3, 5) | "three, five" (a comma pause, no brackets) |
| cU, 2U, 1/2 U, −1.5U | "c U", "Two U", "Half of U", "minus one and a half U" |
| −1/3 | "minus a third" |
| U · V | "U dot V" |
| ‖U‖, ‖U‖² | "the norm of U", "the norm of U squared" |
| √5, √2/2, 5/√50 | "the square root of five", "root two over two", "five over root fifty" |
| cos θ, sin θ | "cosine theta", "sine theta" |
| px + qy, 3x + 2y | "p x plus q y", "three x plus two y" |
| uᵢvⱼ, uⱼvₖ, cₙuₙ | "u i times v j", "u j v k", "c n u n" |
| Eⱼ, Q₂ · Q₃, Vⱼ · X | "E one", "Q two dot Q three", "V j dot X" |
| n + 1, k = n − 1 | "n plus one", "one less than n" |
| 45°, 90° | "forty-five degrees", "ninety degrees" |
| Cauchy–Schwarz | "Cauchy-Schwarz" (written so in the script; no respelling) |
| Pythagoras, Law of Cosines | as written |
| orthonormal, bilinear, hyperplane, k-dimensional | as written |

Audio tags: one, `[curious]` at the start of F02. No `[whispers]`.

## Appendix C: Build plan for Manim CE

A Manim project in `products/arrows-and-angles/manim/`, using the recorded audio. **No TTS is run.**

```
manim/
  render.sh          sets PATH for TinyTeX, renders stills or scenes
  kit.py             palette, fonts, chrome, ring, cell rows, machine, cold-open pair, timing helper
  timing.json        built from deck/audio/FNN.js
  audio/F01.mp3 … F30.mp3     copied unchanged from deck/audio/
  sfx/               tick, chime, pop, blip, … copied from deck/sfx/
  fonts/             Figtree, JetBrains Mono, Noto Sans TTFs
  scenes/f01.py … f30.py      one Scene class per frame: F01 … F30
  tools/timing.mjs, captions.mjs, concat.sh
  out/arrows-and-angles.mp4, chapters.txt, arrows-and-angles.srt
```

1. **Environment.** Manim CE 0.22.1 (the scratchpad `manimenv` or a project venv). LaTeX is TinyTeX in `~/Library/TinyTeX`, **not on the default PATH**: every manim command runs after `export PATH="$PATH:$HOME/Library/TinyTeX/bin/universal-darwin"`. `render.sh` sets it first, so nothing is run by hand without it.
2. **Fonts.** Figtree, JetBrains Mono and Noto Sans TTFs (OFL, from Google Fonts) in `manim/fonts/`, registered at kit import with `manimpango.register_font(path)` (or the `register_font` context manager). `Text(..., font="Figtree")` for prose and `font="JetBrains Mono"` for cells and readouts.
3. **Maths.** `MathTex`/`Tex` is the main engine, split into parts so terms can be coloured (`set_color` on a part, `set_color_by_tex`) and matched. `Typst`/`MathTypst` is the fallback (rendered here: ‖·‖, subscripts and a `TransformMatchingShapes` all work without TeX). With TinyTeX present, `Matrix`, `DecimalNumber` and numbered axes (`include_numbers=True`) are available; S4.2's readouts use `DecimalNumber`, S7.4's number line uses numbered axes. **Found in testing:** `TransformMatchingTex` with a `key_map` between parts of different glyph counts raised `ValueError: zip() argument 2 is shorter than argument 1` in 0.22.1. Without `key_map` it works. So in S3.3, terms that change shape (`U\cdot U` → `\|U\|^2`) are morphed by a `ReplacementTransform` in the same `play`, and `TransformMatchingTex` moves only the parts whose TeX matches. `LinearTransformationScene`'s own vector labels and matrix display call `MathTex`; they work now, but the outline doesn't use them (labels are placed by hand).
4. **Audio and timing.** Copy `deck/audio/F01.mp3 … F30.mp3` to `manim/audio/`. `tools/timing.mjs` builds `timing.json` from the 30 `FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words`.
5. **The kit** (`kit.py`), shared by every scene through a mixin, `class F05(Kit, Scene)`, `class F08(Kit, LinearTransformationScene)`, `class F19(Kit, ThreeDScene)`:
   - the palette (the hex values in §0, Visual language) and the fonts;
   - the chrome: the section pill top-left and the segmented progress bar (30 segments in 10 groups, current one lit), static. In `ThreeDScene`s it is added with `add_fixed_in_frame_mobjects`; in the `LinearTransformationScene` with `add_foreground_mobject`, so `apply_matrix` leaves it alone;
   - the countdown ring: an amber `Arc` whose angle is driven by a `ValueTracker` from 1 to 0, linear, over the gap's exact length, on a grey track, with the digit 4 → 1. `add_sound('sfx/tick.mp3', time_offset=…)` at each second and the chime at the end. `self.pause(gap)` plays only the ring;
   - helpers for the recurring elements: `cells(values)` (with `clear(i)`, the drop-to-0 with a click), `machine(slots=1|2)`, `pair4()` (the cold-open pair with its badge), and `shrink_to_unit(arrow)`;
   - **timing:** `self.add_sound(audio)` at t = 0, then `self.until(key)` before each `play`, where key is a cue (`'s2'`) or a recorded word time (`'15.20s'`). It finds the word starting within 0.35 s of that time in `timing.json` (and fails if there is none, or if the scene's clock is already past it), then `self.wait(t − self.time)`. Each `play`'s `run_time` is set to end before the next key;
   - **the end check:** `self.finish()` waits to `duration + 0.3` and asserts the scene clock is within one frame of it;
   - **stills:** when `AA_STILL=<key>` is set, `until(key)` raises `EndSceneEarlyException` after arriving, so `-s` saves that exact frame.
6. **Showpieces.** S2-2: `LinearTransformationScene(show_basis_vectors=True, i_hat_color="#6aa9ff", j_hat_color="#6aa9ff", leave_ghost_vectors=True)`, then `apply_matrix([[1, 2], [2, 4]], run_time=2.4)` (a small test rendered the collapse to one line correctly). S3-3: `TransformMatchingTex` on part-split `MathTex` (see 3). S4-2: `ValueTracker` θ with `always_redraw` V, arc and `DecimalNumber` readouts, and a `RightAngle` swapped in at 90°. S6-3: `ThreeDScene.move_camera(phi=90*DEGREES, run_time=1.1)` and back (a small test showed the plane edge-on as a line). S7-3: two `ShowPassingFlash`es in one `play`; Manim interpolates each animation by its own `run_time`, but to be safe wrap the shorter as `Succession(flash, Wait(Δ))` so both share one length. **These parameters are unchecked at full size**; each showpiece is tested on a 1920×1080 still before its scene is built.
7. **Render.** `manim -r 1920,1080 --fps 30 scenes/fNN.py FNN`, one MP4 per frame, with the scene's audio already on its timeline (`add_sound`).
8. **Assembly.** Concatenate the 30 MP4s with ffmpeg into `out/arrows-and-angles.mp4`, using the bundled binary at `products/sketches-are-cheap/video/node_modules/@remotion/compositor-darwin-arm64/ffmpeg` with `DYLD_LIBRARY_PATH` set to that folder. Each scene ends at its audio + 0.3 s, which gives the ~0.6 s gaps; no transitions. Expected length about 14:37.
9. **Captions.** `tools/captions.mjs` writes `out/chapters.txt` (one line per section, from the cumulative scene starts) and `out/arrows-and-angles.srt` (from `timing.json`'s words, grouped into short lines, offset by each scene's start).
10. **Order.** Stills first: `AA_STILL` at every cue and every quoted word in this outline (`-s`, low quality for layout, full size for the showpieces). Review them against this outline and the restraint rules: one moving idea, nothing moving in silence or during a gap, the top-right clear under the ring, real subscripts, 1/2 not ½, ⇒ not ⟹. Then render all 30, then assemble.
11. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Same frames, new pictures.** Every slide keeps its recorded frame; the screen is redrawn in Manim, one device per slide (Appendix F).
- **The 90° stamp is gone.** The old deck stamped a teal *90°* (S0.2, S7.4). Here it is an angle badge on the cold-open pair, with a right-angle mark that draws, to avoid the stamp device.
- **The Skewed Grid is no longer a recurring element.** It is S2-2's crushed plane (the showpiece) and S2-4's grid laid line by line, two different mechanisms. Shrink to a Unit is a named callback rather than a recurring element.
- **Added examples, all labelled *for example*:** C = (2, 1), D = (1, 2) in S2.4 (the deck's own); the weak-bound pair in S3.3, so "weak" has a number; the turning pair in S4.1–S4.2, so "can't change" shows 3.20 in both systems; A, B, C in S6.3; the triangle in S7.3; the half circle and drop line in S7.4.
- **S0.2:** the four-axis sketch is an *illustration* of having no room for a fourth axis, not a picture of ℝ⁴.
- **S1.3:** the column sums are written as said, not fused, because fusing cells is S3.2's device.
- **S6.4:** the screen adds the reason a₀ ≠ 0 (*else the Uⱼ would depend*), which the voice leaves out.
- **Mono and maths rules:** the deck's `½U` and `½Qⱼ` are set as `\tfrac12` in `MathTex`; ⇒ everywhere, never ⟹.
- **Recorded lines that break a rule, or are loose, left as recorded:**
  - **F04:** "c U lies on the line through the origin and U, c times as far away." For negative c the distance is |c| times; the screen says *|c| times as far* (S1.2), and the voice corrects itself at s3.
  - **F14:** "U dot V is at most half of each norm squared" means the sum of the halves. The screen shows `1/2 ‖U‖² + 1/2 ‖V‖²`.
  - **F02:** "By the end, you'll see why" points forward within this video (paid off in S7.4). Allowed.
  - **F12, F24–F26:** "Pythagoras" and "Cauchy-Schwarz" name people through their results. The screen prints the result names only.
  - **F20:** "The proof goes by induction" while the example shows one step (ℝ² down to ℝ¹). The screen tags it *by induction on n*, and the example is labelled *for example*.
  - No recorded line mentions the book, a chapter, a part, another video, or a numbered result.
- **Build notes (Manim storyboard, 2026-12-09).** Where the Manim scenes in `manim/scenes/` differ from the slides above:
  - **All frames:** the section pill has an opaque backing so grid lines never run through it. The *for example* notes that hold maths are set in `MathTex` beside Figtree prose.
  - **F01:** the lone cell is labelled *one number* and fades as the caption sets.
  - **F04:** the multiple labels (2U, ½U and so on) are listed in a column at the left instead of beside each copy, because they crowd on the line. The negative multiple is drawn by moving the tip through the origin (from (2, 1) to (−3, −1.5)), not by a flip.
  - **F05:** the sum arrow is ink, not blue, and V − U is a lighter blue, so the three arrows stay apart. Labels for 0, −U and V − U are listed at the left.
  - **F06:** the cancel rule is shown with copies of U and −U merging on the card, and the lanes then read 0 = 0. One *✓ ordinary numbers* stands for both lanes. The card moves back to the centre before Circumscribe.
  - **F07:** the four chain links are a lighter blue with small joints, and an amber counter numbers them 1 to 4.
  - **F08:** the crush is played as `ApplyMatrix` on the plane plus a `Transform` of the two basis arrows, run inside `LinearTransformationScene`. Its own `apply_matrix` failed on this grid. Basis arrows are drawn by the scene at unit 0.7, and the plane's y range is trimmed so the grid stays clear of the top-left formulas. The flattened plane turns red after the crush.
  - **F10:** the skewed grid dims when the C and D rows arrive. The point (4, 5) carries the amber tag (1, 2). The last step ends on a separate line, a′ = 1, b′ = 2, under *one address*.
  - **F16:** the turned axes fade in, then rotate in a second move, with labels that follow them. The U readout sits right of its tip, below it, and the V readout right of its tip, above it.
  - **F19:** the result rows cross-fade into place instead of morphing, because the morph threw 3-D fragments from fixed-in-frame cells. The cells are wider so the working labels don't overlap.
  - **F21:** for the edge-on view the camera also lowers its frame centre to the plane's height, so the plane reads as a true line, not a thin slab. The (2, 4, 3) arrow is lighter blue. The two notes sit top left on two lines, with *lifted* below them.
  - **F25:** the √13 label sits above U + V, clear of the arrow.
  - **F28:** *orthonormal set* sits under *everything ⊥ both*, not at the bottom right, where it covered V₂.

## Appendix E: Coverage

| Frame | Slide | Old beat | Source section | Book pp. | PDF pp. |
|---|---|---|---|---|---|
| F01 | S0.1 Numbers that come in groups | S0.1 | §1.1 opening | 1 | 10 |
| F02 | S0.2 An angle you can't draw | S0.2 | §1.5 (Q₁, Q₂) | 28 | 37 |
| F03 | S1.1 A pair of numbers: list, point, arrow | S1.1 | §1.1 | 1–2 | 10–11 |
| F04 | S1.2 Scaling | S1.2 | §1.1 | 2 | 11 |
| F05 | S1.3 Adding: a parallelogram | S1.2 | §1.1 | 2–3 | 11–12 |
| F06 | S1.4 The usual rules | S1.3 | §1.1 | 3 | 12 |
| F07 | S2.1 Linear combinations | S2.1 | §1.1 | 3 | 12 |
| F08 | S2.2 Independent or not | S2.2 | §1.1 | 4–5 | 13–14 |
| F09 | S2.3 Pause: when are these dependent? | S2.2 | §1.1 problems | 6 | 15 |
| F10 | S2.4 Two independent vectors reach everything, once | S2.3 | §1.1 | 4–5 | 13–14 |
| F11 | S2.5 Linear functions: decided by two numbers | S2.4 | §1.1, §1.2 (the 3x + 2y example) | 6, 10–11 | 15, 19–20 |
| F12 | S3.1 Norm: the length | S3.1 | §1.2 | 9 | 18 |
| F13 | S3.2 The dot product | S3.2 | §1.2 | 9–11 | 18–20 |
| F14 | S3.3 An identity, and an inequality made sharp | S3.3 | §1.2 | 11 | 20 |
| F15 | S4.1 Turning the axes changes nothing | S4.1 | §1.2 | 12–13 | 21–22 |
| F16 | S4.2 The angle | S4.2 | §1.2 | 13–14 | 22–23 |
| F17 | S4.3 Pause: the angle between (1, 2) and (3, 1) | S4.3 | §1.2 problems | 14 | 23 |
| F18 | S5.1 Bilinear: linear in each slot | S5.1 | §1.3 | 15–17 | 24–26 |
| F19 | S6.1 Longer lists | S6.1 | §1.4 | 17–19 | 26–28 |
| F20 | S6.2 Too many vectors must depend | S6.2 | §1.4 | 19–20 | 28–29 |
| F21 | S6.3 Three in a plane, or not | S6.2 | §1.4 | 20 | 29 |
| F22 | S6.4 n independent vectors are coordinates | S6.3 | §1.4 | 20–22 | 29–31 |
| F23 | S7.1 Norm and dot product, in n dimensions | S7.1 | §1.5 | 25–26 | 34–35 |
| F24 | S7.2 Cauchy–Schwarz | S7.2 | §1.5 | 26–27 | 35–36 |
| F25 | S7.3 The triangle inequality | S7.3 | §1.5 | 27 | 36 |
| F26 | S7.4 The dot product defines the angle | S7.3 | §1.5 | 27–28 | 36–37 |
| F27 | S8.1 Orthonormal sets | S8.1 | §1.5 | 28 | 37 |
| F28 | S8.2 There are always more | S8.2 | §1.5 | 29 | 38 |
| F29 | S8.3 Coordinates for free | S8.3 | §1.5 | 29–30 | 38–39 |
| F30 | S9.1 What a list of numbers can do | S9.1 | (summary) | — | — |

Not covered, as in the old deck: the source's problem sets beyond the two pause beats, and the general proof of the perpendicular-vector result (S8.2 shows the statement only).

## Appendix F: Device ledger

One line per slide: its main device, and its showpiece if any. The recurring elements (chrome, countdown ring, cell row with Clear a Component, Linear Machine, cold-open pair) are not counted as devices; named callbacks are marked.

| Slide | Main device | Showpiece |
|---|---|---|
| S0-1 | lists growing one cell per measurement, hanging from a pinned globe and a gas box | — |
| S0-2 | a protractor that finds nothing to sit on; a fourth axis with no room | — |
| S1-1 | one pair, each form born from the last: cell digits fly out as dashed runs to a point, then an arrow | — |
| S1-2 | the line through 0 and U as a rail; multiples slide along it, the negative through zero | — |
| S1-3 | a copy of U carried to V's tip, closing a parallelogram | — |
| S1-4 | each rule dropped into two component lanes as plain arithmetic | — |
| S2-1 | a surveyor's chain: four links forward, one turned end for end | — |
| S2-2 | the plane carried by its two vectors, crushed onto one red line | `ApplyMatrix` |
| S2-3 | a track where the unknown tip must lie, crossed by the other vector's line; countdown ring (recurring) | — |
| S2-4 | a grid laid line by line and an address walked out on it; Clear a Component (recurring) | — |
| S2-5 | the Linear Machine's debut: outputs for the axis vectors written on its side | — |
| S3-1 | squares on the sides, the legs' areas poured into the hypotenuse's square | — |
| S3-2 | matching cells pairing up, multiplying, folding into one number | — |
| S3-3 | terms of (U − V) · (U − V) gliding into the identity; Shrink to a Unit (first use) | `TransformMatchingTex` |
| S4-1 | a compass card of axes turning under fixed distance rings | — |
| S4-2 | θ opening to a right angle, V, arc and readouts following | `ValueTracker` + `always_redraw` |
| S4-3 | the protractor returns with a plane to sit on (callback to S0-2); countdown ring (recurring) | — |
| S5-1 | two inputs trading slots over a two-slot machine; the output stays or flips | — |
| S6-1 | the 3-D picture falls away while the list keeps going | — |
| S6-2 | a column of zeros dropped, the problem settled in one dimension, then rewound | — |
| S6-3 | the camera tipping edge-on to a plane, flattening three vectors onto one line | `move_camera` |
| S6-4 | X joining the line-up and tipping the count past n | — |
| S7-1 | two-term formulas opening at their last plus sign to take in n terms | — |
| S7-2 | a plumb line from V's tip onto U's line; Shrink to a Unit (callback) | — |
| S7-3 | a race: two pulses, straight and detour, at the same speed | `ShowPassingFlash` |
| S7-4 | the implication arrow turning round; Cauchy–Schwarz as walls at −1 and 1 under a half circle of angles | — |
| S8-1 | four nodes and six handshakes, each link a 0 | — |
| S8-2 | the room for the next vector shrinking from a plane to a line; Shrink to a Unit (callback) | — |
| S8-3 | dotting with one Vᵢ as a filter that passes only its own term | — |
| S9-1 | three cards cut from the video's own pictures; the title underlined by an arrow and an arc | — |
