# Close Enough
### Functions of several variables: how to picture them, what continuity means, and coordinates that fit the shape
*A remake outline for an explainer of Peter D. Lax & Maria Shea Terrell, Multivariable Calculus with Applications (Springer UTM, 2017; `material/Mult-calc-w-apps.pdf`), Chapter 2, "Functions", sections §2.1–2.3: functions of several variables, continuity, and other coordinate systems. Book pp. 63–102 (text pp. 63–98, problems to p. 102), PDF pp. 72–111 (PDF page = book page + 9). Every number on screen is checked in Appendix A.*

A rendered video (Manim Community Edition 0.22.1, 1920×1080, 30 fps) of 35 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 35 files `F01.mp3` … `F35.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** The screen never says "the book", "the chapter", "section", "figure", "Part 1", "Part 2", "next video", or a Theorem, Example or Problem number. The voice is fixed and doesn't say them either. Named results are named: the Extreme Value Theorem, the Intermediate Value Theorem, Cauchy–Schwarz, the triangle inequality. It makes no callbacks to any other video.
- **No people** beyond what the recorded voice already names. The voice names Cauchy and Schwarz only through their inequality, and the screen prints the result's name only: no portraits, no dates, no citations.
- **Every number is exact** and checked by hand or by a short Python computation (Appendix A). Numbers rounded for display carry ≈. Pictures that are not in the source carry a small *for example* or *illustration* label.
- **The voiceover is fixed.** Same 35 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (*s2 (9.52 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "diagonal," (14.08 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after the audio, then a 0.3 s hold; no end holds).
- **Three pause beats,** S2.4, S3.3 and S10.4, found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring top-right, with a tick each second and a chime when it empties. During the gap only the ring moves, and nothing else sits in the top-right corner while it is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S5-1 · …*). The rules for those animations:
  - Each one shows the idea the narration is on at that moment: rings lifting off a map into a bowl, a ball answering a band, a square cut out of a sheet, a camera diving into nested squares. None is decoration.
  - At most one moving idea at a time, and it moves only while the narration is on it. Nothing moves while nothing is said.
  - **Plain diagram motion is the main language.** Where a slide uses a metaphor, it comes from **walking a landscape**: walkers on a surface, a hiking map, a pin-art bed, a walker who must stay on land, footprints, a skater.
  - **No device is used twice** in this video, except the five recurring elements below and the callbacks named as callbacks: the Machine's seams (born in S1.2, recalled in S5.4), the chained machines (S1.2, recalled in S6.1), the fan of approach (S0.2, recalled in S11.2), the bridged lobes (S7.1, recalled in S8.3), the one-size δ (S5.2, skating in S9.1, recalled in S11.1), and the crane's θ-swing (S10.3, recalled in S10.4).
  - **Nothing repeats an earlier video's signature device** (`REMOTION_GUIDE.md` §11; *Arrows and Angles* Appendix F): no conveyor, no glow on outliers, no line-to-curve morph, no staircase, no stamp, no protractor, no squares poured into a hypotenuse, no race, no cards cut from the video's own pictures. The old deck's red *no value fits* stamp becomes a ✗ beside the hole. "Stamp green / red" is never a slide's main idea: verdicts are small ✓ and ✗ marks beside a number or a shape.
- **Showpiece moves:** exactly five, each used once, for one meaning, on the slide where it means most (and logged in the series ledger):
  - **`ThreeDScene.move_camera` with a `Surface`** (S3-2): the camera tips from a top-down contour map to a side view while the floor rings of x² + y² rise to their heights and the bowl fills in through them. Level sets and the graph are one picture.
  - **`TracedPath`** (S4-1): a point rides the helix and its shadow rides the floor, each leaving its trail. One number in, a path out.
  - **A `ValueTracker` driving an `always_redraw` family** (S5-1): the tolerance game. ε shrinks, the δ ball shrinks in answer, and every sample point still lands in the band.
  - **Boolean shape ops (`Difference`)** (S7-3): a cookie cutter lifts a square out of a filled sheet. The sheet with the hole is the complement, and the piece and the hole share one edge.
  - **`MovingCameraScene` zoom** (S8-2): the camera dives by halves into nested squares that trap the point Y.

  Everything else is plain Manim motion: `Create`, `Write`, `FadeIn`/`FadeOut`, `.animate`, `GrowArrow`, `GrowFromEdge`, `GrowFromCenter`, `Rotate`, `MoveAlongPath`, `ReplacementTransform`, `TransformFromCopy`, `LaggedStart`, `Indicate`, `Circumscribe`, and the rate functions. The `ThreeDScene` slides S0-1, S3-1, S3-4, S4-1, S4-3, S10-2, S10-3, S10-4 and S11-1 use a fixed camera; only S3-2 moves it. The small 3-D insets on flat slides (S7-1, S7-4, S8-1) are fixed oblique drawings in a plain `Scene`. No other slide drives a figure from a tracker (S4-1's point rides `MoveAlongPath`, and its shadow and t-marker follow with plain position updaters), no other slide uses a boolean op, the only filled `Surface` is S3-2's bowl (other 3-D shapes are wireframes of curves), and no other slide moves the camera frame. Showpiece parameters are unchecked at full size (Appendix C).
- **Labels:** anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A lists them.
- **Maths on screen:** 1/2 or `\tfrac12`, never ½; ⇒ (`\Rightarrow`), never ⟹; real subscripts and superscripts (`f_1`, `x^2` in `MathTex`); norms as `\|X\|`, set by LaTeX, never a mono ‖ glyph.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 18:49 of recorded speech (1128.98 s over 35 frames), about **19:10** with ~0.6 s per scene for tails and holds (1149.7 s). 12 sections, 35 slides. |
| **Assumed audience** | Someone who has done single-variable calculus, including the ε–δ idea of continuity at least once, and has met vectors in ℝⁿ with the norm and dot product. |
| **Thesis** | A function can take a list of numbers in and give a list of numbers out. It can't be drawn in one picture, so each shape of function gets its own: graphs and level sets for many-in-one-out, curves for one-in-many-out, arrow fields for n-in-n-out. Continuity means what it always meant, a close enough input gives an output as close as you like, but "close" now looks in every direction at once, and that is where a function of two variables can fail when no function of one variable would. On closed, bounded sets, continuity guarantees a highest and a lowest value and one δ that works everywhere. Coordinates that fit the shape (polar, cylindrical, spherical) turn curved regions into boxes. |
| **One-line answer** | `‖X − Y‖ < δ ⇒ ‖F(X) − F(Y)‖ < ε`. On a closed, bounded set, that promise guarantees a maximum, a minimum, and one δ for everywhere. |

**Terminology (all already in the recorded voiceover; each gets a plain-English caption the first time):**
- **Function** `F : D ⊂ ℝⁿ → ℝᵐ`; **domain**, **range**; **one to one**; **onto** a set B. **Component functions** `F = (f₁, …, fₘ)`; **number-valued** (lower-case f) vs list-valued (capital F). **Constant**, **linear**, **composite** `f ∘ G`, "f after G".
- **Graph** `(x, y, f(x, y))`; **level set** `f = c`; **contour curve** (the level set lifted to height c).
- **Vector field** (drawn as an arrow at each input); the **unit vectors** i, j, k; the **inverse square field**.
- **Norm of a matrix** `‖C‖ = √(sum of the squares of its entries)`.
- **Tolerance** ε, **precision** δ; **continuous at X**; a sequence **converges**.
- **Curve**, **loop**, **connected**; **open ball**, **interior point**, **open**, **boundary point**, **complement**, **closed**, **closure**, **bounded**.
- **Extreme Value Theorem**, **least upper bound**, **Intermediate Value Theorem**, **uniformly continuous**.
- **Polar** (r, θ), **cylindrical** (r, θ, z), **spherical** (ρ, φ, θ) coordinates.

### Notation on screen
- **Inputs and vectors are capital letters** (X, Y, A, B, P, Q, C), numbers lower case. Components are real subscripts: `f_1`, `x_k`, `C_k` in `MathTex`, never `f1` and never a printed underscore. A sequence is `X_k`; its limit `X`.
- **Formulas:** `F : D \subset \mathbb{R}^n \to \mathbb{R}^m`; `F(X) = (f_1(X), \dots, f_m(X))`; `(f \circ G)(x, y, z) = x^2(y^2 + z^2)`; `L(X) = CX`; `\|C\| = \sqrt{39} \approx 6.24`; `\|CX\| \le \|C\|\,\|X\|`; `\frac{x^2 - y^2}{x^2 + y^2}`; `\frac{1 - m^2}{1 + m^2}`; `\|X - Y\| < \delta \Rightarrow \|F(X) - F(Y)\| < \varepsilon`; `\delta = \varepsilon/\|C\|`; `x = r\cos\theta,\ y = r\sin\theta`; `x = \rho\sin\varphi\cos\theta,\ y = \rho\sin\varphi\sin\theta,\ z = \rho\cos\varphi`.
- **Never more than ~3 lines of formal definition** on screen at once. Lists build one item at a time.
- **Above three dimensions, show the list of numbers and the algebra, never a fake picture.** S3.4 says so once: *the graph lives in ℝ⁴; the level sets still fit in ℝ³*.

### Visual language
- **Ground and type:** near-black ground `#16181d`, warm ink `#ebe7e0`, dim ink `#8b919c`, hairline `#343a46`, grid lines `#262b34`, axes `#4a505c`. Prose in **Figtree**; numbers in cells and readouts in **JetBrains Mono**; maths in **`MathTex`** (LaTeX, TinyTeX). Noto Sans covers any symbol Figtree lacks (ℝ, ⊂, ⇒, ∂ in captions).
- **Colour code, kept from the deck** (`storyboard/draw.js`), as Manim colours:
  - **paper `#c9ced6`:** plain numbers, coordinates, axes labels; **slate `#9aa3b5`:** grids, cards, frames, unlit chips;
  - **blue `#6aa9ff`:** inputs: points of the domain, the domain itself, the δ ball;
  - **amber `#ffbf5e`:** outputs: values, the graph surface, the ε band; also level values c and parameters t; and the countdown ring;
  - **lilac `#b39dff`:** functions (the Machine) and maps between coordinate systems;
  - **teal `#5fd3e0`:** measurement: norms, distances, radii, angles, ceilings;
  - **red `#ff6b6b`:** failure: the hole, a jump, a missing point, an escape to infinity, a boundary point left out;
  - **green `#5fd99a`:** a checked answer.
- **Motion:** one new idea per beat; formulas change in place, never cut; every definition is followed at once by a worked instance with real numbers or a real picture. 3-D surfaces are light wireframes or thin translucent sheets, never shaded renders.

### Recurring elements
1. **The chrome:** a section pill top-left (the section's name in Figtree on a slate pill with an opaque backing) and a segmented progress bar along the bottom, one segment per scene grouped by section, the current one lit. Both are static within a scene (in S8.2 they ride with the camera frame so they look static).
2. **The countdown ring:** amber, 4 s, top-right, a tick per second and a chime when it empties. S2.4, S3.3 and S10.4 only.
3. **The Machine:** a lilac rounded box with blue input slots on the left (n of them) and amber output spouts on the right (m of them), its name on its face. It splits along seams into one slice per component function (S1.2, recalled in S5.4), and two Machines chain spout to slot (S1.2, recalled in S6.1). It debuts in S1.1 and appears small in S2.2, S5.1, S5.3 and S11.1. The voice calls it "the machine" (F04, F19).
4. **The crease:** the cold-open function `(x² − y²)/(x² + y²)`, as a surface (an amber polar-mesh wireframe; it equals cos 2θ, so every spoke is level) or seen from above (a plane with its level lines), always with a red hollow ring at the origin. S0.1, S0.2, S3.3, S6.2, S11.1, S11.2.
5. **The tolerance pair:** an amber ε disc (or band) around an output and a dashed blue δ disc around an input. S5.1 (its debut, the showpiece), S5.2, S5.3, S5.4, S6.2, S9.1, S11.1.

### Running examples (all from the source unless labelled; arithmetic checked, Appendix A)
- **The crease:** `f(x, y) = (x² − y²)/(x² + y²)`, undefined at the origin. Along `y = mx` it is `(1 − m²)/(1 + m²)`, the same all along, so every level set is a pair of lines through the origin, minus the origin. `c = 1`: the x-axis. `c = −1`: the y-axis. `c = 0`: `y = ±x` (pause beat). `c = −1/2`: `y = ±√3 x`. *For example* m = 1/2 gives c = 3/5.
- **Constants:** `f(x, y) = 7` (a flat sheet at height 7) and `G(x, y) = (8, 3, 2)`.
- **Composite:** `G(x, y, z) = (x², y² + z²)`, `f(u, v) = uv`, `(f ∘ G)(x, y, z) = x²(y² + z²)`.
- **The linear function:** `L(x, y) = (2x − 3y, x, 5y)`, `C = [[2, −3], [1, 0], [0, 5]]`, `‖C‖ = √39 ≈ 6.24`. Row norms squared 13, 1, 25. At `X = (1, 1)`: `CX = (−1, 1, 5)`, `‖CX‖ = √27 ≈ 5.20 ≤ √39 · √2 = √78 ≈ 8.83`. Continuity: ε = 0.01 needs `δ = 0.01/√39 ≈ 0.0016`.
- **The pause matrix:** `C = [[3, 1], [2, 4]]`, `X = (1, 2)`: `CX = (5, 10)`, `‖CX‖ = √125 ≈ 11.18`; `‖C‖‖X‖ = √30 · √5 = √150 ≈ 12.25`.
- **Paraboloid:** `f(x, y) = x² + y²`; level set c is the circle of radius √c (c = 0, 1, 4, 9 at radii 0, 1, 2, 3).
- **Temperatures on a disk:** values 2, 3, 4, 5, 6, 8, 10, 10.5; t = 2 and t = 10.5 are single points, t = 3, 4, 6, 8 are curves, t = 5 is a whole band.
- **In ℝ³:** `f(X) = 1/‖X‖`; level set c > 0 is the sphere of radius 1/c (c = 1/2, 1, 2 at radii 2, 1, 1/2).
- **Curves:** helix `(cos t, sin t, t)`, 0 ≤ t ≤ 4π, shadow the unit circle; line `(1, 2, 0) + t(2, 3, 4)` through `(1, 2, 0)` at t = 0 and `(3, 5, 4)` at t = 1; elliptical helix `(2 cos t, 3 sin t, t)`.
- **Fields:** `F(x, y) = (−y, x)`: `(1, 0) ↦ (0, 1)`, `(0, 1) ↦ (−1, 0)`; `(x, y) · (−y, x) = 0`; length = radius. `X/‖X‖`; `−X/‖X‖³` (length `1/‖X‖²`); constant `2i + 3j + 4k`.
- **Building blocks:** `(x² + xy − 2x + z + 7)/(x² − y³)`, continuous except on `x² = y³`; `(sin(x + y), e^(xz + y²), log(xz))` = `G ∘ H` with `H(x, y, z) = (x + y, xz + y², xz)`, `G(u, v, w) = (sin u, e^v, log w)`, continuous where `xz > 0`.
- **Sets:** open square `0 < x, y < 1` with radius `min(x, y, 1 − x, 1 − y)`; closed unit disk with radius `1 − ‖P‖`; open unit disk (bounded); solid cylinder `x² + y² < 1` in ℝ³ (open, not bounded).
- **Extreme values:** on (0, 1), `1/x` is unbounded and `x` reaches neither 0 nor 1; on the plane, `f(x, y) = x` keeps rising.
- **Uniform continuity:** `‖X‖²` at `(1000, 0)` and `(1001, 0)`: outputs 1 000 000 and 1 002 001, 2001 apart. `xy` on the closed unit square.
- **Coordinates:** `(√2, √2, 3)` is `(r, θ, z) = (2, π/4, 3)`. Box `1 ≤ r ≤ 2, 0 ≤ θ ≤ π, 3 ≤ z ≤ 4` = `y ≥ 0, 1 ≤ x² + y² ≤ 4, 3 ≤ z ≤ 4`. Sphere of radius 3: `ρ = 3`. Cone `z = √(x² + y²)`: `φ = π/4` (pause beat). Upper half shell: `1 < ρ ≤ 3, 0 ≤ φ ≤ π/2`.

### Pause beats (4 s countdown ring each)
1. **S2.4, Check the bound.** Check `‖CX‖ ≤ ‖C‖‖X‖` for `C = [[3, 1], [2, 4]]` and `X = (1, 2)`. *(CX = (3 + 2, 2 + 8) = (5, 10), so ‖CX‖ = √125 ≈ 11.18, while ‖C‖‖X‖ = √30 · √5 = √150 ≈ 12.25. It holds, and only just.)*
2. **S3.3, The level set c = 0.** Which lines make up the level set c = 0 of `(x² − y²)/(x² + y²)`? *(c = 0 means x² − y² = 0: the two diagonals y = x and y = −x. Then c = −1/2 gives y = ±√3 x.)*
3. **S10.4, The cone.** What is the cone `z = √(x² + y²)` in spherical coordinates? *(In the plane y = 0 it is z = |x|, two lines at 45° to the z-axis; every point on the cone makes that angle, so the cone is φ = π/4, with ρ and θ free.)*

---

## S0. Cold open (~0.7 min)

**S0.1: Walk in from three directions**
- A surface with a hole at its centre: the graph of `(x² − y²)/(x² + y²)`, undefined at the origin.
- Walk in along the x-axis: the height is always 1. Along the y-axis: always −1. Along the diagonal: always 0.

*Voiceover (recorded, F01, 16.2 s; cues s1 3.16 · s2 9.52 · s3 13.76):*
> [curious] Here's a surface with a hole at its centre. {s1} Walk toward the centre along the x-axis, and its height is always one: one, one, one. {s2} Come in along the y-axis instead, and it's always minus one. {s3} Along the diagonal, always zero.

*Animation, slide S0-1 · Walk in from three directions*
- A `ThreeDScene` with a fixed camera (φ = 62°, θ = −50°). On "surface" (0.64 s) the crease (recurring element 4) draws as an amber polar-mesh wireframe, rings r = 0.3 … 2 and 24 spokes (`LaggedStart(Create)`). On "hole" (1.44 s) a red hollow ring marks the missing centre.
- **The device: three walkers on the surface, each on a level path.** s1 (3.16 s): on "Walk" (3.16 s) a blue walker sets on the surface over (2, 0) and walks in along the spoke toward the hole (`MoveAlongPath`), leaving a dotted trail, while an amber readout fixed in frame shows `f = 1`. It pulses as the voice counts: on "one:" (6.88 s), "one," (7.60 s), "one," (8.16 s) and "one." (8.77 s) (`Indicate`); the walker stops at the hole's rim.
- s2 (9.52 s): on "y-axis" (10.36 s) a second walker starts over (0, 2) and walks in; on "minus" (12.48 s) the readout turns to `f = -1`.
- s3 (13.76 s): on "diagonal," (14.08 s) a third walker comes in along y = x; on "zero." (15.64 s) the readout reads `f = 0`. Three dotted trails stay, three heights, one hole.

**S0.2: What goes at the centre?**
- What height belongs at the centre? 1 fails the y-axis and the diagonal; 0 fails both axes; −1 fails the x-axis and the diagonal.
- One variable: two directions to come from. Two variables: infinitely many, which need not agree.
- The subject: functions with several inputs, how to picture them, and what continuity means for them.

*Voiceover (recorded, F02, 23.6 s; cues s1 2.72 · s2 6.96 · s3 16.56):*
> So what height belongs at the centre? {s1} One? Zero? Minus one? None of them fits. {s2} With one variable, a function only has two directions to come from. With two variables, it has infinitely many, and they don't have to agree. {s3} Today: functions with several inputs, how to picture them, and what it really means for them to be continuous.

*Animation, slide S0-2 · What goes at the centre?*
- The crease from S0.1 sits small at the left with its three trails. On "centre?" (1.76 s) a `?` sets over the hole.
- **The device: candidate values dropped into the hole, each thrown back by the walks it contradicts.** s1 (2.72 s): on "One?" (2.72 s) an amber chip `1` drops to the rim; the y-axis and diagonal trails flash red and the chip springs back out (`there_and_back`) with a small ✗. On "Zero?" (3.52 s) a `0` chip, rejected by both axis trails; on "Minus" (4.32 s) a `−1` chip, rejected by the x-axis and diagonal trails. On "fits." (6.00 s) the three dimmed chips line up under the `?`.
- s2 (6.96 s): **the fan of approach** (recalled in S11.2). On "one" (7.20 s) a number line with a point at the right; on "two" (9.36 s) two arrows come in at it, one from each side. On "variables," (11.76 s) a disc replaces the line, the point at its centre; on "infinitely" (13.16 s) 24 arrows come in from all round (`LaggedStart(GrowArrow)`). On "agree." (15.28 s) the arrows along the axes and the diagonals take the values they bring: 1, −1, 0.
- s3 (16.56 s): both panels dim. On "functions" (17.68 s) *functions with several inputs* writes; on "picture" (19.92 s) *how to picture them*; on "continuous." (22.56 s) *what it means to be continuous*.

---

## S1. Many in, many out (~1.1 min) *[§2.1]*

**S1.1: A machine with more slots**
- `F : D ⊂ ℝⁿ → ℝᵐ`: a list of n numbers in, a list of m numbers out.
- The domain D: the inputs where the rule makes sense. The range F(D): everything that comes out.
- The setting can cut the domain down: the area `a(x, y) = xy` of a rectangle needs x > 0 and y > 0.
- One to one: different inputs, different outputs. Onto B: every point of B is hit.

*Voiceover (recorded, F03, 29.8 s; cues s1 5.36 · s2 11.92 · s3 20.56):*
> A function can take in a list of n numbers and give back a list of m numbers. {s1} Its domain is the set of inputs where the rule makes sense, and its range is everything that comes out. {s2} The setting can cut the domain down: the area of a rectangle, x times y, only makes sense when both sides are positive. {s3} A function is one to one if different inputs always give different outputs, and it maps onto a set B if every point of B gets hit.

*Animation, slide S1-1 · A machine with more slots*
- **The device: the Machine (recurring element 3, its debut), fed from a blue domain and pouring into an amber range.** On "function" (0.36 s) the lilac Machine F sets at the centre. On "n" (1.76 s) a column of blue input slots lights on its left (three slots, a dotted gap, labelled n); on "m" (4.00 s) a column of amber spouts on its right, labelled m. On "numbers." (4.24 s) `F : D \subset \mathbb{R}^n \to \mathbb{R}^m` writes above it.
- s1 (5.36 s): on "domain" (5.60 s) a blue blob D draws at the left inside a slate frame ℝⁿ; on "inputs" (7.04 s) three blue dots leave D and enter the slots. On "range" (9.20 s) amber dots drop from the spouts into an amber blob inside a frame ℝᵐ at the right, which fills as they land; on "out." (10.96 s) it is labelled `F(D)`.
- s2 (11.92 s): the Machine and blobs shrink to the top. On "area" (14.68 s) a rectangle with sides x and y and the label `a(x, y) = xy`; on "rectangle," (15.12 s) a small xy-plane beside it; on "positive." (19.56 s) three of its quadrants grey out and only the first stays blue: `x > 0,\ y > 0`.
- s3 (20.56 s): on "one" (21.44 s) *one to one*: three blue dots send lilac arrows to three different amber dots, and on "outputs," (24.64 s) a small ✓. On "onto" (26.24 s) *onto B*: an amber set B; on "every" (27.84 s) dots rain into it until it is covered (`LaggedStart(FadeIn)` on a grid of its points), and on "hit." (29.28 s) a small ✓.

**S1.2: One machine is m machines**
- A function that takes X and gives three numbers is three number-valued functions: `F(X) = (f₁(X), f₂(X), f₃(X))`, its component functions.
- Constants: `f(x, y) = 7`, `G(x, y) = (8, 3, 2)`.
- Chaining: `G(x, y, z) = (x², y² + z²)` into `f(u, v) = uv` gives `(f ∘ G)(x, y, z) = x²(y² + z²)`: f after G, the composite.

*Voiceover (recorded, F04, 37.7 s; cues s1 4.16 · s2 14.64 · s3 21.52):*
> Here's a function that takes in X and gives back three numbers. {s1} Split the machine open, and it's three ordinary number-valued functions, one per output: its component functions. That simple fact will do a lot of work. {s2} The simplest examples are constants, like the function that's always seven, or always eight, three, two. {s3} And machines can be chained. Feed G's outputs, x squared and y squared plus z squared, into f, which multiplies its two inputs, and you get x squared times the sum y squared plus z squared. That's f after G: the composite.

*Animation, slide S1-2 · One machine is m machines*
- The Machine F stands at the centre from the start. On "X" (1.60 s) it takes a blue X into its slot; on "three" (2.88 s) three amber numbers drop from three spouts.
- **The device: the Machine splits along its seams** (recalled in S5.4). s1 (4.16 s): on "Split" (4.16 s) two seam lines draw across the box; on "open," (5.08 s) its three slices slide apart (`.animate.shift`), each keeping one spout; on "three" (6.08 s) they are labelled f₁, f₂, f₃; on "functions," (7.60 s) the input X is copied into each slice (`TransformFromCopy` ×3). On "component" (10.08 s) `F(X) = (f_1(X), f_2(X), f_3(X))` writes beneath, tagged *component functions*. On "work." (13.68 s) the slices close back into one box; the seams stay, faint.
- s2 (14.64 s): on "constants," (16.16 s) a small machine `f` whose spout has an amber 7 painted on it; on "seven," (18.00 s) two different inputs go in and two 7s drop out. On "eight," (19.36 s) a three-spout machine G drops 8, on "three," (20.00 s) 3, on "two." (20.72 s) 2: `G(x, y) = (8, 3, 2)`.
- **Chained machines** (recalled in S6.1). s3 (21.52 s): on "chained." (22.48 s) a two-spout machine G and a two-slot machine f set side by side, joined by two pipes. On "G's" (23.84 s) G's spouts are labelled, on "x" (25.12 s) `x^2` and on "y" (26.00 s) `y^2 + z^2`; on "into" (27.72 s) the two outputs travel along the pipes into f's slots (`MoveAlongPath`); on "multiplies" (28.72 s) f's face reads `uv`. On "get" (30.80 s) the output drops out: `x^2(y^2 + z^2)`. On "after" (35.68 s) a lilac bracket spans both machines, `f \circ G`, and on "composite." (37.12 s) the tag *composite*.

---

## S2. Linear functions and the size of a matrix (~2.3 min) *[§2.1]*

**S2.1: Four facts about vectors**
- The norm `‖X‖ = √(x₁² + … + xₙ²)`.
- The dot product `A · X = a₁x₁ + … + aₙxₙ`.
- Cauchy–Schwarz: `|A · X| ≤ ‖A‖‖X‖`.
- Every linear `ℓ : ℝⁿ → ℝ` is `ℓ(X) = C · X` for one fixed vector C.

*Voiceover (recorded, F05, 24.5 s; cues s1 3.20 · s2 9.44 · s3 13.36 · s4 18.56):*
> Four facts about vectors that we'll lean on. {s1} The length, or norm, of X is the square root of the sum of the squares of its entries. {s2} The dot product multiplies matching entries and adds. {s3} Cauchy–Schwarz says a dot product is never bigger than the product of the two lengths. {s4} And every linear function from vectors to numbers is a dot product with one fixed vector.

*Animation, slide S2-1 · Four facts about vectors*
- **The device: a four-drawer toolbox; each fact comes out of its drawer with a one-glance picture of itself.** On "facts" (0.32 s) a slate box with four labelled drawers (*norm*, *dot product*, *Cauchy–Schwarz*, *linear = dot*) sets at the left; on "lean" (2.04 s) its lid lifts.
- s1 (3.20 s): on "length," (3.36 s) drawer 1 slides out and `\|X\| = \sqrt{x_1^2 + \dots + x_n^2}` writes at the right, with a teal arrow X = (3, 4) (*for example*); on "root" (6.48 s) a teal brace along it reads 5.
- s2 (9.44 s): on "dot" (9.68 s) drawer 2, and `A\cdot X = a_1x_1 + \dots + a_nx_n`; on "matching" (11.12 s) two short rows (1, 2) and (3, 4) (*for example*) pair their entries by arcs; on "adds." (12.32 s) the pairs fold into `3 + 8 = 11`.
- s3 (13.36 s): drawer 3, and `|A\cdot X| \le \|A\|\,\|X\|`; on "never" (15.76 s) two teal bars, `|A\cdot X| = 11` under `\|A\|\,\|X\| = \sqrt5\cdot 5 \approx 11.18`; on "lengths." (17.60 s) a small ✓ by the shorter bar.
- s4 (18.56 s): drawer 4; on "linear" (19.20 s) `\ell : \mathbb{R}^n \to \mathbb{R}`; on "dot" (22.08 s) `\ell(X) = C\cdot X`; on "fixed" (23.44 s) the C lights. The four lines stay as one card.

**S2.2: Linear means matrix**
- Linear: `L(aU) = aL(U)` and `L(U + V) = L(U) + L(V)`.
- `L(x, y) = (2x − 3y, x, 5y)` passes both checks.
- Each component is a dot product with a row: (2, −3), (1, 0), (0, 5).
- Stack the rows: `L(X) = CX` with `C = [[2, −3], [1, 0], [0, 5]]`.

*Voiceover (recorded, F06, 30.6 s; cues s1 6.08 · s2 18.40 · s3 24.56):*
> A function from R n to R m is linear if it respects scaling and adding. {s1} Take L of x, y equals two x minus three y, then x, then five y. Scale the input, and every output scales; add two inputs, and the outputs add. {s2} Each component is a linear function to numbers, so each is a dot product with a row of numbers. {s3} Stack the rows, and you have a matrix C. L of X is just C times X.

*Animation, slide S2-2 · Linear means matrix*
- On "linear" (2.80 s) the two laws write in lilac; on "scaling" (4.24 s) the first lights, on "adding." (5.04 s) the second.
- s1 (6.08 s): on "L" (6.48 s) `L(x, y) = (` writes, and the components follow as they are said: on "two" (8.08 s) `2x - 3y`, on "then" (10.04 s) `x`, on "then" (10.92 s) `5y`. On "Scale" (12.48 s) inputs (1, 1) and (2, 2) (*for example*) give outputs (−1, 1, 5) and (−2, 2, 10), and on "scales;" (14.56 s) a small ✓. On "add" (15.72 s) inputs (1, 0) and (0, 1) give (2, 1, 0) and (−3, 0, 5), whose sum is (−1, 1, 5), the output for (1, 1); on "add." (17.60 s) a small ✓.
- **The device: coefficients lifted out of the formula into rows, and the rows stacked into a matrix.** s2 (18.40 s): on "component" (18.64 s) the three components drop onto three lines. On "row" (23.20 s) each line's coefficients lift out into a row (`TransformFromCopy`): `(2, -3)\cdot(x, y)`, `(1, 0)\cdot(x, y)`, `(0, 5)\cdot(x, y)`, the hidden zeros appearing dim.
- s3 (24.56 s): on "Stack" (24.56 s) the three rows slide together; on "matrix" (26.16 s) brackets close round them, `C = \begin{bmatrix} 2 & -3 \\ 1 & 0 \\ 0 & 5 \end{bmatrix}`. On "times" (29.52 s) `L(X) = CX` writes, and a small Machine at the right takes C as the label on its face.

**S2.3: How far can a matrix stretch?**
- `‖C‖ = √(sum of the squares of all entries) = √(4 + 9 + 1 + 0 + 0 + 25) = √39 ≈ 6.24`.
- `‖CX‖ ≤ ‖C‖‖X‖`.
- Why: entry k of CX is `Cₖ · X`, capped by Cauchy–Schwarz at `‖Cₖ‖‖X‖`. Squared and added over the rows: `‖CX‖² ≤ ‖C‖²‖X‖²`.
- X = (1, 1): `CX = (−1, 1, 5)`, `‖CX‖ = √27 ≈ 5.20`, well under `√39 · √2 ≈ 8.83`.

*Voiceover (recorded, F07, 48.3 s; cues s1 6.32 · s2 11.76 · s3 19.20 · s4 33.44):*
> How big is a matrix? Square every entry, add them all up, and take the square root. {s1} For our matrix, that's the square root of thirty-nine, about six point two four. {s2} Here's why that number matters: the length of C X is never more than the norm of C times the length of X. {s3} Each entry of C X is a row dotted with X, and Cauchy–Schwarz caps it at the row's length times X's length. Square, add up the rows, and you get exactly the norm of C squared, times X's length squared. {s4} Try X equals one, one. C X is minus one, one, five, with length about five point two, well under eight point eight three. A linear function can stretch an input, but never by more than the size of its matrix.

*Animation, slide S2-3 · How far can a matrix stretch?*
- On "matrix?" (1.24 s) C sets at the left. On "Square" (2.16 s) every entry turns into its square in place, amber: 4, 9, 1, 0, 0, 25. On "add" (3.68 s) the six squares fly out into a line `4 + 9 + 1 + 0 + 0 + 25`; on "root." (5.36 s) a root sign grows over it.
- s1 (6.32 s): on "thirty-nine," (8.48 s) the sum becomes `\sqrt{39}`; on "six" (10.00 s) `\approx 6.24`, giving `\|C\| = \sqrt{39} \approx 6.24`.
- s2 (11.76 s): on "length" (14.12 s) the result card writes: `\|CX\| \le \|C\|\,\|X\|`.
- **The device: each row gets a ceiling.** s3 (19.20 s): on "entry" (19.44 s) C's three rows part slightly, each with `\cdot X` beside it; on "row" (20.96 s) row 1 lights. On "Cauchy–Schwarz" (22.72 s) a teal ceiling line drops above each row: `|C_k\cdot X| \le \|C_k\|\,\|X\|`. On "Square," (26.96 s) the three inequalities square; on "add" (27.76 s) they stack and sum; on "exactly" (29.24 s) the row norms squared, 13, 1 and 25, fold into 39: `\|CX\|^2 \le \|C\|^2\,\|X\|^2`.
- s4 (33.44 s): on "Try" (33.44 s) `X = (1, 1)`. On "minus" (36.80 s) the ceilings become a small bar chart: bars 1, 1 and 5 (the sizes of −1, 1, 5) rise under ceilings `\sqrt{26} \approx 5.10`, `\sqrt2 \approx 1.41` and `\sqrt{50} \approx 7.07`. On "length" (38.88 s) `\|CX\| = \sqrt{27} \approx 5.20`; on "eight" (41.44 s) `\|C\|\,\|X\| = \sqrt{39}\cdot\sqrt2 \approx 8.83` with a small ✓. On "size" (47.00 s) a teal box draws round the result card.

**S2.4: Your turn: check the bound**
- Check `‖CX‖ ≤ ‖C‖‖X‖` for `C = [[3, 1], [2, 4]]`, `X = (1, 2)`.
- `CX = (3 + 2, 2 + 8) = (5, 10)`; `‖CX‖ = √125 ≈ 11.18`.
- `‖C‖ = √30`, `‖X‖ = √5`, product `√150 ≈ 12.25`. It holds, and only just.

*Voiceover (recorded, F08, 33.7 s; cues s1 5.44 · s2 10.19 · s3 21.79; gap 4.0 s at 6.19):*
> Check the bound for this two by two matrix, with X equal to one, two. {s1} Your turn. `<gap 4>` {s2} C X is three plus two, and two plus eight: five, ten. Its length is the square root of a hundred and twenty-five, about eleven point one eight. {s3} The norm of C is root thirty, the length of X is root five, and their product is root a hundred and fifty, about twelve point two five. It holds, and only just.

*Animation, slide S2-4 · Your turn: check the bound*
- On "bound" (0.40 s) the question card sets bottom-left: *Check* `\|CX\| \le \|C\|\,\|X\|` (Figtree and `MathTex` on one baseline, the kit's `mixed`). On "matrix," (1.92 s) `C = \begin{bmatrix} 3 & 1 \\ 2 & 4 \end{bmatrix}` sets centre-left; on "one," (3.92 s) `X = (1, 2)` as a column beside it.
- s1 (5.44 s): on "turn." (5.68 s) the countdown ring (recurring element 2) sets top-right. **Pause:** from 6.19 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.
- **The device: a highlighter sweeping along each row and down X, writing each product as it passes.** s2 (10.19 s): on "three" (11.31 s) row 1 and X light and `3\cdot 1` writes; on "two," (12.11 s) `+\,1\cdot 2`. On "two" (12.83 s) row 2: `2\cdot 1`; on "eight:" (13.39 s) `+\,4\cdot 2`. On "five," (14.35 s) and "ten." (15.03 s) the entries of `CX = (5, 10)`. On "root" (17.23 s) `\|CX\| = \sqrt{125}`; on "eleven" (19.91 s) `\approx 11.18`.
- s3 (21.79 s): on "root" (23.07 s) `\|C\| = \sqrt{30}`; on "root" (25.43 s) `\|X\| = \sqrt5`; on "product" (26.75 s) `\|C\|\,\|X\| = \sqrt{150}`; on "twelve" (29.67 s) `\approx 12.25`. On "holds," (31.55 s) a ruler from 11 to 12.5 sets below with ticks at 11.18 and 12.25; on "only" (32.59 s) a small bracket between them, *holds, only just*, and a ✓.

---

## S3. Picturing many-in, one-out (~2.0 min) *[§2.1]*

**S3.1: The graph: a surface over the floor**
- One input: the graph is a curve. Two inputs: it is the set of points `(x, y, f(x, y))`, a surface.
- Lift each floor point (x, y) to height f(x, y); all of them together make the surface.
- `f(x, y) = 7`: a flat sheet at height 7.

*Voiceover (recorded, F09, 22.2 s; cues s1 9.20 · s2 11.92 · s3 17.28):*
> With one input, the graph of a function is a curve. With two inputs, it's a surface. Take a point x, y on the floor. {s1} Lift it to the height f of x, y. {s2} Do that for every input, and the lifted points make a surface floating over the floor. {s3} The constant function seven is the simplest: a flat sheet at height seven.

*Animation, slide S3-1 · The graph: a surface over the floor*
- On "curve." (2.80 s) a small one-variable graph draws at the left (*for example*). On "surface." (5.36 s) it slides aside and `\{(x, y, f(x, y))\}` writes. On "Take" (6.48 s) a floor grid in a `ThreeDScene` (fixed camera, φ = 65°, θ = −45°); on "point" (6.80 s) a blue dot at (x, y) on the floor.
- **The device: a pin-art bed. Pins push up from the floor, and their heads become the surface.** s1 (9.20 s): on "Lift" (9.20 s) a teal pin rises from the blue dot to an amber head; on "f" (10.32 s) the head is labelled `(x, y, f(x, y))`.
- s2 (11.92 s): on "every" (12.56 s) a 9 × 9 bed of pins rises (`LaggedStart`, from the centre outward), heads amber. On "surface" (14.96 s) a light amber mesh draws through the heads; on "floating" (15.52 s) the pins fade, leaving a dome over the floor (*for example*).
- s3 (17.28 s): on "seven" (18.40 s) the dome's mesh settles into a flat sheet at height 7 (`Transform`), with a tick 7 on the z axis; on "flat" (20.40 s) `f(x, y) = 7` and the caption *a flat sheet at height 7*.

**S3.2: Level sets build the surface**
- `f(x, y) = x² + y²`. Where `f = c`: on the floor, the circle of radius √c. That is the level set c (c = 0, 1, 4, 9 at radii 0, 1, 2, 3).
- Lifted to height c, each becomes a contour curve; stacked, they draw the surface, like contour lines on a hiking map.
- Level sets need not be curves: on a disk of temperatures, the hottest and coldest values (10.5 and 2) occur at single points, t = 3, 4, 6, 8 are curves, and t = 5 fills a band.

*Voiceover (recorded, F10, 32.6 s; cues s1 12.64 · s2 16.40 · s3 21.92):*
> Take f of x, y equals x squared plus y squared. Where does f equal some value c? On the floor, that's a circle of radius root c. That's a level set. {s1} Lift each circle to its height, and you get the contour curves. {s2} Stack enough of them, and the surface draws itself, like contour lines on a hiking map. {s3} Level sets don't have to be curves, though. On this disk of temperatures, the hottest and coldest values occur at single points, and the value five fills a whole band.

*Animation, slide S3-2 · Level sets build the surface*
- A `ThreeDScene` whose camera starts straight down (φ = 0°): the floor seen as a map. On "Take" (0.00 s) `f(x, y) = x^2 + y^2` writes, fixed in frame. On "circle" (8.64 s) four amber rings draw on the floor, c = 0 (a dot), 1, 4 and 9, each tagged with its c; on "root" (9.68 s) their radii 0, 1, 2, 3 are tagged `r = \sqrt c`; on "level" (11.36 s) the caption *level sets*. It looks like a hiking map.
- **`move_camera` with a `Surface`, the video's only camera move.** s1 (12.64 s): on "Lift" (12.64 s) the camera tips from φ = 0° to φ = 68°, θ = −60° over 2.0 s while each ring rises to its own height c (the z axis drawn and scaled, 9 at the top). On "contour" (14.96 s) the caption becomes *contour curves*.
- s2 (16.40 s): on "Stack" (16.40 s) more rings rise in between (every half unit of radius); on "draws" (18.32 s) the bowl, a thin translucent amber `Surface` in polar form (r ≤ 3), fills in through them (`Create`). On "hiking" (20.60 s) dim copies of the rings stay on the floor below: the map under the hill.
- s3 (21.92 s): the 3-D view slides left and dims. On "curves," (23.48 s) a flat disk at the right with level curves t = 3, 4, 6 and 8 (the source's picture, redrawn); on "hottest" (26.52 s) a single amber dot, `t = 10.5`; on "coldest" (27.20 s) a single dot, `t = 2`. On "five" (30.56 s) a whole band shades amber, `t = 5`; on "band." (31.84 s) the caption *a level set can be a region*.

**S3.3: The crease, from above**
- Back to `f(x, y) = (x² − y²)/(x² + y²)`. Along `y = mx` its value is `(1 − m²)/(1 + m²)`, the same all along, so every level set is a pair of lines through the origin.
- c = 1 is the x-axis; c = −1 is the y-axis.
- Pause: which lines make up the level set c = 0?
- `x² − y² = 0`: y = x and y = −x. And c = −1/2 gives `y = ±√3 x`. Every one runs into the hole.

*Voiceover (recorded, F11, 48.4 s; cues s1 18.48 · s2 23.60 · s3 26.40 · s4 31.16 · s5 40.28; gap 4.0 s at 27.17):*
> Now back to the surface from the start, seen from above. Along any line through the origin, y equals m x, the value is one minus m squared, over one plus m squared, the same all the way along. So every level set is a pair of lines through the origin. {s1} The level set one is the x-axis, and minus one is the y-axis. {s2} Which lines make up the level set zero? {s3} Your turn. `<gap 4>` {s4} Zero means x squared minus y squared is zero: the two diagonals, y equals x and y equals minus x. {s5} And minus a half gives y equals plus or minus root three x. Every one of these lines runs straight into the hole.

*Animation, slide S3-3 · The crease, from above*
- On "above." (3.04 s) the crease (recurring element 4) seen from above: a plane with a red hollow ring at the origin, set left of centre so the top-right corner stays clear for the ring.
- **The device: one line through the hole, read off at its slope, then mirrored.** On "line" (4.64 s) a line y = mx draws through the origin (*for example* m = 1/2); on "y" (6.08 s) it is tagged `y = mx`. On "value" (8.28 s) `f = \frac{1 - m^2}{1 + m^2}` writes beside it. On "same" (12.72 s) a dot slides along the line, out and back across the hole, while the readout stays `f = 3/5`. On "pair" (16.24 s) the mirror line y = −x/2 draws with the same value; on "origin." (17.52 s) both are tagged `c = 3/5`, cut at the hole.
- s1 (18.48 s): on "one" (19.20 s) the x-axis lights amber, `c = 1`; on "minus" (21.12 s) the y-axis, `c = -1`.
- s2 (23.60 s): on "zero?" (25.36 s) the question card sets bottom-left: *Which lines make up the level set c = 0?*
- s3 (26.40 s): on "turn." (26.56 s) the countdown ring sets top-right. **Pause:** from 27.17 s the ring empties over 4.0 s, a tick each second and a chime. Nothing else moves.
- s4 (31.16 s): on "means" (31.72 s) `x^2 - y^2 = 0` writes. On "diagonals," (35.72 s) both diagonals draw through the hole; on "x" (37.56 s) one is tagged `y = x`, on "minus" (39.00 s) the other `y = -x`, with a small ✓.
- s5 (40.28 s): on "half" (40.92 s) `c = -\tfrac12`; on "root" (43.56 s) the lines `y = \pm\sqrt3\,x` swing in from the y-axis (`Rotate` about the origin). On "straight" (46.92 s) every drawn line's ends at the hole pulse once with the red ring (`Indicate`).

**S3.4: Up one dimension**
- With three inputs: `f(X) = 1/‖X‖`.
- Its graph, the points (x, y, z, f), would need four dimensions. Its level sets don't.
- Level set c is the sphere of radius 1/c. Nested shells: bigger c, smaller shell (c = 1/2, 1, 2 at radii 2, 1, 1/2).

*Voiceover (recorded, F12, 17.6 s; cues s1 5.04 · s2 7.52 · s3 13.92):*
> With three inputs, take f of X equals one over the length of X. {s1} Its graph would need four dimensions. {s2} Its level sets don't. The level set c is the sphere of radius one over c. {s3} Nested shells: the bigger c is, the smaller the shell.

*Animation, slide S3-4 · Up one dimension*
- On "inputs," (0.48 s) three blue input cells x, y, z; on "one" (3.04 s) `f(X) = 1/\|X\|`.
- **The device: a fourth cell with nowhere to go, then shells that shrink as c grows.** s1 (5.04 s): on "graph" (5.28 s) a fourth, amber cell f joins the row, making a graph point (x, y, z, f), and tries to attach as a fourth axis to a small three-axis sketch; on "four" (6.16 s) it greys with a ✗: *the graph lives in ℝ⁴* (*illustration*).
- s2 (7.52 s): a fixed-camera 3-D view at the right. On "don't." (8.32 s) the caption *the level sets still fit in ℝ³*. On "sphere" (10.80 s) a teal wireframe sphere of radius 1, tagged `c = 1`; on "one" (12.00 s) `\text{radius} = 1/c`.
- s3 (13.92 s): on "Nested" (13.92 s) a copy grows outward to radius 2, tagged `c = \tfrac12`; on "bigger" (15.20 s) a second copy shrinks to radius 1/2, tagged `c = 2`. On "smaller" (16.72 s) the front halves of the outer shells fade, so the three shells show nested.

---

## S4. Curves and arrow fields (~1.5 min) *[§2.1]*

**S4.1: One in, many out: curves**
- One number in, several out: as t runs along an interval, the output point traces a path in space.
- Helix `(cos t, sin t, t)`, 0 ≤ t ≤ 4π: it circles while it climbs; its shadow on the floor is a circle.
- Line `(1, 2, 0) + t(2, 3, 4)`: through (1, 2, 0) at t = 0 and (3, 5, 4) at t = 1.

*Voiceover (recorded, F13, 27.9 s; cues s1 8.56 · s2 16.48):*
> Now one number in and several out. As t runs along an interval, the output point traces a path through space. {s1} Cosine t, sine t, t circles while it climbs: a helix, whose shadow on the floor is a circle. {s2} And one, two, zero, plus t times two, three, four, is a straight line, through one, two, zero when t is zero, and through three, five, four when t is one.

*Animation, slide S4-1 · One in, many out: curves*
- On "one" (0.48 s) a single blue input cell t; on "several" (2.00 s) an output row (x, y, z) beside it. On "interval," (4.56 s) a blue interval [0, 4π] with a t marker sets at the left; on "path" (7.04 s) a fixed-camera 3-D frame at the right (φ = 68°, θ = −40°), joined to the marker by a dashed lilac arrow: *t ↦ a point in space*.
- **`TracedPath`, the video's only one.** s1 (8.56 s): on "Cosine" (8.56 s) `(\cos t, \sin t, t)` writes. On "sine" (9.76 s) the point rides the helix from t = 0 to 4π over 3.5 s (`MoveAlongPath`, linear), and its grey shadow rides the floor (a position updater); each leaves a `TracedPath`, blue up the helix and grey round the floor, twice. The t marker slides along the interval in step. On "helix," (13.32 s) the tag *helix*; on "shadow" (14.32 s) the floor trail lights and on "circle." (15.52 s) it is tagged *circle*.
- s2 (16.48 s): the helix dims. On "one," (16.88 s) a dot at (1, 2, 0); on "plus" (18.44 s) the direction arrow (2, 3, 4) grows from it; on "straight" (21.28 s) the line draws through both ways (`Create`). On "when" (23.60 s) the first dot is tagged `t = 0`; on "three," (25.52 s) a dot at (3, 5, 4), and on "one." (27.52 s) it is tagged `t = 1`.

**S4.2: Arrow fields: a field that swirls**
- When a function sends points of the plane to vectors of the plane, draw each output as an arrow standing at its input.
- `F(x, y) = (−y, x)`: `(1, 0) ↦ (0, 1)`, `(0, 1) ↦ (−1, 0)`.
- Everywhere, the field swirls round the origin: each arrow is perpendicular to its position, `(x, y) · (−y, x) = 0`, and as long as the radius.

*Voiceover (recorded, F14, 33.8 s; cues s1 11.92 · s2 17.76 · s3 22.24):*
> When a function turns points of the plane into vectors of the plane, draw each output as an arrow standing at its input. Take F of x, y equals minus y, x. {s1} One, zero goes to zero, one. Zero, one goes to minus one, zero. {s2} Draw arrows everywhere, and the field swirls around the origin. {s3} That's because each arrow is perpendicular to its position, since the dot product is zero, and it's exactly as long as the radius. Flows, forces and gravity all look like this.

*Animation, slide S4-2 · Arrow fields: a field that swirls*
- On "plane," (3.04 s) a plane at the right; on "standing" (5.84 s) one arrow plants itself at a point (*illustration*). On "Take" (7.76 s) `F(x, y) = (-y,\ x)` writes at the left, with an empty two-column table *input | output*.
- **The device: outputs uprooted from the table and replanted at their inputs.** s1 (11.92 s): on "One," (11.92 s) the row (1, 0) fills, and on "zero," (13.20 s) its output (0, 1). On "one." (13.68 s) the output cell lifts out of the table, turns into an arrow and plants itself at (1, 0), pointing up (`TransformFromCopy`). On "Zero," (14.64 s) the row (0, 1); on "minus" (15.92 s) its output (−1, 0), planted at (0, 1) pointing left on "zero." (16.84 s).
- s2 (17.76 s): on "everywhere," (18.64 s) the whole field (`ArrowVectorField`, arrows scaled ×0.3 so they don't overlap, amber) grows in rings from the centre outward (`LaggedStart`, sorted by radius). On "swirls" (20.24 s) a small blue leaf rides once round a circle about the origin, along the arrows (`MoveAlongPath`, 1.5 s).
- s3 (22.24 s): on "perpendicular" (23.84 s) one arrow is picked out, at (2, 1), where F(2, 1) = (−1, 2) (*for example*): its position vector draws blue from the origin, with a right-angle mark at (2, 1). On "zero," (26.88 s) `(x, y)\cdot(-y, x) = -xy + yx = 0`. On "radius." (29.48 s) a teal dashed circle of radius √5 through (2, 1), and a full-length ghost of the arrow, also √5 long. On "Flows," (30.40 s) the caption *flows, forces, gravity: all arrow fields*.

**S4.3: Out, in, and the same everywhere**
- `X/‖X‖`: every arrow has length 1 and points straight out.
- `−X/‖X‖³`: points inward, length `1/‖X‖²`: the inverse square field, the shape of gravity.
- The constant field `2i + 3j + 4k`, with i, j, k the unit vectors: the same arrow everywhere.

*Voiceover (recorded, F15, 27.6 s; cues s1 3.04 · s2 8.16 · s3 18.08):*
> Three more fields, now in space. {s1} X over its length: every arrow has length one and points straight out. {s2} Minus X over its length cubed points inward, and shrinks like one over the distance squared. That's the inverse square field, the shape of gravity. {s3} And the constant field two i plus three j plus four k, where i, j and k are the unit vectors: the same arrow everywhere.

*Animation, slide S4-3 · Out, in, and the same everywhere*
- **The device: three fields as three temperaments: an urchin, a drain and rain.** A fixed-camera 3-D view (φ = 70°, θ = −40°). On "space." (1.84 s) three slate panel frames set side by side, fixed in frame.
- s1 (3.04 s): on "X" (3.04 s) panel 1 is tagged `X/\|X\|`; on "every" (4.80 s) arrows grow outward from sample points on two spheres (radii 1 and 2), all the same length; on "out." (7.36 s) the caption *length 1, pointing out*.
- s2 (8.16 s): on "Minus" (8.16 s) panel 2, `-X/\|X\|^3`; on "inward," (10.80 s) arrows on the same two spheres grow inward, those on the inner sphere 4 times as long as those on the outer (*lengths scaled for the sketch*). On "squared." (13.44 s) `\text{length} = 1/\|X\|^2`; on "gravity." (17.04 s) the caption *inverse square: the shape of gravity*.
- s3 (18.08 s): on "constant" (18.40 s) panel 3, a 3 × 3 × 3 lattice of dots; on "two" (19.44 s) `2\mathbf{i} + 3\mathbf{j} + 4\mathbf{k}`. On "unit" (24.48 s) i, j, k as short axis arrows at the corner. On "everywhere." (26.72 s) identical copies of (2, 3, 4), scaled ×0.25, appear at every lattice point at once (`FadeIn`), all parallel.

---

## S5. Continuity (~2.0 min) *[§2.2]*

**S5.1: Close in, close out: the tolerance game**
- Inputs are rounded. Does knowing the input roughly tell us the output roughly?
- The game: someone names a tolerance ε for the output; you answer with a precision δ for the input, so that every input within δ of X lands within ε of F(X).
- F is **continuous at X** if you can always answer: `‖X − Y‖ < δ ⇒ ‖F(X) − F(Y)‖ < ε`.
- The same definition as with one variable; distance now looks in every direction at once.

*Voiceover (recorded, F16, 37.9 s; cues s1 11.36 · s2 14.72 · s3 17.76 · s4 23.20):*
> We almost never know an input exactly: we round it. So the practical question is whether knowing the input roughly tells us the output roughly. Make it a game. {s1} Someone names a tolerance, epsilon, for the output. {s2} You answer with a precision, delta, for the input, {s3} so that every input within delta of X lands within epsilon of F of X. {s4} If you can always answer, however small epsilon is, F is continuous at X. That's the same definition as with one variable. The only change is that closeness is measured by distance, which looks in every direction at once.

*Animation, slide S5-1 · Close in, close out: the tolerance game*
- On "input" (1.28 s) a blue reading `X = (1.41421\ldots,\ 2.71828\ldots)` (*for example*); on "round" (3.04 s) the digits past the second place fall away, leaving `(1.41, 2.72)`. On "roughly" (6.88 s) a faint blue haze round the input; on "output" (8.24 s) a faint amber haze round its output. On "game." (10.48 s) the board sets: an input plane at the left with X, the Machine F small in the middle, an output plane at the right with F(X).
- s1 (11.36 s): on "tolerance," (12.08 s) the tolerance pair (recurring element 5, its debut) begins: an amber ε disc draws round F(X), its radius tagged ε.
- s2 (14.72 s): on "precision," (15.72 s) a dashed blue δ disc round X, tagged δ.
- s3 (17.76 s): on "every" (18.16 s) twelve sample points scatter inside the δ disc and are carried across through the Machine (`TransformFromCopy`, lagged), landing inside the ε disc; on "lands" (20.40 s) a small ✓.
- **`ValueTracker` + `always_redraw`, the video's only one.** s4 (23.20 s): ε becomes a tracker with live `DecimalNumber` readouts `\varepsilon = 0.50` and `\delta = 0.25` (*illustration: here δ = ε/2*). On "answer," (24.32 s) ε eases from 0.50 to 0.05 over 2.2 s; the ε disc, the δ disc, the sample points (kept at fixed fractions of δ) and their images are all rebuilt from it each frame, and every image stays inside the band. On "continuous" (27.36 s) the definition writes at the bottom: `\|X - Y\| < \delta \Rightarrow \|F(X) - F(Y)\| < \varepsilon`, tagged *continuous at X*.
- On "variable." (31.12 s) a small inset: X on a line with its δ interval, *one variable: two sides*. On "every" (36.24 s) back on the input plane, 16 teal spokes flash out from X to the δ circle all at once: *distance looks in every direction*.

**S5.2: Linear functions always win**
- `‖L(Y) − L(X)‖ = ‖C(Y − X)‖ ≤ ‖C‖‖Y − X‖`.
- Answer `δ = ε/‖C‖`: then `‖L(Y) − L(X)‖ < ‖C‖ · ε/‖C‖ = ε`.
- For `(2x − 3y, x, 5y)`, `‖C‖ = √39`: ε = 0.01 needs `δ = 0.01/√39 ≈ 0.0016`.
- The same δ works at every point at once.

*Voiceover (recorded, F17, 28.3 s; cues s1 10.08 · s2 16.48 · s3 24.32):*
> Linear functions always win this game. The change in the output is C times the change in the input, and a matrix never stretches by more than its norm. {s1} So answer with delta equal to epsilon over the norm of C, and the output moves less than epsilon. {s2} For our function, with norm root thirty-nine, a tolerance of one hundredth needs a precision of about sixteen ten-thousandths. {s3} And notice: the same delta works at every point at once.

*Animation, slide S5-2 · Linear functions always win*
- On "Linear" (0.00 s) `L(X) = CX` sets top-left. On "change" (3.20 s) `L(Y) - L(X) = C(Y - X)` writes; on "never" (7.52 s) `\|C(Y - X)\| \le \|C\|\,\|Y - X\|`, the ‖C‖ in teal.
- **The device: the ‖C‖ in δ cancels the ‖C‖ of the stretch.** s1 (10.08 s): on "delta" (10.88 s) `\delta = \varepsilon/\|C\|` writes; on "output" (14.08 s) the chain `\|C\|\,\|Y - X\| < \|C\|\cdot\tfrac{\varepsilon}{\|C\|} = \varepsilon`; on "less" (14.88 s) the two ‖C‖ slide together, are struck through by one teal slash, and fade.
- s2 (16.48 s): on "root" (18.00 s) `\|C\| = \sqrt{39}`; on "hundredth" (20.32 s) `\varepsilon = 0.01`; on "sixteen" (22.32 s) `\delta = 0.01/\sqrt{39} \approx 0.0016`.
- **The one-size δ** (skating in S9.1, recalled in S11.1). s3 (24.32 s): on "same" (25.52 s) an input plane at the right with one dashed δ disc (*not to scale*); on "every" (26.80 s) four exact copies of it fly to four scattered points (`TransformFromCopy` ×4), each with a small ✓; on "once." (27.60 s) the caption *one δ for every point*.

**S5.3: Sequences follow along**
- `X_k` converges to X: for any distance ε, eventually all the `X_k` stay within ε of X.
- Continuous functions respect this: if `X_k → X` then `F(X_k) → F(X)`.
- Proof: get δ for ε; go far enough along that every `X_k` is within δ.

*Voiceover (recorded, F18, 28.2 s; cues s1 3.12 · s2 10.88 · s3 17.92 · s4 20.16):*
> Here are points spiralling in on X. {s1} A sequence converges to X if, for any distance you name, the points eventually all stay that close to X. {s2} Continuous functions respect this: if the points converge to X, their outputs converge to F of X. {s3} The images spiral in too. {s4} The proof is the game again: get the delta for your epsilon, then go far enough along the sequence that every point is within delta.

*Animation, slide S5-3 · Sequences follow along*
- **The device: two spirals, linked point by point through the Machine.** On "points" (0.40 s) an input plane at the left with X; on "spiralling" (0.80 s) points X₁, X₂, … appear one by one along an inward spiral (`LaggedStart(FadeIn)`, each a little smaller), joined by a faint dashed line.
- s1 (3.12 s): on "converges" (3.80 s) `X_k \to X`; on "distance" (6.12 s) a teal dashed circle of radius ε round X; on "eventually" (7.88 s) the points inside it light, from X_N on (tagged N). On "close" (9.44 s) the circle shrinks to half and a later N lights: every point past it is inside.
- s2 (10.88 s): on "Continuous" (10.88 s) the Machine F (small) and an output plane at the right with F(X); on "respect" (12.16 s) `X_k \to X \ \Rightarrow\ F(X_k) \to F(X)`.
- s3 (17.92 s): on "images" (18.08 s) each X_k is carried across (`TransformFromCopy`, lag 0.15) to an amber F(X_k), numbered like its source; on "spiral" (18.64 s) they settle into their own spiral round F(X).
- s4 (20.16 s): on "game" (21.04 s) the tolerance pair returns on both planes; on "delta" (22.64 s) the amber ε disc round F(X), then the blue δ disc round X. On "far" (24.48 s) the X_k inside δ light from some N on; on "within" (27.04 s) their images light inside ε, ✓.

**S5.4: One component at a time**
- F is continuous exactly when each component fᵢ is.
- One way: `|fᵢ(Y) − fᵢ(X)| ≤ ‖F(Y) − F(X)‖`.
- The other: take δ the smallest of the components' δᵢ; each entry is within ε, and `‖F(Y) − F(X)‖ < √m ε`, as small as you like.
- So continuity can be checked one output at a time.

*Voiceover (recorded, F19, 28.2 s; cues s1 2.80 · s2 7.76 · s3 12.96 · s4 25.20):*
> Here's where splitting the machine pays off. {s1} A function is continuous exactly when each of its component functions is. {s2} One way round: a single entry never changes more than the whole vector does. {s3} The other way: if each component has its own delta, take the smallest. Then every entry is within epsilon, and the whole vector is within root m times epsilon, which is as small as you like. {s4} So you can check continuity one output at a time.

*Animation, slide S5-4 · One component at a time*
- **The Machine's seams, recalled from S1.2.** On "splitting" (0.56 s) the Machine splits along its seams into slices f₁, f₂, f₃.
- s1 (2.80 s): on "exactly" (4.40 s) the result card writes: `F\ \text{continuous} \iff f_1, \dots, f_m\ \text{continuous}`.
- **The device: a box of side 2ε inside a ball of radius √m ε.** s2 (7.76 s): on the output side, F(Y) − F(X) as an arrow from F(X) (*drawn for m = 2*); on "single" (9.20 s) its shadows on the two axes draw dashed, one per entry; on "never" (10.12 s) each shadow is seen to be shorter than the arrow: `|f_i(Y) - f_i(X)| \le \|F(Y) - F(X)\|`.
- s3 (12.96 s): on "own" (15.52 s) three blue δ circles of different radii, δ₁, δ₂, δ₃, round X on the input side; on "smallest." (16.80 s) the smallest lights and the others dim. On "every" (18.24 s) a square of half-side ε round F(X): each entry within ε. On "whole" (20.48 s) the circle through its corners draws, and on "root" (21.68 s) its radius is tagged `\sqrt{m}\,\varepsilon`: `\|F(Y) - F(X)\| < \sqrt m\,\varepsilon`. On "small" (23.96 s) the box and its circle shrink together.
- s4 (25.20 s): on "check" (25.72 s) the three slices line up; on "one" (26.72 s) a green ✓ lands on each in turn (`LaggedStart`).

---

## S6. Building continuous functions (~1.4 min) *[§2.2]*

**S6.1: Sums, products, quotients, composites**
- Sums and products of continuous functions are continuous; so is 1/g where g ≠ 0; so is a composite.
- Products: `fg − f′g′ = f(g − g′) + g′(f − f′)`: two pieces, each a fixed number times a small change.
- `(x² + xy − 2x + z + 7)/(x² − y³)` is built from polynomials: continuous except where `x² = y³`.
- `(sin(x + y), e^(xz + y²), log(xz))` is a composite of simple pieces: continuous where `xz > 0`.

*Voiceover (recorded, F20, 41.3 s; cues s1 11.68 · s2 17.88 · s3 31.04):*
> We rarely need to play the game from scratch. Sums and products of continuous functions are continuous; so is one over g, wherever g isn't zero; and so is a composite. {s1} For products, the change splits into two pieces, each a fixed number times a small change. {s2} That lets us read continuity straight off a formula. This quotient is built from polynomials, so it's continuous everywhere except where its denominator vanishes: on the curve x squared equals y cubed. {s3} And this triple, sine, exponential and log, is a composite of simple pieces. It's continuous wherever x z is positive, which is where the log is defined.

*Animation, slide S6-1 · Sums, products, quotients, composites*
- On "Sums" (2.80 s) a list starts, *sums*; on "products" (3.56 s) *products*; on "one" (7.04 s) `1/g` *where g ≠ 0*; on "composite." (10.80 s) *composites*, each with a small ✓.
- **The device: a rectangle of area fg whose sides grow a little; the extra area is two thin strips.** s1 (11.68 s): on "products," (11.84 s) an amber rectangle with sides f′ and g′. On "change" (12.88 s) its sides grow to f and g (`.animate.stretch` from a corner), adding an L-shaped margin. On "two" (13.88 s) the margin splits into two strips that pull apart: `f\,(g - g')` along the top and `g'\,(f - f')` down the side. On "fixed" (15.36 s) their long sides light, *fixed*; on "small" (16.64 s) their thin sides light, *small*. `fg - f'g' = f(g - g') + g'(f - f')` writes beneath.
- s2 (17.88 s): on "formula." (20.32 s) `\frac{x^2 + xy - 2x + z + 7}{x^2 - y^3}` writes; on "polynomials," (22.64 s) numerator and denominator light; on "denominator" (26.24 s) `x^2 - y^3` turns red. On "curve" (28.08 s) the cusp curve draws red on a small xy-plane (`ParametricFunction` (t³, t²)); on "cubed." (30.00 s) it is tagged `x^2 = y^3`, *for every z*.
- **Chained machines, recalled from S1.2.** s3 (31.04 s): on "triple," (31.44 s) `(\sin(x + y),\ e^{xz + y^2},\ \log(xz))` writes, and its parts light as they are said: "sine," (32.16 s), "exponential" (32.72 s), "log," (33.68 s). On "composite" (34.76 s) two machines chain: H with face `(x + y,\ xz + y^2,\ xz)` feeds G with face `(\sin u,\ e^v,\ \log w)`. On "positive," (38.92 s) a small xz-plane with its first and third quadrants shaded blue: `xz > 0`, *for every y*; on "log" (40.08 s) the `\log w` on G's face lights.

**S6.2: No value fits at the centre**
- The crease is a quotient of continuous functions: continuous everywhere except the origin.
- Guess any value for f(0, 0) and take the tolerance ε = 1/2.
- Every ball round the origin holds points of the x-axis (value 1) and of the y-axis (value −1). They are 2 apart, so no number is within 1/2 of both, however small the ball.
- Every value from −1 to 1 waits at the origin: no value can make it continuous there.

*Voiceover (recorded, F21, 40.0 s; cues s1 10.96 · s2 14.48 · s3 27.20 · s4 35.68):*
> Now the surface from the start. It's a quotient of continuous functions, so it's continuous everywhere except the origin. Could some value at the origin fix it? {s1} Guess any value, and take a tolerance of one half. {s2} Every ball around the origin contains points of the x-axis, where the value is one, and points of the y-axis, where it's minus one. Those are two apart, and no single number is within a half of both. {s3} However small the ball is. Every level line runs into the origin, so every value between minus one and one is waiting there. {s4} There's no fix: this function can't be made continuous at the centre.

*Animation, slide S6-2 · No value fits at the centre*
- On "surface" (0.48 s) the crease from above returns (recurring element 4) with its level lines from S3.3. On "quotient" (2.56 s) `\frac{x^2 - y^2}{x^2 + y^2}` writes, numerator and denominator each tagged *continuous*; on "except" (6.48 s) the red ring at the origin is tagged *except the origin*. On "fix" (9.92 s) a `?` on the hole.
- **The device: an ε-window hunting along a number line for a spot that covers both 1 and −1.** s1 (10.96 s): on "Guess" (10.96 s) a number line from −1.5 to 1.5 at the right with an amber guess v (*for example* v = 0.3); on "half." (13.52 s) the window `(v - \tfrac12,\ v + \tfrac12)`, width 1, shades amber round it.
- s2 (14.48 s): on "ball" (14.88 s) a dashed blue δ disc round the origin on the top view. On "x-axis," (17.28 s) the x-axis points inside it light, and on "one," (18.88 s) 1 lights on the number line; on "y-axis," (20.32 s) the y-axis points light, and on "minus" (21.52 s) −1 lights. On "two" (23.20 s) a brace between them, *2 apart*. On "no" (24.40 s) the window slides to cover 1, and −1 sits outside it, red; on "both." (26.48 s) it slides to cover −1, and 1 sits outside: ✗.
- s3 (27.20 s): on "small" (27.60 s) the δ disc shrinks to half, and on "is." (28.36 s) to a quarter; the axes still cross it, and 1 and −1 stay lit. On "level" (29.44 s) all the level lines light with their values; on "every" (31.84 s) the whole segment from −1 to 1 lights on the number line: *every value is waiting at the origin*.
- s4 (35.68 s): on "fix:" (36.16 s) the window fades. On "centre." (39.28 s) the red ring thickens and a ✗ sets beside it: *no value fits*.

---

## S7. The shape of a set (~2.2 min) *[§2.2]*

**S7.1: Curves and connected sets**
- A curve is the path traced by a continuous function of one variable on an interval, like the elliptical helix `(2 cos t, 3 sin t, t)`. A curve that ends where it starts is a loop.
- A set is connected if any two of its points can be joined by a curve that stays inside it.
- Two lobes joined by a bridge: connected. Two separate islands: not connected.

*Voiceover (recorded, F22, 26.5 s; cues s1 8.24 · s2 14.08 · s3 23.76):*
> A few words about the shape of sets. A curve is the path traced by a continuous function of one variable on an interval. {s1} Like this elliptical helix. And if a curve ends where it starts, it's a loop. {s2} A set is connected if any two of its points can be joined by a curve that stays inside the set. Two lobes joined by a bridge: connected. {s3} Two separate islands: not connected.

*Animation, slide S7-1 · Curves and connected sets*
- On "curve" (2.96 s) `X(t),\ t \in [a, b]` writes; on "continuous" (4.80 s) it is tagged *continuous*, and on "interval." (7.44 s) the interval [a, b] draws under it.
- s1 (8.24 s): on "elliptical" (8.72 s) a small fixed-camera 3-D inset: the elliptical helix `(2\cos t, 3\sin t, t)`, 0 ≤ t ≤ 4π, draws (`Create`, 1.0 s). On "loop." (12.96 s) a small closed curve (*for example*) draws and its end meets its start with a blip: `X(a) = X(b)`.
- **The device: a walker who must stay on land.** s2 (14.08 s): on "connected" (15.08 s) two blue lobes joined by a bridge, one set (**the bridged lobes**, recalled in S8.3). On "two" (16.08 s) P in one lobe, Q in the other; on "joined" (17.28 s) a path from P to Q draws through the bridge, staying inside, and on "inside" (18.96 s) a small ✓; on "connected." (22.92 s) the tag *connected*.
- s3 (23.76 s): on "islands:" (24.40 s) two separate islands, P on one and Q on the other; a path sets out from P, and where it leaves the land it turns red and dashed. On "not" (25.44 s) a ✗ and the tag *not connected*.

**S7.2: Room to move: interior points**
- An open ball of radius r about A: every X with `‖X − A‖ < r`, not counting the surface.
- An interior point of a set has some ball round it that fits inside the set.
- Open square `0 < x, y < 1`: every point is interior, with radius `min(x, y, 1 − x, 1 − y)`, the distance to the nearest edge. It shrinks near an edge but never reaches 0.
- Closed disk `x² + y² ≤ 1`: a point P with ‖P‖ < 1 is interior, with radius `1 − ‖P‖`; the triangle inequality `‖Q‖ ≤ ‖Q − P‖ + ‖P‖ < 1` keeps the ball inside.

*Voiceover (recorded, F23, 39.0 s; cues s1 7.68 · s2 17.04 · s3 27.92):*
> An open ball of radius r about A is every point closer than r to A, not counting the surface. {s1} A point of a set is an interior point if some ball around it fits entirely inside the set: there's room to move in every direction. {s2} In the open square, every point is interior: use the distance to the nearest edge as the radius. It shrinks as you approach an edge, but it never reaches zero. {s3} In the closed disk, any point P closer than one to the centre is interior, with radius one minus its length. The triangle inequality keeps the whole ball inside.

*Animation, slide S7-2 · Room to move: interior points*
- On "open" (0.16 s) a blue disc about A; on "radius" (0.96 s) a teal radius r; on "closer" (3.76 s) `\|X - A\| < r`; on "surface." (6.32 s) its edge turns dotted: *not included*.
- s1 (7.68 s): on "interior" (9.04 s) a blob-shaped set with a point inside it; on "fits" (11.60 s) a small ball grows round the point and fits, ✓. On "room" (14.28 s) the ball swells a little and settles back (`there_and_back`), still inside.
- **The device: a point hopping halfway to the edge, its ball halving with it.** s2 (17.04 s): on "square," (17.68 s) the open unit square with a dotted edge. On "interior:" (19.28 s) a point at (1/2, 1/2) with its ball, radius 1/2. On "nearest" (21.60 s) a teal segment to the nearest edge and `r = \min(x,\ y,\ 1 - x,\ 1 - y)`. On "shrinks" (23.84 s) the point hops to (3/4, 1/2) and its ball shrinks to radius 1/4; on "approach" (24.56 s) to (7/8, 1/2), radius 1/8; on "edge," (25.04 s) to (15/16, 1/2), radius 1/16. On "never" (25.92 s) a small magnified circle beside the last ball shows it still round and whole: `r > 0`.
- s3 (27.92 s): on "closed" (28.24 s) the closed unit disk (solid edge) at the right; on "P" (29.92 s) a point P with ‖P‖ = 0.6 (*for example*); on "radius" (33.20 s) its ball of radius `1 - \|P\| = 0.4`, touching the edge from inside. On "triangle" (35.84 s) a point Q in the ball and the two-leg path O → P → Q beside the straight O → Q; on "inside." (38.16 s) `\|Q\| \le \|Q - P\| + \|P\| < 1`.

**S7.3: Open, boundary, closed**
- Open: every point is interior (the square without its edges).
- A boundary point: every ball round it, however small, holds points of the set and points outside it (the points on the edge). A set and its complement share their boundary.
- Closed: contains all its boundary points (the square with its edges). The set plus its boundary is its closure.
- The complement of an open set is closed, and the complement of a closed set is open.

*Voiceover (recorded, F24, 38.8 s; cues s1 4.80 · s2 9.68 · s3 21.84 · s4 30.96):*
> Here are two squares: one without its edges, one with them. {s1} A set is open if every point is interior, like the open square. {s2} A boundary point is one where every ball, however small, holds points of the set and points outside it, like the points on the edge. A set and its complement always share their boundary. {s3} A set is closed if it contains all its boundary points, like the square with its edges. Adding the boundary to any set gives its closure. {s4} And the two ideas are mirror images: the complement of an open set is closed, and the complement of a closed set is open.

*Animation, slide S7-3 · Open, boundary, closed*
- On "two" (0.56 s) two squares side by side: on "without" (2.16 s) the left one's edge turns dotted; on "with" (3.68 s) the right one's edge solid.
- s1 (4.80 s): on "open" (5.44 s) the left square is tagged *open*; on "interior," (6.96 s) three of its points grow small balls (`GrowFromCenter`, lagged), all fitting.
- s2 (9.68 s): on "boundary" (10.04 s) a point on the left square's edge, a red hollow dot (not in the set). On "ball," (11.76 s) a probe ball round it, half shaded (inside) and half hatched (outside); on "small," (12.72 s) it shrinks twice, still half and half. On "edge." (17.20 s) the whole edge lights: `\partial S`, *the boundary*.
- **Boolean ops (`Difference`), the video's only use: a cookie cutter.** On "complement" (18.96 s) a filled teal sheet (the plane, framed) spreads under the left square, and the square is cut out of it: `Difference(sheet, square)` leaves the sheet with a square hole (the complement, tagged), while the square piece lifts up and away. On "share" (20.28 s) one red dashed outline traces the edge of the hole and the edge of the piece together: *one boundary*.
- s3 (21.84 s): the piece settles back. On "closed" (22.68 s) the right square is tagged *closed*; on "contains" (23.52 s) a point on its edge is a solid dot (kept), its probe ball half and half, ✓. On "closure." (30.08 s) on the left square, its dotted edge becomes solid: `\text{closure} = S \cup \partial S`.
- s4 (30.96 s): on "mirror" (32.32 s) the cookie cutter returns for each square: the sheet with the open square cut out keeps the edge, drawn solid on the hole, and on "closed," (35.56 s) it is tagged *closed*. On "open." (38.28 s) the sheet with the closed square cut out loses the edge, drawn dotted, tagged *open*.

**S7.4: Bounded, and keeping limits**
- Bounded: fits inside some ball about the origin. The open unit disk is bounded.
- The solid cylinder `x² + y² < 1` round the z-axis is open, but runs off forever up and down: not bounded.
- A sequence in a closed set can only converge to a point of that set.
- In the open square a sequence can march to a corner that isn't there; in the closed square the corner is there to land on.

*Voiceover (recorded, F25, 30.6 s; cues s1 7.12 · s2 14.80 · s3 22.52):*
> A set is bounded if it fits inside some ball about the origin. The open unit disk is bounded. {s1} The solid cylinder around the z-axis is open, but it runs off forever, up and down, so it isn't bounded. {s2} And here's why closed sets matter: a sequence of points in a closed set can only converge to a point of that set. {s3} In the open square, a sequence can march toward a corner that isn't there. In the closed square, the corner is there to land on.

*Animation, slide S7-4 · Bounded, and keeping limits*
- On "bounded" (0.72 s) a blob-shaped set; on "ball" (2.72 s) a dashed teal circle about the origin swells until it encloses it. On "open" (4.72 s) the open unit disk (dotted edge); on "bounded." (6.08 s) a teal circle of radius 2 round it, ✓.
- s1 (7.12 s): on "cylinder" (7.68 s) a fixed-camera 3-D inset: the solid cylinder round the z-axis, translucent, its surface dotted. On "forever," (11.32 s) its top and bottom stretch away out of the inset, fading, with arrows up and down. On "bounded." (13.88 s) a ✗ and the tag *open, not bounded*.
- s2 (14.80 s): on "closed" (15.52 s) the result card: *a sequence in a closed set can only converge to a point of the set*.
- **The device: footprints marching to a corner that may or may not be there.** s3 (22.52 s): on "open" (22.88 s) the open unit square (dotted edge), its corner (1, 1) a red hollow dot. On "march" (24.56 s) footprints appear in turn at (1/2, 1/2), (3/4, 3/4), (7/8, 7/8), (15/16, 15/16), heading for (1, 1); on "isn't" (25.92 s) the corner pulses red: *the limit is missing*. On "closed" (27.36 s) the closed square beside it (solid edge, solid corner) with the same footprints; on "land" (29.84 s) the trail ends on the corner, ✓.

---

## S8. Highest and lowest (~1.9 min) *[§2.2]*

**S8.1: The Extreme Value Theorem**
- A continuous function on a closed and bounded set reaches a highest value and a lowest value.
- On the open interval (0, 1): `1/x` shoots up forever; `x` creeps toward 0 and 1 without reaching either.
- On the whole plane, which is closed but not bounded: `f(x, y) = x` keeps rising.
- Drop either word and the theorem fails.

*Voiceover (recorded, F26, 29.4 s; cues s1 10.40 · s2 15.44 · s3 20.24 · s4 26.48):*
> Here's the payoff. A continuous function on a set that is closed and bounded reaches a highest value and a lowest value. Both words matter. {s1} On the open interval from zero to one, one over x shoots up forever. {s2} Even x itself creeps toward zero and one without ever reaching either. {s3} And on the whole plane, which is closed but not bounded, the function x just keeps rising. {s4} Drop either word, and the theorem fails.

*Animation, slide S8-1 · The Extreme Value Theorem*
- On "continuous" (1.68 s) the result card writes, *closed* and *bounded* as two separate amber chips. On "highest" (5.88 s) a small surface over a disk (*illustration*) gets a top dot, and on "lowest" (7.36 s) a bottom dot. On "words" (9.04 s) the two chips pulse.
- **The device: each failure knocks one word off the card.** s1 (10.40 s): on "open" (10.64 s) a plot frame over (0, 1) with hollow ends; on "one" (12.96 s) the graph of 1/x starts to draw, and on "shoots" (13.92 s) it runs off the top of the frame.
- s2 (15.44 s): on "x" (15.76 s) a second frame, y = x on (0, 1) with hollow ends; on "creeps" (16.64 s) two dots creep along it toward the hollow ends, slowing (`rate_func=rush_from`), and never land. On "either." (19.28 s) the chip *closed* is struck red.
- s3 (20.24 s): on "plane," (20.88 s) a third frame, a small fixed-camera 3-D inset: the tilted plane z = x over the floor; on "closed" (22.00 s) the tag *closed* ✓, on "bounded," (22.80 s) *not bounded*. On "rising." (25.36 s) an arrow climbs the tilt off the frame, and the chip *bounded* is struck red.
- s4 (26.48 s): on "Drop" (26.48 s) the two struck chips lift off the card and the card dims; on "fails." (28.56 s) they settle back and the card relights.

**S8.2: Why it's true: halving cubes**
- Suppose f were unbounded: points X_k with `|f(X_k)| > k`.
- The set is bounded, so finitely many unit squares cover it, and one holds infinitely many X_k. Halve it: one half still does. Again and again: the squares close in on one point Y.
- One point from each square: they converge to Y, and Y is in the set because the set is closed. Continuity keeps f near f(Y) there, but these values run off to infinity. Contradiction: f is bounded.
- Bounded values have a least upper bound M (a basic fact about real numbers). Trap points whose values creep up to M the same way: at their limit, f = M.

*Voiceover (recorded, F27, 62.8 s; cues s1 9.04 · s2 17.12 · s3 26.48 · s4 34.00 · s5 44.48):*
> Why is it true? Suppose the function were unbounded: there'd be points where its size exceeds one, two, three, and so on. {s1} The set is bounded, so finitely many unit squares cover it, and one of them must hold infinitely many of these points. {s2} Halve it: one half still holds infinitely many. Halve again, and again. The squares close in on a single point, Y. {s3} Pick one point from each square, and they converge to Y. Y is in the set, because the set is closed. {s4} Now continuity says the values near Y stay near f of Y. But these values run off to infinity. Contradiction: the function is bounded. {s5} Bounded values have a least upper bound, M: a basic fact about real numbers. Trap points whose values creep up to M in the same way, and at their limit, f equals M. Bounded, so finitely many boxes cover the set; closed, so the point we trap is still in it.

*Animation, slide S8-2 · Why it's true: halving cubes*
- A `MovingCameraScene`. On "unbounded:" (2.96 s) a grey set on a grid of unit squares. On "one," (6.16 s), "two," (6.88 s) and "three," (7.44 s) points X₁, X₂, X₃ pop, tagged `|f| > 1`, `|f| > 2`, `|f| > 3`; on "on." (8.16 s) many more sprinkle in (`LaggedStart`), crowding toward one spot (*illustration*).
- s1 (9.04 s): on "finitely" (11.04 s) the unit squares that meet the set outline, a finite handful; on "infinitely" (14.80 s) one lights amber: *infinitely many X_k*. A small note: *in ℝⁿ: cubes*.
- **`MovingCameraScene` zoom, the video's only one.** s2 (17.12 s): on "Halve" (17.12 s) the amber square is cut into four; on "half" (18.32 s) one quarter lights and the camera frame halves its width onto it (0.8 s), so the new square fills the view as the old one did. On "Halve" (20.96 s) again; on "again." (22.08 s) twice more (0.45 s each). Updaters keep stroke widths and the chrome at screen size. On "single" (24.48 s) a blue point appears at the centre of the last square, and on "Y." (25.60 s) it is tagged `Y`.
- s3 (26.48 s): on "Pick" (26.48 s) the camera pulls back to the full view (1.2 s), the nested squares drawn inside each other. On "converge" (28.84 s) one point from each square is joined by a dashed path that runs into Y. On "closed." (32.96 s) Y turns solid: *in the set, because it is closed*.
- s4 (34.00 s): on "continuity" (34.32 s) a vertical value column at the right with an amber window round f(Y). On "infinity." (40.08 s) the values f(Y_m) climb the column out of the window and off the top; on "Contradiction:" (41.28 s) a red ✗ between them; on "bounded." (43.44 s) *f is bounded* ✓.
- s5 (44.48 s): on "least" (45.68 s) a ceiling line M across the value column; on "basic" (47.84 s) the note *a basic fact about real numbers*. On "creep" (51.28 s) values f(Z_k) rise toward M, their points Z_k marked in the set; on "same" (52.48 s) the nested squares flash once more, dim (no camera move); on "equals" (54.88 s) the limit point lights, `f = M`, ✓. On "Bounded," (56.16 s) the word *bounded* lights over the grid of boxes; on "closed," (59.76 s) *closed* lights over the trapped point.

**S8.3: Bonus: the Intermediate Value Theorem**
- On a connected set, take A and B with `f(A) < y < f(B)`.
- Join A to B by a curve X(t) inside the set.
- Along the curve, f(X(t)) is an ordinary continuous function of one variable, so it crosses y at some t₁; at the point X(t₁) of the set, f = y.

*Voiceover (recorded, F28, 23.4 s; cues s1 9.76 · s2 13.28 · s3 20.24):*
> One bonus. On a connected set, take points A and B, with f of A below some number y, and f of B above it. {s1} Join A to B by a curve inside the set. {s2} Along the curve, f is an ordinary continuous function of one variable, so it crosses y somewhere. {s3} And at that point of the set, f equals y.

*Animation, slide S8-3 · Bonus: the Intermediate Value Theorem*
- **The bridged lobes, recalled from S7.1.** On "connected" (1.68 s) the bridged lobes set at the left; on "A" (3.68 s) and "B," (4.24 s) two points; on "below" (5.84 s) a tag `f(A) < y`, on "above" (8.56 s) `f(B) > y` (*illustration*).
- s1 (9.76 s): on "curve" (11.28 s) a curve X(t) from A to B draws inside the set.
- **The device: the curve unrolled into a graph.** s2 (13.28 s): on "curve," (13.76 s) a copy of the curve lifts off and straightens onto a t-axis [a, b] at the right (`Transform` of the path into a segment). On "ordinary" (15.36 s) the graph of f(X(t)) draws over it, from f(A) below the level to f(B) above it; on "crosses" (18.52 s) the amber dashed level y draws and a dot marks the crossing at t₁.
- s3 (20.24 s): on "point" (20.80 s) the dot travels back from the unrolled axis onto the curve in the set (`TransformFromCopy`); on "equals" (22.32 s) it is tagged `f = y`, ✓.

---

## S9. Uniform continuity (~0.7 min) *[§2.2]*

**S9.1: One δ for everywhere**
- Ordinary continuity lets δ depend on the point: steep places need a smaller δ. Uniform continuity asks for one δ that works everywhere at once.
- `‖X‖²` fails: at (1000, 0) and (1001, 0) the inputs are 1 apart, the outputs 1 000 000 and 1 002 001, 2001 apart. Far enough out, no fixed δ is small enough.
- A continuous function on a closed, bounded set is uniformly continuous: `xy` on the closed unit square.

*Voiceover (recorded, F29, 43.9 s; cues s1 11.76 · s2 14.96 · s3 30.48 · s4 38.48):*
> Ordinary continuity lets the precision depend on the point: steep places need a smaller delta. Uniform continuity asks for one delta that works everywhere at once. {s1} A ball that may not shrink as it slides around. {s2} The squared length fails this. At a thousand, zero and a thousand and one, zero, the inputs are one unit apart, but the outputs are two thousand and one apart. Far enough out, no fixed delta is small enough. {s3} Yet closed and bounded rescues us again: a continuous function on a closed, bounded set is uniformly continuous. {s4} Like x times y on the closed unit square. One precision serves the whole set.

*Animation, slide S9-1 · One δ for everywhere*
- On "precision" (1.84 s) the graph of a curve with a steep stretch (*illustration*); on "point:" (3.20 s) δ intervals at two places on its axis; on "steep" (4.16 s) the one under the steep stretch narrows. On "Uniform" (6.88 s) the caption *uniformly continuous: one δ for the whole set*.
- **The device: a δ ball of fixed size skating across the set** (the one-size δ of S5.2, now moving). s1 (11.76 s): on "ball" (11.96 s) a dashed blue ball on a 2-D set; on "slides" (13.52 s) it skates along a path through the set (`MoveAlongPath`, 1.4 s), the same size throughout, its radius tag riding along.
- s2 (14.96 s): on "squared" (15.12 s) `f(X) = \|X\|^2`. On "thousand," (17.68 s) a table row `(1000, 0) \mapsto 1\,000\,000`; on "thousand" (19.24 s) `(1001, 0) \mapsto 1\,002\,001`; on "unit" (22.40 s) *1 apart*; on "two" (24.72 s) *2001 apart*. Beside it, the parabola y = x² (*not to scale*); on "Far" (26.64 s) the ball skates out along the x-axis while the rise of the graph across one ball-width grows taller; on "enough." (29.28 s) ✗.
- s3 (30.48 s): on "closed" (30.96 s) the result card: *continuous on a closed, bounded set ⇒ uniformly continuous*.
- s4 (38.48 s): on "x" (38.80 s) `f(x, y) = xy` on the closed unit square (solid edge); on "square." (40.92 s) the ball skates once across it; on "One" (41.68 s) ✓ *one δ for the whole square*.

---

## S10. Coordinates that fit the shape (~2.4 min) *[§2.3]*

**S10.1: Polar: rectangles become sectors**
- Polar coordinates: distance r from the origin and angle θ; `x = r cos θ`, `y = r sin θ`.
- As a function from the rθ-plane to the xy-plane, `F(r, θ) = (r cos θ, r sin θ)` bends a rectangle in r and θ into a sector of a ring.
- Another rectangle, another sector: rectangles in r and θ are curved pieces in x and y.

*Voiceover (recorded, F30, 30.4 s; cues s1 14.48 · s2 23.60 · s3 26.08):*
> Some shapes are easier in other coordinates. In polar coordinates, a point is given by its distance r from the origin and its angle theta: x is r cosine theta, and y is r sine theta. {s1} Think of that as a function from the r theta plane to the x y plane. It bends a rectangle in r and theta into a sector of a ring. {s2} Another rectangle, another sector. {s3} Rectangles in r and theta are curved pieces in x and y.

*Animation, slide S10-1 · Polar: rectangles become sectors*
- On "polar" (3.28 s) an xy-plane at the right with a point P; on "distance" (5.76 s) a teal segment from O to P, tagged r; on "angle" (8.08 s) a teal arc from the x-axis, tagged θ. On "x" (9.60 s) `x = r\cos\theta` with P's dashed drop to the x-axis; on "y" (12.00 s) `y = r\sin\theta` with its drop to the y-axis.
- s1 (14.48 s): on "function" (15.36 s) an rθ-plane at the left (r across, θ up to 2π) and a lilac arrow F between the planes. On "plane." (18.24 s) a blue rectangle `1 \le r \le 2,\ \tfrac{\pi}{6} \le \theta \le \tfrac{\pi}{2}` (*for example*) in the rθ-plane, ruled into 16 thin θ-strips.
- **The device: the rectangle dealt out as spokes.** On "bends" (19.36 s) the strips fly across one after another (`LaggedStart`, 1.6 s); each turns to its own angle θ on the way (`.animate(path_arc=…)` with a rotation by θ) and lands as a spoke from r = 1 to r = 2, and together they fill a sector. On "sector" (22.16 s) the sector's outline draws; on "ring." (22.80 s) the faint ring 1 ≤ r ≤ 2 shows dotted round it.
- s2 (23.60 s): on "Another" (23.60 s) a lilac rectangle `\tfrac12 \le r \le \tfrac32,\ \pi \le \theta \le \tfrac{5\pi}{4}` (*for example*) is dealt out the same way, and on "sector." (25.04 s) its sector outlines.
- s3 (26.08 s): on "Rectangles" (26.08 s) a third, teal rectangle, thin in r and wide in θ, `2 \le r \le \tfrac52,\ \tfrac{4\pi}{3} \le \theta \le \tfrac{11\pi}{6}` (*for example*), is dealt into a long thin arc. On "curved" (28.16 s) the caption *rectangles in (r, θ) are curved pieces in (x, y)*.

**S10.2: Cylindrical: a box becomes a ring**
- Cylindrical coordinates (r, θ, z): polar on the floor, height z kept.
- `(√2, √2, 3)` is at distance 2, angle π/4, height 3: `(r, θ, z) = (2, π/4, 3)`.
- The box `1 ≤ r ≤ 2, 0 ≤ θ ≤ π, 3 ≤ z ≤ 4` is half a thick ring. In x, y, z: `y ≥ 0, 1 ≤ x² + y² ≤ 4, 3 ≤ z ≤ 4`.
- Let θ run to 2π and the ring closes. In the right coordinates, a curved region is a box.

*Voiceover (recorded, F31, 40.4 s; cues s1 6.32 · s2 13.92 · s3 24.72 · s4 29.88):*
> In space, cylindrical coordinates use polar coordinates on the floor and keep the height z. {s1} The point root two, root two, three is at distance two and angle pi over four, at height three. {s2} Now take a box in r, theta and z: r from one to two, theta from zero to pi, z from three to four. It's half of a thick ring. {s3} In x, y and z, the same region needs inequalities with squares in them. {s4} Let theta run all the way to two pi, and the ring closes. In the right coordinates, a curved region is just a box. That will matter a lot once we start integrating.

*Animation, slide S10-2 · Cylindrical: a box becomes a ring*
- A fixed-camera `ThreeDScene` (φ = 65°, θ = −50°). On "cylindrical" (0.96 s) the axes; on "polar" (2.64 s) a polar grid (rings and rays) draws on the floor; on "height" (4.88 s) a z riser.
- s1 (6.32 s): on "root" (6.96 s) the point (√2, √2, 3) with dashed drops to the floor; on "two" (9.84 s) its floor radius 2 in teal; on "pi" (10.96 s) its floor angle π/4, a teal arc; on "three." (12.80 s) its riser, height 3, and `(r, \theta, z) = (2, \tfrac{\pi}{4}, 3)` writes, fixed in frame.
- **The device: a polar floor plan extruded up the z axis.** s2 (13.92 s): on "box" (14.40 s) a small (r, θ, z) box sketch sets at the left, fixed in frame, its edges tagged. On "one" (17.60 s) the floor plan, the half ring 1 ≤ r ≤ 2, draws its radial edges; on "zero" (19.36 s) it sweeps from θ = 0 to π, filling. On "three" (21.28 s) it lifts to height 3, and on "four." (21.84 s) it extrudes up to height 4 (`GrowFromEdge` from its bottom face). On "ring." (23.68 s) the caption *half of a thick ring*.
- s3 (24.72 s): on "squares" (28.48 s) the x, y, z description writes: `y \ge 0,\ \ 1 \le x^2 + y^2 \le 4,\ \ 3 \le z \le 4`, its squares in amber.
- s4 (29.88 s): on "theta" (30.20 s) the box sketch's θ edge stretches from π to 2π. On "two" (31.56 s) the other half of the floor plan draws dotted on the floor; on "closes." (32.84 s) it lifts and extrudes to join the first half: the ring closes. On "box." (37.00 s) the box sketch and the ring light together: *a curved region is just a box*.

**S10.3: Spherical coordinates**
- ρ: distance from the origin. φ: the angle down from the positive z-axis, 0 ≤ φ ≤ π. θ: the same angle as in polar coordinates.
- `x = ρ sin φ cos θ`, `y = ρ sin φ sin θ`, `z = ρ cos φ`.
- The sphere of radius 3, `√(x² + y² + z²) = 3`, is simply `ρ = 3`.

*Voiceover (recorded, F32, 32.6 s; cues s1 4.48 · s2 7.20 · s3 12.16 · s4 15.76 · s5 25.68):*
> Spherical coordinates describe a point in space by three numbers. {s1} Rho is its distance from the origin. {s2} Phi is the angle down from the positive z-axis, from zero to pi. {s3} And theta is the same angle as in polar coordinates. {s4} Then x is rho sine phi cosine theta, y is rho sine phi sine theta, and z is rho cosine phi. {s5} The sphere of radius three, which needs a square root in x, y and z, is simply rho equals three.

*Animation, slide S10-3 · Spherical coordinates*
- A fixed-camera `ThreeDScene`. **The device: a crane placing a point: extend the boom (ρ), lower it (φ), swing it (θ).** On "point" (1.96 s) a target point P (*for example*) with a `?`; on "three" (3.04 s) three empty dials ρ, φ, θ, fixed in frame.
- s1 (4.48 s): on "Rho" (4.48 s) a teal boom grows up the z axis to length ρ = 2.5 (*for example*), and the ρ dial fills.
- s2 (7.20 s): on "Phi" (7.20 s) the boom tilts down from the z axis (`Rotate` about the y-axis through the origin) to φ = 50° (*for example*), a teal arc from the z-axis marking φ. On "zero" (10.80 s) a ghost boom flashes at φ = 0, straight up, and on "pi." (11.36 s) at φ = π, straight down.
- **The crane's θ-swing** (recalled in S10.4). s3 (12.16 s): on "theta" (12.40 s) the boom swings about the z axis (`Rotate` about OUT) to θ = 60° (*for example*), its floor shadow sweeping the polar angle; on "polar" (14.24 s) that floor angle is tagged θ: *the same θ as polar*. The boom's tip is now on P.
- s4 (15.76 s): the formulas write one per line, fixed in frame: on "x" (16.16 s) `x = \rho\sin\varphi\cos\theta`; on "sine" (17.36 s) the floor shadow of the boom, length ρ sin φ, lights; on "y" (19.68 s) `y = \rho\sin\varphi\sin\theta`; on "z" (23.04 s) `z = \rho\cos\varphi`, and the boom's height lights.
- s5 (25.68 s): on "sphere" (25.84 s) a wireframe sphere of radius 3 draws (`Create`); on "root" (28.24 s) `\sqrt{x^2 + y^2 + z^2} = 3`; on "rho" (31.12 s) it is replaced by `\rho = 3`.

**S10.4: Your turn: the cone**
- The cone `z = √(x² + y²)`: what is it in spherical coordinates?
- In the plane y = 0 it is `z = |x|`, two lines at 45° to the z-axis; every point on the cone makes that angle.
- So the cone is `φ = π/4`, with ρ and θ free.
- The upper half of the shell between radii 1 and 3 (inner surface left out): `1 < ρ ≤ 3, 0 ≤ φ ≤ π/2`.

*Voiceover (recorded, F33, 40.3 s; cues s1 8.00 · s2 12.75 · s3 26.11 · s4 31.89; gap 4.0 s at 8.75):*
> This cone is z equals the square root of x squared plus y squared. What does it look like in spherical coordinates? {s1} Your turn. `<gap 4>` {s2} Slice it with the plane y equals zero, and you get z equals the absolute value of x: two lines at forty-five degrees to the z-axis. Every point on the cone makes that same angle. {s3} So the whole cone is just phi equals pi over four, with rho and theta free. {s4} And the upper half of a shell between radii one and three is rho between one and three, and phi between zero and pi over two.

*Animation, slide S10-4 · Your turn: the cone*
- A fixed-camera `ThreeDScene`, the figure left of centre so the top-right corner stays clear for the ring. On "cone" (0.32 s) the cone draws as amber generators and rim rings; on "z" (1.04 s) its equation `z = \sqrt{x^2 + y^2}` writes top-left, fixed in frame. On "spherical" (6.24 s) the question card sets bottom-left: *What is this cone in spherical coordinates?*
- s1 (8.00 s): on "turn." (8.24 s) the countdown ring sets top-right. **Pause:** from 8.75 s the ring empties over 4.0 s, a tick each second and a chime. Nothing else moves.
- **The device: a slicing plane, then one generator swung round to rebuild the cone.** s2 (12.75 s): on "Slice" (12.75 s) a translucent plane y = 0 slides in; on "plane" (13.63 s) it settles and the cone fades except the two lines where the plane cuts it. On "absolute" (17.39 s) `z = |x|` writes; on "forty-five" (20.27 s) a 45° arc from the z-axis to each line. On "angle." (25.07 s) the same 45° arc flashes at a few other points of the faded cone, one after another.
- s3 (26.11 s): on "phi" (27.75 s) `\varphi = \tfrac{\pi}{4}` writes with a ✓. On "rho" (30.03 s) one generator grows outward from the origin (ρ free); on "theta" (30.43 s) it swings once round the z axis, the crane's θ-swing recalled from S10.3, sweeping the cone back into view (θ free).
- s4 (31.90 s): the cone clears. On "upper" (32.23 s) the upper half of a sphere of radius 3 draws; on "shell" (33.07 s) an inner hemisphere of radius 1, dotted: *left out*. On "rho" (35.63 s) `1 < \rho \le 3`; on "phi" (37.71 s) `0 \le \varphi \le \tfrac{\pi}{2}`.

---

## S11. Outro (~0.5 min)

**S11.1: What a function of several variables is**
- Lists of numbers in, lists of numbers out.
- Pictures for each shape of function: graphs and level sets, curves, arrow fields.
- Continuity: the same promise, now checked from every direction.
- On closed, bounded sets: a highest point, a lowest point, one δ for everywhere. Except at a crease like this one, where no value fits.

*Voiceover (recorded, F34, 26.4 s; cues s1 3.52 · s2 9.52 · s3 14.72 · s4 22.48):*
> Lists of numbers in, lists of numbers out. {s1} Pictures for each shape of function: graphs and level sets, curves, arrow fields. {s2} Continuity, the same promise as ever, now checked from every direction. {s3} And on closed, bounded sets, that promise guarantees a highest point, a lowest point, and one delta for everywhere. {s4} Except at a crease like this one, where no value fits.

*Animation, slide S11-1 · What a function of several variables is*
- **The device: the crease as a recap board, each idea drawn onto it in turn.** A fixed-camera `ThreeDScene`. On "Lists" (0.00 s) the Machine (n slots, m spouts) sets small at the left, and the crease seen from above at the right.
- s1 (3.52 s): on "graphs" (6.00 s) the crease rises into its surface; on "level" (6.48 s) its level lines draw on the floor beneath; on "curves," (7.44 s) a curve draws across the surface; on "arrow" (8.32 s) a few arrows plant on the floor (*illustration*).
- s2 (9.52 s): on "Continuity," (9.52 s) a tolerance pair at a point away from the centre: a δ disc on the floor and its ε band on the surface; on "direction." (13.68 s) a small ✓.
- s3 (14.72 s): on "closed," (15.12 s) a closed disk on the floor that misses the origin (*illustration*). On "highest" (18.16 s) the surface's highest point over it is marked, and on "lowest" (19.12 s) its lowest; on "delta" (20.64 s) the one-size δ, recalled, skates once across the disk.
- s4 (22.48 s): on "crease" (23.44 s) the hole's red ring thickens; on "fits." (25.76 s) a ✗ beside it: *no value fits*.

**S11.2: Close**
- *Close Enough.*
- Close enough, in every direction at once: that's continuity in several variables.

*Voiceover (recorded, F35, 6.1 s; cues s1 3.28):*
> Close enough, in every direction at once. {s1} That's continuity in several variables.

*Animation, slide S11-2 · Close*
- On "Close" (0.00 s) the title *Close Enough* writes.
- **The fan of approach, recalled from S0.2.** On "every" (1.44 s) arrows close in from all round on a point under the title (`LaggedStart(GrowArrow)`), stopping at a small amber ring round it.
- s1 (3.28 s): on "continuity" (3.80 s) the subtitle *continuity in several variables* writes. Nothing moves after it.

---

## Appendix A: Facts and corrections

**Carried from the old outline:**
1. **The crease's discontinuity (S0, S6.2)** is not stated in the source, which only finds the level sets (book pp. 67–68). It follows directly and is correct: along `y = mx` the value is `(1 − m²)/(1 + m²)`, so every value in (−1, 1] appears on some line through the origin (−1 on the y-axis), and all of them appear in every ball round the origin. Checked at m = 0, 1/2, 1, √3, and on the y-axis.
2. **The ε = 1/2 argument (S6.2)** is our own, and complete: 1 and −1 are 2 apart, so no number is within 1/2 of both.
3. **The Extreme Value Theorem's counterexamples (S8.1)** come from the problems (1/x and x on (0, 1), book p. 92), plus our own `f(x, y) = x` on the plane. **‖X‖² not uniformly continuous (S9.1)** is from a problem (p. 93); the source asks for points one unit apart whose outputs differ by more than 10⁶⁰; ours use (1000, 0) and (1001, 0), difference 2001. None gets a source label.
4. **The connected Intermediate Value Theorem (S8.3)** is from a problem (p. 91), whose statement has a typo (`f : D → ℝⁿ`); it should be `f : D → ℝ`. The voice says "f", "below some number y"; the screen shows only number values.
5. **Uniform continuity on closed, bounded sets (S9.1):** the source outlines the proof in a problem. Only the statement and the instance are shown.
6. **The least upper bound step (S8.2)** rests on the completeness of the real numbers; the voice and screen call it "a basic fact about real numbers".
7. **The linear-continuity proof in the source** writes `L : ℝᵐ → ℝⁿ` (dimensions swapped). Harmless; the screen uses `ℝⁿ → ℝᵐ` throughout.
8. **Spherical θ:** the source defines it as the angle between the half-plane through the z-axis and the point, and the xz-plane. The voice says "the same angle as in polar coordinates", which is equivalent.
9. **The halving proof (S8.2)** uses n-dimensional cubes; it is drawn in the plane with squares, as the voice says, and the screen notes *in ℝⁿ: cubes*.
10. **Example and problem material** (the pause matrix, the c = 0 level set, the cone) gets no source label on screen.

**Every number on screen, checked** (by hand, and with a short Python run for 3–7, 11 and 15):
1. **Crease:** f = cos 2θ in polar form; x-axis 1, y-axis −1, diagonals 0. m = 1/2: (1 − 1/4)/(1 + 1/4) = 3/5. c = −1/2: (1 − m²)/(1 + m²) = −1/2 ⇔ m² = 3, so y = ±√3 x. c = 0 ⇔ x² = y².
2. **Composite:** f(G(x, y, z)) = x² · (y² + z²).
3. **Linear L:** L(1, 1) = (2 − 3, 1, 5) = (−1, 1, 5); L(2, 2) = (−2, 2, 10) = 2L(1, 1); L(1, 0) = (2, 1, 0), L(0, 1) = (−3, 0, 5), sum (−1, 1, 5) = L(1, 1). Rows (2, −3), (1, 0), (0, 5).
4. **‖C‖:** 4 + 9 + 1 + 0 + 0 + 25 = 39, √39 = 6.2450 (shown ≈ 6.24). Row norms squared 13, 1, 25. X = (1, 1), ‖X‖ = √2: CX = (−1, 1, 5), ‖CX‖² = 27, √27 = 5.196 (shown ≈ 5.20); ceilings √26 = 5.099 (≈ 5.10), √2 = 1.414 (≈ 1.41), √50 = 7.071 (≈ 7.07); √39 · √2 = √78 = 8.832 (≈ 8.83).
5. **Pause matrix:** CX = (3·1 + 1·2, 2·1 + 4·2) = (5, 10); √125 = 11.180 (≈ 11.18); ‖C‖² = 9 + 1 + 4 + 16 = 30; ‖X‖² = 5; √30 · √5 = √150 = 12.247 (≈ 12.25).
6. **Recap examples (S2.1, *for example*):** ‖(3, 4)‖ = 5; (1, 2) · (3, 4) = 3 + 8 = 11; ‖(1, 2)‖ ‖(3, 4)‖ = √5 · 5 = 11.180 (≈ 11.18) ≥ 11.
7. **δ:** 0.01/√39 = 0.0016013 (shown ≈ 0.0016; the voice says "about sixteen ten-thousandths").
8. **Paraboloid:** c = 0, 1, 4, 9 → radii 0, 1, 2, 3.
9. **1/‖X‖:** c = 1/2, 1, 2 → radii 2, 1, 1/2.
10. **Curves:** (1, 2, 0) + 1 · (2, 3, 4) = (3, 5, 4). The helix's shadow (cos t, sin t, 0) is the unit circle, traced twice for 0 ≤ t ≤ 4π.
11. **Field (−y, x):** F(1, 0) = (0, 1), F(0, 1) = (−1, 0), F(2, 1) = (−1, 2); (2, 1) · (−1, 2) = 0; both lengths √5. Inverse square: at radius 1 length 1, at radius 2 length 1/4, ratio 4.
12. **Product strips:** f(g − g′) + g′(f − f′) = fg − fg′ + fg′ − f′g′ = fg − f′g′. **Cusp:** x = t³, y = t² gives x² = t⁶ = y³. **Composite:** G(H(x, y, z)) = (sin(x + y), e^(xz + y²), log(xz)).
13. **Interior points:** at (1/2, 1/2) r = 1/2; (3/4, 1/2) r = 1/4; (7/8, 1/2) r = 1/8; (15/16, 1/2) r = 1/16. ‖P‖ = 0.6 gives r = 0.4; ‖Q‖ ≤ ‖Q − P‖ + ‖P‖ < 0.4 + 0.6 = 1.
14. **Footprints:** (1 − 2⁻ᵏ, 1 − 2⁻ᵏ) for k = 1 … 4: (1/2, 1/2), (3/4, 3/4), (7/8, 7/8), (15/16, 15/16) → (1, 1).
15. **‖X‖²:** 1000² = 1 000 000; 1001² = 1 002 001; difference 2001. **S11.1's disk** (*illustration*, centre (1.2, 0.5), radius 0.4): it spans polar angles 4.70° to 40.54°, so cos 2θ is highest (≈ 0.987) and lowest (≈ 0.155) at single tangent points; those are the points marked.
16. **Cylindrical:** √(2 + 2) = 2, atan2(√2, √2) = π/4. The box's floor plan 1 ≤ r ≤ 2, 0 ≤ θ ≤ π is y ≥ 0, 1 ≤ x² + y² ≤ 4.
17. **Spherical:** ρ = 3 ⇔ √(x² + y² + z²) = 3. Cone: at y = 0, z = √(x²) = |x|, angle to the z-axis 45° = π/4; substituting, ρ cos φ = ρ sin φ, so φ = π/4 for 0 ≤ φ ≤ π. Half shell: 1 < ρ ≤ 3, 0 ≤ φ ≤ π/2.
18. **Polar rectangles (S10.1, *for example*):** all have r > 0 and 0 < α ≤ θ ≤ β < 2π, so the map is one to one on each: [1, 2] × [π/6, π/2], [1/2, 3/2] × [π, 5π/4], [2, 5/2] × [4π/3, 11π/6]. Their sectors don't overlap (30°–90°, 180°–225°, 240°–330°).

**Drawn here, not in the source, and labelled on screen:** the three walkers' readouts (S0.1, from the source's level sets); the candidate chips and the fan of approach (S0.2); the sample inputs of S2.2 (*for example*); (3, 4) and (1, 2) in S2.1; the dome of S3.1; the one-variable graph in S3.1; the four-axis sketch in S3.4 (*illustration*); the arrow at (2, 1) in S4.2; the sample spheres and lattice of S4.3 (*lengths scaled*); the rounded reading, the sample points and δ = ε/2 of S5.1 (*illustration*); the spirals of S5.3; the m = 2 box of S5.4; the guess v = 0.3 in S6.2; the blobs, lobes, islands and loop of S7; P with ‖P‖ = 0.6 in S7.2; the surface and the points of S8.1 and S8.2; the function and curve of S8.3; the steep curve of S9.1; the three polar rectangles of S10.1; the point and angles of S10.3; the disk of S11.1. The pin-art bed, the toolbox, the cookie cutter, the crane and the footprints are presentation, not data.

## Appendix B: Pronunciation (as recorded)

A record of what the voice already says, not a to-do. From `narration/main/F*.txt`; `tools/tts.mjs` has no pronunciation table, so the spoken forms are the written ones below.

| On screen | Recorded as |
|---|---|
| ℝⁿ, ℝᵐ | "R n", "R m" |
| `f ∘ G` | "f after G" |
| ‖X‖, ‖C‖ | "the length of X", "the norm of C" |
| √39, √125, √30, √150 | "the square root of thirty-nine", "the square root of a hundred and twenty-five", "root thirty", "root a hundred and fifty" |
| 6.24, 5.20, 8.83, 11.18, 12.25 | "six point two four", "five point two", "eight point eight three", "eleven point one eight", "twelve point two five" |
| 0.01, 0.0016 | "one hundredth", "sixteen ten-thousandths" |
| (1 − m²)/(1 + m²) | "one minus m squared, over one plus m squared" |
| y = ±√3 x | "y equals plus or minus root three x" |
| ε, δ | "epsilon", "delta" |
| √m ε | "root m times epsilon" |
| −X/‖X‖³ | "Minus X over its length cubed" |
| 2i + 3j + 4k | "two i plus three j plus four k" |
| x² = y³ | "x squared equals y cubed" |
| (1000, 0), 2001 | "a thousand, zero", "two thousand and one" |
| ρ, φ, θ | "rho", "phi", "theta" |
| π/4, π/2, 2π | "pi over four", "pi over two", "two pi" |
| z = \|x\| | "z equals the absolute value of x" |
| 45° | "forty-five degrees" |
| Cauchy–Schwarz | "Cauchy–Schwarz" (written so in the script; no respelling) |
| Extreme Value Theorem, Intermediate Value Theorem | as written |

Audio tags: one, `[curious]` at the start of F01. No `[whispers]`.

## Appendix C: Build plan for Manim CE

A Manim project in `products/close-enough/manim/`, using the recorded audio. **No TTS is run.** It reuses the *Arrows and Angles* kit and tools (`products/arrows-and-angles/manim/`), copied and adapted, not a new pipeline.

```
manim/
  kit.py             palette, fonts, chrome, ring, Machine, crease, tolerance pair, timing helpers, end check
  timing.json        built from deck/audio/FNN.js by tools/timing.mjs
  audio/F01.mp3 … F35.mp3     copied unchanged from deck/audio/
  sfx/               tick, chime, pop, blip, … copied from deck/sfx/
  fonts/             Figtree, JetBrains Mono, Noto Sans TTFs (+ OFL.txt), copied from arrows-and-angles/manim/fonts
  scenes/f01.py … f35.py      one Scene class per frame: F01 … F35
  tools/render.sh, timing.mjs, words.py, stills.py, concat.py, meta.py
  out/close-enough.mp4, chapters.txt, close-enough.srt
```

1. **Copy unchanged:** `tools/render.sh` (sets the TinyTeX PATH, `preview` 960×540 @ 15 fps or `full` 1920×1080 @ 30 fps), `tools/words.py`, `fonts/`, and the sfx (from this project's own `deck/sfx/`, the same set).
2. **Copy and change:**
   - `tools/timing.mjs`: loop to 35. Expect `frames 35 speech 1128.98 s`.
   - `tools/stills.py`, `tools/concat.py`, `tools/meta.py`: `SLUG = "close-enough"`, `FIDS` F01 … F35, and the 12 `SECTIONS` below. `concat.py` keeps its 0.3 s holds; expected length about 19:10.
   - `kit.py`: keep the palette, fonts, `T`/`N`/`X`/`note`/`mixed`, `check`/`cross`/`card`/`boxed`/`bg_rect`, `plane`, `vec`, `dot`, the `Kit` mixin (`at`, `room`, `fit`, `sfx`, `ring`, `countdown`, `finish`), and `Base`/`Base3D`. Rename the still switch `AA_STILL` → `CE_STILL`. Replace `SECTIONS` with `("Cold open", 2), ("Many in, many out", 2), ("Linear functions and the size of a matrix", 4), ("Picturing many-in, one-out", 4), ("Curves and arrow fields", 3), ("Continuity", 4), ("Building continuous functions", 2), ("The shape of a set", 4), ("Highest and lowest", 3), ("Uniform continuity", 1), ("Coordinates that fit the shape", 4), ("Outro", 2)`, and make the progress bar's segment width general: `w = (2·SAFE_X − 11·gg − 23·sg) / 35`. Drop `Cells`, `named`, the Linear `Machine`, `Pair4` and `protractor`. Add `Machine(n_in, n_out, label)` with `seams()` and `split(k)` (recurring element 3), `crease_surface(ax)` and `crease_top(plane)` (polar-mesh wireframe of cos 2θ, r from 0.3, with the red hollow ring; recurring element 4), `tolerance(center_out, eps, center_in, delta)` (amber ε disc, dashed blue δ disc; recurring element 5), and `hatched_half(circle)` for S7.3's probe balls.
   - **New base for S8.2:** `class BaseCam(Kit, MovingCameraScene)`, whose `add_chrome` gives the chrome an updater that scales it by `frame.width / W0` and moves it with `frame.get_center()`, and a helper `hold_stroke(m, w)` that adds the updater `m.set_stroke(width=w * frame.width / W0)`. **Found in testing:** under the Cairo renderer, stroke widths are in frame units, so a 32× zoom made the squares' strokes 32 times thicker; the updater kept them at screen size, and a pill with the chrome updater stayed put top-left.
3. **Maths.** `MathTex` is the main engine, split into parts for colouring. Matrices (`\begin{bmatrix}`) inside `MathTex`, readouts as `DecimalNumber` (S5.1 only). As found in the *Arrows and Angles* build, `TransformMatchingTex` with a `key_map` fails in 0.22.1; this outline uses no matching transform.
4. **Timing.** Every step uses `self.at(key)` on a cue (`'s2'`) or a word time (`'14.08s'`), which checks the word is spoken within 0.35 s and that the clock isn't past it. `self.countdown()` plays the ring over `gaps[0]` in F08, F11 and F33 (one gap each). `self.finish()` ends each scene at its duration + 0.3 s and fails if any motion ran past the recorded end.
5. **Showpieces, with what was tested here** (tiny `-ql` renders in the scratchpad's `close-enough-mtest/`):
   - **S3-2 (F10):** `Base3D` with `set_camera_orientation(phi=0, theta=-90°)` (the map view), the rings as `Circle`s on the floor, then `move_camera(phi=68°, theta=−60°, run_time=2.0, added_anims=[ring.animate.shift(height) …])`, then `Create(Surface(polar paraboloid, resolution=(12, 24), fill_opacity≈0.3))`. **Tested:** rings rose to their heights during the camera move and the surface filled through them.
   - **S4-1 (F13):** `TracedPath(dot.get_center)` for the point and for its shadow, in a `ThreeDScene`. **Tested:** both trails draw (blue helix, grey circle). TracedPath samples once per frame, so `-s` stills show no trail; check it on video. At 30 fps over 3.5 s it gets ~105 samples for two turns (the 15 fps test at 1.5 s looked angular). The test drove the point from a tracker; the build uses `MoveAlongPath` on the helix and a position updater for the shadow, so no tracker is used outside S5-1.
   - **S5-1 (F16):** one `ValueTracker` ε; ε disc, δ disc (δ = ε/2), sample points and images as `always_redraw`, the readouts as `DecimalNumber`s updated from the tracker. Not tested here; the same pattern rendered in *Arrows and Angles* F16.
   - **S7-3 (F24):** `Difference(sheet, square)` and `Intersection(sheet, square)` (the piece), each a new `VMobject` that can be moved. **Tested:** the sheet showed a clean square hole and the piece moved away; a `DashedVMobject` of the square traced the shared edge.
   - **S8-2 (F27):** `BaseCam`; each halving is `Create(new_square)` with `frame.animate.set(width=w/2).move_to(c)`. **Tested** with the stroke and chrome updaters above.
   - **These parameters are unchecked at full size**; each showpiece is tested on a 1920×1080 still before its scene is built.
6. **Other notes.** The 3-D insets on flat slides (S7-1's elliptical helix, S7-4's cylinder, S8-1's tilted plane) use a kit helper `iso(x, y, z)`, a fixed oblique projection, in a plain `Scene`. Spheres, shells, the cone and the half ring are wireframes and flat polygons (`ParametricFunction` circles and meridians; S10-2's ring from top, bottom and wall polygons), so the only filled `Surface` is S3-2's. `ArrowVectorField` (S4-2) is built with `length_func` scaled by 0.3 and the arrows sorted by radius for the `LaggedStart`. Fixed-in-frame text in 3-D scenes uses `add_fixed_in_frame_mobjects`, labels on 3-D points `add_fixed_orientation_mobjects`, as in *Arrows and Angles* F21. Cairo's 3-D depth sorting is approximate; keep surfaces translucent and wireframes light (S3-2, S10-2, S10-4).
7. **Order.** Stills first: `CE_STILL` at every cue and every quoted word in this outline (`-s`, low quality for layout; full size for the showpieces, and short videos for S4-1 and S8-2, whose updaters don't run in `-s`). Review them against this outline and the restraint rules: one moving idea, nothing moving in silence or during a gap, the top-right clear under the ring, real subscripts, 1/2 not ½, ⇒ not ⟹. Then render all 35 (`tools/render.sh full F01 … F35`), then `tools/concat.py`, then `tools/meta.py`.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Same frames, new pictures.** Every slide keeps its recorded frame; the screen is redrawn in Manim, one device per slide (Appendix F).
- **The Machine stays** because the voice names it ("Split the machine open", F04; "splitting the machine pays off", F19). It is this video's own: n input slots, m output spouts and seams that split it into component slices. It is not presented as any other video's machine.
- **The Coordinate Morph is no longer a live warp.** The old deck bent rectangles into sectors with a path interpolation. In this series the live polar warp (`ApplyPointwiseFunction`) is already another video's showpiece (series ledger), so S10.1 deals the rectangle out as spokes with plain rotations instead, and the fifth showpiece moved to S7.3's cookie cutter, where set operations are the subject.
- **Halving Cubes is the camera zoom** (S8.2). The old **Zoom Ball** motif is no longer recurring: S7.2 uses hops, S7.3 a probe ball, and no other slide moves the camera.
- **The old red *no value fits* stamp** (S6.2 in the storyboard) becomes a ✗ beside the hole. No stamps anywhere.
- **The outro is not a card gallery** (that is *Arrows and Angles*' outro device). S11.1 draws each idea onto the crease itself.
- **Added examples, all labelled *for example* or *illustration*:** the dome in S3.1 (the source's later x² + y² is kept for S3.2's showpiece); (3, 4) and (1, 2) in S2.1; the sample inputs in S2.2; m = 1/2 in S3.3 (value 3/5); the arrow at (2, 1) in S4.2; δ = ε/2 in S5.1; the m = 2 box in S5.4; v = 0.3 in S6.2; ‖P‖ = 0.6 in S7.2; the three polar rectangles in S10.1; ρ = 2.5, φ = 50°, θ = 60° in S10.3; the disk in S11.1.
- **S3.4:** the four-axis sketch is an *illustration* of having no room for a fourth axis, not a picture of ℝ⁴.
- **S5.4:** the box-in-a-ball is drawn for m = 2 while the Machine shows three slices; the radius is tagged √m ε in general.
- **Mono and maths rules:** the old outline's ⟹ is ⇒ everywhere; fractions are `\tfrac12` or 1/2, never ½.
- **Recorded lines that break a rule, or are loose, left as recorded:**
  - **F31:** "That will matter a lot once we start integrating." It points past this video, to a topic it doesn't cover. It names no video, part or chapter; the screen adds nothing for it.
  - **F14:** "Flows, forces and gravity all look like this." means arrow fields in general, not this swirl. The screen caption says *all arrow fields*.
  - **F33:** "rho between one and three" leaves the inner sphere's exclusion to the picture. The screen shows `1 < ρ ≤ 3` and the dotted inner shell.
  - **F27:** "finitely many unit squares" and "Halve it" describe the plane; the source halves n-dimensional cubes. The screen notes *in ℝⁿ: cubes*.
  - **F05, F07:** "Cauchy–Schwarz" names people through their result. The screen prints the result name only.
  - **F02:** "Today:" frames the video's topic, not a series. Allowed.
  - No recorded line mentions the book, a chapter, a part, another video, or a numbered result.
- **Build notes (Manim storyboard, 2026-12-10).** What the screen does differently from the slide notes above:
  - **The crease's proportions:** its height is squashed against its width (as on 3-D axes 7 wide and 2 tall) so the walkers and level spokes read. S0.2 and S11.1 draw it through an orthographic copy of the same camera (`view()` in `kit.py`) with the same proportions.
  - **F27 (zoom):** at each halving the two cut lines draw first, the quarter lights, and then the camera moves; the zoom never runs under a `Create`, so the held stroke widths never jump. The tags `|f(X_k)| > k`, *infinitely many X_k* and *in ℝⁿ: cubes* fade on the first "Halve", before the camera moves. The points X_k, Y and its tag are held at screen size by updaters, the grid, set, squares and cuts by `hold_stroke`, and the chrome rides the frame on top (z-index 50). Y is the centre of the fourth square; the dashed path joins one point from each of the five squares. In s5 the points Z_k creep to a second point of the set (*illustration*), which lights `f = M` ✓; the nested squares round Y flash and dim for "the same way". A small *illustration* note sits under the grid until the first halving.
  - **F31:** "extrudes up to height 4" is a stretch from a flattened copy of the half ring (`ReplacementTransform`), not `GrowFromEdge`, which would also scale the ring sideways. The captions sit bottom-right, clear of the z axis.
  - **F33 and F34** are drawn on a flat scene through `view()`, a fixed orthographic copy of the ThreeDScene camera, not in a `ThreeDScene`: the countdown ring is an `always_redraw` overlay, and a flat scene keeps it (and the recap labels) out of the 3-D projection. Nothing on screen differs from a fixed camera. In F33 the generator's θ-swing is an `UpdateFromAlphaFunc` (the faded generators relight as it passes); the 45° arcs at other points flash with `ShowPassingFlash`.
  - **F29:** on "Far" the ball moves out along the axis in three steps, the red rise across one ball-width growing at each; it is not a continuous slide.
  - **F30:** each strip is a `Transform` into its thin wedge of the sector with a `path_arc`, not a rotation followed by a move.
  - **F26:** the graph of 1/x stops at x = 0.2 and an amber arrow carries it off the top of its frame.
  - **F28:** the dot returns from the t-axis to the curve with `ReplacementTransform` of a copy along an arc (the same move as `TransformFromCopy`, but it leaves the new dot in the scene).
  - **F25:** the footprints are the points (1/2, 1/2), (3/4, 3/4), (7/8, 7/8), (15/16, 15/16), and in the closed square a fifth lands on the corner.
  - **Prose inside formulas** (F06, F12, F15, F19, F24) is set in Figtree beside the maths, not with `\text{}`.
  - **Review fixes:** F05's four drawers (and the toolbox round them) are wider, their labels a size smaller, and a drawer pulls out 0.3 rather than 0.45, so *Cauchy–Schwarz* has padding on both sides and the pulled drawer stays clear of the formula card. F26's *closed* ✓ / *not bounded* tags sit further left, inside the z = x panel.

## Appendix E: Coverage

| Frame | Slide | Old beat | Source section | Book pp. | PDF pp. |
|---|---|---|---|---|---|
| F01 | S0.1 Walk in from three directions | S0.1 | §2.1 (the level-set example) | 67–68 | 76–77 |
| F02 | S0.2 What goes at the centre? | S0.2 | §2.1, §2.2 (our framing) | 67–68, 78 | 76–77, 87 |
| F03 | S1.1 A machine with more slots | S1.1 | §2.1 | 63–64, 66 | 72–73, 75 |
| F04 | S1.2 One machine is m machines | S1.2 | §2.1 | 63–64, 73 | 72–73, 82 |
| F05 | S2.1 Four facts about vectors | S2.1 | §1.2, §1.5 (recap) | 9–11, 26–27 | 18–20, 35–36 |
| F06 | S2.2 Linear means matrix | S2.2 | §2.1 | 64–65 | 73–74 |
| F07 | S2.3 How far can a matrix stretch? | S2.3 | §2.1 | 65–66 | 74–75 |
| F08 | S2.4 Your turn: check the bound | S2.4 | §2.1 problems | 75 | 84 |
| F09 | S3.1 The graph: a surface over the floor | S3.1 | §2.1 | 66–67 | 75–76 |
| F10 | S3.2 Level sets build the surface | S3.2 | §2.1 | 66–68 | 75–77 |
| F11 | S3.3 The crease, from above | S3.3 | §2.1 | 67–68 | 76–77 |
| F12 | S3.4 Up one dimension | S3.4 | §2.1 | 68–69 | 77–78 |
| F13 | S4.1 One in, many out: curves | S4.1 | §2.1 | 69–70 | 78–79 |
| F14 | S4.2 Arrow fields: a field that swirls | S4.2 | §2.1 | 70 | 79 |
| F15 | S4.3 Out, in, and the same everywhere | S4.2 | §2.1 | 70–72 | 79–81 |
| F16 | S5.1 Close in, close out: the tolerance game | S5.1 | §2.2 | 78–79 | 87–88 |
| F17 | S5.2 Linear functions always win | S5.2 | §2.2 | 79 | 88 |
| F18 | S5.3 Sequences follow along | S5.3 | §2.2 | 79–80 | 88–89 |
| F19 | S5.4 One component at a time | S5.4 | §2.2 | 80 | 89 |
| F20 | S6.1 Sums, products, quotients, composites | S6.1 | §2.2 | 81–83 | 90–92 |
| F21 | S6.2 No value fits at the centre | S6.2 | §2.1–2.2 (our argument) | 67–68, 81–82 | 76–77, 90–91 |
| F22 | S7.1 Curves and connected sets | S7.1 | §2.2 | 83–84 | 92–93 |
| F23 | S7.2 Room to move: interior points | S7.2 | §2.2 | 84–86 | 93–95 |
| F24 | S7.3 Open, boundary, closed | S7.3 | §2.2 | 86–87 | 95–96 |
| F25 | S7.4 Bounded, and keeping limits | S7.4 | §2.2 | 87–88 | 96–97 |
| F26 | S8.1 The Extreme Value Theorem | S8.1 | §2.2, problems | 89, 92 | 98, 101 |
| F27 | S8.2 Why it's true: halving cubes | S8.2 | §2.2 | 89–90 | 98–99 |
| F28 | S8.3 Bonus: the Intermediate Value Theorem | S8.3 | §2.2 problems | 91 | 100 |
| F29 | S9.1 One δ for everywhere | S9.1 | §2.2, problems | 90, 93 | 99, 102 |
| F30 | S10.1 Polar: rectangles become sectors | S10.1 | §2.3 | 94–95 | 103–104 |
| F31 | S10.2 Cylindrical: a box becomes a ring | S10.2 | §2.3 | 95–96 | 104–105 |
| F32 | S10.3 Spherical coordinates | S10.3 | §2.3 | 96–97 | 105–106 |
| F33 | S10.4 Your turn: the cone | S10.3 | §2.3 | 97–98 | 106–107 |
| F34 | S11.1 What a function of several variables is | S11.1 | (summary) | — | — |
| F35 | S11.2 Close | S11.1 | (title) | — | — |

Not covered, as in the old deck: the problem sets beyond the three pause beats and the counterexamples above, the proofs of the closure and complement results, the proof outline for uniform continuity, and the problems' sketch of the Fundamental Theorem of Algebra.

## Appendix F: Device ledger

One line per slide: its main device, and its showpiece if any. The recurring elements (chrome, countdown ring, the Machine, the crease, the tolerance pair) are not counted as devices; named callbacks are marked.

| Slide | Main device | Showpiece |
|---|---|---|
| S0-1 | three walkers on the surface, each on a level path, a readout counting 1, −1, 0 | — |
| S0-2 | candidate values dropped into the hole and thrown back; the fan of approach (first use) | — |
| S1-1 | the Machine's debut, fed from a blue domain into an amber range; quadrants greyed by the setting | — |
| S1-2 | the Machine splits along its seams; chained machines (both first use) | — |
| S2-1 | a four-drawer toolbox, each fact out with a one-glance picture | — |
| S2-2 | coefficients lifted out of the formula into rows, rows stacked into a matrix | — |
| S2-3 | entries squared in place; each row gets a Cauchy–Schwarz ceiling, then bars under ceilings | — |
| S2-4 | a highlighter sweeping row by row down X; a ruler where 11.18 and 12.25 land close; countdown ring (recurring) | — |
| S3-1 | a pin-art bed: pins rise and their heads become the surface | — |
| S3-2 | the hiking map tipping up into the hill: rings rise to their heights, the bowl fills in | `move_camera` + `Surface` |
| S3-3 | one line through the hole, read off at its slope and mirrored; countdown ring (recurring) | — |
| S3-4 | a fourth cell with nowhere to go; shells that shrink as c grows | — |
| S4-1 | a point riding the helix and its shadow riding the floor, both leaving trails | `TracedPath` |
| S4-2 | outputs uprooted from a table and replanted at their inputs; a leaf riding the swirl | — |
| S4-3 | three fields as three temperaments: urchin, drain, rain | — |
| S5-1 | the tolerance game: ε shrinks, δ answers, every image stays in the band | `ValueTracker` + `always_redraw` |
| S5-2 | ‖C‖ cancelling against ε/‖C‖; the one-size δ copied to four points (first use) | — |
| S5-3 | two spirals linked point by point through the Machine | — |
| S5-4 | the Machine's seams (callback to S1-2); a box of side 2ε inside a ball of radius √m ε | — |
| S6-1 | a rectangle fg whose growth is two thin strips; chained machines (callback to S1-2) | — |
| S6-2 | an ε-window hunting along a number line for a spot covering both 1 and −1 | — |
| S7-1 | a walker who must stay on land; the bridged lobes (first use) | — |
| S7-2 | a point hopping halfway to the edge, its ball halving with it | — |
| S7-3 | a cookie cutter: the square cut out of a sheet, the piece and the hole sharing one edge | boolean `Difference` |
| S7-4 | footprints marching to a corner that may or may not be there | — |
| S8-1 | each failure knocks one word off the theorem's card | — |
| S8-2 | the camera diving by halves into nested squares that trap Y | `MovingCameraScene` zoom |
| S8-3 | the curve unrolled into a graph; the bridged lobes (callback to S7-1) | — |
| S9-1 | a δ ball of fixed size skating across the set and out along a steepening parabola (the one-size δ, now moving) | — |
| S10-1 | a rectangle dealt out as spokes, each strip turned to its own angle | — |
| S10-2 | a polar floor plan extruded up the z axis, then its other half | — |
| S10-3 | a crane placing a point: extend the boom, lower it, swing it (θ-swing, first use) | — |
| S10-4 | a slicing plane, then one generator swung round to rebuild the cone (θ-swing, callback to S10-3); countdown ring (recurring) | — |
| S11-1 | the crease as a recap board, each idea drawn onto it; the one-size δ (callback) | — |
| S11-2 | the title, and the fan of approach closing on a point (callback to S0-2) | — |
