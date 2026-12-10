# Pause and Map: Tolerance and Precision
### Ten worked problems on continuity: tolerances, precisions, and the sets they live on
*A remake outline for the second part of a worked-problems series on Peter D. Lax & Maria Shea Terrell, Multivariable Calculus with Applications (Springer UTM, 2017; `material/Mult-calc-w-apps.pdf`), Chapter 2, "Functions", §2.2 "Continuity": the odd problems 2.25–2.43 (2.25, 2.27, 2.29, 2.31, 2.33, 2.35, 2.37, 2.39, 2.41, 2.43), regrouped under three toolkit cards. Problems on book pp. 90–93, PDF pp. 99–102; the toolkit facts from book pp. 78–91, PDF pp. 87–100 (PDF page = book page + 9). The worked answers are the machine-checked ones of the series outline (`products/pause-and-map/OUTLINE.md`, checked by `tools/ch2calc_check.py`); every number on screen is re-checked in Appendix A.*

A rendered video (Manim Community Edition 0.22.1, 1920×1080, 30 fps) of 28 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 28 files `F01.mp3` … `F28.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** The screen never says "the book", "the chapter", "section", "figure", "Part 2", "next video", or a Theorem, Example or Problem number from the source. Problems are numbered within this video only (*Problem 3 of 10*), as the recorded voice numbers them. Named results are named: the Intermediate Value Theorem, the Extreme Value Theorem, Cauchy–Schwarz, the triangle inequality and its reverse.
- **No people** beyond what the recorded voice already names. The voice names Cauchy and Schwarz only through their inequality; the screen prints the inequality's name only: no portraits, no dates, no citations.
- **Every number is exact** and checked by hand or by a short Python computation (Appendix A). Numbers rounded for display carry ≈. Pictures that are not in the source carry a small *for example* or *illustration* label.
- **The voiceover is fixed.** Same 28 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (*s2 (7.20 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "half" (8.24 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after the audio, then the next scene; no end holds).
- **Ten pause beats,** one per problem, in the question slides S2.1, S3.1, S4.1, S6.1, S7.1, S8.1, S9.1, S11.1, S12.1 and S13.1, found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring top-right, with a tick each second and a chime when it empties. During the gap the question stays still on screen and only the ring moves; nothing else sits in the top-right corner while it is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-2 · …*). The rules for those animations:
  - Each one **solves the problem visibly**: the method made visible, not a slideshow of equations. A slope bound drawn as a bow tie that turns an ε band into a δ interval; a move split into two legs, each priced by its own slope; xy − ab as the L-shaped area between two rectangles; a camera that looks straight down a cylinder because z is free; a zoom of ten thousand into a corner that turns out to have room in it. None is decoration.
  - At most one moving idea at a time, and it moves only while the narration is on it. Nothing moves while nothing is said.
  - **Plain diagram motion is the main language.** Where a slide uses a metaphor, it comes from **machining and measuring**: a tolerance band, a bow-tie gauge, a price tag on each leg of a move, a sealed part wired into a circuit, a window of fixed size slid along a part.
  - **No device is used twice** in this video, except the five recurring elements below and the callbacks named as callbacks: the bow tie (born in S2.1, recalled in S2.2), the sealed f box (born in S4.1, recalled in S4.2), the even stripes of C · X (born in S12.2, recalled in S12.3), and the laid-along triangle of the reverse triangle inequality (born in S10.1, recalled in S13.2). With ten problems, **no two problems share a main device** (Appendix F).
  - **Nothing repeats an earlier video's signature device** (`REMOTION_GUIDE.md` §11 and the calculus ledger): no conveyor, no glow on outliers, no line-to-curve morph, no staircase, no stamp, no fold of the plane onto a line, no race of pulses, no cookie cutter. "Stamp green / red" is never a slide's main idea: verdicts are small ✓ and ✗ marks in the answer boxes.
- **Showpiece moves:** exactly five, each used once, for one meaning, on the slide where it means most:
  - **`ApplyPointwiseFunction`** (S3-2): a gridded η disk around A is pushed through F, point by point, and lands inside the δ disk around F(A); g then crushes it onto a segment inside the ε band. Composites are continuous because precisions chain.
  - **`ThreeDScene.move_camera`** (S6-2): the camera swings from an oblique view to straight down the z axis. The open cylinder becomes the open unit disk, and the ball of radius 1 − r₀ a circle touching the wall from inside: z is free, so openness is a question in the floor.
  - **`MovingCameraScene` zoom ×10⁴** (S7-2): the camera dives into the corner of the triangle where (0.0001, 0.9998) looked like a vertex. The gap opens, the three distances are measured, and a ball of radius 0.00007 fits.
  - **`ApplyMatrix`** on the unit circle and a grid patch (S11-2): `[−1 5; 5 −1]` swells the circle into an ellipse with half-axes 6 and 4, inside the teal circle of radius √52. How much a matrix can stretch, bounded once and for all.
  - **A `ValueTracker` driving an `always_redraw` family** (S12-3): the base point (t, t) slides out along the diagonal between the hyperbolas xy = t² ± ε, and the largest δ disk that fits shrinks from ≈ 0.32 to ≈ 0.12. The δ for X · Y depends on the point.

  Everything else is plain Manim motion: `Create`, `Write`, `FadeIn`/`FadeOut`, `.animate`, `GrowArrow`, `GrowFromCenter`, `GrowFromEdge`, `Rotate`, `MoveAlongPath`, `ReplacementTransform`, `TransformFromCopy`, `LaggedStart`, `Indicate`, `Circumscribe`, and the rate functions. The 3-D slides S6-1 and S8-2 use a fixed camera; only S6-2 moves it. Only S7-2 moves a 2-D camera. No other slide drives a figure from a tracker (a value or label that follows a moving dot uses a plain position updater), no other slide pushes a shape through a function, and no other slide applies a matrix to a shape (S11-2's points X and Y are moved to precomputed images). Showpiece parameters are unchecked at full size (Appendix C).
- **Labels:** anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A lists them.
- **Maths on screen:** 1/2 or `\tfrac12`, never ½; ⇒, never ⟹; real subscripts and superscripts (`f_1`, `x_2`, `x^2` in `MathTex`); norms as `\|X\|`, set by LaTeX, never a mono ‖ glyph; ε as `\varepsilon`.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 10:23.6 of recorded speech (623.6 s over 28 frames), about **10:40** with ~0.6 s per scene for tails and gaps. 15 sections (an intro, three toolkit cards, ten problems, an outro), 28 slides. |
| **Assumed audience** | Viewers who have just met continuity for functions of several variables: ε–δ continuity, open, closed and bounded sets, the Extreme and Intermediate Value Theorems, uniform continuity. The toolkit cards recap them but do not teach them from scratch. |
| **Thesis** | Continuity is a promise about tolerances: for every tolerance ε on the output there is a precision δ on the input. The ten problems find δ with real numbers (a slope bound gives δ = ε/slope, and slopes add), build continuity out of continuous pieces (composites carry sums and products), check sets by finding room for a ball, use the two big theorems for what they guarantee and no more, and end on uniform continuity: one δ that works at every point, which a bounded stretch provides and a growing one does not. |
| **One-line answer** | Bound how fast the function can change, `‖F(X) − F(Y)‖ ≤ K‖X − Y‖`, and `δ = ε/K` works everywhere. |

**Terminology (all already in the recorded voiceover; each gets a plain-English caption the first time):**
- **Tolerance** ε (on the output) and **precision** δ (on the input); a second precision η in the composite.
- **Continuous at X:** `‖Y − X‖ < δ ⇒ ‖F(Y) − F(X)‖ < ε`. **Components** f₁, …, fₘ of a vector function. **Composite** g ∘ F, read "g of F".
- **Open:** every point has a small ball around it inside the set. **Boundary point**, **closed**, **bounded**, **interior point**. **Connected** (any two points joined by a curve in the set).
- **Extreme Value Theorem**, **Intermediate Value Theorem**.
- **Uniformly continuous:** one δ for each ε, good at every point. **Matrix norm** `‖C‖`. **Cauchy–Schwarz**, **reverse triangle inequality**.

### Notation on screen
- Points and vectors are capital letters (X, Y, A, U, V, C), numbers lower case. Components are real subscripts (`f_1`, `x_2`, `c_{ij}`), never `x2` and never a printed underscore.
- **Formulas:** `\|Y - X\| < \delta \Rightarrow \|F(Y) - F(X)\| < \varepsilon`; `|x - a| \le \|(x, y) - (a, b)\|`; `|\cos cx - \cos ca| \le c\,|x - a|`; `|xy - ab| \le |x|\,|y - b| + |b|\,|x - a|`; `\|F(X) - F(Y)\| \le K\,\|X - Y\| \Rightarrow \delta = \varepsilon/K`; `\|C\| = \sqrt{\sum c_{ij}^2}`, `\|CX\| \le \|C\|\,\|X\|`; `|A\cdot B| \le \|A\|\,\|B\|`; `\big|\,\|X\| - \|Y\|\,\big| \le \|X - Y\|`.
- **Never more than ~6 lines of working** on screen at once; a step's reason sits in small dim text to its right.
- **Above three dimensions, show the list of numbers and the algebra, never a fake picture.** ℝⁿ problems are drawn in ℝ² (or ℝ for n = 1) with a *for example: n = 2* label.

### Visual language
- **Ground and type:** near-black ground `#16181d`, warm ink `#ebe7e0`, dim ink `#8b919c`, hairline `#343a46`, grid lines `#262b34`, axes `#4a505c`. Prose in **Figtree**; numbers in readouts and the coordinates typed in S7.1 in **JetBrains Mono**; maths in **`MathTex`** (LaTeX, TinyTeX), with `Typst`/`MathTypst` kept as a fallback. Noto Sans covers any symbol Figtree lacks (ℝ, ⇒, ≤ in captions).
- **Colour code, kept from the series** (*Close Enough*'s code), as Manim colours:
  - **paper `#c9ced6`:** plain numbers, coordinates, axes; **slate `#9aa3b5`:** cards, grids, unlit chips;
  - **blue `#6aa9ff`:** inputs: points of the domain, the domain itself, the δ ball and the η ball;
  - **amber `#ffbf5e`:** outputs: values, graphs, the ε band, level values and parameters; also the countdown ring and a toolkit row in use;
  - **lilac `#b39dff`:** functions as boxes and arrows, matrices, maps;
  - **teal `#5fd3e0`:** measurement: norms, distances, radii;
  - **red `#ff6b6b`:** failure: an excluded region, an escape from a band, a counterexample;
  - **green `#5fd99a`:** the answer box, ✓, the takeaway banner's rule.
- **Motion:** one step of working per beat; each line appears when the voice reaches it; formulas change in place, never cut.

### Recurring elements
1. **The chrome:** a section pill top-left (*Problem 3 of 10 · Built from continuous pieces*, *Toolkit: continuity*, *Intro*) on an opaque slate backing, and a segmented progress bar along the bottom, 28 segments in 15 groups, the current one lit. Both static within a scene.
2. **The countdown ring:** amber, 4 s, top-right, a tick per second and a chime when it empties. It fades in on the "Your turn." / "Try it." cue of each question slide and empties over the recorded gap. A scaled-down copy runs one quick count inside the *4 s* chip of the intro strip (S0.1).
3. **The toolkit card and its dock:** a slate card titled by topic builds row by row (S1.1, S5.1, S10.1), then shrinks into the **dock**, a column of short chips at the bottom-right above the progress bar (never the top-right, which belongs to the ring). It stays for its group; when a step uses a row, that chip glows amber for the step.
4. **The frame template:** the **question card** slides in on a question slide; on the first work slide it shrinks to a **strip** along the top (under the pill), the working builds below it, the result lands in a **green answer box** (lettered (a), (b), … for parts), and the takeaway sets in a **banner** along the bottom, left of the dock, read by the voice.
5. **The δ ball and the ε band:** a blue disk (or interval) around an input and an amber band around an output, always in those colours, always labelled δ (or η) and ε. Its debut is S1.1's first row; after that it is the vocabulary each slide's own device is written in, never a device by itself.

### The ten problems (numbered as shown; answers checked, Appendix A)
| # | Source | Card | Short title | Answer on screen |
|---|---|---|---|---|
| 1 | 2.27 | Continuity | Fill in the tolerances | (a) ε/2 (b) 3δ (c) m = ε/5 |
| 2 | 2.25 | Continuity | Sums and products by composition | (a) η chains (b) δ = ε/2 (c) g = x + y (d) g = xy |
| 3 | 2.31 | Continuity | Built from continuous pieces | sums and products; f ∘ H; f ∘ K |
| 4 | 2.35 | Sets and extremes | An open cylinder | ball of radius 1 − r₀: open |
| 5 | 2.37 | Sets and extremes | Inside the triangle, barely | three edges; ball of radius 0.00007: interior |
| 6 | 2.33 | Sets and extremes | The highest point of a tilted disk | max √2 at (0, √2) |
| 7 | 2.29 | Sets and extremes | True or false on the disk | (a) ✓ (b) ✓ (c) not necessarily (d) ✓ |
| 8 | 2.39 | Uniform continuity | One δ for every point | c = d = √52; yes, δ = ε/√52 |
| 9 | 2.41 | Uniform continuity | Dot products are continuous | (a) δ = ε/‖C‖ (b) continuous; δ depends on the point |
| 10 | 2.43 | Uniform continuity | 1/‖X‖ away from the origin | δ = 4ε |

### Pause beats (4 s countdown ring each; answers as in the series outline)
1. **S2.1, Fill in the tolerances.** The slope of cos(cx) stays between −c and c. (a) `|x − a| < (?)` ⇒ `|cos 2x − cos 2a| < ε`; (b) `|y − b| < δ` ⇒ `|cos 3y − cos 3b| < (?)`; (c) `‖(x, y) − (a, b)‖ < (?)` ⇒ `|cos 2x cos 3y − cos 2a cos 3b| < ε`. *(Slope at most c ⇒ `|cos(cx) − cos(ca)| ≤ c|x − a|`. (a) **ε/2**. (b) **3δ**. (c) Add and subtract cos 2a cos 3y; cosines are at most 1 and each coordinate moves less than m, so the total is under 2m + 3m = 5m: **m = ε/5**.)*
2. **S3.1, Sums and products by composition.** F = (f₁, f₂) continuous from ℝⁿ to ℝ², g continuous from ℝ² to ℝ. (a) g ∘ F is continuous. (b) x + y is continuous. (c) f₁ + f₂. (d) f₁f₂ with a suitable g. *((a) g's ε needs δ at F(A); F's δ needs η at A; η works for g ∘ F. (b) `|(x + y) − (a + b)| ≤ 2‖(x, y) − (a, b)‖`: **δ = ε/2**. (c) g(x, y) = x + y. (d) **g(x, y) = xy**: `|xy − ab| ≤ |x||y − b| + |b||x − a| ≤ (|a| + δ)δ + |b|δ` → 0.)*
3. **S4.1, Built from continuous pieces.** f continuous on ℝ³: (a) `10 + x f(x, y, z)` on ℝ³, (b) `f(x, x, y)` on ℝ², (c) `f(x₁x₂, x₂x₃, x₃x₄)` on ℝ⁴. *((a) **sums and products**. (b) f ∘ H, H(x, y) = (x, x, y) linear: **a composite**. (c) f ∘ K, K's components polynomials: **a composite**.)*
4. **S6.1, An open cylinder.** x² + y² < 1 in ℝ³ is open. *(A point at distance r₀ < 1 from the z axis: the ball of radius 1 − r₀ stays at distance < r₀ + (1 − r₀) = 1. **Open.**)*
5. **S7.1, Inside the triangle, barely.** T: x ≥ 0, y ≥ 0, x + y ≤ 1. (a) Its boundary. (b) (0.0001, 0.9998) is interior. *((a) **the three edges**. (b) Distances 0.0001, 0.9998 and 0.0001/√2 ≈ 0.0000707; a ball of radius **0.00007** crosses no edge: **interior**.)*
6. **S8.1, The highest point of a tilted disk.** Graph of f(x₁, x₂) = x₂ on x₁² + x₂² ≤ 2; its maximum. *(A tilted piece of the plane z = x₂; highest at the top of the boundary circle: **max √2 at (0, √2)**; min −√2 at (0, −√2).)*
7. **S9.1, True or false on the disk.** f continuous on x² + y² ≤ 1, max 10, f(1, 0) = 10, f(0, 1/4) = −10. *((a) **True** (Intermediate Value, along the segment). (b) **True** (Extreme Value). (c) **Not necessarily**: `f = 10 − (320/17)((x − 1)² + y²)` fits and is ≈ −65.3 at (−1, 0). (d) **True**: continuity at (0, 1/4) with tolerance 0.02.)*
8. **S11.1, One δ for every point.** F(X) = [−1 5; 5 −1]X. (a) c with ‖F(X)‖ ≤ c‖X‖. (b) d with ‖F(X) − F(Y)‖ ≤ d‖X − Y‖. (c) Uniformly continuous? *((a) ‖C‖ = √(1 + 25 + 25 + 1) = **√52** ≈ 7.2; the best c is 6. (b) F(X) − F(Y) = F(X − Y): **d = √52**. (c) **Yes**, δ = ε/√52.)*
9. **S12.1, Dot products are continuous.** By Cauchy–Schwarz: (a) C · X uniformly continuous on ℝⁿ; (b) X · Y continuous on ℝ²ⁿ. *((a) `|C · X − C · Y| ≤ ‖C‖‖X − Y‖`: **δ = ε/‖C‖** everywhere. (b) `X · Y − U · V = X · (Y − V) + (X − U) · V`, at most `(‖U‖ + δ)δ + δ‖V‖` → 0: **continuous**, with a δ that depends on the point.)*
10. **S13.1, 1/‖X‖ away from the origin.** f(X) = 1/‖X‖ on ‖X‖ ≥ 2, with `1/‖X‖ − 1/‖Y‖ = (‖Y‖ − ‖X‖)/(‖X‖‖Y‖)`. *(The bottom is at least 4; the top is at most ‖X − Y‖ (reverse triangle): `|f(X) − f(Y)| ≤ ‖X − Y‖/4`, **δ = 4ε**.)*

---

## S0. Intro (~0.3 min)

**S0.1: How this works**
- *Pause and Map: Tolerance and Precision.* Ten problems on continuity: tolerances, precisions, and the sets they live on.
- The rhythm, shown once: **Question → 4 s → Answer → In plain words**. The four seconds are the cue to pause the video and work it out.

*Voiceover (recorded, F01, 15.5 s; cues s1 6.16 · s2 10.80):*
> [warm] Ten problems on continuity: tolerances, precisions, and the sets they live on. {s1} [clear, steady voice] For each one, I'll read the question, then give you four seconds of quiet. {s2} That's your cue to pause the video and work it out. Then we'll go through it together.

*Animation, slide S0-1 · How this works*
- **The device: each word of the subtitle gets its own picture.** On "Ten" (0.08 s) the title *Pause and Map* writes (Figtree, ink), the subtitle *Tolerance and Precision* under it. On "tolerances," (2.48 s) an amber band (two hairlines with a 15 % fill) draws round the word *Tolerance*, left to right. On "precisions," (3.48 s) a blue disk grows behind the word *Precision* (`GrowFromCenter`). On "sets" (4.64 s) a dashed slate outline of a rounded region draws round both words, the ground they stand on.
- s1 (6.16 s): the title group rises to the upper third (`.animate.shift`). The strip builds as four chips joined by arrows: on "read" (7.36 s) *Question*; on "four" (9.00 s) *4 s*, with a small ring inside the chip (recurring element 2, scaled down).
- On "quiet." (9.84 s) that small ring runs one quick count, 4-3-2-1, over 0.9 s, a soft tick on each number (the ring's demo; it is never this fast again).
- s2 (10.80 s): on "pause" (11.68 s) a pause glyph (two bars) sets on the *4 s* chip. On "work" (12.80 s) the third chip, *Answer*; on "together." (14.96 s) the fourth, *In plain words*, and the arrows between the chips draw (`LaggedStart(Create)`).

---

## S1. Toolkit: continuity (~0.5 min) *[§2.2]*

**S1.1: Toolkit: continuity**
- **Continuous at X:** for every tolerance ε > 0 there is a precision δ > 0 with `‖Y − X‖ < δ ⇒ ‖F(Y) − F(X)‖ < ε`.
- **One component at a time:** F = (f₁, …, fₘ) is continuous exactly when every fⱼ is.
- **Building blocks:** the usual functions are continuous, and so are sums, products, quotients (where the bottom isn't 0) and composites of them.
- **Each coordinate moves at most the distance:** `|x − a| ≤ ‖(x, y) − (a, b)‖`.

*Voiceover (recorded, F02, 28.8 s; cues s1 1.76 · s2 12.08 · s3 16.88 · s4 23.36 · s5 27.20):*
> First toolkit. {s1} F is continuous at X if, for every tolerance epsilon on the output, there's a precision delta on the input that keeps the output within epsilon. {s2} A vector function is continuous exactly when each of its components is. {s3} The usual functions are continuous, and so are sums, products, quotients and composites of them. {s4} And each coordinate changes by at most the distance moved. {s5} We'll keep these in the corner.

*Animation, slide S1-1 · Toolkit: continuity*
- On "toolkit." (0.32 s) the empty card *Continuity* drops in at the left (`FadeIn(shift=DOWN)`); a small pocket picture beside it changes with each row.
- **The device: each row brings its own pocket picture; the first is the debut of the δ ball and ε band (recurring element 5).** s1 (1.76 s): on "continuous" (2.24 s) row 1 writes. The pocket: an amber graph over an input axis (*illustration*). On "tolerance" (4.72 s) an amber band of half-height ε opens around f(X) on the output axis (its two edges spread from one line). On "precision" (7.28 s) the graph's two exits from the band are marked, and dashed drops fall from them to the input axis; on "delta" (7.84 s) a blue interval of half-width δ, set by the nearer drop, sits around X. On "keeps" (9.48 s) the piece of graph above the blue interval brightens: it never leaves the band.
- s2 (12.08 s): on "vector" (12.32 s) row 2. The pocket becomes an output plane with F(X), its amber ε disk, and its two shadows on the axes; on "each" (14.88 s) each shadow gets its own amber interval, and on "components" (15.36 s) the two shadow points light in turn.
- s3 (16.88 s): on "usual" (17.04 s) row 3, and building-block chips set in the pocket, `x`, `\sin`, `\cos`, `e^x`. Connector chips join them as each is said: `+` on "sums," (19.60 s), `\times` on "products," (20.16 s), `\div` on "quotients" (20.88 s) with a dim *bottom ≠ 0*, `\circ` on "composites" (21.68 s); on "them." (22.48 s) the chips snap into one expression, `e^{\sin x} + x^2`, labelled *for example*.
- s4 (23.36 s): on "coordinate" (23.76 s) row 4. The pocket: a teal arrow from (a, b) to (x, y) and its amber horizontal shadow, length |x − a|. On "distance" (26.00 s) the shadow swings up about its start onto the arrow (`Rotate`) and falls short of its tip. s5 (27.20 s): on "keep" (27.44 s) the pocket clears and the card shrinks into the dock, four chips *ε–δ*, *components*, *building blocks*, *coordinate ≤ distance*, arriving on "corner." (28.16 s).

---

## S2. Problem 1: Fill in the tolerances (~0.9 min) *[2.27]*

**S2.1: Q: fill in the tolerances**
- The slope of `cos(cx)` stays between −c and c. Fill in the missing numbers:
  - (a) if `|x − a| < (?)` then `|cos 2x − cos 2a| < ε`;
  - (b) if `|y − b| < δ` then `|cos 3y − cos 3b| < (?)`;
  - (c) if `‖(x, y) − (a, b)‖ < (?)` then `|cos 2x cos 3y − cos 2a cos 3b| < ε`.

*Voiceover (recorded, F03, 14.6 s; cues s1 8.88; gap 4.0 s at 10.61):*
> Problem one. The slope of cos of c x is never steeper than c. Use that to fill in the three missing numbers. {s1} Pause the video and try it. `<gap 4>`

*Animation, slide S2-1 · Q: fill in the tolerances*
- On "Problem" (0.00 s) the question card slides in at the left (recurring element 4), its three statements each with an empty amber slot `(?)`.
- **The device: the slope fact as a bow tie the graph never leaves.** On "slope" (1.52 s) axes and the graph of cos 2x (amber, `Create`) draw at the right, labelled *c = 2*. On "never" (3.84 s) two lines through the point (a, cos 2a) open from flat to slopes +2 and −2 (`Rotate`), and the wedges between them fill pale amber: a bow tie. On "than" (4.64 s) the bow tie slides along the curve to two more points (`.animate.move_to` on the curve), and at each the whole graph stays inside it.
- On "missing" (7.52 s) the three `(?)` slots pulse once in turn (`LaggedStart(Indicate)`).
- s1 (8.88 s): on "Pause" (8.88 s) the ring fades in top-right. **Pause:** from 10.61 s the ring empties over 4.0 s, a tick each second and a chime at the end. Nothing else moves.

**S2.2: W: (a) and (b), a slope bound**
- Slope at most c in size ⇒ `|cos(cx) − cos(ca)| ≤ c|x − a|`.
- (a) `2|x − a| < ε` when **|x − a| < ε/2**.
- (b) `|cos 3y − cos 3b| ≤ 3|y − b| < ` **3δ**.

*Voiceover (recorded, F04, 13.4 s; cues s1 0.00 · s2 7.20 · s3 10.32):*
> {s1} A slope of at most c means the change in cos c x is at most c times the change in x. {s2} So for a, half of epsilon is enough. {s3} For b, the change is less than three delta.

*Animation, slide S2-2 · W: (a) and (b), a slope bound*
- s1 (0.00 s): the question card shrinks to the strip along the top (0.5 s). The bow tie from S2.1 (callback) stands on the graph of cos 2x at the right. On "means" (1.92 s) `|\cos cx - \cos ca| \le c\,|x - a|` writes at the left; on "change" (2.40 s) its left side lights amber, and on "change" (5.84 s) the `|x - a|` lights blue.
- **The device: the bow tie as a gauge that converts a band into an interval, and back.** s2 (7.20 s): on "a," (7.60 s) an amber ε band sets around cos 2a on the output axis. On "half" (8.24 s) the band's edges run across to the bow tie's lines; from the four crossings dashed drops fall to the input axis and mark a blue interval of half-width ε/2 (the lines have slope ±2, so they cross the band at a ± ε/2). On "enough." (9.36 s) `(a)\ |x - a| < \varepsilon/2` lands in a green box.
- s3 (10.32 s): on "b," (10.56 s) the graph relabels to cos 3y and the bow tie's lines turn steeper, to slopes ±3 (`Rotate`, 0.5 s). On "change" (11.52 s) a blue interval of half-width δ sets on the input axis; verticals rise from its ends to the bow tie's lines and run across to the output axis, marking an amber band of half-height 3δ.
- On "three" (12.48 s) `(b)\ 3\delta` lands in a green box.

**S2.3: W: (c), add the precisions**
- Add and subtract `cos 2a cos 3y`: `|cos 2x − cos 2a||cos 3y| + |cos 2a||cos 3y − cos 3b|`.
- The cosine factors are at most 1 in size. Each coordinate moves less than m, so the total is `< 2m + 3m = 5m`.
- (c) **m = ε/5**.
- *Precisions combine: add the slopes, and divide the tolerance by the total.*

*Voiceover (recorded, F05, 28.2 s; cues s1 1.04 · s2 7.60 · s3 11.04 · s4 19.76 · s5 23.12):*
> For c, {s1} add and subtract cos two a times cos three y, and split with the triangle inequality. {s2} The cosine factors are at most one in size. {s3} If the point moves less than m, each coordinate moves less than m, so the total is under two m plus three m: five m. {s4} So take m equal to epsilon over five. {s5} Precisions combine: add up the slopes, and divide the tolerance by the total.

*Animation, slide S2-3 · W: (c), add the precisions*
- On "c," (0.24 s) the strip's (c) lights. At the right a small plane: A = (a, b), X = (x, y) (*for example*) and the blue disk of radius m around A. s1 (1.04 s): on "add" (1.04 s) `\cos 2x\cos 3y - \cos 2a\cos 3b` writes; on "cos" (2.08 s) the pair `- \cos 2a\cos 3y + \cos 2a\cos 3y` slides into its middle (amber, the neighbours parting to make room).
- **The device: the move from A to X taken in two legs through the corner (a, y), each leg priced by its own slope.** On "y," (4.24 s) the corner point (a, y) appears and a dashed L runs from X across to (a, y), then down to A. On "split" (5.12 s) the line regroups as `|\cos 2x - \cos 2a|\,|\cos 3y| + |\cos 2a|\,|\cos 3y - \cos 3b|`: the first bracket takes the colour of the horizontal leg (only x changes), the second that of the vertical leg (only y changes).
- s2 (7.60 s): on "cosine" (7.76 s) the two lone factors |cos 3y| and |cos 2a| dim, each with a small `\le 1` under it; on "one" (9.60 s) they drop out of the bound.
- s3 (11.04 s): on "point" (11.40 s) X slides a short way inside the m disk (`MoveAlongPath`), the L following. On "each" (13.12 s) the dock's chip *coordinate ≤ distance* glows amber, and on "coordinate" (13.36 s) each leg gets a teal `< m`. On "two" (16.88 s) the horizontal leg gets its price tag `2m` (slope 2 × leg); on "three" (17.68 s) the vertical leg `3m`; on "five" (18.64 s) the two tags slide together into `5m`.
- s4 (19.76 s): on "m" (20.24 s) `5m = \varepsilon` writes, and on "five." (22.00 s) `(c)\ m = \varepsilon/5` lands in a green box. s5 (23.12 s): on "Precisions" (23.12 s) the banner sets: *Precisions combine: add the slopes, and divide the tolerance by the total.* On "add" (24.88 s) the 2 and the 3 of the price tags light; on "divide" (26.08 s) the 5 under ε lights.

---

## S3. Problem 2: Sums and products by composition (~1.2 min) *[2.25]*

**S3.1: Q: sums and products by composition**
- F = (f₁, f₂) is continuous from ℝⁿ to ℝ², and g is continuous from ℝ² to ℝ. Prove:
  - (a) g ∘ F is continuous; (b) g(x, y) = x + y is continuous;
  - (c) use (a) and (b) to show f₁ + f₂ is continuous; (d) use (a) and a suitable g to show f₁f₂ is continuous.

*Voiceover (recorded, F06, 22.4 s; cues s1 17.60; gap 4.0 s at 18.36):*
> Problem two. Here's another way to get the sum and product rules. Show that a continuous function of a continuous function is continuous. Show that x plus y is continuous. Then use those to get sums, and pick the right g to get products. {s1} Your turn. `<gap 4>`

*Animation, slide S3-1 · Q: sums and products by composition*
- On "Problem" (0.00 s) the question card slides in with its first line (F and g); its parts write as they are read: (a) on "Show" (4.88 s), (b) on "Show" (9.92 s), (c) on "sums," (14.08 s), (d) on "products." (16.40 s).
- **The device: three spaces in a row, two arrows, and the long way round.** On "another" (1.92 s) three rounded tiles set at the right: ℝⁿ (blue), ℝ² and ℝ (amber). On "function" (6.08 s) a lilac arrow F grows from ℝⁿ to ℝ²; on "function" (7.52 s) a lilac arrow g grows from ℝ² to ℝ. On "continuous." (8.48 s) a long arc `g \circ F` draws over both (`Create` along a `CurvedArrow`), tagged *?*.
- On "plus" (10.72 s) a lilac chip `+` hangs under g's arrow: one choice of g. On "right" (15.36 s) a dashed empty chip `?` hangs beside it: the g still to pick.
- s1 (17.60 s): on "Your" (17.60 s) the ring fades in top-right. **Pause:** from 18.36 s the ring empties over 4.0 s; nothing else moves.

**S3.2: W: (a) and (b), chain the precisions**
- (a) Given ε: g's continuity at F(A) gives δ; F's continuity at A gives η with `‖B − A‖ < η ⇒ ‖F(B) − F(A)‖ < δ ⇒ |g(F(B)) − g(F(A))| < ε`. So η works for g ∘ F.
- (b) `|(x + y) − (a + b)| ≤ |x − a| + |y − b| ≤ 2‖(x, y) − (a, b)‖`: **δ = ε/2**.

*Voiceover (recorded, F07, 21.8 s; cues s1 2.08 · s2 7.28 · s3 11.76 · s4 14.24):*
> For a, chain the precisions. {s1} g's tolerance epsilon needs its input within some delta of F of A. {s2} F's tolerance delta needs its input within some eta of A. {s3} So eta works for the composite. {s4} For b, the change in x plus y is at most twice the distance moved, so delta equals epsilon over two.

*Animation, slide S3-2 · W: (a) and (b), chain the precisions*
- s1's lead-in: on "For" (0.00 s) the card shrinks to the strip. On "chain" (0.32 s) three panels set side by side: the input plane (*ℝⁿ, n = 2 shown*), the plane ℝ², and a number line ℝ, with A, F(A) and g(F(A)) as dots and F and g as lilac arrows between the panels (*illustration*).
- s1 (2.08 s): on "epsilon" (2.96 s) an amber ε band opens around g(F(A)) on the line. On "delta" (5.20 s) a blue δ disk grows around F(A) in the middle panel; on "A." (6.32 s) two thin dashed leaders run from the disk to the band's edges: *g keeps this disk inside the band*.
- s2 (7.28 s): on "delta" (8.08 s) the δ disk's rim turns amber-dashed: it is now F's tolerance. On "eta" (10.32 s) a blue η disk, filled with a fine grid, grows around A in the left panel.
- **`ApplyPointwiseFunction`, the video's only one.** s3 (11.76 s): on "eta" (12.08 s) a copy of the gridded η disk leaves A and, crossing to the middle panel, is pushed through F point by point (0.9 s; `insert_n_curves` so the grid lines bend): it lands as a bent blob inside the δ disk. On "composite." (13.04 s) g pushes the blob onto the number line (0.8 s), where it becomes a short segment inside the ε band, and the long arrow `g \circ F` draws over the panels with a small ✓.
- s4 (14.24 s): the panels dim and slide left. On "b," (14.40 s) `(b)\ |(x + y) - (a + b)| \le |x - a| + |y - b|` writes; on "most" (17.08 s) the dock's chip *coordinate ≤ distance* glows, once for each term; on "twice" (17.28 s) `\le 2\,\|(x, y) - (a, b)\|`. On "epsilon" (20.32 s) `\delta = \varepsilon/2` lands in a green box, ✓ on "two." (21.28 s).

**S3.3: W: (c) and (d), pick g**
- (c) `f₁ + f₂ = g ∘ F` with `g(x, y) = x + y` ✓.
- (d) `f₁f₂ = g ∘ F` with **g(x, y) = xy**, continuous: `|xy − ab| ≤ |x||y − b| + |b||x − a| ≤ (|a| + δ)δ + |b|δ`, which goes to 0 with δ ✓.
- *Once composites are continuous, any continuous two-input operation carries over.*

*Voiceover (recorded, F08, 27.4 s; cues s1 0.00 · s2 5.52 · s3 9.68 · s4 22.32):*
> {s1} Now f one plus f two is just g of F, with g the sum. {s2} For products, take g of x, y equal to x y. {s3} It's continuous: x y minus a b is at most the size of x times the change in y, plus the size of b times the change in x, and both shrink to zero with delta. {s4} Once composites are continuous, any continuous two-input operation carries over.

*Animation, slide S3-3 · W: (c) and (d), pick g*
- s1 (0.00 s): on "plus" (0.96 s) `(c)\ f_1 + f_2 = g \circ F` writes; on "g" (4.00 s) `g(x, y) = x + y`, and on "sum." (4.56 s) a ✓ (*by (a) and (b)*).
- s2 (5.52 s): on "products," (5.76 s) the `+` in g's formula turns 45° about its centre and is a `\times` (`Rotate`). On "y." (8.88 s) `(d)\ f_1 f_2 = g \circ F` with `g(x, y) = xy`.
- **The device: xy − ab as the L-shaped area between two rectangles.** s3 (9.68 s): on "continuous:" (9.84 s) at the right a slate rectangle a by b and, over it, a slightly larger blue outline x by y (*for example: x > a > 0, y > b > 0*). On "minus" (11.68 s) the L-shaped region between them fills amber: *xy − ab*. On "size" (13.84 s) a cut splits the L: the top strip, x wide and y − b high, lights, its sides labelled `x` and `y - b` on "y," (15.68 s); on "size" (16.88 s) the right strip, x − a wide and b high, lights, labelled `x - a` and `b` on "x," (18.80 s). Beside them `|xy - ab| \le |x|\,|y - b| + |b|\,|x - a|` writes term by term with the strips.
- On "shrink" (20.00 s) the blue rectangle shrinks back onto a by b (x → a, y → b) and the L thins to nothing; on "delta." (21.04 s) `\le (|a| + \delta)\,\delta + |b|\,\delta \to 0`, ✓.
- s4 (22.32 s): on "Once" (22.32 s) the banner: *Once composites are continuous, any continuous two-input operation carries over.* On "operation" (26.24 s) the `+` and `\times` chips sit side by side under g's arrow.

---

## S4. Problem 3: Built from continuous pieces (~0.6 min) *[2.31]*

**S4.1: Q: built from continuous pieces**
- f is continuous on ℝ³. Show these are continuous:
  - (a) `10 + x f(x, y, z)` on ℝ³; (b) `f(x, x, y)` on ℝ²; (c) `f(x₁x₂, x₂x₃, x₃x₄)` on ℝ⁴.

*Voiceover (recorded, F09, 13.4 s; cues s1 8.84; gap 4.0 s at 9.40):*
> Problem three. f is any continuous function on R three. Explain why these three new functions are continuous. {s1} Try it. `<gap 4>`

*Animation, slide S4-1 · Q: built from continuous pieces*
- On "Problem" (0.00 s) the question card slides in with (a), (b) and (c).
- **The device: f as a sealed part, and three new parts built round it.** On "f" (1.52 s) a lilac box *f* sets at the right, three input sockets on its left and one output on its right; on "continuous" (2.80 s) a small tag *continuous* hangs on it; on "R" (3.92 s) its sockets are labelled ℝ³.
- On "new" (6.56 s) three copies of the sealed box drop beside the card's lines (a), (b), (c) (`LaggedStart(TransformFromCopy)`), each with its own loose input wires; on "functions" (6.80 s) their input counts light, ℝ³, ℝ², ℝ⁴. On "continuous." (7.80 s) a dim *?* by each.
- s1 (8.84 s): on "Try" (8.84 s) the ring fades in top-right. **Pause:** from 9.40 s the ring empties over 4.0 s; nothing else moves.

**S4.2: W: name the pieces**
- (a) A constant plus the product of x and f: **sums and products** ✓.
- (b) `f ∘ H` with `H(x, y) = (x, x, y)`, linear: **a composite** ✓.
- (c) `f ∘ K` with `K = (x₁x₂, x₂x₃, x₃x₄)`, each component a polynomial: **a composite** ✓.
- *To show continuity, name the pieces and how they're put together.*

*Voiceover (recorded, F10, 24.6 s; cues s1 0.00 · s2 5.92 · s3 12.08 · s4 20.64):*
> {s1} The first is a constant, plus x times f: sums and products. {s2} The second is f after the linear map that sends x, y to x, x, y. {s3} The third is f after a map whose components are products of coordinates, which are polynomials. All three are continuous. {s4} To show continuity, name the pieces and how they're put together.

*Animation, slide S4-2 · W: name the pieces*
- **The device: each function as a wiring diagram round the sealed f box (callback to S4.1), lit green from the inputs forward as each piece is known continuous.** s1 (0.00 s): the card becomes the strip, and three diagram rows set below it. (a): on "constant," (0.88 s) the inputs x, y, z run into f, and a constant node `10` sets above; on "x" (2.24 s) a `\times` node takes x and f's output; on "sums" (4.00 s) a `+` node takes 10 and the product, and the dock's chip *building blocks* glows. On "products." (4.72 s) the wires light green from left to right (`LaggedStart`, 0.8 s) and (a) gets ✓.
- s2 (5.92 s): (b): on "linear" (7.92 s) inputs x and y run into a lilac node H; on "x," (10.48 s) the x wire forks at a dot into two; on "y." (11.20 s) the three wires x, x, y enter f's sockets, and `H(x, y) = (x, x, y)` (*linear*) labels the node. The row lights green, ✓.
- s3 (12.08 s): (c): on "map" (14.04 s) inputs x₁ … x₄; on "products" (15.36 s) three `\times` nodes take (x₁, x₂), (x₂, x₃), (x₃, x₄), the x₂ and x₃ wires forking; on "polynomials." (17.12 s) their outputs enter f's sockets and `K = (x_1x_2,\ x_2x_3,\ x_3x_4)` labels the group. On "All" (18.48 s) the row lights green and (c) gets ✓.
- s4 (20.64 s): on "To" (20.64 s) the banner: *To show continuity, name the pieces and how they're put together.* On "pieces" (22.56 s) every node rings once (`Indicate`), and on "together." (23.92 s) every wire.

---

## S5. Toolkit: sets and extremes (~0.5 min) *[§2.2]*

**S5.1: Toolkit: sets and extremes**
- **Open:** every point of the set has a small ball around it inside the set.
- **Boundary point:** every ball around it has points in the set and points out. **Closed:** contains all its boundary points. **Bounded:** fits inside some ball.
- **Extreme Value Theorem:** a continuous function on a closed, bounded set has a largest and a smallest value there.
- **Intermediate Value Theorem:** on a connected set (any two points joined by a curve in the set), a continuous f takes every value between two of its values.

*Voiceover (recorded, F11, 31.3 s; cues s1 1.76 · s2 7.36 · s3 19.84 · s4 25.76 · s5 30.08):*
> Second toolkit. {s1} A set is open if every point has a small ball around it that stays inside. {s2} A boundary point has points both in and out of the set in every ball around it. Closed means the set keeps all its boundary points, and bounded means it fits in some ball. {s3} On a closed, bounded set, a continuous function has a largest and a smallest value. {s4} And on a connected set, it takes every value in between. {s5} Into the corner.

*Animation, slide S5-1 · Toolkit: sets and extremes*
- On "toolkit." (0.56 s) the empty card *Sets and extremes* drops in at the left, and at the right a set S draws, a smooth blue region with a dashed outline (*illustration*).
- **The device: one set, annotated four ways, one per row.** s1 (1.76 s): on "open" (2.40 s) row 1. On "point" (3.68 s) three points pop inside S; on "ball" (4.72 s) a blue circle grows round each, the one nearest the edge the smallest; on "inside." (6.08 s) a small ✓.
- s2 (7.36 s): on "boundary" (7.52 s) row 2 begins and a point sets on S's outline. On "every" (11.20 s) circles of shrinking radius ring it in turn, each half in (blue) and half out (red-tinted). On "Closed" (13.12 s) *Closed*, and on "keeps" (14.56 s) the dashed outline turns solid. On "bounded" (16.88 s) *Bounded*, and on "fits" (17.92 s) a large teal circle closes in from the frame's edge until it just encloses S.
- s3 (19.84 s): on "closed," (20.08 s) row 3. On "largest" (23.36 s) a small amber flag *max* plants at one spot of S, on "smallest" (24.32 s) a flag *min* at another (*illustration*).
- s4 (25.76 s): on "connected" (26.32 s) row 4, with the dim gloss *any two points joined by a curve in the set*; a curve inside S from the *min* flag to the *max* flag draws (amber), and on "between." (28.56 s) a dot rides along it (`MoveAlongPath`). s5 (30.08 s): on "Into" (30.08 s) the card shrinks into the dock, replacing the continuity chips with *open*, *boundary · closed · bounded*, *Extreme Value*, *Intermediate Value*, arriving on "corner." (30.56 s).

---

## S6. Problem 4: An open cylinder (~0.7 min) *[2.35]*

**S6.1: Q: an open cylinder**
- Show that the set `x² + y² < 1` in ℝ³ is open.

*Voiceover (recorded, F12, 14.4 s; cues s1 9.60; gap 4.0 s at 10.37):*
> Problem four. In space, take the points where x squared plus y squared is less than one. Show that this set is open. {s1} Your turn. `<gap 4>`

*Animation, slide S6-1 · Q: an open cylinder*
- On "Problem" (0.00 s) the question card slides in at the left (fixed in frame). The scene is a `ThreeDScene` with a fixed oblique camera.
- **The device: the floor disk extruded along the free coordinate.** On "space," (1.76 s) `ThreeDAxes` x, y, z draw at the right. On "x" (3.76 s) the floor circle x² + y² = 1 draws (teal). On "less" (5.68 s) the disk inside it fills blue and its circle turns dashed: *not included*.
- On "one." (6.24 s) the disk stretches up and down along z into a tall translucent cylinder (a `Cylinder` restored from zero height), its dashed wall fading out at both ends: *z is free*. On "open." (8.48 s) a dim *open?* sets by the card.
- s1 (9.60 s): on "Your" (9.60 s) the ring fades in top-right. **Pause:** from 10.37 s the ring empties over 4.0 s; nothing else moves.

**S6.2: W: room before the wall**
- With no condition on z, the set is an infinite solid cylinder about the z axis, radius 1, without its wall.
- A point at distance r₀ < 1 from the axis: anything within 1 − r₀ of it is less than `r₀ + (1 − r₀) = 1` from the axis. So the ball of radius 1 − r₀ stays inside.
- Every point has its ball: **open** ✓.
- *Open means there's always a little room left before the edge.*

*Voiceover (recorded, F13, 28.7 s; cues s1 0.00 · s2 6.56 · s3 10.08 · s4 21.28 · s5 25.04):*
> {s1} With no condition on z, this is a solid cylinder around the z axis, without its wall. {s2} Take a point at distance r zero from the axis. {s3} Anything within one minus r zero of it is less than r zero plus one minus r zero from the axis, which is one, so a ball of that radius stays inside. {s4} Every point has its ball, so the set is open. {s5} Open means there's always a little room left before the edge.

*Animation, slide S6-2 · W: room before the wall*
- s1 (0.00 s): the card shrinks to the strip; the cylinder of S6.1 stands at the same oblique view. On "z," (1.20 s) two short arrows run up and down the z axis (*no condition on z*); on "axis," (4.48 s) the z axis brightens; on "wall." (5.52 s) the wall thins to ghost dashed lines.
- s2 (6.56 s): on "point" (7.04 s) a point P sets inside the cylinder (*for example: r₀ = 0.6, at height 0.8*); on "distance" (7.44 s) a teal segment runs horizontally from the axis to P, labelled `r_0` on "zero" (8.32 s).
- s3 (10.08 s): on "within" (10.64 s) a translucent blue sphere of radius 1 − r₀ = 0.4 grows round P. **`move_camera`, the video's only camera move.** On "less" (13.04 s) the camera swings to look straight down the z axis (`move_camera(phi=0, theta=-90°)`, 1.2 s): the cylinder becomes the unit disk, its wall the dashed unit circle, and the ball a disk that touches the wall from inside. On "plus" (14.40 s) the teal segment extends from P along the same radius to the wall, its two pieces labelled `r_0` and `1 - r_0`; on "one," (17.36 s) `= 1` sets over the whole. On "stays" (19.76 s) a small ✓ by the ball.
- s4 (21.28 s): on "point" (21.60 s) more points pop inside the disk, and on "ball," (22.40 s) each grows its own ball sized by its room to the wall, the ones near the wall smaller (`LaggedStart(GrowFromCenter)`). On "open." (24.08 s) the green answer box *open*.
- s5 (25.04 s): on "Open" (25.04 s) the banner: *Open means there's always a little room left before the edge.* On "room" (26.88 s) the gap between the smallest ball and the wall gets a teal bracket.

---

## S7. Problem 5: Inside the triangle, barely (~0.9 min) *[2.37]*

**S7.1: Q: inside the triangle, barely**
- T is the solid triangle `x ≥ 0, y ≥ 0, x + y ≤ 1` in ℝ².
- (a) Describe its boundary. (b) Show that `(0.0001, 0.9998)` is an interior point of T.

*Voiceover (recorded, F14, 22.8 s; cues s1 18.24; gap 4.0 s at 18.83):*
> Problem five. T is the solid triangle with x and y at least zero, and x plus y at most one. Describe its boundary, and show that the point zero point zero zero zero one, zero point nine nine nine eight is an interior point. {s1} Try it. `<gap 4>`

*Animation, slide S7-1 · Q: inside the triangle, barely*
- On "Problem" (0.00 s) the question card slides in at the left; at the right, axes from 0 to 1.
- **The device: three half-planes, and only their overlap stays.** On "x" (3.84 s) the half-plane x ≥ 0 tints faint blue; on "y" (4.32 s) the half-plane y ≥ 0, the overlap brighter; on "x" (6.32 s) the half-plane x + y ≤ 1. On "one." (7.92 s) everything outside the triple overlap fades, leaving the solid triangle T with its edges.
- On "point" (11.08 s) the coordinates type into the card in JetBrains Mono as they are read: `(0.0001,` from "zero" (11.44 s) to "one," (13.36 s), `0.9998)` from "zero" (14.20 s) to "eight" (15.92 s).
- On "interior" (16.84 s) a dot sets at the point's true position: at this scale it sits exactly on the corner (0, 1), with a dim *?*.
- s1 (18.24 s): on "Try" (18.24 s) the ring fades in top-right. **Pause:** from 18.83 s the ring empties over 4.0 s; nothing else moves.

**S7.2: W: three distances**
- (a) The boundary is **the three edges**: x = 0 and y = 0 from 0 to 1, and x + y = 1 between them.
- (b) Distances from P = (0.0001, 0.9998) to the edge lines: x = 0: **0.0001**; y = 0: **0.9998**; x + y = 1: `(1 − 0.9999)/√2 = 0.0001/√2 ≈ 0.0000707`.
- A ball of radius **0.00007**, smaller than all three, crosses no edge: **interior** ✓.
- *An interior point only needs a ball, however small.*

*Voiceover (recorded, F15, 28.6 s; cues s1 0.00 · s2 3.28 · s3 17.44 · s4 25.04):*
> {s1} The boundary is the three edges of the triangle. {s2} For the point, measure its distance to each edge line: one ten-thousandth to the left edge, almost one to the bottom, and to the slanted edge, one ten-thousandth over root two, about seven hundred-thousandths. {s3} A ball of radius seven hundred-thousandths stays on the right side of all three lines, so the point is inside T. {s4} An interior point only needs a ball, however small.

*Animation, slide S7-2 · W: three distances*
- s1 (0.00 s): the card shrinks to the strip; T at the right. On "boundary" (0.24 s) a teal pen runs once round T's perimeter (`Create` of the outline, 1.2 s), and on "edges" (1.52 s) the edges are labelled `x = 0`, `y = 0`, `x + y = 1`. On "triangle." (2.08 s) the green box (a) *the three edges*.
- **`MovingCameraScene` zoom, the video's only zoom.** s2 (3.28 s): on "measure" (4.32 s) the camera dives toward P by four factors of ten in 2.4 s, one decade every 0.6 s (exponential in the frame width), while a scale bar at the bottom of the frame relabels `0.1`, `0.01`, `0.001`, `0.0001`. Strokes and dots keep their on-screen size (an updater rescales them with the frame width). What looked like a vertex opens up: the edge x = 0 runs down the left, the edge x + y = 1 crosses the top right, and P sits between them.
- On "one" (6.96 s) a teal perpendicular runs from P to x = 0, labelled `0.0001`; on "almost" (9.52 s) a teal arrow points straight down out of the frame, labelled `0.9998` *to y = 0*; on "slanted" (11.44 s) a teal perpendicular runs from P to x + y = 1, labelled `0.0001/\sqrt2` on "over" (13.68 s) and `\approx 0.0000707` on "about" (15.16 s).
- s3 (17.44 s): on "ball" (17.64 s) a blue disk of radius 0.00007 grows round P (drawn true: it misses the slanted edge by 1 % of its radius). On "right" (20.44 s) the outer side of each edge line tints faint red, and the disk touches none of them. On "inside" (23.80 s) the green box (b) *interior* ✓.
- s4 (25.04 s): on "An" (25.04 s) the banner: *An interior point only needs a ball, however small.* On "small." (27.92 s) the disk pulses once (`Indicate`).

---

## S8. Problem 6: The highest point of a tilted disk (~0.6 min) *[2.33]*

**S8.1: Q: the highest point of a tilted disk**
- Sketch the graph of `f(x₁, x₂) = x₂` on `x₁² + x₂² ≤ 2`, and find the maximum value of f.

*Voiceover (recorded, F16, 13.6 s; cues s1 8.88; gap 4.0 s at 9.64):*
> Problem six. Sketch the graph of f equals x two, over the disk of radius root two, and find its maximum. {s1} Your turn. `<gap 4>`

*Animation, slide S8-1 · Q: the highest point of a tilted disk*
- On "Problem" (0.00 s) the question card slides in at the left; at the right, axes x₁ and x₂.
- On "x" (3.76 s) the x₂ axis lights amber: *f reads off this coordinate*.
- **The device: the floor disk swept out by its radius.** On "disk" (5.12 s) a teal radius turns once about the origin (`Rotate`, 1.0 s) and the disk fills blue behind it as it goes; on "root" (6.08 s) the radius stops and is labelled `\sqrt2`. On "maximum." (7.68 s) a dim *max?* tag.
- s1 (8.88 s): on "Your" (8.88 s) the ring fades in top-right. **Pause:** from 9.64 s the ring empties over 4.0 s; nothing else moves.

**S8.2: W: a tilted plane over the disk**
- The graph is the piece of the tilted plane z = x₂ above the disk (in space it is an ellipse).
- f is highest where x₂ is largest: at the top of the boundary circle, (0, √2).
- **max = √2**, at (0, √2). The minimum is −√2, at (0, −√2).
- *On a closed disk the maximum exists, and here it sits on the edge.*

*Voiceover (recorded, F17, 23.2 s; cues s1 0.00 · s2 5.92 · s3 12.96 · s4 18.56):*
> {s1} The graph is part of the tilted plane z equals x two, cut off above the disk. {s2} It's highest where x two is largest: at the top of the boundary circle, the point zero, root two. {s3} So the maximum is root two, and the minimum is minus root two, at the bottom. {s4} On a closed disk the maximum exists, and here it sits on the edge.

*Animation, slide S8-2 · W: a tilted plane over the disk*
- s1 (0.00 s): the card shrinks to the strip. The scene is a `ThreeDScene` with a fixed oblique camera; the floor disk of S8.1 lies on its floor. On "tilted" (1.20 s) the plane z = x₂ appears as a large faint translucent sheet; on "cut" (4.04 s) everything of it outside the disk's column fades, leaving an amber wireframe piece over the disk with dashed verticals at its rim: *the graph*.
- **The device: a ladder of level lines climbing the disk to its last touch.** s2 (5.92 s): on "highest" (6.40 s) the level chords x₂ = −1, −1/2, 0, 1/2 and 1 draw across the floor disk one after another, bottom to top (`LaggedStart`, 1.2 s), each lifted to its height on the graph as an amber rung. On "largest:" (7.68 s) one last rung sets at x₂ = √2, where the chord has shrunk to a single point at the top of the boundary circle.
- On "point" (10.68 s) that point is labelled `(0, \sqrt2)` on the floor, and on "root" (11.80 s) a teal vertical bar rises from it to the graph, labelled `\sqrt2`.
- s3 (12.96 s): on "maximum" (13.28 s) the green answer box `\max f = \sqrt2` at `(0, \sqrt2)`. On "minimum" (15.36 s) a dim line `\min f = -\sqrt2` at `(0, -\sqrt2)`, and on "bottom." (17.60 s) a dashed teal bar drops from the bottom of the rim to the graph's lowest point, below the floor.
- s4 (18.56 s): on "On" (18.56 s) the banner: *On a closed disk the maximum exists, and here it sits on the edge.* On "edge." (22.56 s) the boundary circle brightens to ink and the top point is circled (`Circumscribe`).

---

## S9. Problem 7: True or false on the disk (~0.9 min) *[2.29]*

**S9.1: Q: true or false on the disk**
- f is continuous on the disk `x² + y² ≤ 1`, its maximum value is 10, `f(1, 0) = 10` and `f(0, 1/4) = −10`. Which are true?
  - (a) f = 0 somewhere in the disk. (b) f has a minimum value on the disk.
  - (c) −10 is the minimum value. (d) If `x² + (y − 1/4)²` is small enough, then `f(x, y) < −9.98`.

*Voiceover (recorded, F18, 19.1 s; cues s1 14.52; gap 4.0 s at 15.07):*
> Problem seven. f is continuous on the closed unit disk, with maximum ten at the point one, zero, and the value minus ten at zero, one quarter. Which of these four statements must be true? {s1} Try it. `<gap 4>`

*Animation, slide S9-1 · Q: true or false on the disk*
- On "Problem" (0.00 s) a compact question card slides in at the left with the facts.
- **The device: the facts planted as flags on the disk; the claims dealt as cards.** On "closed" (3.04 s) the unit disk draws at the right, its rim solid: *closed*. On "ten" (5.20 s) an amber flag plants at (1, 0), labelled `10` *(max)* on "zero," (6.72 s). On "minus" (8.24 s) a second flag, `-10`, plants at (0, 1/4), arriving on "quarter." (10.00 s).
- On "four" (11.92 s) four statement cards, (a) to (d), deal from a stack under the card (`LaggedStart(FadeIn(shift))`), each with an empty verdict box; on "must" (12.96 s) the four boxes outline.
- s1 (14.52 s): on "Try" (14.52 s) the ring fades in top-right. **Pause:** from 15.07 s the ring empties over 4.0 s; nothing else moves.

**S9.2: W: three yes, one not necessarily**
- (a) **True:** along the segment from (1, 0) to (0, 1/4), f goes from 10 to −10, so it passes 0 (Intermediate Value).
- (b) **True:** the disk is closed and bounded (Extreme Value).
- (c) **Not necessarily:** `f = 10 − (320/17)((x − 1)² + y²)` meets every condition, but at (−1, 0) it is `−1110/17 ≈ −65.3`.
- (d) **True:** continuity at (0, 1/4) with tolerance 0.02 gives `f < −10 + 0.02 = −9.98` nearby.

*Voiceover (recorded, F19, 32.8 s; cues s1 0.00 · s2 8.24 · s3 12.88 · s4 20.32 · s5 26.80):*
> {s1} a is true: on the segment between the two points, f runs from ten down to minus ten, so it crosses zero. {s2} b is true: the closed disk is closed and bounded. {s3} c doesn't follow: here's a function that fits every fact, but dips to about minus sixty-five on the far side. {s4} And d is true: that's continuity at zero, one quarter, with a tolerance of two hundredths. {s5} Continuity guarantees crossings, extremes and nearby values, but not where the minimum is.

*Animation, slide S9-2 · W: three yes, one not necessarily*
- s1 (0.00 s): the card shrinks to the strip; the four statement cards stand in a column at the left, the flagged disk at the right. On "segment" (1.84 s) the segment from (1, 0) to (0, 1/4) draws amber. On "runs" (3.92 s) a small inset graph of f along the segment (*any such f, illustration*) draws from 10 down to −10; on "crosses" (6.68 s) it crosses its 0 line and a dot marks the crossing, mirrored on the segment. On "zero." (7.04 s) card (a) gets ✓, and the dock's *Intermediate Value* chip glows.
- s2 (8.24 s): on "closed" (9.88 s) the disk's rim brightens; on "bounded." (11.44 s) a teal circle encloses it, card (b) gets ✓, and the *Extreme Value* chip glows.
- **The device: the counterexample's level rings spreading out from (1, 0).** s3 (12.88 s): on "here's" (14.56 s) `f = 10 - \tfrac{320}{17}\big((x-1)^2 + y^2\big)` writes under the disk (*one f that fits*). On "fits" (15.60 s) its level rings, centred on (1, 0) and clipped to the disk, spread outward one after another (`LaggedStart(Create)` of arcs), labelled 0, −10, −30, −50; the −10 ring passes exactly through the flag at (0, 1/4). On "minus" (17.76 s) the spread reaches the far side, (−1, 0): `f(-1, 0) = -\tfrac{1110}{17} \approx -65.3`, red. On "side." (19.52 s) card (c) gets a red ✗ and *not necessarily*.
- s4 (20.32 s): on "d" (20.80 s) a tiny blue disk sets round (0, 1/4). On "tolerance" (24.80 s) a small value scale beside it shows an amber band from −10.02 to −9.98, and the disk's values sit inside it; on "hundredths." (25.68 s) card (d) gets ✓ with `f < -9.98`.
- s5 (26.80 s): on "Continuity" (26.80 s) the banner: *Continuity guarantees crossings, extremes and nearby values, but not where the minimum is.* The ✓ of (a) lights on "crossings," (28.32 s), of (b) on "extremes" (29.12 s), of (d) on "nearby" (30.00 s), and the ✗ of (c) on "minimum" (32.32 s).

---

## S10. Toolkit: uniform continuity (~0.5 min) *[§2.2]*

**S10.1: Toolkit: uniform continuity**
- **Uniformly continuous on S:** for every ε > 0, one δ > 0 works at every point of S.
- **A bound is enough:** if `‖F(X) − F(Y)‖ ≤ K‖X − Y‖`, take δ = ε/K.
- **Matrix norm:** `‖C‖ = √(sum of the squares of the entries)`, and `‖CX‖ ≤ ‖C‖‖X‖`.
- **Two inequalities:** Cauchy–Schwarz `|A · B| ≤ ‖A‖‖B‖`; reverse triangle `|‖X‖ − ‖Y‖| ≤ ‖X − Y‖`.

*Voiceover (recorded, F20, 28.0 s; cues s1 1.76 · s2 7.20 · s3 13.52 · s4 20.88 · s5 26.80):*
> Last toolkit. {s1} Uniformly continuous means one delta works everywhere, for a given epsilon. {s2} A bound on how fast F can change is enough: delta is epsilon over that bound. {s3} A matrix's norm is the square root of the sum of its squared entries, and it bounds how much the matrix can stretch. {s4} And two inequalities: Cauchy–Schwarz, and the reverse triangle inequality. {s5} Into the corner.

*Animation, slide S10-1 · Toolkit: uniform continuity*
- On "toolkit." (0.56 s) the empty card *Uniform continuity* drops in at the left.
- **The device: one δ disk cloned across a set, every copy the same size.** s1 (1.76 s): on "Uniformly" (1.76 s) row 1 writes. In the pocket a slate set S (*illustration*); on "one" (3.68 s) a blue δ disk sets at one of its points; on "everywhere," (4.80 s) copies of that same disk fly to six other points of S (`LaggedStart(TransformFromCopy)`), none resized; on "epsilon." (6.16 s) a dim *same ε, same δ*.
- s2 (7.20 s): on "bound" (7.36 s) row 2 writes `\|F(X) - F(Y)\| \le K\,\|X - Y\|`; on "delta" (10.64 s) `\Rightarrow\ \delta = \varepsilon / K`, the K carried down from the inequality into the denominator (`TransformFromCopy`) on "bound." (12.64 s).
- s3 (13.52 s): on "norm" (14.32 s) row 3, `\|C\| = \sqrt{\textstyle\sum c_{ij}^2}`; on "stretch." (19.84 s) `\|CX\| \le \|C\|\,\|X\|` sets under it.
- s4 (20.88 s): on "Cauchy–Schwarz," (22.84 s) `|A\cdot B| \le \|A\|\,\|B\|`; on "reverse" (24.24 s) `\big|\,\|X\| - \|Y\|\,\big| \le \|X - Y\|`. The pocket: X and Y as arrows from the origin and the teal side X − Y between their tips; on "triangle" (24.72 s) Y's side swings onto X's line (`Rotate` about the origin), and the overhang between the two lengths (teal) is laid along the side X − Y on "inequality." (25.28 s): it is shorter. s5 (26.80 s): on "Into" (26.80 s) the card shrinks into the dock: *one δ everywhere*, *δ = ε/K*, *‖C‖*, *Cauchy–Schwarz · reverse △*, arriving on "corner." (27.28 s).

---

## S11. Problem 8: One δ for every point (~1.0 min) *[2.39]*

**S11.1: Q: one δ for every point**
- `F(X) = [−1 5; 5 −1] X`.
- (a) Find c with `‖F(X)‖ ≤ c‖X‖`. (b) Find d with `‖F(X) − F(Y)‖ ≤ d‖X − Y‖`. (c) Is F uniformly continuous?

*Voiceover (recorded, F21, 22.6 s; cues s1 18.00; gap 4.0 s at 18.60):*
> Problem eight. F is the matrix minus one, five, five, minus one, times X. Find a number c that bounds how much F stretches, a number d that bounds how fast it changes, and decide whether F is uniformly continuous. {s1} Your turn. `<gap 4>`

*Animation, slide S11-1 · Q: one δ for every point*
- On "Problem" (0.00 s) the question card slides in at the left with `F(X) =` and empty lilac matrix brackets.
- **The device: the matrix fills in entry by entry as it is read.** On "minus" (2.88 s) the entry −1 writes top-left, on "five," (4.16 s) 5 top-right, on "five," (4.40 s) 5 bottom-left, on "minus" (5.12 s) −1 bottom-right; on "X." (6.48 s) `X` joins.
- On "Find" (7.44 s) (a) writes, its c amber; on "stretches," (10.00 s) a small unit circle sketch sets at the right with a dashed circle round it, radius *?*. On "number" (11.32 s) (b), on "decide" (14.52 s) (c).
- s1 (18.00 s): on "Your" (18.00 s) the ring fades in top-right. **Pause:** from 18.60 s the ring empties over 4.0 s; nothing else moves.

**S11.2: W: the matrix norm does it**
- (a) `‖C‖ = √(1 + 25 + 25 + 1) = √52 ≈ 7.2`: **c = √52** (or anything larger). The best c is 6.
- (b) `F(X) − F(Y) = F(X − Y)`, so **d = √52**.
- (c) **Yes:** δ = ε/√52 works at every point.
- *Every linear function is uniformly continuous: its stretch is bounded once and for all.*

*Voiceover (recorded, F22, 35.2 s; cues s1 0.00 · s2 10.24 · s3 15.04 · s4 23.20 · s5 30.72):*
> {s1} The matrix norm is the root of one plus twenty-five plus twenty-five plus one: root fifty-two, about seven point two. That's a valid c. {s2} The best possible is actually six, but any c that works is enough. {s3} Because F is linear, F of X minus F of Y is F of X minus Y, so the same number works for d. {s4} And then delta equals epsilon over root fifty-two works everywhere: F is uniformly continuous. {s5} Every linear function is: its stretch is bounded once and for all.

*Animation, slide S11-2 · W: the matrix norm does it*
- s1 (0.00 s): the card shrinks to the strip and the matrix sets at the left; on "norm" (0.64 s) the dock's *‖C‖* chip glows. Each entry squares in place as it is read: −1 → 1 on "one" (1.84 s), 5 → 25 on "twenty-five" (2.56 s) and "twenty-five" (3.64 s), −1 → 1 on "one:" (4.64 s). On "root" (5.44 s) the four squares flow into `\sqrt{1 + 25 + 25 + 1} = \sqrt{52}`, and on "about" (6.92 s) `\approx 7.2`. On "valid" (9.04 s) the green box `(a)\ c = \sqrt{52}`, and at the right a plane gets a blue unit circle with a small grid patch inside it, and a teal circle of radius √52.
- **`ApplyMatrix`, the video's only one.** s2 (10.24 s): on "best" (10.40 s) `ApplyMatrix([[-1, 5], [5, -1]])` carries the unit circle and its grid patch over 1.5 s: they swell into an ellipse whose long half-axis, 6, lies along the (−1, 1) direction and whose short one, 4, lies along (1, 1), well inside the teal circle. On "six," (12.00 s) a teal radius runs to the ellipse's far tip, labelled `6`, and a dashed circle of radius 6 just touches both tips. On "enough." (14.16 s) a dim note: *any c ≥ 6 works; √52 is one*.
- s3 (15.04 s): on "linear," (15.92 s) two points X and Y inside the unit circle (*for example*) and the arrow X − Y between them. On "F" (16.80 s) the points move to their images F(X), F(Y) inside the ellipse (precomputed, `TransformFromCopy`), and on "Y," (20.16 s) the arrow between the images is labelled `F(X) - F(Y) = F(X - Y)`. On "d." (22.40 s) the green box `(b)\ d = \sqrt{52}`.
- s4 (23.20 s): on "delta" (23.92 s) `\delta = \varepsilon / \sqrt{52}` writes; on "continuous." (29.60 s) the green box (c) *yes, uniformly continuous* ✓.
- s5 (30.72 s): on "Every" (30.72 s) the banner: *Every linear function is uniformly continuous: its stretch is bounded once and for all.* On "stretch" (32.96 s) the ellipse and the √52 circle pulse once together.

---

## S12. Problem 9: Dot products are continuous (~1.1 min) *[2.41]*

**S12.1: Q: dot products are continuous**
- C, X, Y are in ℝⁿ. Use Cauchy–Schwarz, `|A · B| ≤ ‖A‖‖B‖`, to prove:
  - (a) `f(X) = C · X` is uniformly continuous on ℝⁿ;
  - (b) `g(X, Y) = X · Y` is continuous on ℝ²ⁿ.

*Voiceover (recorded, F23, 16.1 s; cues s1 11.56; gap 4.0 s at 12.12):*
> Problem nine. Use Cauchy–Schwarz to prove that dotting with a fixed vector is uniformly continuous, and that the dot product of two moving vectors is continuous. {s1} Try it. `<gap 4>`

*Animation, slide S12-1 · Q: dot products are continuous*
- On "Problem" (0.00 s) the question card slides in at the left. On "Cauchy–Schwarz" (1.92 s) the dock's *Cauchy–Schwarz* chip glows.
- **The device: a pinned arrow and two loose ones.** At the right, a plane (*n = 2 shown, for example*). On "fixed" (4.48 s) an arrow C sets with a small pin through its tip; on "uniformly" (5.52 s) a free arrow X beside it swings to and fro (`Rotate`, `there_and_back`) while C stays put.
- On "moving" (9.04 s) the pin pulls out of C (`FadeOut(shift=UP)`), and C and X, relabelled X and Y, both swing on "vectors" (9.44 s).
- s1 (11.56 s): on "Try" (11.56 s) the ring fades in top-right. **Pause:** from 12.12 s the ring empties over 4.0 s; nothing else moves.

**S12.2: W: (a), one δ for all X**
- `|C · X − C · Y| = |C · (X − Y)| ≤ ‖C‖‖X − Y‖` (Cauchy–Schwarz).
- (a) **δ = ε/‖C‖**, the same at every X (if C = 0, f is constant).

*Voiceover (recorded, F24, 14.2 s; cues s1 0.00 · s2 8.88):*
> {s1} C dot X minus C dot Y is C dot the difference, and Cauchy–Schwarz bounds that by the length of C times the distance. {s2} So delta equals epsilon over the length of C, and it works at every X.

*Animation, slide S12-2 · W: (a), one δ for all X*
- s1 (0.00 s): the card shrinks to the strip. On "C" (0.00 s) `C\cdot X - C\cdot Y` writes; on "C" (2.64 s) the two C's slide together into `= C\cdot(X - Y)` (`ReplacementTransform`).
- **The device: the level lines of C · X as evenly spaced stripes.** On "difference," (3.28 s) a plane sets at the right with C = (1.2, 1.6), ‖C‖ = 2, and the lines C · X = k for k = −3 … 3 (*for example: ε = 1*), all perpendicular to C, each 1/2 from the next.
- On "Cauchy–Schwarz" (4.48 s) the dock chip glows; on "bounds" (5.44 s) `\le \|C\|\,\|X - Y\|`. On "distance." (7.76 s) a point X sets with its blue disk of radius 1/2: the disk just fits the band between C · X − ε and C · X + ε, reaching each line only at its rim, which the open disk leaves out.
- s2 (8.88 s): on "delta" (9.28 s) the green box `(a)\ \delta = \varepsilon / \|C\|`. On "every" (13.20 s) teal spacing brackets, each `1/2`, light between every pair of neighbouring stripes across the plane (`LaggedStart`): the same spacing everywhere, so the same δ at every X.

**S12.3: W: (b), add and subtract**
- `X · Y − U · V = X · (Y − V) + (X − U) · V`.
- Within δ of (U, V): `≤ ‖X‖δ + δ‖V‖ ≤ (‖U‖ + δ)δ + δ‖V‖`, which goes to 0 with δ: **(b) continuous** at every (U, V).
- The δ we need depends on ‖U‖ and ‖V‖: no uniformity from this.
- *A fixed C gives one δ everywhere; with two moving vectors, δ depends on the point.*

*Voiceover (recorded, F25, 33.0 s; cues s1 1.84 · s2 9.92 · s3 20.08 · s4 23.28 · s5 26.72):*
> For two moving vectors, {s1} add and subtract X dot V. Each piece is a dot product with a small difference, so Cauchy–Schwarz bounds it. {s2} Near U, V, the total is at most the length of U plus delta, times delta, plus delta times the length of V, which shrinks to zero with delta. {s3} So the dot product is continuous at every point. {s4} But notice the delta we need depends on where we are. {s5} A fixed C gives one delta everywhere; with two moving vectors, delta depends on the point.

*Animation, slide S12-3 · W: (b), add and subtract*
- s1 (1.84 s): on "add" (1.84 s) `X\cdot Y - U\cdot V` writes, and on "X" (3.12 s) the pair `- X\cdot V + X\cdot V` slides into its middle (amber); the line regroups as `X\cdot(Y - V) + (X - U)\cdot V`. On "small" (6.64 s) the differences Y − V and X − U underline blue; on "bounds" (8.80 s) `\le \|X\|\,\|Y - V\| + \|X - U\|\,\|V\|`.
- s2 (9.92 s): on "Near" (9.92 s) `< \|X\|\,\delta + \delta\,\|V\|`; on "plus" (13.44 s) `\le (\|U\| + \delta)\,\delta + \delta\,\|V\|`, with the dim reason *‖X‖ ≤ ‖U‖ + δ*; on "zero" (18.48 s) `\to 0`, ✓.
- s3 (20.08 s): on "continuous" (21.48 s) the green box (b) *continuous at every (U, V)*.
- **`ValueTracker`, the video's only one.** s4 (23.28 s): on "But" (23.28 s) a plane sets at the right for n = 1 (*for example: g(x, y) = xy, ε = 1/2*): a base point (t, t) on the diagonal, the hyperbolas xy = t² − ε and xy = t² + ε with the amber band between them, the largest blue δ disk round (t, t) that stays in the band, and a readout `\delta \approx` (`DecimalNumber`, two places), all rebuilt from a tracker t (`always_redraw`); it opens at t = 1, δ ≈ 0.32. On "depends" (24.88 s) t eases from 1 to 3 over 1.6 s: the band pinches, the disk shrinks, and the readout falls to ≈ 0.12.
- s5 (26.72 s): on "A" (26.72 s) the banner: *A fixed C gives one δ everywhere; with two moving vectors, δ depends on the point.* On "fixed" (26.88 s) a thumbnail of S12.2's even stripes (callback) sets beside the pinched band; on "everywhere;" (28.80 s) its spacing brackets light; on "depends" (31.76 s) the shrunken readout lights.

---

## S13. Problem 10: 1/‖X‖ away from the origin (~0.7 min) *[2.43]*

**S13.1: Q: 1/‖X‖ away from the origin**
- `f(X) = 1/‖X‖` on the set where `‖X‖ ≥ 2`.
- Use `1/‖X‖ − 1/‖Y‖ = (‖Y‖ − ‖X‖)/(‖X‖‖Y‖)` to show f is uniformly continuous there.

*Voiceover (recorded, F26, 17.2 s; cues s1 12.48; gap 4.0 s at 13.24):*
> Last one, problem ten. f is one over the length of X, but only where the length is at least two. Use this identity to show f is uniformly continuous there. {s1} Your turn. `<gap 4>`

*Animation, slide S13-1 · Q: 1/‖X‖ away from the origin*
- On "Last" (0.00 s) the question card slides in at the left; at the right, a plane (*n = 2 shown*).
- **The device: the level rings of 1/‖X‖ crowding toward the origin, and the crowded part ruled out.** On "f" (2.48 s) the plane fills faint blue; on "length" (3.92 s) amber level rings of f draw at r = 4, 3, 2 (values 1/4, 1/3, 1/2) and, inside, at r = 1, 1/2, 1/4 (values 1, 2, 4), crowding toward the origin.
- On "only" (5.44 s) the inner disk greys, its rings turn red and dim (*excluded*); on "two." (7.04 s) the rim r = 2 turns solid teal, labelled `\|X\| = 2` (*included*). On "identity" (8.56 s) the identity writes on the card, its bottom `\|X\|\,\|Y\|` amber.
- s1 (12.48 s): on "Your" (12.48 s) the ring fades in top-right. **Pause:** from 13.24 s the ring empties over 4.0 s; nothing else moves.

**S13.2: W: the bottom is at least 4**
- Both lengths are at least 2, so `‖X‖‖Y‖ ≥ 4`.
- The top: `|‖Y‖ − ‖X‖| ≤ ‖X − Y‖` (reverse triangle).
- So `|f(X) − f(Y)| ≤ ‖X − Y‖/4`: **δ = 4ε**, at every point ✓. Near the origin f is too steep, which is why the set stays out.
- *Keep away from where a function gets steep, and one δ works everywhere.*

*Voiceover (recorded, F27, 25.6 s; cues s1 0.00 · s2 4.64 · s3 10.44 · s4 17.12 · s5 21.08):*
> {s1} Both lengths are at least two, so their product is at least four. {s2} The top is at most the distance between X and Y, by the reverse triangle inequality. {s3} So f changes by at most a quarter of the distance: delta equals four epsilon, everywhere. {s4} Near the origin it would be too steep, which is why we stayed out. {s5} Keep away from where a function gets steep, and one delta works everywhere.

*Animation, slide S13-2 · W: the bottom is at least 4*
- s1 (0.00 s): the card shrinks to the strip, and `\Big|\tfrac{1}{\|X\|} - \tfrac{1}{\|Y\|}\Big| = \dfrac{\big|\,\|Y\| - \|X\|\,\big|}{\|X\|\,\|Y\|}` sets at the left. On "lengths" (0.32 s) each factor of the bottom gets a small `\ge 2`; on "four." (3.76 s) a brace under the bottom, `\ge 4`.
- s2 (4.64 s): on "top" (4.80 s) the top lights; on "distance" (6.20 s) `\le \|X - Y\|`; on "reverse" (8.36 s) the dock's *reverse △* chip glows and its thumbnail replays S10.1's swing once (callback, 0.6 s).
- s3 (10.44 s): on "So" (10.44 s) `|f(X) - f(Y)| \le \tfrac14\,\|X - Y\|` writes, and at the right the graph of 1/r draws for r from 0.3 to 7 (amber; the part r < 2 red and dashed, *excluded*). On "delta" (14.04 s) the green box `\delta = 4\varepsilon`.
- **The device: a rigid δ-by-ε window slid along the graph.** On "four" (14.80 s) a window of half-width δ = 0.4 and half-height ε = 0.1 (*for example: ε = 0.1*) sets on the graph at r = 6. On "everywhere." (16.00 s) it glides along the graph to r = 2.4, where its left edge meets the rim (`MoveAlongPath` of its centre, 1.0 s, never resized), and the graph always leaves it through its sides.
- s4 (17.12 s): on "Near" (17.12 s) the window keeps going into the red part, to r = 1; on "steep," (18.64 s) the graph leaves through its top, and the top edge flashes red ✗. On "stayed" (20.00 s) it slides back to r = 2.4. s5 (21.08 s): on "Keep" (21.08 s) the banner: *Keep away from where a function gets steep, and one δ works everywhere.* On "steep," (22.84 s) the red part of the graph dims; on "works" (24.52 s) the window pulses once.

---

## S14. Outro (~0.1 min)

**S14.1: Ten answers**
- All ten problems done. If one tripped you up, go back to its four seconds and try it again before you watch the answer.
- *Pause and Map: Tolerance and Precision.*

*Voiceover (recorded, F28, 7.0 s; cues s1 0.16 · s2 1.52):*
> {s1} [warm] That's all ten. {s2} If one tripped you up, go back to its four seconds and try it again before you watch the answer.

*Animation, slide S14-1 · Ten answers*
- **The device: the ten answer boxes return as chips and turn into ticks.** s1 (0.16 s): on "all" (0.48 s) ten small green chips set in a 2 × 5 grid, one per problem, each holding its answer: `m = \varepsilon/5`, `g = xy`, *name the pieces*, *open*, *interior*, `\max = \sqrt2`, *a, b, d*, `\delta = \varepsilon/\sqrt{52}`, `\delta = \varepsilon/\|C\|`, `\delta = 4\varepsilon` (`LaggedStart`, 0.35 s).
- On "ten." (0.84 s) each chip turns into a green ✓ in its cell (`LaggedStart(ReplacementTransform)`, 0.6 s).
- s2 (1.52 s): on "back" (3.08 s) the title *Pause and Map: Tolerance and Precision* sets above the grid; on "seconds" (3.84 s) a full countdown ring sets beside it as its logo, still.
- On "answer." (6.32 s) the grid dims to 40 %, leaving the title and its ring.

---

## Appendix A: Facts and corrections

**Carried from the series outline:**
1. **2.21 is not in this video.** The source key's wrong answer to 2.21 (the stereographic problem) belongs to the first part of the series; nothing here depends on it.
2. **2.37 (b), Problem 5.** The key argues with a small square and has an arithmetic slip (`.00011 + .99981 = .999982`; it is .99992). This video uses the three edge distances instead, which is shorter and exact: the nearest edge is the slanted one, at 0.0001/√2 ≈ 0.0000707.
3. **2.29 (c), Problem 7.** The key just says "False". The video says *not necessarily* and shows a function meeting every condition with a minimum below −10.
4. **2.39, Problem 8.** The key's c = √52 uses the matrix norm. The note that 6 is the best constant (C(1, −1) = (−6, 6)) is extra, kept as in the recording ("The best possible is actually six").
5. **2.25, Problem 2.** The source's pointer to an earlier theorem is dropped; the toolkit row on building blocks stands in for it.
6. **Regrouped order.** Problems are numbered in the order shown, not the source order (the problem table in §0 gives the source tag, as a production note only).

**Every number on screen, checked** (by hand, and with short Python runs for 5, 6, 8, 10–13):
1. **Problem 1:** |cos(cx) − cos(ca)| ≤ c|x − a| (mean value, |slope| ≤ c). (a) 2|x − a| < ε ⇔ |x − a| < ε/2; the slope-±2 lines meet the band ±ε at a ± ε/2. (b) 3|y − b| < 3δ. (c) cos 2x cos 3y − cos 2a cos 3b = (cos 2x − cos 2a) cos 3y + cos 2a (cos 3y − cos 3b); |·| ≤ 2|x − a| + 3|y − b| < 2m + 3m = 5m; m = ε/5.
2. **Problem 2:** |(x + y) − (a + b)| ≤ |x − a| + |y − b| ≤ 2‖(x, y) − (a, b)‖, so δ = ε/2. xy − ab = x(y − b) + b(x − a), the two strips tiling the L (top strip x × (y − b), right strip (x − a) × b); |x| ≤ |a| + δ, so |xy − ab| ≤ (|a| + δ)δ + |b|δ.
3. **Problem 2 picture** (*illustration*): A = (0, 0), F(x, y) = (x + 0.3 sin 2y, y + 0.25x²), g(u, v) = u + v²/2, η = 0.3, δ = 0.5, ε = 0.6. Sampled: |F| ≤ 0.405 < 0.5 on the η disk; g ranges over [−0.5, 0.5] ⊂ (−0.6, 0.6) on the δ disk. No numbers from this are shown.
4. **Problem 3:** H(x, y) = (x, x, y) is linear; K = (x₁x₂, x₂x₃, x₃x₄) has polynomial components.
5. **Problem 4** (*for example: r₀ = 0.6*): the ball radius 1 − r₀ = 0.4; a point Q within 0.4 of P is within 0.6 + 0.4 = 1 of the axis, strictly less since the ball is open.
6. **Problem 5:** P = (0.0001, 0.9998): x + y = 0.9999 ≤ 1 ✓. Distances: to x = 0, 0.0001; to y = 0, 0.9998; to x + y = 1, (1 − 0.9999)/√2 = 0.0001/√2 = 0.00007071… (shown ≈ 0.0000707). Radius 0.00007 < 0.0000707, a margin of about 1 %. The zoom is ×10⁴ (frame width 14.22 → 0.00142 scene units at 5 scene units per unit, so the frame spans about 0.00028 in x).
7. **Problem 6:** on x₁² + x₂² ≤ 2, f = x₂ ranges over [−√2, √2]; max √2 at (0, √2), min −√2 at (0, −√2). The chords x₂ = −1, −1/2, 0, 1/2, 1 have half-lengths √(2 − x₂²) = 1, √7/2, √2, √7/2, 1 (≈ 1, 1.32, 1.41, 1.32, 1). The graph over the disk is an ellipse with half-axes √2 (along x₁) and 2 (along the x₂-z diagonal).
8. **Problem 7:** f = 10 − (320/17)((x − 1)² + y²): f(1, 0) = 10 = max (the subtracted term is ≥ 0); f(0, 1/4) = 10 − (320/17)(17/16) = 10 − 20 = −10 ✓; f(−1, 0) = 10 − 1280/17 = −1110/17 = −65.294… (shown ≈ −65.3; the voice says "about minus sixty-five"). Level rings: f = c at distance √((10 − c)·17/320) from (1, 0): c = 0 at ≈ 0.729, c = −10 at √17/4 ≈ 1.031 (= the distance from (1, 0) to (0, 1/4)), c = −30 at ≈ 1.458, c = −50 at ≈ 1.785, c = −1110/17 at exactly 2. (d): −10 + 0.02 = −9.98. Along the segment, (1 − s, s/4), the counterexample is 10 − 20s², but the inset in (a) is a generic *illustration*, not this function.
9. **Problem 8:** ‖C‖² = 1 + 25 + 25 + 1 = 52, √52 = 7.211… (shown ≈ 7.2). Singular values 6 and 4: C(1, −1) = (−6, 6), C(1, 1) = (4, 4), so the unit circle goes to an ellipse with half-axes 6 along (−1, 1) and 4 along (1, 1). F(X) − F(Y) = F(X − Y) by linearity. δ = ε/√52.
10. **Problem 9 (a)** (*for example*): C = (1.2, 1.6), ‖C‖ = √(1.44 + 2.56) = 2; with ε = 1 the stripes C · X = k are 1/‖C‖ = 1/2 apart and δ = ε/‖C‖ = 1/2; the δ disk exactly spans the band C · X ± ε; its rim, where it would reach the lines, is not part of the open disk.
11. **Problem 9 (b):** X · Y − U · V = X · (Y − V) + (X − U) · V ✓. Tracker picture (*n = 1, g = xy, ε = 1/2*): the largest disk round (t, t) inside t² − ε < xy < t² + ε has radius δ(t) = min(√2(t − √(t² − ε)), √2(√(t² + ε) − t)) = √2(√(t² + ε) − t), the nearest points being the vertices on the diagonal (brute-force distance checks agree to 4 places): δ(1) = 0.3178 (shown 0.32), δ(1.5) = 0.2239, δ(2) = 0.1716, δ(3) = 0.1163 (shown 0.12).
12. **Problem 10:** ‖X‖, ‖Y‖ ≥ 2 ⇒ ‖X‖‖Y‖ ≥ 4; |‖Y‖ − ‖X‖| ≤ ‖X − Y‖; so |f(X) − f(Y)| ≤ ‖X − Y‖/4 and δ = 4ε. Window (*ε = 0.1, δ = 0.4*): centred at r = 2.4 over [2, 2.8], |1/r − 1/2.4| ≤ 0.0833 < 0.1 ✓; at r = 6 the largest change is 0.0174; at r = 1 (excluded) the graph reaches 1/0.6 − 1 = 0.667 > 0.1 and leaves through the top ✗. Rings of 1/r: r = 4, 3, 2, 1, 1/2, 1/4 ↔ values 1/4, 1/3, 1/2, 1, 2, 4.
13. **Outro answers:** as in the problem table of §0.

**Drawn here, not in the source, and labelled on screen:** the pocket pictures of the three toolkit cards (*illustration*, the expression `e^{\sin x} + x^2` *for example*); cos 2x with c = 2 in S2.1–S2.2 (*c = 2*, the source's own c); A, X and the corner in S2.3 (*for example*); F, g and the three panels of S3.2 (*illustration*, *n = 2 shown*); the rectangles in S3.3 (*for example*); r₀ = 0.6 in S6.2; the level chords in S8.2; the generic inset in S9.2 (a) (*any such f, illustration*); the set S in S5.1 and S10.1 (*illustration*); X, Y in S11.2 (*for example*); C = (1.2, 1.6), ε = 1 in S12.2; xy with ε = 1/2 in S12.3 (*n = 1, for example*); ε = 0.1 in S13.2. The bow tie, the price tags, the sealed box, the wiring and the sliding window are presentation, not data.

## Appendix B: Pronunciation (as recorded)

A record of what the voice already says, not a to-do. From `narration/main/F*.txt`; `tools/tts.mjs` has no pronunciation table, so the spoken forms are the written ones below.

| On screen | Recorded as |
|---|---|
| ε, δ, η | "epsilon", "delta", "eta" |
| cos(cx), cos 2a cos 3y | "cos of c x", "cos two a times cos three y" |
| ℝ³ | "R three" |
| f₁ + f₂, g ∘ F | "f one plus f two", "g of F" |
| g(x, y) = xy | "g of x, y equal to x y" |
| (x, y) ↦ (x, x, y) | "sends x, y to x, x, y" |
| x₂, r₀, 1 − r₀ | "x two", "r zero", "one minus r zero" |
| (0.0001, 0.9998) | "zero point zero zero zero one, zero point nine nine nine eight" |
| 0.0001, 0.0001/√2, 0.00007 | "one ten-thousandth", "one ten-thousandth over root two", "seven hundred-thousandths" |
| √2, √52, ≈ 7.2 | "root two", "root fifty-two", "about seven point two" |
| (1, 0), (0, 1/4) | "one, zero", "zero, one quarter" |
| −65.3, 0.02 | "about minus sixty-five", "two hundredths" |
| 2m + 3m = 5m, ε/5 | "two m plus three m: five m", "epsilon over five" |
| δ = 4ε, δ = ε/√52 | "delta equals four epsilon", "delta equals epsilon over root fifty-two" |
| [−1 5; 5 −1] | "the matrix minus one, five, five, minus one" |
| ‖C‖, C · X | "the length of C", "C dot X" |
| Cauchy–Schwarz | "Cauchy–Schwarz" (written so in the script; no respelling) |

Audio tags: `[warm]` at the start of F01, reset by `[clear, steady voice]` after s1; `[warm]` again at s1 of F28, the last line, with no reset after it. No `[whispers]`.

## Appendix C: Build plan for Manim CE

A Manim project in `products/pause-and-map/part2/manim/`, using the recorded audio. **No TTS is run.** It reuses the *Arrows and Angles* kit and tools (`products/arrows-and-angles/manim/`); nothing new is invented for the pipeline.

```
manim/
  kit.py             copied from arrows-and-angles, adapted (below)
  timing.json        built by tools/timing.mjs from deck/audio/FNN.js
  audio/F01.mp3 … F28.mp3     copied unchanged from deck/audio/
  sfx/               tick, chime, pop copied from deck/sfx/
  fonts/             Figtree, JetBrains Mono, Noto Sans TTFs (copied)
  scenes/f01.py … f28.py      one Scene class per frame: F01 … F28
  tools/render.sh, stills.py, concat.py, meta.py, timing.mjs, words.py
  out/pause-and-map-tolerance-and-precision.mp4, chapters.txt, .srt
```

1. **Copy unchanged:** `tools/render.sh` (sets the TinyTeX PATH, `preview` 960×540 @ 15 fps or `full` 1920×1080 @ 30 fps), `tools/timing.mjs`, `tools/words.py`, the fonts, and from `kit.py` the palette, `T`/`N`/`X`/`note`/`mixed`, `check`/`cross`, `card`/`boxed`/`bg_rect`, `plane`/`vec`/`pvec`/`dot`, the `Kit` mixin (`at`, `room`, `fit`, `sfx`, `ring`, `countdown`, `finish`, the `AA_STILL` stills hook) and `Base`/`Base3D`. LaTeX is TinyTeX in `~/Library/TinyTeX`, **not on the default PATH**: every manim command runs after `export PATH="$PATH:$HOME/Library/TinyTeX/bin/universal-darwin"`, which `render.sh` does first.
2. **Change in the kit:**
   - `SECTIONS`: 15 groups for the chrome and progress bar: Intro (F01), Toolkit: continuity (F02), Problem 1 (F03–F05), Problem 2 (F06–F08), Problem 3 (F09–F10), Toolkit: sets and extremes (F11), Problem 4 (F12–F13), Problem 5 (F14–F15), Problem 6 (F16–F17), Problem 7 (F18–F19), Toolkit: uniform continuity (F20), Problem 8 (F21–F22), Problem 9 (F23–F25), Problem 10 (F26–F27), Outro (F28). The pill text for a problem is *Problem k of 10 · short title*.
   - **Drop** the *Arrows and Angles* helpers `Cells`, `Machine`, `Pair4`, `protractor`.
   - **Add** `QCard(lines)` with `.strip()` (the question card and its shrink to the top strip; W scenes after the first build the strip directly), `answer_box(tex, part=None)` (green), `banner(text)` (bottom, left of the dock), and `Dock(group)` with `.glow(i, run_time)` (the toolkit chips at the bottom-right; group `'D'`, `'E'` or `'F'`, chosen from the scene's section, so every scene of a group starts with the same dock). `ToolCard(title, rows)` builds a card row by row and `.to_dock()` shrinks it into the `Dock`.
   - **Ring:** `ring(center=..., r=0.42)` takes a centre and radius, so S0.1's demo can use a small copy inside its chip; its demo count is the same `ValueTracker` from 1 to 0 over 0.9 s. In the ten question scenes `countdown()` is called exactly as in the model (`self.tm["gaps"][0]`).
   - **`BaseMC(Kit, MovingCameraScene)`** for S7-2: the chrome, strip, dock and banner get one updater that keeps them centred on the camera frame and scaled by `frame.width / 14.22`; drawn strokes and dot radii are rescaled by the same factor (tested, below).
3. **Showpieces.**
   - S3-2: `ApplyPointwiseFunction(F_ill, disk_copy, run_time=0.9)` then `ApplyPointwiseFunction(g_to_line, blob, run_time=0.8)`, with the gridded disk built from short `Line`s clipped to the circle and `insert_n_curves(20)` on each so they bend. The maps are in Appendix A, item 3.
   - S6-2: `Base3D`; `move_camera(phi=0, theta=-90*DEGREES, run_time=1.2)`; the strip, banner, dock and labels are `add_fixed_in_frame_mobjects`; the ball a translucent `Sphere`, the cylinder a `Cylinder` with a dashed wall drawn as `DashedVMobject` rings and rulings.
   - S7-2: `BaseMC`; `self.camera.frame.animate.move_to(P).scale(1e-4)` with `rate_func=linear` on log scale (drive the width through a `ValueTracker` on log₁₀ of the width so each decade takes 0.6 s); the scale bar relabels at each decade.
   - S11-2: a plain `Base` scene; `ApplyMatrix([[-1, 5], [5, -1]], group, about_point=plane.c2p(0, 0))` on the circle, grid patch and two diagonal arrows, with the plane's unit at about 0.38 scene units so the √52 circle (radius ≈ 2.74) fits right of the working. Not `LinearTransformationScene`, whose own `apply_matrix` failed in the model's build.
   - S12-3: `t = ValueTracker(1)`; `always_redraw` for the two hyperbolas (`ax.plot(lambda x: (t² ± 0.5)/x, …)`), the band (`ax.get_area(upper, bounded_graph=lower)`), the disk of radius √2(√(t² + 1/2) − t) and the `DecimalNumber` readout; `t.animate.set_value(3)` over 1.6 s.
   - **These parameters are unchecked at full size**, except the zoom; each showpiece is tested on a 1920×1080 still before its scene is built.
4. **Audio and timing.** `tools/timing.mjs` builds `timing.json` from the 28 `FNN.js` files: per scene, `duration`, `cues`, `gaps` and `words`. Every `self.at(key)` takes a cue (`'s2'`) or a word time from this outline (`'8.24s'`), and fails if no recorded word starts within 0.35 s.
5. **Render.** `tools/render.sh preview F01 …` for stills (`AA_STILL` at every cue and quoted word), then `tools/render.sh full F01 … F28`.
6. **Assembly.** `tools/concat.py` with `fids = F01 … F28`, the output name `pause-and-map-tolerance-and-precision.mp4`, and the same 0.3 s hold between scenes (~0.6 s gaps). Expected length about 10:40. `tools/meta.py` with `SLUG`, its `SECTIONS` list (the 15 groups above with their frame counts 1, 1, 3, 3, 2, 1, 2, 2, 2, 2, 1, 2, 3, 2, 1) and `FIDS` for 28 frames writes `out/chapters.txt`, the `.srt` and the local player deck in `../remake/deck`. `stills.py` writes the storyboard page to `storyboard/manim/`. The bundled ffmpeg path in all three stays as in the model.
7. **Order.** Stills first, reviewed against this outline and the restraint rules: one moving idea, nothing moving in silence or during a gap, the top-right clear under the ring, the dock never in the ring's corner, real subscripts, 1/2 not ½, ⇒ not ⟹. Then render all 28, then assemble.
8. **Feasibility tests run** (`/private/tmp/claude-502/s/662731510580/scratchpad/pause-and-map-part2-mtest/`, `-ql -s`): a `MovingCameraScene` zoom ×10⁴ onto (0.0001, 0.9998) of a triangle drawn at 5 scene units per unit. With plain strokes, the edge strokes scaled with the zoom and filled the frame. With stroke widths and dot sizes rescaled by `frame.width / 14.22` in updaters, the final still showed the left edge, the slanted edge, the ball of radius 0.00007 just inside it, the perpendicular and a `Text` label, all crisp and at their true positions: float precision is not a problem at this scale.
9. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Same frames, new pictures.** Every slide keeps its recorded frame; the screen is redrawn in Manim, one device per slide (Appendix F).
- **The dock moves to the bottom-right.** The series outline shrank the toolkit card to the top-right corner, where the countdown ring lives. Here the card shrinks to a dock above the progress bar at the bottom-right, so the ring's corner is always clear; the voice's "We'll keep these in the corner" and "Into the corner" still fit.
- **The intro's ring demo is a scaled-down ring inside the *4 s* chip,** not the full ring in the corner, so the corner ring only ever means "pause now".
- **Problem 5's zoom** replaces the old deck's zoomed inset: the camera dives ×10⁴ instead of showing a second picture, so the viewer sees the corner open up.
- **Problem 6's level chords** replace the old deck's plain highlight of the top point: the max is found by the level line's last touch, the method itself.
- **Problem 7's inset for (a)** is a generic profile (*any such f, illustration*), because (a) must hold for every f; the counterexample appears only in (c).
- **Problem 9 is drawn in low dimension:** (a) in ℝ² with C = (1.2, 1.6); (b) for n = 1, where X · Y is xy on ℝ², so its δ can be drawn honestly. Both carry *for example*.
- **Problem 10's window** stops at r = 2.4, where its left edge meets the rim, so it never contains excluded points while it is claimed to work.
- **The + turning into ×** in S3.3 (a 45° turn) is a small flourish under the slide's main device, the rectangles.
- **Recorded lines that break a rule, or are loose, left as recorded:**
  - **F04:** "A slope of at most c" means at most c in size; the screen writes `|\cos cx - \cos ca| \le c\,|x - a|`.
  - **F08:** "x y minus a b is at most …" means its size; the screen writes `|xy - ab|`. **F24:** "Cauchy–Schwarz bounds that" likewise bounds the size; the screen has the bars.
  - **F11:** "on a connected set" is glossed on screen as *any two points joined by a curve in the set*, the meaning used in the source.
  - **F22:** "Every linear function is:" leaves "uniformly continuous" understood; the banner writes it out.
  - **F28:** `[warm]` has no neutral reset after it; it is the last line of the video, so nothing follows for it to bleed into.
  - **F03 … F26:** "Problem one" … "Last one, problem ten" number the problems within this video, as the series allows; the screen matches (*Problem k of 10*).
  - No recorded line mentions the book, a chapter, a part, another video, or a numbered result.
- **Build notes (Manim storyboard, 2026-12-10).** What the Manim CE storyboard (`manim/`, page `storyboard/manim/index.html`) shows that differs from the plan above:
  - **Dock:** the toolkit dock sits bottom-right (chips right-aligned above the progress bar); banners stop short of its left edge.
  - **F02:** the pocket picture for each row is simplified to one small sketch per row.
  - **F05:** the two legs are light blue and teal; the merged *5m* tag sits beside the working, not on the picture.
  - **F07:** a dim copy of the bent blob stays in the δ disk after the push; for part (b) the three panels shrink upward instead of sliding left.
  - **F08:** the + copy lifts into a chip before it turns into ×.
  - **F09:** the box copies drop beside the card (x ≈ 1.6), not under it.
  - **F11:** the *connected* gloss is the last line of the Intermediate Value row, inside the card.
  - **F13:** "= 1" is the equation `r_0 + (1 - r_0) = 1` written at the left, not a brace over the segment. The top view is zoomed ×1.75 with a near-orthographic focal distance (400), so the rings stay sharp; after the move the r₀ label is pinned to the screen so the ball cannot hide it. The 3-D axes (and the z-axis line) fade out during the move, since seen from above their far ends crossed the top of the frame near the pill; the pinned r₀ label sits clear of the ball's rim.
  - **F15:** the scale bar shows bars of half-decade lengths, relabelled each decade; the edge labels (and the big axis tick) fade at s2, before the dive, because they would scale with the zoom. The scale bar fades with the "almost" arrow, which stops above the banner; the 0.0001/√2 labels sit outside the ball, above the slanted edge, and the radius label sits inside the ball in two lines. Checked at 1920×1080 at 4.4, 5.5 and 6.8 s and the end: strokes, dots and pinned chrome keep their size.
  - **F17:** the camera is fixed at φ = 62°, θ = −14°; the floor labels are pinned to the screen at projected positions. *z = x₂* labels the faint sheet and gives way to *the graph* on "cut". The Circumscribe on "edge." is a screen-pinned circle drawn and faded (a 3-D Circumscribe would lie flat in the floor).
  - **F18–F19:** in F19 the four statement cards shrink (to fit the strip, the inset and the disk); the inset graph of f along the segment sits between the cards and the disk. The value scale for (d) is horizontal, under the cards at the left (no room beside the tiny disk). *closed* fades when the counterexample formula writes. The level-ring labels sit inside the disk on the lower-left side of each arc.
  - **F20:** the reverse-triangle pocket draws X, Y and X − Y at s4 (20.88 s); the overhang is laid along X − Y from X's tip.
  - **F21:** the radius of the dashed circle is labelled *?* on a teal radius line.
  - **F22:** the plane's unit is 0.29 (√52 circle radius 2.09) so it clears the strip and the dock; *X, Y: for example* sits top-right outside the √52 circle; `F(X) - F(Y) = F(X - Y)` is written at the left, beside the (b) box.
  - **F23:** the plane note reads *n = 2 shown, for example*; on "vectors" the two arrows swing apart (C clockwise, X counter-clockwise).
  - **F24:** the spacing brackets carry one label, *each ½* (written `\tfrac12`), instead of a ½ on every bracket (0.41 apart, the labels collided).
  - **F25:** the readout is `\delta \approx` with the number in JetBrains Mono (rebuilt by `always_redraw`, not a `DecimalNumber`), with a dim `t =` readout under it; the note gives *for example: g(x, y) = xy, ε = ½* and *band |xy − t²| < ε*. The banner fade and the thumbnail run in one play (the 0.16 s between "A" and "fixed" is too short for two). After the move the base point label reads *(t, t)*.
  - **F26:** the outer rings are labelled ¼, ⅓, ½ at 60°; the inner rings' values are a note *values inside: 1, 2, 4* outside the disk; *‖X‖ = 2 / included* sits outside with a teal leader.
  - **F27:** the reverse-△ thumbnail sits left of `\le \|X - Y\|`; the graph is clipped at f = 1.15 so the window at r = 1 still meets it through its top. The ✗ on "steep," sits right of the window.
  - **F28:** each chip carries its problem number; the dimmed grid keeps outline ticks.

## Appendix E: Coverage

| Frame | Slide | Old beat | Source | Book pp. | PDF pp. |
|---|---|---|---|---|---|
| F01 | S0.1 How this works | 2.S0 | (series frame) | — | — |
| F02 | S1.1 Toolkit: continuity | 2.D | §2.2 continuity, components, building blocks | 78–83 | 87–92 |
| F03 | S2.1 Q: fill in the tolerances | 2.P1.Q | 2.27 | 91 | 100 |
| F04 | S2.2 W: (a) and (b), a slope bound | 2.P1.W1 | 2.27 (a), (b) | 91 | 100 |
| F05 | S2.3 W: (c), add the precisions | 2.P1.W2, 2.P1.T | 2.27 (c) | 91 | 100 |
| F06 | S3.1 Q: sums and products by composition | 2.P2.Q | 2.25 | 90–91 | 99–100 |
| F07 | S3.2 W: (a) and (b), chain the precisions | 2.P2.W1 | 2.25 (a), (b) | 90–91 | 99–100 |
| F08 | S3.3 W: (c) and (d), pick g | 2.P2.W2, 2.P2.T | 2.25 (c), (d) | 91 | 100 |
| F09 | S4.1 Q: built from continuous pieces | 2.P3.Q | 2.31 | 92 | 101 |
| F10 | S4.2 W: name the pieces | 2.P3.W, 2.P3.T | 2.31 | 92 | 101 |
| F11 | S5.1 Toolkit: sets and extremes | 2.E | §2.2 open, boundary, closed, bounded; Extreme Value Theorem; Intermediate Value (2.28) | 86–91 | 95–100 |
| F12 | S6.1 Q: an open cylinder | 2.P4.Q | 2.35 | 92 | 101 |
| F13 | S6.2 W: room before the wall | 2.P4.W, 2.P4.T | 2.35 | 92 | 101 |
| F14 | S7.1 Q: inside the triangle, barely | 2.P5.Q | 2.37 | 92 | 101 |
| F15 | S7.2 W: three distances | 2.P5.W, 2.P5.T | 2.37 | 92 | 101 |
| F16 | S8.1 Q: the highest point of a tilted disk | 2.P6.Q | 2.33 | 92 | 101 |
| F17 | S8.2 W: a tilted plane over the disk | 2.P6.W, 2.P6.T | 2.33 | 92 | 101 |
| F18 | S9.1 Q: true or false on the disk | 2.P7.Q | 2.29 | 91 | 100 |
| F19 | S9.2 W: three yes, one not necessarily | 2.P7.W, 2.P7.T | 2.29 | 91 | 100 |
| F20 | S10.1 Toolkit: uniform continuity | 2.F | §2.2 uniform continuity (p. 90); matrix norm, Cauchy–Schwarz from Ch. 1 | 90 | 99 |
| F21 | S11.1 Q: one δ for every point | 2.P8.Q | 2.39 | 92–93 | 101–102 |
| F22 | S11.2 W: the matrix norm does it | 2.P8.W, 2.P8.T | 2.39 | 92–93 | 101–102 |
| F23 | S12.1 Q: dot products are continuous | 2.P9.Q | 2.41 | 93 | 102 |
| F24 | S12.2 W: (a), one δ for all X | 2.P9.W1 | 2.41 (a) | 93 | 102 |
| F25 | S12.3 W: (b), add and subtract | 2.P9.W2, 2.P9.T | 2.41 (b) | 93 | 102 |
| F26 | S13.1 Q: 1/‖X‖ away from the origin | 2.P10.Q | 2.43 | 93 | 102 |
| F27 | S13.2 W: the bottom is at least 4 | 2.P10.W, 2.P10.T | 2.43 | 93 | 102 |
| F28 | S14.1 Ten answers | 2.S1 | (summary) | — | — |

Not covered, as in the old deck: the even problems, and the odd problems of the other two problem sets of the chapter (they belong to the series' other parts). The source key is on PDF pp. 434–441; the video never mentions it.

## Appendix F: Device ledger

One line per slide: its main device, and its showpiece if any. The recurring elements (chrome, countdown ring, toolkit card and dock, the question card / strip / answer box / banner, the δ ball and ε band) are not counted as devices; named callbacks are marked. No two problems share a main device.

| Slide | Main device | Showpiece |
|---|---|---|
| S0-1 | each subtitle word gets its picture (an ε band round *Tolerance*, a δ disk behind *Precision*); the strip built chip by chip, the ring's one quick demo | — |
| S1-1 | a pocket picture per toolkit row: the graph's exits from the band set δ (debut of the δ ball and ε band); a shadow swung onto its hypotenuse | — |
| S2-1 | the slope bound as a bow tie the graph never leaves | — |
| S2-2 | the bow tie as a gauge: a band in, an interval out (ε/2), and back (3δ) (bow tie callback) | — |
| S2-3 | a move split into two legs through a corner, each leg priced by its slope: 2m + 3m | — |
| S3-1 | three spaces in a row, two arrows, and the long way round g ∘ F | — |
| S3-2 | an η disk pushed through F into the δ disk, then crushed by g into the ε band | `ApplyPointwiseFunction` |
| S3-3 | xy − ab as the L-shaped area between two rectangles, cut into two strips | — |
| S4-1 | f as a sealed part, copied into three new parts with 3, 2 and 4 inputs | — |
| S4-2 | wiring diagrams round the sealed box, lit green from the inputs forward (sealed box callback) | — |
| S5-1 | one set annotated four ways: balls inside, straddling balls, an enclosing circle, flags and a path | — |
| S6-1 | the floor disk extruded along the free z into a cylinder with a dashed wall | — |
| S6-2 | the camera looks straight down the axis: the ball becomes a disk touching the wall | `move_camera` |
| S7-1 | three half-planes, and only their overlap stays; the point typed as it is read | — |
| S7-2 | a dive of ten thousand into the corner; three distances and a ball that fits | `MovingCameraScene` zoom |
| S8-1 | the floor disk swept out by its radius | — |
| S8-2 | a ladder of level lines climbing the tilted graph to its last touch | — |
| S9-1 | facts planted as flags on the disk; four claims dealt as cards | — |
| S9-2 | the counterexample's level rings spreading from (1, 0) to −65.3 on the far side | — |
| S10-1 | one δ disk cloned across a set, every copy the same size; the reverse triangle laid along | — |
| S11-1 | the matrix filled entry by entry as it is read | — |
| S11-2 | the unit circle swollen into an ellipse inside the √52 circle | `ApplyMatrix` |
| S12-1 | a pinned arrow and two loose ones | — |
| S12-2 | the level lines of C · X as evenly spaced stripes; a δ disk spans one band | — |
| S12-3 | the base point slides out between two hyperbolas and the δ disk shrinks (stripes callback) | `ValueTracker` + `always_redraw` |
| S13-1 | level rings of 1/‖X‖ crowding toward the origin, the crowded part ruled out | — |
| S13-2 | a rigid δ-by-ε window slid along 1/r, leaving through the top only where it is excluded (laid-along triangle callback) | — |
| S14-1 | ten answer chips turned into ticks in a 2 × 5 grid; the ring as the title's logo | — |
