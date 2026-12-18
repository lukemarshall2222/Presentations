# A Rung for Every Function *(working title)*
### Floors, remainders, polynomials, exponentials, logarithms, factorials, iterated logs and Fibonacci numbers, and where each one ranks

*An outline for one explainer video of Cormen, Leiserson, Rivest & Stein, Introduction to Algorithms, 3rd ed. (MIT Press, 2009; `material/Intro-to-Algs.pdf`), Chapter 3, "Growth of Functions": §3.2 Standard notations and common functions, its exercises, and Problems 3-1, 3-2, 3-3 and 3-6, with a cold open that sets up the five notations of §3.1. Book pp. 53–63, PDF pp. 74–84 (PDF page = book page + 21); the cold open draws on book pp. 44–51 (PDF pp. 65–72). This is part 2 of two standalone videos split on 2026-12-17 from the combined outline `../OUTLINE.md`; the other, *Between Two Curves* (`../part1/OUTLINE.md`), covers the chapter opening, §3.1 and Problems 3-4 and 3-5. Bracketed tags such as [§3.2] name the source and are for the builder only. Every number on screen or in the voice is recomputed by `../check/check.py` (185 checks, all passing; Appendix A).*

A rendered video (Manim Community Edition 0.22.1, 1920×1080, 30 fps) of 21 scenes, with a new ElevenLabs voiceover: Clyde, `eleven_multilingual_v2` for drafts and `eleven_v4` for the final.
- **It is standalone.** It assumes no other video and never mentions one. The screen and the voice never say "the book", "the chapter", "section", "figure", "exercise", "problem 3-3", a chapter number, "part two", "last time", "as we saw", "previous video" or "the authors". The five notations it uses (Θ, O, Ω, o, ω) are set up in its own cold open, each in a plain sentence with a picture, and never referred to as something seen elsewhere.
- **No people are named or drawn.** Stirling's approximation keeps its name, as the standard name of a formula, with no portrait or date.
- **Every number is exact** and recomputed by `../check/check.py` (Appendix A). Numbers rounded for display carry ≈ or "about". Pictures that are not in the source, such as the cold open's n² + 6n and the outro's 3n² + 5n, the polynomial 4n³ − 2n + 7, the road profile, the scoreboard and the five-slot ring, carry a small *for example* or *illustration* label.
- **It clarifies or flags two things in the source** (Appendix A.2): the iterated function that is not defined (√n down to 1), and the one place the notation describes x → 0 rather than n → ∞.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after the audio, then a 0.3 s hold; no end holds).
- **Two pause beats,** S3.3 and S5.4, each a `<gap 4>` in the voiceover with the 4-second countdown ring top-right, a tick each second and a chime when it empties. During the gap only the ring moves, and nothing else sits in the top-right corner while it is up.
- **One animation per slide.** Each scene is one slide, and its animation is written directly under it (*Animation, slide S3-2 · …*). Steps are keyed to the voiceover's cues (*s2*) and to quoted words (*on "fourteen"*), and the quoted words appear in the order the narration speaks them; the recording's word timestamps fix the times. The rules for those animations:
  - Each one shows the idea the narration is on at that moment. None is decoration.
  - At most one moving idea at a time, and it moves only while the narration is on it. Nothing moves while nothing is said.
  - Steps keyed to words sit at least ~0.6 s apart, and no multi-step move is planned in under a second. Where two words fall closer than that in the recording, the later step folds into the earlier one, never the reverse.
  - **Plain diagram motion is the main language.** Where a slide uses a metaphor, it comes from **a long road and a ladder beside it**: milestones, a road profile over a hill, a clamp that holds a function between two multiples, a rail that chips click onto, the rungs of a ladder. The road is never a race and never a conveyor.
  - **No device is used twice** in this video, except the four recurring elements below and the callbacks named as callbacks: the clamp (S0.1, recalled in S8.1), the tower of twos (S5.2, recalled in S5.4), and the thirty scattered functions (S7.1, recalled in S7.2).
  - **Nothing repeats an earlier video's signature device** (`REMOTION_GUIDE.md` §11, the calculus outlines' Appendix F and the Ch. 1 outline's Appendix F): no race clock, no cabinets, no pigeonhole rack, no candidate meter, no balance beam, no stacked chips, no tape measures, no crossover that moves as a constant shrinks, no log-scaled axis, no conveyor, no glow on outliers, no line-to-curve morph, no staircase, no stamp, no protractor, no card gallery as the outro, no camera tipping edge-on, no grid crushed onto a line, no terms gliding through a matching transform. Verdicts are small ✓ and ✗ marks beside a number or a shape, never a slide's main idea.
- **Showpiece moves:** three, each used once, for one meaning, on the slide where it means most. They were chosen against the Ch. 1 video's five (ZoomedScene, DiGraph `change_layout`, ConvexHull, ValueTracker crossover, LogBase axes) and the three that *Between Two Curves* uses (the `get_area` band, the moving curtain, the camera climb), so none does the same thing for the same meaning:
  - **`DecimalNumber` and `Integer` readouts driven by an updater** (S4-1): a tracker on n runs from 1 to 10, and the readouts n!, Stirling's formula and their ratio tick with it; the ratio closes in on 1 (1.084 → 1.017 → 1.008) and ends framed by e^{1/121} and e^{1/120}. *Stirling's error shrinking. (The tracker drives readouts only, never a chart; there is no crossover.)*
  - **`Arc` golden-ratio construction** (S6-1): squares of sides 1, 1, 2, 3, 5, 8, 13 and 21 tile a 21 × 34 rectangle, and a quarter `Arc` in each joins into one spiral, while the rectangle's proportions settle toward φ. *Fibonacci numbers and the golden ratio.*
  - **A `SurroundingRectangle` sweep down a ranked list** (S7-2): the thirty functions of the ranking problem stand in 24 rungs, and one teal frame steps down them rung by rung as the voice names them, from 2^{2^{n+1}} to the constant 1. *The full order of growth.*

  Everything else is plain Manim motion: `Create`, `Write`, `FadeIn`/`FadeOut`, `.animate`, `GrowArrow`, `GrowFromEdge`, `GrowFromCenter`, `Rotate`, `MoveAlongPath`, `ReplacementTransform`, `TransformFromCopy`, `LaggedStart`, `Indicate`, `Circumscribe`, `Flash`, and the rate functions. Rules for the rest of the video:
  - No slide fills an area between two plotted curves, and no slide slides a curtain across axes.
  - No other slide drives readouts or figures from a tracker. Counts elsewhere change by `ReplacementTransform` of a label; the clamp in S0.1 and S8.1 is re-seated by `UpdateFromAlphaFunc`, not a tracker; and the countdown ring's own tracker is part of the kit.
  - No other slide draws arcs in squares or a spiral.
  - No other slide sweeps a frame along a list; elsewhere a highlight is an `Indicate` or a colour change.
  - No axis anywhere is log-scaled. S2.2 plots the *log of a ratio* on ordinary axes (a value, not a scale); S3.2 compares a log with a root on a scoreboard of numbers instead of a chart.
  - No slide moves the camera, and there is no `ThreeDScene` in this video.
- **Labels:** anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A lists them.
- **Maths on screen:** `MathTex`, with real subscripts (`c_1`, `n_0`, `F_{10}`, `a_d`), `\lg n` with a one-time caption *lg = log base 2*, `\le` not a typed ≤ in maths, `n!`, `2^{n+1}`, `\lg^* n`, `\lg^{(i)} n` against `\lg^i n`, `\lfloor x \rfloor`, `\lceil x \rceil`, `\phi`, `\hat\phi`. Fractions are `\tfrac{1}{2}` or 1/2, never ½. Use ⇒ (`\Rightarrow`) where an arrow is needed, never ⟹.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | About **12½ min**: 21 scenes in 9 sections (7 plus a cold open and an outro), two 4 s pauses. 9,944 characters of voiceover at 13.5 per second is 12:17, plus 8 s of pauses and ~0.6 s per scene (13 s), **≈ 12:37**. Five voiceover trims (Appendix D) brought it down from ≈ 12:56 without dropping a topic. |
| **Assumed audience** | Someone who has met running times like n² and n log n and wants to know which of the common functions grow faster than which. It needs school algebra, exponents and logarithms at the level of "log base two of 1024 is 10", and no calculus beyond the word "limit". The five notations are set up in the cold open. |
| **Thesis** | Compared up to constant factors, the functions that keep turning up in algorithms fall into a ladder: iterated logs, logs, polylogs, polynomials, exponentials, factorials and double exponentials, each class beating every one below it. Along the way, floors, ceilings and remainders keep counts whole, a log changes base by a constant factor, Stirling's formula pins down n!, log star barely moves, and Fibonacci numbers grow like powers of φ. |
| **One-line answer** | Any exponential beats any polynomial: n¹⁰ leads 2ⁿ by a factor of over seventeen million near n = 14, yet from n = 59 on 2ⁿ leads for good. |

**Terminology (each gets a plain-English caption the first time it is said):**
- **Θ**, **O**, **Ω**, **o**, **ω** (set up in the cold open, one caption each), **n₀**.
- **Monotonically increasing / decreasing**, **strictly increasing**; **floor**, **ceiling**; **mod**, **remainder**, **equivalent modulo n**.
- **Polynomial**, **degree**, **polynomially bounded**; **exponential**, **e**; **logarithm** (lg, ln), **polylogarithmically bounded**; **factorial**, **Stirling's approximation**.
- **Functional iteration** f⁽ⁱ⁾, **iterated logarithm** lg\*; **Fibonacci numbers**, **golden ratio** φ and its **conjugate** φ̂.

### Notation on screen
- **The five notations** appear in the cold open as one-line statements about real functions (`n^2 + 6n = \Theta(n^2)`, `n = o(n^2)`, …), not as set definitions; later slides use them the same way.
- **Logs:** `\lg n`, `\ln n`, `\lg^k n = (\lg n)^k`, `\lg\lg n`, `\lg^{(i)} n`, `\lg^* n`. A one-time caption *lg = log base 2* (S0.2) and *ln = natural log, base e* (S3.1).
- **Never more than ~3 lines of formal definition** on screen at once. Lists build one item at a time.
- **Big numbers** are set in JetBrains Mono with comma grouping (`3,628,800`, `65,536`), and powers in `MathTex` (`2^{65{,}536}`, `10^{80}`).

### Visual language
- **Ground and type,** as in the calculus kit: near-black ground `#16181d`, warm ink `#ebe7e0`, dim ink `#8b919c`, hairline `#343a46`, grid lines `#262b34`. Prose in **Figtree**; numbers, readouts and tallies in **JetBrains Mono**; maths in **`MathTex`** (TinyTeX). Noto Sans covers any symbol Figtree lacks (⌊ ⌋, ≡, ≈, ⇒ in captions).
- **Colour code:**
  - **blue `#6aa9ff`:** the function under study, f(n): the curve being classified, the values being fed in, the tokens;
  - **amber `#ffbf5e`:** answers: the class (`Θ(n²)`), the result of a check, the chips on the growth rail, the ranked ladder once swept; and the countdown ring;
  - **lilac `#b39dff`:** operations and procedures: the log and iteration machines, the lever, the knocks on the tower;
  - **teal `#5fd3e0`:** yardsticks and measurement: the clamp, the constants c, c₁, c₂, n₀, the n₀ milestone, the sweep frame, ratios and readouts;
  - **red `#ff6b6b`:** failure and blow-up: a bound that breaks, a ✗;
  - **green `#5fd99a`:** a checked claim;
  - **paper `#c9ced6`** for plain numbers and **slate `#9aa3b5`** for frames, roads, rails, rungs and unlit things.
- **Motion:** one new idea per beat; formulas change in place, never cut; every definition is followed at once by a worked instance with real numbers or a real picture.

### Recurring elements (not counted as devices)
1. **The chrome:** a section pill top-left and a segmented progress bar along the bottom, one segment per scene grouped by section, the current one lit (the calculus kit's `chrome`).
2. **The countdown ring:** amber, 4 s, top-right, a tick per second and a chime when it empties. S3.3 and S5.4 only.
3. **The n₀ milestone:** a small teal milestone post, a rounded stone with `n_0` cut in it (and its value once known), planted on an n-axis with a dashed line rising from it. It debuts in S0.1 (at 6) and appears in S2.2 (at 59) and S8.1 (at 5).
4. **The growth rail:** a slim slate rail standing at the right edge, onto which small amber chips click in their order of growth, slowest at the bottom. It slides in only when a slide places a new chip, and out again: S2.1 (its debut: `n`, `n^2`, `n^3`), S2.2 (`2^n`), S3.2 (`\lg n`, `\lg^2 n`, `\sqrt n`), S4.2 (`n!`), S5.2 (`\lg^* n`), S6.2 (`F_n`), and S8.1 (all ten). Final order, bottom to top: `\lg^* n`, `\lg n`, `\lg^2 n`, `\sqrt n`, `n`, `n^2`, `n^3`, `F_n`, `2^n`, `n!`. It is not the S7.2 ranked ladder, which is a showpiece.

### Running examples (all from the source unless labelled; every figure in Appendix A)
- **The clamp (S0.1, illustration):** n² + 6n lies between n² and 2n² from n = **6** on (equal to 2n² = **72** at n = 6); at n = 20: 400 ≤ **520** ≤ 800.
- **The two strict ones (S0.2, illustration):** n/n² = 1/n: **0.1** at n = 10, **0.01** at 100; n²/n = n: **10** at n = 10, **100** at 100.
- **Floors and mod (S1):** ⌊3.7⌋ = 3, ⌈3.7⌉ = 4, ⌊−2.3⌋ = −3, ⌈−2.3⌉ = −2; ⌈7/2⌉ + ⌊7/2⌋ = 4 + 3 = 7; ⌈⌈23/2⌉/3⌉ = ⌈12/3⌉ = 4 = ⌈23/6⌉; 17 mod 5 = 2, −7 mod 5 = 3, 22 mod 5 = 2.
- **Polynomial against nᵏ (S2.1, illustration):** p(n) = 4n³ − 2n + 7, p(100) = 3,999,807; p/n⁴ ≈ 0.04, p/n³ ≈ 4, p/n² ≈ 400.
- **The hill (S2.2, illustration):** 10 lg n − n peaks at n = 14 (≈ 24.1; 14¹⁰/2¹⁴ ≈ **1.77 × 10⁷**), crosses zero between 58 and 59; 2ⁿ > n¹⁰ for every n ≥ **59**.
- **e (S2.3):** partial sums 2, 2.5, 2.667, 2.708, 2.717, 2.718; (1 + 1/n)ⁿ: 2, 2.594 (n = 10), 2.705 (100), 2.717 (1000).
- **Logs (S3.1):** n = 256: lg n = 8, lg² n = 64, lg lg n = 3, lg n + 2 = 10 (not lg 258 ≈ 8.01); lg 4096 = 12, log₈ 4096 = 4.
- **Slow logs (S3.2):** ln 1.5 ≈ 0.405, between 1/3 and 1/2; scoreboard lg² n against √n: 16/4, 64/16, 144/64, **256/256** at n = 65,536, 400/1024, 1600/1,048,576.
- **First pause (S3.3):** c = 3, n = 8: 3^{lg 8} = 27 = 8^{lg 3}.
- **Stirling (S4.1):** ratio n!/Stirling(n): **1.084** (n = 1), **1.017** (5), **1.008** (10); 10! = **3,628,800**, Stirling(10) ≈ 3,598,695.6, 0.83 % short; e^{1/121} ≈ 1.008299 < 1.008365 < e^{1/120} ≈ 1.008368.
- **Factorial's place (S4.2):** 2¹⁰ = 1,024 < 10! < 10¹⁰; lg 10! ≈ 21.8, 10 lg 10 ≈ 33.2, 5 lg 5 ≈ 11.6.
- **Iteration and lg\* (S5.1, S5.2):** doubling 5: 10, 20, 40; lg⁽²⁾ 16 = 2, lg² 16 = 16; lg\* of 2, 4, 16, 65,536, 2^{65,536}: **1, 2, 3, 4, 5**; 2^{65,536} has **19,729** digits.
- **Counting down from 65,536 (S5.3):** n − 1 to 0: 65,536; n/2 to 1: 16; √n to 2: 256, 16, 4, 2 (4); √n toward 1 from 2: 1.414, 1.189, 1.091, 1.044, never reaching 1.
- **Second pause (S5.4):** n = 2^{65,536}: lg\* n = 5, lg\*(lg n) = 4, lg(lg\* n) = lg 5 ≈ 2.32.
- **Fibonacci (S6):** 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55; squares tile 21 × 34; 34/21 ≈ 1.619; φ ≈ 1.61803, φ̂ ≈ −0.61803; φ̂ powers −0.618, 0.382, −0.236; φ¹⁰/√5 ≈ **55.0036**.
- **Unmasked at n = 256 (S7.1):** (√2)⁸ = 16, 4⁸ = 65,536, 256^{1/8} = 2, 8⁸ = 16,777,216 = 256³.
- **The ranking (S7.2):** 30 functions, **24** classes (Appendix A.1).
- **The outro's new chip (S8.1, illustration):** 3n² + 5n lies between 3n² and 4n² from n = **5** on (equal to 4n² = 100 at n = 5).

### Pause beats (4 s countdown ring each)
1. **S3.3, The same function.** For a constant c > 1, which of O, o, Ω, ω, Θ hold between n^{lg c} and c^{lg n}? *(They are equal, since a^{log_b c} = c^{log_b a}: O, Ω and Θ hold; o and ω don't. Check: c = 3, n = 8 gives 27 both ways.)* [Problem 3-2(e)]
2. **S5.4, Log of star, or star of log?** Which is asymptotically larger: lg(lg\* n) or lg\*(lg n)? *(lg\*(lg n) = lg\* n − 1, which is much larger than lg(lg\* n). At n = 2^{65,536}: 4 against ≈ 2.32.)* [Exercise 3.2-5]

### YouTube chapters (from the sections)
0:00 Cold open · Floors, ceilings and remainders · Polynomials and exponentials · Logarithms · Factorials · Applied again · Fibonacci and the golden ratio · The whole ladder · Outro. (`meta.py` fills in the times from the render.)

---

## S0. Cold open (~1.1 min) *[§3.1, recapped; illustration]*

**S0.1: A ceiling, a floor, or both** [§3.1, pp. 44–48, Figure 3.1; illustration]
- To compare growth, ignore constant factors and small inputs. (The opening question, n¹⁰ or 2ⁿ, is answered in S2.2.)
- n² + 6n (*for example*) stays between n² and 2n² from n = 6 on: Θ(n²), held between two constant multiples of n² from some n₀ on. At n = 6 it touches 2n² (72); at n = 20, 400 ≤ 520 ≤ 800.
- The upper multiple alone, a ceiling, makes it O(n²); the lower alone, a floor, makes it Ω(n²).

*Voiceover (F01):*
> Which grows faster: n to the tenth, or two to the n? To answer that exactly, we compare growth while ignoring constant factors and small inputs. {s1} Take n squared plus six n. From n equals six on, it stays between n squared and two n squared. {s2} That's theta of n squared: held between two constant multiples of n squared, from some point n nought on. {s3} Keep only the upper multiple, a ceiling, and that's O. {s4} Keep only the lower one, a floor, and that's omega.

*Animation, slide S0-1 · A clamp riding the curve*
- On "n to the tenth," `n^{10}` writes at top centre in blue; on "two to the n?" `2^n` beside it, with an amber `?` between them. On "constant factors" a small slate tag sets under the pair, *constant factors: ignored*; on "small inputs." a second, *small n: ignored*.
- s1: the pair and its tags shrink into the top-left corner. On "six n." axes set across the screen (n from 0 to 20, ticks every 5; y from 0 to 800, ticks every 200), and the blue curve `n^2 + 6n` draws (*for example*); on "six on," the n₀ milestone (recurring element 3, its debut) plants at n = 6 with its dashed line; on "between" the dashed teal curve `n^2` draws under the blue one; on "two n squared." the dashed teal `2n^2` draws above it, meeting the blue curve at n = 6, where a small dot reads `72`.
- **The device: a teal clamp whose two jaws ride the two multiples of n²** (recalled in S8.1). s2: on "theta of n squared:" a C-shaped teal clamp sets at n = 6, its upper jaw on `2n^2` and its lower jaw on `n^2`, the blue curve running through its throat; on "constant multiples" the jaws are tagged `c_2 = 2` and `c_1 = 1`; on "n nought on." the clamp slides right to n = 20 (1.2 s; `UpdateFromAlphaFunc` re-seats both jaws on their curves at each n, so the clamp opens as the curves part), and the blue curve never touches a jaw. At its stop a readout sets, `400 \le 520 \le 800` (*n = 20*), and `n^2 + 6n = \Theta(n^2)` writes top-right in amber.
- s3: on "upper multiple," the lower jaw unscrews and drops away, and the upper jaw alone flashes: a ceiling; on "that's O." `n^2 + 6n = O(n^2)` writes under the Θ line.
- s4: on "lower one," the upper jaw lifts away and the lower jaw returns alone: a floor; on "that's omega." `n^2 + 6n = \Omega(n^2)` writes under it, and the three amber lines get a green ✓ each, top to bottom (`LaggedStart`, 1 s).

**S0.2: Strictly smaller, strictly larger, and what's ahead** [§3.1, pp. 50–51; §3.2]
- Little o: f(n)/g(n) heads to 0. n/n² = 1/n is 0.1 at n = 10 and 0.01 at n = 100, so n = o(n²).
- Little ω: f(n)/g(n) grows without bound. n²/n = n is 10 at n = 10 and 100 at n = 100, so n² = ω(n).
- Ahead: floors and ceilings, polynomials, exponentials, logarithms, factorials and a few stranger functions, ranked by growth.

*Voiceover (F02):*
> Two more are strict. {s1} Little o means f over g heads to zero: n over n squared is a tenth at ten, and a hundredth at a hundred. {s2} Little omega means f over g grows without bound: n squared over n is ten at ten, and a hundred at a hundred. {s3} With these five, we can meet the functions that keep turning up: floors, polynomials, exponentials, logarithms, factorials and a few stranger ones, and rank them, rung by rung.

*Animation, slide S0-2 · One ratio sinks to zero, the other runs off the top*
- On "strict." the end state of S0.1 sits small at the top left, its three amber lines stacked, and two more amber symbols, `o` and `\omega`, set beside them, dim.
- **The device: two small panels of the ratio f(n)/g(n) against n, on plain axes with a slate zero line: in one the ratio sinks onto the line, in the other it runs off the top.** s1: on "heads to zero:" `o` lights, and the left panel sets (n from 1 to 100, ticks every 25; ratio from 0 to 1) with the blue curve `n/n^2 = 1/n` drawing down toward the zero line; on "a tenth" a dot at n = 10 lights with the readout `0.1`; on "a hundredth" a dot at n = 100, `0.01`, almost on the line, and the tag `n = o(n^2)` sets under the panel.
- s2: on "grows without bound:" `\omega` lights, and the right panel sets (n from 0 to 30, ticks every 10; ratio from 0 to 20) with the blue line `n^2/n = n` drawing up to the panel's top edge at n = 20 and on past it as an arrow; on "ten at ten," a dot at n = 10, readout `10`; on "a hundred at a hundred." a readout `100` (*n = 100*) sets above the panel at the arrow's tip, and the tag `n^2 = \omega(n)` under the panel.
- s3: the two panels shrink and lift. Small slate tags drop one by one into a loose pile at the lower right as the families are named: on "floors," `\lfloor x \rfloor`; on "polynomials," `n^2`; on "exponentials," `2^n`; on "logarithms," `\lg n`, with the one-time caption *lg = log base 2*; on "factorials" `n!`; on "stranger" two more, `\lg^* n` and `F_n`. On "rung by rung." a dim slate ladder with empty rungs draws beside the pile.

---

## S1. Floors, ceilings and remainders (~1.3 min) *[§3.2]*

**S1.1: Monotone, floor, ceiling** [p. 53–54, eq. 3.3]
- Monotonically increasing: m ≤ n ⇒ f(m) ≤ f(n); strictly increasing: m < n ⇒ f(m) < f(n); decreasing likewise.
- ⌊x⌋ is the greatest integer ≤ x, ⌈x⌉ the least integer ≥ x: ⌊3.7⌋ = 3, ⌈3.7⌉ = 4; ⌊−2.3⌋ = −3, ⌈−2.3⌉ = −2. x − 1 < ⌊x⌋ ≤ x ≤ ⌈x⌉ < x + 1.
- For any integer n, ⌈n/2⌉ + ⌊n/2⌋ = n: 4 + 3 = 7. Both functions are monotonically increasing.

*Voiceover (F03):*
> Monotonically increasing means a larger input never gives a smaller output; strictly increasing, always a larger one. {s1} The floor of x is the greatest integer at most x; the ceiling, the least integer at least x. {s2} For three point seven, the floor is three and the ceiling four. {s3} For minus two point three, they're minus three and minus two: the floor always goes down. {s4} Both are within one of x. And the ceiling of n over two plus its floor is n: for seven, four plus three.

*Animation, slide S1-1 · Snapping to the posts*
- On "Monotonically increasing" a small curve rises top-left with one flat stretch, tagged *increasing*; on "strictly increasing" a second beside it rises with no flat stretch, tagged *strictly*.
- **The device: a ruler of integer posts from −4 to 5 (plain slate ticks), a blue bead for x, and two amber clips that snap to the posts.** s1: on "floor of x" an amber clip labelled `\lfloor x \rfloor` hangs under the ruler; on "the ceiling," a second, `\lceil x \rceil`.
- s2: on "three point seven" the bead `x = 3.7` drops onto the ruler; on "is three" the floor clip snaps left to post 3; on "four." the ceiling clip snaps right to post 4.
- s3: on "minus two point three," the bead slides to −2.3; on "minus three" the floor clip snaps to −3, away from zero; on "minus two:" the ceiling clip to −2. On "goes down." the floor clip flashes.
- s4: on "within one" teal brackets on both sides of the bead show the two gaps, each `< 1`, and `x - 1 < \lfloor x \rfloor \le x \le \lceil x \rceil < x + 1` writes above the ruler. On "for seven," seven blue dots set in a row; on "four plus three." they part into a pile of 4, `\lceil 7/2 \rceil`, and a pile of 3, `\lfloor 7/2 \rfloor`.

**S1.2: Nesting and remainders** [p. 54, eqs. 3.4–3.9]
- ⌈⌈x/a⌉/b⌉ = ⌈x/(ab)⌉ and ⌊⌊x/a⌋/b⌋ = ⌊x/(ab)⌋: with x = 23, a = 2, b = 3, both sides are 4 (ceilings) and 3 (floors).
- a mod n = a − n⌊a/n⌋, and 0 ≤ a mod n < n: 17 mod 5 = 2; −7 mod 5 = 3.
- a ≡ b (mod n) when a and b leave the same remainder, equivalently when n divides b − a: 17 ≡ 22 (mod 5).

*Voiceover (F04):*
> Floors and ceilings nest: rounding up after dividing by a, then by b, matches dividing by a times b and rounding up once. {s1} Twenty-three over two, rounded up, is twelve; twelve over three is four; twenty-three over six, rounded up, is four as well. {s2} The floor gives remainders: a mod n is a minus n times the floor of a over n. Seventeen mod five is two. {s3} Even minus seven gets a remainder from zero to four: minus seven mod five is three. {s4} Seventeen and twenty-two are equivalent mod five: same remainder, and five divides their difference.

*Animation, slide S1-2 · Bundles, then a ring of five*
- On "nest:" `\big\lceil \lceil x/a \rceil / b \big\rceil = \lceil x/(ab) \rceil` writes at the top.
- s1: on "Twenty-three over two," 23 blue dots set in a row and teal loops bundle them in pairs: eleven pairs and one dot alone, which still gets a loop (rounding up); on "twelve;" the count `12`. On "over three" the 12 bundles are bundled again in threes: on "four;" `4`. On "twenty-three over six," a second row of 23 dots is bundled straight into sixes, three full and one partial; on "as well." `4`, and a green ✓ joins the two 4s.
- **The device: a ring of five slots, numbered 0 to 4, round which tokens walk.** s2: on "a mod n" `a \bmod n = a - n \lfloor a/n \rfloor` writes and the ring sets at the right; on "Seventeen" a blue token walks round the ring from slot 0, seventeen steps (three full turns and two more); on "two." it stops in slot 2, which lights amber.
- s3: on "minus seven" a second token walks backwards seven steps from slot 0, once round and two more; on "three." it stops in slot 3, which lights.
- s4: on "twenty-two" a third token walks 22 steps and lands in slot 2 beside the first; on "difference." `22 - 17 = 5` writes, with `17 \equiv 22 \pmod 5`.

---

## S2. Polynomials and exponentials (~2.0 min) *[§3.2; Problem 3-1]*

**S2.1: Polynomials against n to the k** [p. 55; Problem 3-1]
- A polynomial of degree d: p(n) = Σ a_i nⁱ with a_d ≠ 0. If a_d > 0, p(n) = Θ(n^d).
- Against nᵏ: k > d gives o (and O); k = d gives Θ; k < d gives ω (and Ω). For 4n³ − 2n + 7 at n = 100: ratio ≈ 0.04 (k = 4), ≈ 4 (k = 3), ≈ 400 (k = 2).
- Polynomially bounded: f(n) = O(nᵏ) for some constant k.

*Voiceover (F05):*
> A polynomial of degree d sums terms a i times n to the i, up to n to the d, with a nonzero leading coefficient. {s1} If that's positive, it's theta of n to the d. {s2} Compare four n cubed minus two n plus seven with n to the k. With k equal to four, at a hundred the ratio is about zero point zero four, and shrinking: little o. {s3} With k equal to three, it's about four: theta. With k equal to two, about four hundred and climbing: little omega. {s4} A function is polynomially bounded if it's O of n to the k for some constant k.

*Animation, slide S2-1 · A lever on the k track*
- On "degree d" `p(n) = \sum_{i=0}^{d} a_i n^i,\ a_d \ne 0` writes top-left.
- s1: on "positive," `a_d > 0 \Rightarrow p(n) = \Theta(n^d)` writes beneath.
- **The device: a slate track marked k = 1 to 5, a fixed teal post at d = 3, a lilac lever that slides along it, and five lamps above: `O`, `o`, `\Theta`, `\Omega`, `\omega`.** s2: on "four n cubed" `4n^3 - 2n + 7` writes in blue (*for example*); on "k equal to four," the lever slides to 4; on "zero point zero four," a teal readout `p(100)/100^4 \approx 0.04`; on "little o." the lamps `O` and `o` light green.
- s3: on "k equal to three," the lever slides onto the post; on "about four:" the readout `\approx 4`; on "theta." the lamps `O`, `\Theta` and `\Omega` light. On "k equal to two," the lever slides to 2; on "four hundred" `\approx 400`; on "little omega." the lamps `\Omega` and `\omega` light.
- s4: on "polynomially bounded" a teal bar sets over the track, *O(nᵏ) for some k*; on "some constant k." the growth rail (recurring element 4, its debut) slides in at the right edge, and chips `n`, `n^2`, `n^3` click onto it in order.

**S2.2: Any exponential beats any polynomial** [p. 55–56, eq. 3.10]
- aᵐaⁿ = a^{m+n}, (aᵐ)ⁿ = a^{mn}, a⁰ = 1, a⁻¹ = 1/a; for a ≥ 1, aⁿ is increasing in n.
- For a > 1 and any b: lim n^b/aⁿ = 0, so n^b = o(aⁿ).
- n¹⁰ against 2ⁿ: lg of the ratio is 10 lg n − n. It peaks at n = 14 (n¹⁰ ahead by ≈ 1.77 × 10⁷), crosses zero between 58 and 59, and falls for good: 2ⁿ > n¹⁰ for all n ≥ 59.

*Voiceover (F06):*
> Exponentials follow the familiar rules: a to the m, all to the n, is a to the m n. {s1} The key fact: for any base above one, n to the b over a to the n goes to zero. Any exponential beats any polynomial. {s2} Try n to the tenth against two to the n, and follow the log of their ratio: ten log n, minus n. {s3} It climbs at first: near fourteen, n to the tenth leads by a factor of over seventeen million. {s4} Then it heads downhill: from fifty-nine on, two to the n leads for good.

*Animation, slide S2-2 · Over the hill to sea level*
- On "familiar rules:" `a^m a^n = a^{m+n}` writes top-left; on "all to the n," `(a^m)^n = a^{mn}` beneath.
- s1: on "goes to zero." `\lim_{n\to\infty} n^b / a^n = 0` writes in amber; on "beats" `n^b = o(a^n)` beside it.
- **The device: a road profile over a hill, sea level marking "equal".** s2: on "n to the tenth" axes set (n from 0 to 80, ticks every 20; y from −30 to 30, ticks every 10, the y-axis labelled *lg of the ratio*), with a dashed teal line at y = 0, *sea level: equal*; on "ten log n, minus n." the blue curve `10\lg n - n` draws from n = 1.
- s3: on "climbs" a small amber marker rides up the curve (`MoveAlongPath`); on "fourteen," it stops at the top, n = 14, y ≈ 24.1, with the readout `14^{10}/2^{14} \approx 1.77 \times 10^{7}`.
- s4: on "downhill:" the marker rides down; on "fifty-nine" it crosses sea level between 58 and 59, and the n₀ milestone (recurring) plants at 59, tagged `2^n > n^{10}`; on "for good." the curve falls on past the bottom-right, and the growth rail (recurring) slides in with `2^n` clicking on above `n^3`.

**S2.3: The number e** [p. 55–56, eqs. 3.11–3.14]
- e = 2.71828…; eˣ = 1 + x + x²/2! + x³/3! + ⋯. At x = 1 the partial sums are 2, 2.5, 2.667, 2.708, 2.717, 2.718.
- eˣ ≥ 1 + x; for |x| ≤ 1, 1 + x ≤ eˣ ≤ 1 + x + x². So eˣ = 1 + x + Θ(x²) as x → 0.
- lim (1 + x/n)ⁿ = eˣ: at x = 1, 2 (n = 1), 2.594 (n = 10), 2.717 (n = 1000).

*Voiceover (F07):*
> One base comes up again and again: e, about two point seven one eight. {s1} e to the x is one, plus x, plus x squared over two factorial, and so on. At x equals one the sums climb: two, two point five, two point six six seven, two point seven oh eight. {s2} e to the x is never below one plus x, and between minus one and one it's at most one plus x plus x squared. {s3} So near zero, e to the x is one plus x plus theta of x squared: here the notation describes x going to zero. {s4} Another route: one plus one over n, to the n. At ten it's two point five nine four; at a thousand, two point seven one seven.

*Animation, slide S2-3 · Two ways up to e*
- On "two point seven one eight." a dashed amber line sets across the upper third, `e = 2.71828\ldots`.
- **The device: two columns of markers climbing toward that line, one per route.** s1: on "one, plus x," the series writes top-left, `e^x = 1 + x + \tfrac{x^2}{2!} + \tfrac{x^3}{3!} + \cdots`; the left column's blue markers set as the sums are said: on "two," `2`; on "two point five," `2.5`; on "two point six six seven," `2.667`; on "two point seven oh eight." `2.708`, and two more follow at once, `2.717` and `2.718`, nearly touching the line.
- s2: the columns slide right and a small plot sets at the left on [−1, 1]: on "one plus x," the teal line `1 + x` and the blue curve `e^x` above it, touching at 0; on "x squared." the teal parabola `1 + x + x^2` draws, above `e^x` across [−1, 1].
- s3: on "theta of x squared:" `e^x = 1 + x + \Theta(x^2)` writes under the plot; on "going to zero." a small teal arrow `x \to 0` under it.
- s4: on "Another route:" `\lim_{n\to\infty}(1 + x/n)^n = e^x` writes, with `x = 1` lit under it, and the right column's first marker sets at `2` (n = 1); on "one over n," the term `(1 + 1/n)^n` boxes; then on "ten" `2.594`; on "a thousand," `2.717`.

---

## S3. Logarithms (~1.9 min) *[§3.2; Problem 3-2]*

**S3.1: Names and rules** [p. 56–57, eqs. 3.15–3.16]
- lg n = log₂ n, ln n = log_e n, lgᵏ n = (lg n)ᵏ, lg lg n = lg(lg n). A log applies only to the next term: lg n + k is (lg n) + k.
- a = b^{log_b a}, log_c(ab) = log_c a + log_c b, log_b aⁿ = n log_b a, log_b a = log_c a / log_c b, log_b(1/a) = −log_b a, log_b a = 1/log_a b, a^{log_b c} = c^{log_b a}.
- Changing base changes a log by a constant factor (lg 4096 = 12, log₈ 4096 = 4), so inside O just write lg n. Base 2 suits algorithms that split problems in two.

*Voiceover (F08):*
> Logarithms. Base two gets a short name, and so does base e, the natural log. {s1} Log squared of n is log n, squared; log log n is the log of the log. At two hundred and fifty-six, log n is eight, its square sixty-four, and log log n three. {s2} A log applies only to the next term: log n plus two is ten. {s3} The key rule is change of base: log base b of a is log base c of a, over log base c of b. {s4} Log base two of four thousand and ninety-six is twelve; log base eight is twelve over three: four. {s5} The base only changes a constant factor, so inside O it doesn't matter.

*Animation, slide S3-1 · One curve, squashed by a constant*
- On "short name," `\lg n = \log_2 n` writes top-left; on "natural log." `\ln n = \log_e n` beneath, with the one-time caption *ln = natural log, base e*.
- s1: on "Log squared" `\lg^2 n = (\lg n)^2`; on "log of the log." `\lg\lg n = \lg(\lg n)`. On "two hundred and fifty-six," a blue `256` token sets; on "eight," a lilac arrow `\lg` leads to `8`; on "sixty-four," a branch `(\cdot)^2` to `64`; on "three." a second `\lg` from 8 to `3`.
- s2: on "next term:" `\lg n + 2` writes with brackets round `\lg n` only, `= 8 + 2 = 10`; on "is ten." `\lg 258 \approx 8.01` beside it, struck through in red.
- **The device: one log curve squashed vertically by a constant into another.** s3: on "change of base:" `\log_b a = \dfrac{\log_c a}{\log_c b}` writes in amber; axes set below (n from 1 to 4,096, ticks every 1,024; y from 0 to 12) and the blue curve `\lg n` draws.
- s4: on "twelve;" a dot rides along the curve to n = 4,096, height 12; on "log base eight" the whole curve squashes vertically by a factor of three (`.animate.stretch(1/3, dim=1, about_edge=DOWN)`), relabelled `\log_8 n`, and the dot drops with it; on "four." the readout `12 / 3 = 4`.
- s5: on "constant factor," a ghost of the old curve flashes above the new one with a teal tag *÷ 3 everywhere*; on "inside O" `O(\log_8 n) = O(\lg n)` writes, with a dim caption under it: *base 2 suits problems split in halves*.

**S3.2: Logs lose to any power** [p. 57, eq. 3.17]
- ln(1 + x) = x − x²/2 + x³/3 − ⋯ for |x| < 1; x/(1 + x) ≤ ln(1 + x) ≤ x for x > −1. At x = ½: 1/3 ≤ 0.405 ≤ 1/2.
- Polylogarithmically bounded: f(n) = O(lgᵏ n). Substituting lg n for n in n^b = o(aⁿ): lg^b n = o(n^a) for any a > 0.
- lg² n against √n: tied at n = 65,536 (both 256); √n is ahead from then on.

*Voiceover (F09):*
> Logs grow slowly. For small x, the natural log of one plus x is close to x: at one half, about zero point four oh five. {s1} How slowly? Put log n for n in the fact that exponentials beat polynomials: any power of log n is little o of any positive power of n. {s2} Any polynomial beats any polylogarithm. {s3} Take log squared n against root n. At sixty-five thousand five hundred and thirty-six they tie, both two hundred and fifty-six. {s4} From there on, root n pulls ahead and stays ahead.

*Animation, slide S3-2 · A scoreboard that changes leader*
- On "natural log of one plus x" `\ln(1 + x) = x - \tfrac{x^2}{2} + \tfrac{x^3}{3} - \cdots` writes top-left; on "one half," a short ruler from 0 to 0.6 sets under it with three marks, `\tfrac13`, `0.405` (blue) and `\tfrac12`, and `\tfrac{x}{1+x} \le \ln(1+x) \le x` beside it.
- s1: on "log n for n" the statement from S2.2, `n^b = o(a^n)`, writes; each `n` in it re-writes in place as `\lg n`, and `a^n` as `(2^a)^{\lg n} = n^a`; on "positive power of n." the result `\lg^b n = o(n^a)` boxes in amber.
- s2: on "polylogarithm." a caption: *polylogarithmically bounded: O(lgᵏ n)*.
- **The device: a scoreboard of three columns, n, `\lg^2 n` and `\sqrt n`, one row per n, with each row's leader lit green.** s3: on "log squared n" the headers set; on "root n." three rows fill (`LaggedStart`, 1.2 s): n = 16 (`16` against `4`), 256 (`64` against `16`), 4,096 (`144` against `64`), each led by `\lg^2 n`; on "tie," the row for 65,536 sets with both cells amber; on "two hundred and fifty-six." both cells read `256` and pulse.
- s4: on "pulls ahead" the row for 1,048,576 sets, `400` against `1{,}024`, with `\sqrt n` lit; on "stays ahead." a last row, `2^{40}`: `1{,}600` against `1{,}048{,}576`. The growth rail (recurring) slides in: `\lg n` and `\lg^2 n` click on below `n`, and `\sqrt n` between `\lg^2 n` and `n`.

**S3.3: Your turn: the same function** [Problem 3-2(e)]
- For a constant c > 1: which of O, o, Ω, ω, Θ hold between n^{lg c} and c^{lg n}?
- They are the same function: a^{log_b c} = c^{log_b a}. With c = 3, n = 8: 3^{lg 8} = 3³ = 27 and 8^{lg 3} = 27.
- So O, Ω and Θ: yes. o and ω: no.

*Voiceover (F10):*
> Compare n to the power log c with c to the power log n, for a constant c above one. Which of O, little o, omega, little omega and theta hold? {s1} Your turn. <gap 4> {s2} They're the same function: a log rule says a to the log c equals c to the log a. {s3} Try c equals three and n equals eight. Log of eight is three, so c to the log n is three cubed: twenty-seven. And eight to the log of three is twenty-seven too. {s4} So O, omega and theta hold; little o and little omega don't.

*Animation, slide S3-3 · Two trails to twenty-seven*
- On "log c" `n^{\lg c}` writes at the left in blue; on "log n," `c^{\lg n}` at the right; on "theta" a five-cell answer row sets below them, `O\ \ o\ \ \Omega\ \ \omega\ \ \Theta`, its cells empty, and the question card bottom-left: *Which hold?*
- s1: on "turn." the countdown ring (recurring) sets top-right. **Pause:** the ring empties over 4 s, a tick each second and a chime at the end. Nothing else moves.
- s2: on "same function:" an amber `=` sets between the two; on "c to the log a." the rule `a^{\log_b c} = c^{\log_b a}` writes under it.
- **The device: two trails of lilac steps, one under each function, that end on one number.** s3: on "n equals eight." both get `c = 3,\ n = 8`; on "Log of eight is three," the right trail steps `\lg 8 = 3`; on "twenty-seven." `3^3 = 27`. On "eight to the log of three" the left trail steps `8^{\lg 3} = 2^{3\lg 3}`, then on "twenty-seven too." `= 3^3 = 27`; the two 27s slide together into one.
- s4: on "theta hold;" the cells `O`, `\Omega` and `\Theta` fill green, *yes*; on "don't." `o` and `\omega` fill red, *no*.

---

## S4. Factorials (~1.1 min) *[§3.2]*

**S4.1: Stirling's approximation** [p. 57–58, eqs. 3.18, 3.20–3.21]
- n! = 1·2·3⋯n, with 0! = 1. Weak upper bound: n! ≤ nⁿ.
- Stirling: n! = √(2πn)(n/e)ⁿ(1 + Θ(1/n)). n!/Stirling(n) ≈ 1.084 at n = 1, 1.017 at 5, 1.008 at 10; 10! = 3,628,800, Stirling(10) ≈ 3,598,695.6 (0.83 % short).
- Exactly: n! = √(2πn)(n/e)ⁿ e^{α_n} with 1/(12n + 1) < α_n < 1/(12n).

*Voiceover (F11):*
> n factorial is one times two times three, up to n; zero factorial is one. {s1} Each factor is at most n, so n factorial is at most n to the n: a weak bound. {s2} Stirling's approximation is much closer: root two pi n, times n over e, to the n. {s3} Watch the ratio of n factorial to it as n climbs. At one, about one point oh eight. At five, one point oh one seven. At ten, one point oh oh eight: the formula is under one percent short. {s4} The ratio is e to a power between one over twelve n plus one, and one over twelve n.

*Animation, slide S4-1 · The readout that closes in on one*
- On "two times three," `n! = 1 \cdot 2 \cdot 3 \cdots n` writes top-left; on "zero factorial" `0! = 1` beside it.
- s1: on "n to the n:" `n! \le n^n` writes beneath, with a small tag *weak*.
- s2: on "Stirling's approximation" `n! \approx \sqrt{2\pi n}\,\left(\tfrac{n}{e}\right)^n` writes in amber, boxed.
- **Showpiece, `DecimalNumber` and `Integer` readouts driven by an updater.** s3: on "climbs." a panel of four readouts sets at centre, each an `Integer` or `DecimalNumber` with an updater reading a tracker n (rounded to an integer): `n`, `n!` (comma-grouped), `\text{Stirling}(n)` and the ratio `n!/\text{Stirling}(n)`, with a teal bar under the ratio whose length is the ratio minus 1. On "At one," n = 1: `1`, `1`, `0.922`, ratio `1.084`. On "At five," the tracker runs to 5 (1.2 s, linear), the readouts ticking through 2, 3 and 4: `120`, `118.019`, ratio `1.017`, the bar shorter. On "At ten," it runs on to 10: `3{,}628{,}800`, `3{,}598{,}695.6`, ratio `1.008`. On "one percent short." a teal caption under the panel: `0.83\,\%` *short*.
- s4: on "a power between" the bar is matched against a dashed guide of length `1/(12n)`; on "one over twelve n plus one," two thin teal readouts frame the ratio from below and above at n = 10: `e^{1/121} \approx 1.008299`, then the ratio `1.008365`, then `e^{1/120} \approx 1.008368`; on "twelve n." `n! = \sqrt{2\pi n}\,(n/e)^n e^{\alpha_n},\ \ \tfrac{1}{12n+1} < \alpha_n < \tfrac{1}{12n}` writes under the panel.

**S4.2: Between 2ⁿ and nⁿ** [p. 58, eq. 3.19; Exercise 3.2-3]
- n! = o(nⁿ), n! = ω(2ⁿ), lg(n!) = Θ(n lg n).
- At n = 10: 2¹⁰ = 1,024 < 10! = 3,628,800 < 10¹⁰ = 10,000,000,000.
- lg(10!) ≈ 21.8, between ½·10·lg 5 ≈ 11.6 (half the factors ≥ n/2) and 10 lg 10 ≈ 33.2 (every factor ≤ n).

*Voiceover (F12):*
> So where does n factorial sit? {s1} Faster than two to the n, slower than n to the n: little omega of one, little o of the other. {s2} At ten: a thousand and twenty-four, about three point six million, and ten billion. {s3} Take logs, though, and the gap closes: log of n factorial is theta of n log n. {s4} Every factor is at most n, a ceiling; half are at least n over two, a floor; both are about n log n.

*Animation, slide S4-2 · Ten factors under a ceiling*
- **The device: ten blue columns standing side by side, heights 1 to 10, the factors of 10!.** On "where" the columns grow up from the floor (`LaggedStart`).
- s1: on "two to the n" a dashed teal line at height 2 runs across them; every column from 3 on stands above it and lights green: `n! = \omega(2^n)`. On "n to the n:" a dashed teal line at height 10 runs across the tops; only the last column reaches it: `n! = o(n^n)`.
- s2: three readouts set beside the columns as they are said: on "a thousand and twenty-four," `2^{10} = 1{,}024`; on "three point six million," `10! = 3{,}628{,}800`; on "ten billion." `10^{10} = 10{,}000{,}000{,}000`.
- s3: on "Take logs," the three readouts re-write in place as their logs: `10`, `\approx 21.8`, `\approx 33.2`; on "n log n." `\lg(n!) = \Theta(n \lg n)` writes in amber.
- s4: on "ceiling;" ghost columns of height 10 rise behind all ten: `\lg(n!) \le n\lg n \approx 33.2`; on "floor;" the five right-hand columns (6 to 10) are matched by ghosts cut at height 5, and the left five fade: `\lg(n!) \ge \tfrac{n}{2}\lg\tfrac{n}{2} \approx 11.6`. On "about n log n." the blue `21.8` sits bracketed between them, and the growth rail (recurring) slides in with `n!` clicking on above `2^n`.

---

## S5. Applied again (~2.2 min) *[§3.2; Problem 3-6]*

**S5.1: Applying a function again and again** [p. 58]
- f⁽ⁱ⁾(n) is f applied i times to n: f⁽⁰⁾(n) = n, f⁽ⁱ⁾(n) = f(f⁽ⁱ⁻¹⁾(n)). For f(n) = 2n, f⁽ⁱ⁾(n) = 2ⁱn: doubling 5 three times gives 40.
- Don't confuse lg⁽ⁱ⁾ n (lg applied i times) with lgⁱ n (lg n to the i-th power): lg⁽²⁾ 16 = 2, but lg² 16 = 16.

*Voiceover (F13):*
> We write f with a bracketed i on top for f applied i times in a row. {s1} If f doubles its input, applying it three times to five gives ten, twenty, forty: in general, two to the i times n. {s2} Careful with logs. Log, applied twice to sixteen, gives four, then two. {s3} But log of sixteen, squared, is four times four: sixteen. A bracketed i means applied; a plain power means raised to.

*Animation, slide S5-1 · The feedback loop*
- On "i times in a row." `f^{(i)}(n)` writes top-left with its definition: `f^{(0)}(n) = n,\ \ f^{(i)}(n) = f(f^{(i-1)}(n))`.
- **The device: a lilac box f with a return arrow from its output round to its input.** s1: on "doubles" the box is labelled `f(n) = 2n`; on "five" a blue token `5` enters; on "ten," it leaves as `10` and rides the return arrow back in (`MoveAlongPath`); on "twenty," `20`, back in; on "forty:" `40`, out to the right, with three tally marks on the loop. On "two to the i" `f^{(i)}(n) = 2^i n` and `f^{(3)}(5) = 40` write under it.
- s2: on "logs." the box relabels `\lg`; on "sixteen," a token `16` enters; on "four," `4` comes round; on "two." `2` leaves: `\lg^{(2)} 16 = 2`.
- s3: on "squared," beside it a straight pipe sets, a `\lg` box then a teal `(\cdot)^2` box with no loop: `16` enters, `4` passes, and on "four times four:" it leaves as `16`: `\lg^2 16 = 16`. On "means applied;" the superscript `(i)` lights lilac; on "raised to." the plain `2` lights teal.

**S5.2: Log star** [p. 58–59]
- lg\* n = min{ i ≥ 0 : lg⁽ⁱ⁾ n ≤ 1 }: how many times to apply lg before reaching 1 or less.
- lg\* 2 = 1, lg\* 4 = 2, lg\* 16 = 3, lg\* 65,536 = 4, lg\*(2^{65,536}) = 5.
- About 10⁸⁰ atoms in the observable universe, far fewer than 2^{65,536} (19,729 digits): in practice lg\* n ≤ 5.

*Voiceover (F14):*
> Now count the applications. Log star of n is how many times you take the log before reaching one or less. {s1} Log star of two is one; of four, two; of sixteen, three. {s2} Of sixty-five thousand five hundred and thirty-six, four: sixteen, four, two, one. {s3} And of two to the sixty-five thousand five hundred and thirty-six, just five. {s4} That number has nearly twenty thousand digits; the observable universe has about ten to the eighty atoms. In practice, log star of n is at most five.

*Animation, slide S5-2 · The tower that loses a storey per log*
- On "Log star" `\lg^* n = \min\{\, i \ge 0 : \lg^{(i)} n \le 1 \,\}` writes top-left in amber.
- **The device: towers of twos, in which each log knocks out the bottom storey** (recalled in S5.4). s1: on "two is one;" a one-storey tower `2` sets; one lilac `\lg` knock and it becomes `1`, count `1`. On "four, two;" the two-storey tower `2^2`: two knocks, count `2`. On "sixteen, three." `2^{2^2}`: three knocks, count `3`. (Each knock is 0.3 s; the three towers sit side by side.)
- s2: on "sixty-five thousand" the four-storey tower `2^{2^{2^2}} = 65{,}536` sets; one knock per value as the voice counts down: on "sixteen," the bottom storey drops out and the tower settles to `2^{2^2} = 16`; on "four," `2^2 = 4`; on "two," `2`; on "one." `1`, count `4`.
- s3: on "two to the" a five-storey tower sets, `2^{65{,}536}`; on "five." five knocks run (`LaggedStart`, 1 s), count `5`.
- s4: on "twenty thousand digits;" a paper ribbon unrolls from the tower off the right edge, tagged *19,729 digits*; on "ten to the eighty" a small chip `10^{80}` *atoms* sets beside it, tiny against the ribbon; on "at most five." the growth rail (recurring) slides in and `\lg^* n` clicks on at the very bottom.

**S5.3: Counting the steps down** [Problem 3-6]
- For increasing f and constant c: f\*_c(n) = min{ i ≥ 0 : f⁽ⁱ⁾(n) ≤ c }, which need not be defined.
- From 65,536: n − 1 to 0: 65,536 steps (n); n/2 to 1: 16 (lg n); n/2 to 2: 15; √n to 2: 4 (lg lg n); ∛n to 2: 3 (about log₃ lg n); lg n to 1: 4 (lg\* n); n/lg n to 2: 6 (order lg n / lg lg n).
- √n down to 1 never gets there: that count is undefined.

*Voiceover (F15):*
> The same count works for any increasing function: how many applications bring n down to some constant c? {s1} Start from sixty-five thousand five hundred and thirty-six. Subtracting one takes about n steps to reach zero. {s2} Halving takes sixteen steps to reach one: log n. {s3} Square roots go two hundred and fifty-six, sixteen, four, two: four steps to two, which is log log n. {s4} But square roots never get down to one, so for that pair the count isn't defined.

*Animation, slide S5-3 · Three lanes down from 65,536*
- On "increasing function:" `f^*_c(n) = \min\{\, i \ge 0 : f^{(i)}(n) \le c \,\}` writes top-left. On "some constant c?" a dim table sets at the right, one row per pair of the source's list, each with its count from 65,536 and its growth: `n-1,\ 0:\ 65{,}536\ (n)`; `\lg n,\ 1:\ 4\ (\lg^* n)`; `n/2,\ 1:\ 16\ (\lg n)`; `n/2,\ 2:\ 15`; `\sqrt n,\ 2:\ 4\ (\lg\lg n)`; `\sqrt n,\ 1:\ \text{never}`; `n^{1/3},\ 2:\ 3\ (\approx \log_3 \lg n)`; `n/\lg n,\ 2:\ 6\ (\Theta(\lg n/\lg\lg n))`. Each row lights when its lane runs.
- **The device: three lanes of hops side by side, each starting at a blue `65{,}536` token at the top and hopping down.** s1: lane 1, `n - 1`: on "Subtracting" its token starts down in a blur of tiny hops; on "about n steps" it lands with its tally `65{,}536` *steps*.
- s2: lane 2, `n/2`: on "Halving" the token hops in sixteen arcs, the first few labelled `32{,}768`, `16{,}384`, …; on "one:" tally `16`; on "log n." the tag `\lg n`.
- s3: lane 3, `\sqrt n`: one hop per value spoken: on "two hundred and fifty-six," `256`; on "sixteen," `16`; on "four," `4`; on "two:" `2`, tally `4`; on "log log n." the tag `\lg\lg n`.
- s4: lane 3 goes on, with a dashed teal floor at 1: on "never" its token hops `1.414`, `1.189`, `1.091`, `1.044`, each hop smaller, hovering just above the floor; on "isn't defined." a red tag *never reaches 1*, and the table's `never` row lights red.

**S5.4: Your turn: log of star, or star of log?** [Exercise 3.2-5]
- Which is asymptotically larger: lg(lg\* n) or lg\*(lg n)?
- lg\*(lg n) = lg\* n − 1: taking one lg first uses up one step. lg(lg\* n) is only the log of lg\* n.
- At n = 2^{65,536}: lg\* n = 5, lg\*(lg n) = 4, lg(lg\* n) = lg 5 ≈ 2.32. lg\*(lg n) is larger.

*Voiceover (F16):*
> Which grows faster: the log of log star n, or log star of log n? {s1} Your turn. <gap 4> {s2} Log star of log n is easy: taking one log first uses up one step, so it's log star n, minus one. {s3} The other is only a log. At n equals two to the sixty-five thousand five hundred and thirty-six, log star n is five, log star of log n is four, and the log of log star n is log five, about two point three. {s4} So log star of log n is asymptotically larger.

*Animation, slide S5-4 · The same two machines, in two orders*
- On "log star n," `\lg(\lg^* n)` writes at the left in blue; on "log n?" `\lg^*(\lg n)` at the right; the question card sets bottom-left: *Which is larger?*
- s1: on "turn." the countdown ring (recurring) sets top-right. **Pause:** the ring empties over 4 s, a tick each second and a chime at the end. Nothing else moves.
- **The device: two lilac machines, `\lg` and `\lg^*`, chained in opposite orders, one chain under each expression.** s2: on "one log first" the right chain's first box, `\lg`, lights; on "minus one." the right chain folds into a single readout `\lg^* n - 1`.
- s3: on "two to the sixty-five thousand" the five-storey tower from S5.2 (callback) drops a copy into each chain. On "five," the left chain's `\lg^*` box outputs `5`; on "four," the right chain's readout shows `4`; on "two point three." the left chain's `\lg` box turns the 5 into `\approx 2.32`.
- s4: on "asymptotically larger." the right readout gets a green ✓, and `\lg^*(\lg n) = \omega(\lg(\lg^* n))` writes in amber.

---

## S6. Fibonacci and the golden ratio (~1.2 min) *[§3.2]*

**S6.1: The Fibonacci squares** [p. 59, eqs. 3.22–3.24; Exercise 3.2-6]
- F₀ = 0, F₁ = 1, Fᵢ = Fᵢ₋₁ + Fᵢ₋₂: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, …
- Squares of sides 1, 1, 2, …, 21 tile a 21 × 34 rectangle; 34/21 ≈ 1.619.
- The golden ratio φ = (1 + √5)/2 ≈ 1.61803 and its conjugate φ̂ = (1 − √5)/2 ≈ −0.61803 are the roots of x² = x + 1.

*Voiceover (F17):*
> Fibonacci numbers start with zero and one; each one after is the sum of the two before. {s1} Zero, one, one, two, three, five, eight, thirteen, twenty-one, thirty-four, fifty-five. {s2} Lay squares with those sides edge to edge, with a quarter circle in each. {s3} The rectangle's shape settles: thirty-four by twenty-one is about one point six one nine. {s4} The limit is the golden ratio, phi, one plus root five over two, about one point six one eight. Phi and its partner, phi hat, are the roots of x squared equals x plus one.

*Animation, slide S6-1 · Squares in a spiral of quarter arcs*
- On "the two before." `F_0 = 0,\ F_1 = 1,\ F_i = F_{i-1} + F_{i-2}` writes top-left.
- s1: the sequence writes along the top, one number per number spoken, each new one joined to the two before it by two short lilac ticks.
- **Showpiece, `Arc` golden-ratio construction.** s2: on "squares" a blue square of side 1 sets at centre-right, then a second of side 1 beside it; on "edge to edge," squares of side 2, 3, 5, 8, 13 and 21 set one at a time (`LaggedStart`, 1.4 s), each against the long side, turning counter-clockwise; on "quarter circle" an amber quarter `Arc` draws inside each square from corner to corner, in order, the arcs joining into one continuous spiral (`Create`, 1.5 s).
- s3: on "thirty-four by twenty-one" the outer rectangle outlines in teal with its sides labelled `34` and `21`; on "one point six one nine." `34/21 \approx 1.619` writes, with the two before it flicking past beside it: `13/8 = 1.625`, `21/13 \approx 1.615`.
- s4: on "golden ratio, phi," `\phi = \tfrac{1+\sqrt5}{2} \approx 1.61803` writes in amber; on "phi hat," `\hat\phi = \tfrac{1-\sqrt5}{2} \approx -0.61803`; on "x plus one." `x^2 = x + 1` writes, with an arrow from each root into it.

**S6.2: Round and you're exact** [p. 59–60, eq. 3.25; Exercise 3.2-7]
- Fᵢ = (φⁱ − φ̂ⁱ)/√5.
- |φ̂| < 1, so |φ̂ⁱ|/√5 < 1/√5 < 1/2: Fᵢ is φⁱ/√5 rounded to the nearest integer. F₁₀ = 55: φ¹⁰/√5 ≈ 55.0036.
- So Fibonacci numbers grow exponentially.

*Voiceover (F18):*
> The exact formula: F i is phi to the i, minus phi hat to the i, over root five. {s1} Phi hat's powers flip sign and shrink: minus zero point six one eight, zero point three eight two, toward zero. {s2} Divided by root five, that correction is always under one half. {s3} So F i is phi to the i over root five, rounded. For F ten, that's fifty-five point oh oh three six, which rounds to fifty-five. {s4} Fibonacci numbers grow exponentially, like powers of phi.

*Animation, slide S6-2 · A correction that swings and dies*
- On "exact formula:" `F_i = \dfrac{\phi^i - \hat\phi^i}{\sqrt5}` writes at the top; on "phi hat to the i," that term boxes teal.
- **The device: a row of teal bars hanging above and below a zero line, one per i, each the size of φ̂ⁱ.** s1: on "minus zero point six one eight," bar 1 hangs down, at the first mention after "shrink:"; on "zero point three eight two," bar 2 stands up; on "toward zero." bars 3 to 10 follow, alternating and shrinking (`LaggedStart`, 1 s).
- s2: on "Divided by root five," all bars scale by 1/√5; on "one half." dashed red lines set at +½ and −½, and every bar sits well inside them (bar 1 reaches `-0.276`).
- s3: on "rounded" a blue dot for `\phi^i/\sqrt5` sits just off an integer tick and snaps onto it; on "fifty-five point oh oh three six," the readout `55.0036` writes; on "fifty-five." it snaps to `55 = F_{10}` with a green ✓.
- s4: on "exponentially," the growth rail (recurring) slides in and `F_n` clicks on just below `2^n`, tagged `\approx \phi^n / \sqrt5`.

---

## S7. The whole ladder (~1.4 min) *[Problem 3-3]*

**S7.1: Functions in disguise** [Problem 3-3(a), set-up]
- Rewrite before ranking: 2^{lg n} = n; 4^{lg n} = n²; (√2)^{lg n} = √n; n^{1/lg n} = 2; (lg n)^{lg n} = n^{lg lg n}.
- At n = 256 (lg n = 8): (√2)⁸ = 16 = √256; 4⁸ = 65,536 = 256²; 256^{1/8} = 2; 8⁸ = 16,777,216 = 256³ (lg lg 256 = 3).

*Voiceover (F19):*
> Now rank thirty functions by growth. Many are in disguise, so unmask them first. {s1} Two to the log n is just n. Four to the log n is n squared. {s2} Root two to the log n is root n. {s3} n to the one over log n is a constant: two. {s4} Log n to the log n is n to the log log n. Check at two hundred and fifty-six, where log n is eight: root two to the eighth is sixteen, the square root of two fifty-six. {s5} Four to the eighth is two fifty-six squared, and eight to the eighth is two fifty-six cubed, since log log n is three.

*Animation, slide S7-1 · Masks off*
- On "thirty functions" the thirty functions of the ranking problem scatter across the screen in slate, small and in no order (recalled in S7.2); on "disguise," five of them move forward and enlarge, each behind a slate mask frame.
- **The device: masks that lift off disguised functions.** Each mask lifts (shift up and fade) as the voice names the true face: s1: on "just n." `2^{\lg n}` unmasks to `n`; on "n squared." `4^{\lg n}` to `n^2`. s2: on "root n." `(\sqrt2)^{\lg n}` to `\sqrt n`. s3: on "two." `n^{1/\lg n}` to `2`. s4: on "log log n." `(\lg n)^{\lg n}` to `n^{\lg\lg n}`.
- On "is eight:" a blue tag sets, `n = 256,\ \lg n = 8`, and `256^{1/8} = 2` writes under the unmasked `2`. Each check writes under its pair as it is said: on "two fifty-six." `(\sqrt2)^8 = 16 = \sqrt{256}`; s5: on "squared," `4^8 = 65{,}536 = 256^2`; on "cubed," `8^8 = 16{,}777{,}216 = 256^3`; on "is three." `\lg\lg 256 = 3` lights beside it.

**S7.2: Thirty functions, ranked** [Problem 3-3(a); Exercise 3.2-4]
- Fastest to slowest, one rung per Θ-class: 2^{2^{n+1}}; 2^{2^n}; (n + 1)!; n!; eⁿ; n·2ⁿ; 2ⁿ; (3/2)ⁿ; (lg n)^{lg n} = n^{lg lg n}; (lg n)!; n³; n² = 4^{lg n}; n lg n = lg(n!); n = 2^{lg n}; (√2)^{lg n}; 2^{√(2 lg n)}; lg² n; ln n; √(lg n); ln ln n; 2^{lg\* n}; lg\* n = lg\*(lg n); lg(lg\* n); n^{1/lg n} = 1.
- 30 functions, 24 classes. (lg n)! outgrows every polynomial, so it is not polynomially bounded.

*Voiceover (F20):*
> Here's the ranking, fastest first. {s1} At the top, two to the two to the n plus one, then two to the two to the n, then the two factorials, then the exponentials: e to the n, n times two to the n, two to the n, and three halves to the n. {s2} Next, two that beat every polynomial without being exponential: n to the log log n, and log n factorial. {s3} Then n cubed, n squared, n log n, n, and root n. {s4} Then two to the root of two log n, and the logs: log squared n, natural log, root log n, and log log n. {s5} At the bottom: two to the log star n, log star n, log of log star n, and the constant one. Thirty functions, twenty-four classes.

*Animation, slide S7-2 · The ranked ladder*
- On "the ranking," the thirty functions from S7.1 (callback) fly into a ladder of 24 rungs in two columns, rungs 1 to 12 on the left and 13 to 24 on the right, fastest at the top left. Functions in the same class share a rung, side by side with an amber `=`: `(\lg n)^{\lg n} = n^{\lg\lg n}`, `n^2 = 4^{\lg n}`, `n\lg n = \lg(n!)`, `n = 2^{\lg n}`, `\lg^* n = \lg^*(\lg n)`, `n^{1/\lg n} = 1`. All are in paper.
- **Showpiece, a `SurroundingRectangle` sweep down the ranked list.** A teal frame steps from rung to rung (`Transform` from one rung's `SurroundingRectangle` to the next, 0.4 s per step), and each rung it leaves turns amber. Where the voice names a group, the frame spans the group's rungs first. s1: on "plus one," rung 1; on "two to the n, then" rung 2; on "factorials," rungs 3–4 together; on "exponentials:" rungs 5–8 together, then one rung per name: on "e to the n," rung 5; on "times two to the n," rung 6; on "two to the n, and" rung 7; on "three halves" rung 8.
- s2: on "log log n," rung 9; on "log n factorial." rung 10, and a small red tag *not polynomially bounded* clips to rungs 9 and 10.
- s3: on "n cubed," rung 11; on "n squared," rung 12; on "n log n," the frame crosses to the right column, rung 13; on "n, and" rung 14; on "root n." rung 15.
- s4: on "two to the root" rung 16; on "log squared n," 17; on "natural log" 18; on "root log n," 19; on "log log n." 20.
- s5: on "two to the log star n," 21; on "log star n," 22; on "log of log star n," 23; on "constant one." 24. On "twenty-four classes." the frame grows to take in the whole ladder, and `30 \text{ functions},\ 24 \text{ classes}` writes under it.

---

## S8. Outro (~0.4 min)

**S8.1: A rung for every function** [illustration]
- The ladder: log star barely moves; then logs and polynomials; every exponential beats every polynomial, and n! beats 2ⁿ.
- To place a new function, clamp it between constant multiples of one you know: 3n² + 5n (*for example*) stays between 3n² and 4n² from n = 5 on, so it shares n²'s rung.
- Constants and lower-order terms fall away.

*Voiceover (F21):*
> So every function that keeps turning up has a rung. {s1} Log star barely moves at the bottom; then come the logs and the polynomials. Every exponential beats every polynomial, and n factorial beats two to the n. {s2} To place a new function, clamp it between two multiples of one you know. {s3} The constants fall away, and what's left is its rung.

*Animation, slide S8-1 · A new chip clamped onto its rung*
- On "has a rung." the growth rail (recurring element 4) slides in at full height with all ten chips, bottom to top: `\lg^* n`, `\lg n`, `\lg^2 n`, `\sqrt n`, `n`, `n^2`, `n^3`, `F_n`, `2^n`, `n!`, all dim.
- s1: chips light amber as they are named: on "Log star" `\lg^* n`; on "logs" `\lg n` and `\lg^2 n`; on "polynomials." `n`, `n^2` and `n^3`; on "Every exponential" `2^n`, and a thin green bracket reaches from it down over the three polynomial chips; on "n factorial" `n!`, and a second green bracket reaches from it down over `2^n`.
- **The device: a new blue chip, clamped between two multiples and clicked onto its rung.** s2: on "new function," a blue chip `3n^2 + 5n` (*for example*) drops in beside the rail; on "clamp it" the teal clamp from S0.1 (callback) closes on it, its jaws labelled `3n^2` and `4n^2`, with a small n₀ milestone (recurring) tagged `5` under them (*from n = 5 on*); on "one you know." the clamp carries the chip across to the rail, where it clicks onto `n^2`'s rung beside that chip, joined by an amber `\Theta`.
- s3: on "fall away," the chip's `3` and `+\,5n` dim to slate, leaving `n^2`; on "its rung." the title *A Rung for Every Function* writes under the rail. Hold to the end of the audio.

---

## Appendix A: Facts and corrections

### A.1 Every figure, and where it comes from

All figures below are printed by `python3 check/check.py`, run from `products/between-two-curves/` (185 checks, all passing, run 2026-12-17). The checker serves both parts and labels its checks by the combined outline's slide numbers: this part's S1–S7 are the combined S5–S11 (subtract 4 from the checker's section number), and the checks new in the split are labelled *Part 2 S0.1*, *Part 2 S0.2* and *Part 2 S8.1*. The checker also recomputes this outline's scene, section and character counts and its runtime (§0). "Source" means the source text states it; "computed" means the checker derives it; "illustration" means it is a made-up example labelled on screen.

| Figure | Value | Kind |
|---|---|---|
| The clamp (S0.1) | n² ≤ n² + 6n ≤ 2n² for every n ≥ 6 (checked to 10⁵); the ceiling fails at n = 5 (55 > 50), so 6 is the least n₀; the floor holds from n = 1; equal to 2n² = 72 at n = 6; at n = 20: 400 ≤ 520 ≤ 800 (the axes' top) | illustration; computed |
| The two strict ones (S0.2) | n/n² = 1/n: 0.1 at 10, 0.01 at 100; n²/n = n: 10 at 10, 100 at 100; the line n meets the panel's top (20) at n = 20 | illustration; computed |
| Floors and ceilings (p. 54) | ⌊3.7⌋ = 3, ⌈3.7⌉ = 4, ⌊−2.3⌋ = −3, ⌈−2.3⌉ = −2; ⌈7/2⌉ + ⌊7/2⌋ = 7 | illustration values; computed |
| Nesting (eqs. 3.4–3.5) | ⌈23/2⌉ = 12, ⌈12/3⌉ = 4 = ⌈23/6⌉; ⌊23/2⌋ = 11, ⌊11/3⌋ = 3 = ⌊23/6⌋ | illustration; computed; identities checked on a grid |
| mod (eqs. 3.8–3.9) | 17 mod 5 = 2, −7 mod 5 = 3, 22 mod 5 = 2; 5 ∣ 22 − 17 | illustration; computed |
| Polynomial vs nᵏ | p(n) = 4n³ − 2n + 7, p(100) = 3,999,807; /n⁴ ≈ 0.04, /n³ ≈ 4, /n² ≈ 400 | illustration; computed |
| The hill | 10 lg n − n: integer peak at 14, ≈ 24.1; 14¹⁰/2¹⁴ ≈ 1.77 × 10⁷; zero between 58 and 59; 2ⁿ > n¹⁰ for 59 ≤ n ≤ 5000 (and for all n ≥ 59), but not at 58 | illustration; computed |
| e (eqs. 3.11–3.14) | e = 2.71828…; partial sums 2, 2.5, 2.667, 2.708, 2.717, 2.718; (1 + 1/n)ⁿ = 2, 2.594, 2.705, 2.717 for n = 1, 10, 100, 1000 | source formulas; computed values |
| Logs | lg 256 = 8, lg² 256 = 64, lg lg 256 = 3, lg 256 + 2 = 10, lg 258 ≈ 8.01; lg 4096 = 12, log₈ 4096 = 4 | illustration; computed |
| ln(1 + x) at x = ½ | ≈ 0.405, between 1/3 and 1/2 | computed |
| Scoreboard lg² n vs √n | 16: 16/4; 256: 64/16; 4096: 144/64; 65,536: 256/256; 2²⁰: 400/1024; 2⁴⁰: 1600/1,048,576; √n > lg² n for all n > 65,536 (sampled to 2⁴⁰⁰) | illustration; computed |
| First pause (Problem 3-2(e)) | 3^{lg 8} = 27 = 8^{lg 3}; n^{lg c} = c^{lg n} | source question; computed |
| Problem 3-2, whole table (not on screen) | a: O, o; b: O, o; c: none; d: Ω, ω; e: O, Ω, Θ; f: O, Ω, Θ | computed (checker records the answers) |
| Stirling (eqs. 3.18, 3.20–3.21) | ratio 1.084 (n = 1; Stirling(1) ≈ 0.922), 1.017 (n = 5; ≈ 118.019), 1.008 (n = 10); 10! = 3,628,800, Stirling(10) ≈ 3,598,695.6, 0.83 % short; e^{1/121} ≈ 1.008299 < 1.008365 < e^{1/120} ≈ 1.008368; bounds hold for n = 1 … 60 | source formulas; computed |
| Factorial's place | 2¹⁰ = 1,024 < 3,628,800 < 10¹⁰; lg 10! ≈ 21.8; 10 lg 10 ≈ 33.2; 5 lg 5 ≈ 11.6 | computed |
| Iteration (p. 58) | f(n) = 2n: 5 → 10 → 20 → 40; f⁽ⁱ⁾(n) = 2ⁱn; lg⁽²⁾ 16 = 2, lg² 16 = 16 | source rule; illustration values |
| lg\* (p. 58–59) | 1, 2, 3, 4, 5 for 2, 4, 16, 65,536, 2^{65,536}; 2^{65,536} has 19,729 digits; 10⁸⁰ < 2^{65,536} | source values; computed digits |
| Problem 3-6 from 65,536 | n − 1 → 0: 65,536; lg n → 1: 4; n/2 → 1: 16; n/2 → 2: 15; √n → 2: 4; √n → 1: never; ∛n → 2: 3 (= ⌈log₃ lg n⌉); n/lg n → 2: 6 (order lg n / lg lg n); √ from 2: 1.414, 1.189, 1.091, 1.044 | source question; computed |
| Second pause (Ex. 3.2-5) | at 2^{65,536}: 5, 4, lg 5 ≈ 2.32; lg\*(lg n) = lg\* n − 1 for all n = 2^L, L ≤ 5000 | source question; computed |
| Fibonacci (eqs. 3.22–3.25) | 0 … 55; φ ≈ 1.61803, φ̂ ≈ −0.61803; 34/21 ≈ 1.619, 13/8 = 1.625, 21/13 ≈ 1.615; squares 1 … 21 tile 21 × 34; φ̂ⁱ: −0.618, 0.382, −0.236; φ̂/√5 ≈ −0.276; φ¹⁰/√5 ≈ 55.0036; formula and rounding exact for i = 0 … 39 | source; computed |
| Disguises at n = 256 | (√2)⁸ = 16; 4⁸ = 65,536 = 256²; 256^{1/8} = 2; 8⁸ = 16,777,216 = 256³ ≈ 16.8 million; lg lg 256 = 3 | computed |
| Ranking (Problem 3-3(a)) | 30 functions, 24 classes, order as in S7.2; each class's members differ by a bounded amount, each class beats the next at every sample (numerical evidence at n = 2^8 … 2^48, 2^16 … 2^{2^20} and the towers 2^16, 2^65,536, 2^2^65,536; the checker also fails a deliberately swapped order) | source list; computed |
| The outro's new chip (S8.1) | 3n² ≤ 3n² + 5n ≤ 4n² for every n ≥ 5 (checked to 10⁵); equal to 4n² = 100 at n = 5; fails at n = 4 (68 > 64) | illustration; computed |

### A.2 Corrections, clarifications and dated statements

1. **e^x = 1 + x + Θ(x²) as x → 0** [p. 56]. The only place the notation describes a limit at zero, not at infinity. *Decision:* the voice says so (S2.3), and the screen adds `x → 0`.
2. **Problem 3-6's f\*_c "need not be well defined"** [p. 63]. For f(n) = √n and c = 1 it never is: square roots of a number above 1 stay above 1. *Decision:* S5.3 shows the hops hovering above 1 and says the count isn't defined.
3. **The atoms estimate** [p. 59]. "About 10⁸⁰" is an estimate, still the usual one. *Decision:* the voice says "about ten to the eighty".
4. **No source errors in the numbers.** Every formula and value this part uses (the lg\* values, Stirling's bounds, Fibonacci rounding, the Problem 3-2 and 3-6 answers, the ranking) was recomputed and holds.

---

## Appendix B: Pronunciation and spoken forms

| Written | Spoken |
|---|---|
| Θ(n²) | "theta of n squared" |
| O(n²) | "O of n squared"; "O" alone when named (S0.1) |
| Ω(n²) | "omega of n squared" |
| o(n²), ω(n) | "little o of n squared", "little omega of n" |
| n₀ | "n nought" |
| n¹⁰ | "n to the tenth" |
| lg n | "log n" (with the one-time caption *lg = log base 2*) |
| ln n | "the natural log of n" |
| lg² n, lg lg n | "log squared n", "log log n" |
| lg\* n | "log star n" |
| f⁽ⁱ⁾ | "f applied i times" ("f with a bracketed i on top" once, S5.1) |
| ⌊x⌋, ⌈x⌉ | "the floor of x", "the ceiling of x" |
| a mod n | "a mod n" |
| aᵢ nⁱ | "a i times n to the i" |
| 2^{2^n} | "two to the two to the n" |
| n! | "n factorial"; (lg n)! "log n factorial" |
| φ, φ̂ | "phi" (rhymes with "fly"; respell "fye" if the draft says "fee"), "phi hat" |
| √5 | "root five" |
| Fᵢ, F₁₀ | "F i", "F ten" |
| 65,536 | "sixty-five thousand five hundred and thirty-six" |
| 2^{65,536} | "two to the sixty-five thousand five hundred and thirty-six" |
| 1.017, 1.008 | "one point oh one seven", "one point oh oh eight" |
| 55.0036 | "fifty-five point oh oh three six" |

- All numbers in the voiceover are written as words, so the TTS doesn't guess. The `{sN}` marks and `<gap 4>` are stripped from the spoken text by the TTS tool and kept as cue times.
- No audio tags. If a draft reads a line flat, add at most one tag to that scene, and reset with a neutral tag after it (tag bleed).
- Listen for "O" read as "zero" or "oh" in "that's O" (S0.1) and "O of": it should be the letter. If the draft says "zero", respell as "big-O" in that line only.

---

## Appendix C: Build plan for Manim CE

A Manim project in `products/between-two-curves/part2/manim/`, with new narration, built the way the Ch. 1 video was (`products/the-slower-computer-wins/manim/`, and its `STORYBOARD_NOTES.md`).

```
part2/manim/
  kit.py             copied from products/the-slower-computer-wins/manim/kit.py and changed (below)
  narration/F01.txt … F21.txt   the voiceover above, with {sN} cues and <gap 4>
  audio/F01.mp3 + F01.js …      written by tools/tts.mjs
  timing.json        estimated by tools/estimate.py; rebuilt from audio/FNN.js by tools/timing.mjs
  sfx/               tick, chime (and nothing else), copied from the Ch. 1 project
  fonts/             Figtree, JetBrains Mono, Noto Sans, copied from the Ch. 1 project
  scenes/f01.py … f21.py        one Scene class per slide: F01 … F21
  tools/render.sh, estimate.py, timing.mjs, words.py, stills.py, concat.py, meta.py, tts.mjs
  out/a-rung-for-every-function.mp4, chapters.txt, .srt, thumbnail.png
```

1. **Environment:** `tools/manim/.venv` at the repo root (Manim CE 0.22.1); export TinyTeX's bin onto PATH before rendering (`DecimalNumber`, `Integer` and every `MathTex` need it). `render.sh` finds the venv itself; run `stills.py`, `concat.py` and `meta.py` with `tools/manim/.venv/bin/python`.
2. **Copy unchanged:** `tools/render.sh`, `tools/words.py`, `tools/estimate.py`, `tools/tts.mjs`, `fonts/`, the two sfx.
3. **Copy and change:**
   - `tools/timing.mjs`: loop to 21.
   - `tools/stills.py`, `tools/concat.py`, `tools/meta.py`: `SLUG = "a-rung-for-every-function"`, `FIDS` F01 … F21, and the 9 `SECTIONS`: `("Cold open", 2), ("Floors, ceilings and remainders", 2), ("Polynomials and exponentials", 3), ("Logarithms", 3), ("Factorials", 2), ("Applied again", 4), ("Fibonacci and the golden ratio", 2), ("The whole ladder", 2), ("Outro", 1)`. `meta.py`'s scene-count assert becomes 21.
   - `kit.py`: keep the palette, fonts, `T`/`N`/`X`/`note`/`mixed`, `check`/`cross`/`card`/`boxed`/`bg_rect`, `dot`, the `Kit` mixin (`at`, `room`, `fit`, `sfx`, `ring`, `countdown`, `finish`) and `Base`; keep the word-key tolerance (a word up to 0.3 s early still matches `at("w:…")`) and the 0.3 s tail. Replace `SECTIONS` and its assert (21). Drop `Cabinet`, `InstanceStrip`, `Meter`, `RaceClock`, `CityGrid` and `BaseZoom`. Add:
     - `Milestone(label, value=None)` (recurring element 3): a rounded teal stone with `n_0` cut in it, `plant(ax, n)` returning the animation that sets it and its dashed line;
     - `GrowthRail()` and `Chip(tex)` (recurring element 4): `rail.place(chip, rank)` slides the rail in, clicks the chip into its slot and slides the rail out; the rail keeps its chips between scenes by being rebuilt from a list of ranks (`RAIL_ORDER`);
     - `Clamp(ax, lower, upper)`: the C-shaped clamp of S0.1 and S8.1, with `ride(x0, x1)` (an `UpdateFromAlphaFunc` that re-seats both jaws on their curves at each x, not a tracker) and `drop("lower" | "upper")` / `seat(...)` for the jaw moves;
     - `Tower(k)`: a k-storey tower of twos with `knock()` (S5.2, S5.4).
4. **Narration:** `node tools/tts.mjs` drafts with `eleven_multilingual_v2`; `--final` voices with `eleven_v4`. Check the spoken forms (Appendix B) by ear on the drafts: "phi", "that's O", "O of", "n nought", "log star", and the long numbers.
5. **Timing:** every step uses `self.at(key)` on a cue (`'s2'`) or on a word (`'w:fourteen'`), in the order the narration speaks the words; steps at least ~0.6 s apart, and no multi-step move under 1 s. Before TTS, `tools/estimate.py` writes an estimated timing.json; after the final voicing, `node tools/timing.mjs` replaces it and `tools/words.py F05` lists the words with times. `self.countdown()` plays the ring over `gaps[0]` in F10 and F16. `self.finish()` ends each scene at its duration + 0.3 s.
6. **Showpieces, to test before building their scenes** (tiny `-ql` renders in the scratchpad, then a 1920×1080 still each):
   - **S4-1 (F11) readouts:** `n = ValueTracker(1)`; `Integer(…, group_with_commas=True)` for n!, `DecimalNumber(num_decimal_places=3)` for Stirling and the ratio (one decimal for Stirling(10), as `3{,}598{,}695.6`), each with `add_updater(lambda m: m.set_value(F(round(n.get_value()))))`. Run the tracker with `rate_func=linear` so the integer steps are evenly spaced. The six-place bracket readouts at s4 are static `DecimalNumber`s. Asserts in the scene pin 1.084, 1.017, 1.008 and 1.008299 < 1.008365 < 1.008368.
   - **S6-1 (F17) arcs:** place squares by the standard spiral (right, up, left, down, …) and give each `Arc(radius=s, start_angle=θ, angle=PI/2, arc_center=corner)`; assert each arc's end point equals the next arc's start point (to 1e-6), so the spiral is continuous.
   - **S7-2 (F20) sweep:** the 24 rungs as a `VGroup` of rows; the frame is `SurroundingRectangle(rung, buff=0.08)` re-targeted with `Transform` per step; a group span is `SurroundingRectangle(VGroup(*rungs))`. The left-to-right column jump at rung 13 is one `Transform` with `path_arc=-PI/4`. At this density, set the MathTex at font size ~30; check the two-function rungs fit the column width.
   - **Also test the clamp (F01, F21)** before those scenes: the jaws must sit exactly on `n^2` and `2n^2` at every x of the ride, and the throat must never touch the blue curve right of n = 6.
7. **Order:** stills first, at every cue and every quoted word in this outline (low quality for layout; full size for the showpieces). Review them against this outline and the restraint rules: one moving idea; nothing moving in silence; only the ring moving in a gap; the top-right clear under the ring; the growth rail clear of the chrome; real subscripts; 1/2 not ½; ⇒ not ⟹. Then render all 21 (`tools/render.sh full F01 … F21`, one at a time or in parallel streams with separate `MEDIA` folders), then `concat.py`, then `meta.py`.
8. **Not part of this plan:** publishing, uploading and committing.

---

## Appendix D: Decisions

- **Split on 2026-12-17 from the combined outline (`../OUTLINE.md`, 39 slides, ≈ 23:01) into two standalone videos.** This one, part 2, covers the catalogue of functions and the ranking. Part 1, *Between Two Curves* (`../part1/OUTLINE.md`), covers the notation. Part 1: *Between Two Curves*, 21 slides in 7 sections, ≈ 11:24. Part 2: *A Rung for Every Function*, 21 slides in 9 sections, ≈ 12:37.
- **Titles.**
  - **Part 1: *Between Two Curves*, `between-two-curves` (folder `part1/`).** The series title fits that half best: its central picture is a function trapped between c₁g(n) and c₂g(n) from n₀ on, which its first showpiece fills in and its outro ends on.
  - **Part 2: *A Rung for Every Function*, `a-rung-for-every-function` (folder `part2/`).** This half's story is a ladder: the growth rail fills chip by chip, the thirty functions are ranked rung by rung, and the outro clamps one more function onto its rung. The title says the claim the ladder makes, in the style of *The Slower Computer Wins*. Alternatives: *Log Star Barely Moves*; *Any Exponential Wins*.
- **Where the cut falls.** The combined outline proposed cutting after S4: notation first, functions second. That cut is kept, with one change. The combined S11.3 (true or false, Problem 3-4) and S11.4 (other dialects, Problem 3-5 and the chapter notes) went to part 1. Both are about the notations. Both lean on part 1's material: transpose symmetry, the 2²ⁿ block, and n against n^{1+sin n}. Left here, each would have needed its own re-teaching. The move also balances the parts (≈ 11:24 and ≈ 12:37). Part 2's last section, *The whole ladder*, now ends on the ranking itself.
- **The cold open (new, S0.1–S0.2).** The combined outline's S5 onward leans on all five notations: the five lamps of S2.1, `n^b = o(a^n)` in S2.2, the S3.3 pause ("which of O, o, Ω, ω, Θ hold"), `n! = o(n^n)` and `\omega(2^n)` in S4.2, and `\omega` in the S5.4 answer. So the cold open sets them up from scratch, showing them rather than referring back:
  - **S0.1** opens on a question the video answers later (n¹⁰ or 2ⁿ, settled in S2.2). It then gives Θ, O and Ω one plain sentence and one picture each, all on one function: n² + 6n, held by a clamp whose two jaws ride n² and 2n² from n₀ = 6 (Θ), then the upper jaw alone (O), then the lower alone (Ω). The milestone debuts here.
  - **S0.2** gives little o and little ω a sentence and a picture each: the ratio n/n² sinking to zero, and n²/n running off the top. It ends by naming the families ahead.
  - The clamp is new to this video. It is not part 1's guard rails, band or sliding panels, and no constant shrinks while a crossover moves (Ch. 1's device).
- **The outro (new, S8.1).** The combined S12.1 closed both halves with the band from the sandwich slide and the bar from the cold open, neither of which is in this video. The new outro closes this video's own story. The growth rail comes back full, with its order said aloud. Then one new function, 3n² + 5n (*for example*), is clamped between 3n² and 4n² (callback to S0.1) and clicked onto n²'s rung: how to place any new function. It ends on the title.
- **Changes from the combined outline,** forced by the cut unless marked *trim*:
  - **Title block and §0:** rewritten for this part: 21 scenes, 9 sections, two pause beats, three showpieces, the n₀ milestone's debut moved to S0.1.
  - **Renumbering:** sections S5–S11 become S1–S7 and slides F19–F36 become F03–F20; every in-text cross-reference follows (S6.2 → S2.2, S9.2 → S5.2, S11.1 → S7.1, …).
  - **S1.1 (*trim*):** the voiceover's opening "Now the functions themselves." is cut; the cold open's last sentence now leads in.
  - **S2.2 (*trim*):** the voiceover no longer reads out the first exponent rule. It now says "Exponentials follow the familiar rules: a to the m, all to the n, is a to the m n." Both rules are still written on screen, keyed to the same two words.
  - **S3.1 (*trim*):** "Base two suits algorithms that split problems in two." is cut from the voiceover. The s5 step that split a bar in two goes with it, and the point stays on screen as a dim caption under `O(\log_8 n) = O(\lg n)`.
  - **S4.1 (*trim*):** the voiceover no longer spells out ten factorial ("three million, six hundred and twenty-eight thousand, eight hundred"); the readout shows `3{,}628{,}800`, and the voice goes straight from "one point oh oh eight" to "the formula is under one percent short".
  - **S6.2 (*trim*):** the voiceover names only the first two powers of φ̂ ("minus zero point six one eight, zero point three eight two, toward zero"); bar 3 now falls with bars 4 to 10 on "toward zero."
  - **S7 (*The whole ladder*):** its source tag drops Problems 3-4 and 3-5 and the chapter notes; S11.3 and S11.4 moved to part 1 (above).
  - The trims are cut from the voiceover only; every number they drop is still on screen, and no topic is lost. They bring this part from ≈ 12:56 to ≈ 12:37.
- **Showpieces:** the three in this half of the combined outline (the Stirling readouts, the `Arc` spiral, the `SurroundingRectangle` sweep) stay, so none had to be added. Part 1 uses the other two of the combined five, plus a camera climb added in the split.
- **The pause beats:** Problem 3-2(e) (S3.3) and Exercise 3.2-5 (S5.4), exactly as written. Problem 3-2(e) was chosen over the other rows because its answer ("they're the same function") rests on a log rule just introduced. The combined outline's third pause, Exercise 3.1-4, falls in part 1.
- **The other exercises and problems in this half:** the proof exercises (3.2-1, 3.2-2, 3.2-3, 3.2-7, 3.2-8) are not proved on screen; where their statement matters it is stated and shown with numbers (n! = ω(2ⁿ) and o(nⁿ) in S4.2, the Fibonacci formula in S6.2). Problems 3-1, 3-3(a) and 3-6 each get a slide. Appendix E lists every one.
- **The growth rail** gathers the standard functions as they are met (S2–S6), so the S7.2 ranking arrives as a fuller version of something the viewer has watched being built, and the outro reads it once more.
- **Stirling's name stays** as the name of a formula; the chapter notes' history and citations are left out.
- **Open choices for the user:**
  - The title (alternatives above).
  - Whether S2.3 (the number e) stays: it is the least connected to growth rates, though the source covers it and S4.1 uses e. Cutting it would bring this part to about 11:45.
  - Whether to undo any of the five voiceover trims (together ≈ 19 s).

---

## Appendix E: Coverage

This part's share of the chapter: §3.2, its exercises, and Problems 3-1, 3-2, 3-3 and 3-6, plus the five notations of §3.1 as the cold open sets them up. Every point in that share, where it is communicated, and how. "Spoken" means the voice says it; "on screen" means it is shown. The rest of the chapter is covered by *Between Two Curves* (pointers at the end).

| Point | Page (PDF) | Slide(s) | How |
|---|---|---|---|
| Θ: between two constant multiples from some n₀ on (set-up) | 65–66 | S0.1 | both, with n² + 6n (*for example*); the full treatment is part 1's |
| O as a ceiling, Ω as a floor (set-up) | 68–69 | S0.1 | both |
| o and ω: f/g → 0 and f/g → ∞ (set-up) | 71–72 | S0.2 | both, with n/n² and n²/n (*for example*) |
| Monotonically increasing/decreasing; strictly | 74 | S1.1 | both |
| Floor, ceiling; eq. 3.3; ⌈n/2⌉ + ⌊n/2⌋ = n | 75 | S1.1 | both |
| Eqs. 3.4–3.5 (nesting) | 75 | S1.2 | both (ceilings spoken; floors in the bullets) |
| Eqs. 3.6–3.7 (⌈a/b⌉ ≤ (a + b − 1)/b, ⌊a/b⌋ ≥ (a − b + 1)/b) | 75 | — | dropped: technical bounds with no use in the video |
| Floor and ceiling are monotonically increasing | 75 | S1.1 | bullets |
| Modular arithmetic: a mod n, eq. 3.8–3.9; equivalence mod n; n divides b − a; ≢ | 75 | S1.2 | both (≢ dropped) |
| Polynomial of degree d; asymptotically positive iff a_d > 0; Θ(n^d) | 76 | S2.1 | both |
| n^a increasing for a ≥ 0, decreasing for a ≤ 0 | 76 | — | dropped: a side remark |
| Polynomially bounded | 76 | S2.1, S7.2 | both |
| Exponential identities; aⁿ increasing for a ≥ 1; 0⁰ = 1 | 76 | S2.2 | one identity spoken, two on screen, the rest in the bullets; 0⁰ dropped |
| Eq. 3.10: lim n^b/aⁿ = 0, n^b = o(aⁿ) | 76 | S2.2 | both |
| e and eq. 3.11 (series) | 76 | S2.3 | both |
| Eqs. 3.12–3.13 (e^x ≥ 1 + x; 1 + x ≤ e^x ≤ 1 + x + x²) | 77 | S2.3 | both |
| e^x = 1 + x + Θ(x²) as x → 0 | 77 | S2.3 | both (A.2 item 1) |
| Eq. 3.14 (lim (1 + x/n)ⁿ = e^x) | 77 | S2.3 | both |
| Log notations lg, ln, lgᵏ, lg lg; precedence (lg n + k) | 77 | S3.1 | both |
| lg_b n strictly increasing for b > 1 | 77 | — | dropped: implicit in every log picture |
| Log identities incl. eqs. 3.15, 3.16 | 77 | S3.1 (all on screen, change of base spoken), S3.3 (3.16 spoken) | both |
| Base change is a constant factor; "lg n" inside O; base 2 natural | 78 | S3.1 | both (base 2 natural: on screen only) |
| ln(1 + x) series; eq. 3.17 | 78 | S3.2 | both |
| Polylogarithmically bounded; lg^b n = o(n^a) via substitution | 78 | S3.2 | both |
| n! definition; n! ≤ nⁿ | 78 | S4.1 | both |
| Stirling's approximation, eq. 3.18 | 78–79 | S4.1 | both |
| Eq. 3.19 (n! = o(nⁿ), ω(2ⁿ), lg(n!) = Θ(n lg n)) | 79 | S4.2, S8.1 | both |
| Eqs. 3.20–3.21 (e^{α_n}, 1/(12n + 1) < α_n < 1/(12n)) | 79 | S4.1 | both |
| Functional iteration f⁽ⁱ⁾; f(n) = 2n gives 2ⁱn | 79 | S5.1 | both |
| lg⁽ⁱ⁾ n vs lgⁱ n; defined only while positive | 79 | S5.1 | both (the "defined only while positive" proviso dropped) |
| lg\* definition and values 1–5 | 79 | S5.2 | both |
| Atoms ~10⁸⁰ ≪ 2^{65,536}; lg\* n > 5 rare | 80 | S5.2 | both |
| Fibonacci recurrence (3.22) and sequence | 80 | S6.1 | both |
| Golden ratio and conjugate as roots of x² = x + 1 (3.23–3.24) | 80 | S6.1 | both |
| Fᵢ = (φⁱ − φ̂ⁱ)/√5; |φ̂ⁱ|/√5 < ½; eq. 3.25 rounding; exponential growth | 80–81 | S6.2 | both |
| Exercise 3.2-1 (sums and compositions of increasing functions) | 81 | — | dropped: a proof |
| Exercise 3.2-2 (prove eq. 3.16) | 81 | S3.3 | the identity is used and checked with numbers |
| Exercise 3.2-3 (prove 3.19, n! = ω(2ⁿ), o(nⁿ)) | 81 | S4.2 | the statements, shown with columns and numbers |
| Exercise 3.2-4 (⌈lg n⌉! and ⌈lg lg n⌉! polynomially bounded?) | 81 | S7.2 | first half: (lg n)! is not polynomially bounded (spoken); second half (yes) dropped |
| Exercise 3.2-5 (lg(lg\* n) vs lg\*(lg n)) | 81 | S5.4 | pause beat |
| Exercise 3.2-6 (φ, φ̂ satisfy x² = x + 1) | 81 | S6.1 | stated, checked |
| Exercise 3.2-7 (Fibonacci formula by induction) | 81 | S6.2 | formula stated, not proved |
| Exercise 3.2-8 (k ln k = Θ(n) ⇒ k = Θ(n/ln n)) | 81 | — | dropped: a proof with no picture |
| Problem 3-1 (p(n) vs nᵏ: O, Ω, Θ, o, ω) | 82 | S2.1 | both (the five lamps) |
| Problem 3-2 (the O/o/Ω/ω/Θ table) | 82 | S3.3 | row e as the pause; the whole table's answers in A.1 only |
| Problem 3-3(a) (rank 30 functions, classes) | 82–83 | S7.1, S7.2 | both |
| Problem 3-3(b) (a function neither O nor Ω of any) | 83 | — | dropped: a construction (a function that is 0 on odd n and 2^{2^{n+2}} on even n works) |
| Problem 3-6 (iterated functions f\*_c) | 84 | S5.3 | four rows spoken, all eight on screen |

**Covered by *Between Two Curves* (`../part1/OUTLINE.md`, its Appendix E has the rows):**

| Point | Page (PDF) | Where |
|---|---|---|
| Chapter opening: order of growth, asymptotic efficiency | 64 | part 1, S0.1–S0.2 |
| §3.1: Θ, O, Ω in full (definitions, Figure 3.1, the sandwich, Theorem 3.1, running-time statements) | 65–70 | part 1, S1–S2 |
| §3.1: notation inside formulas | 70–71 | part 1, S3 |
| §3.1: o, ω in full; properties; trichotomy fails | 71–73 | part 1, S4 |
| Exercises 3.1-1 to 3.1-8 | 73–74 | part 1 (pause beat Exercise 3.1-4 in S2.5) |
| Problems 3-4 and 3-5; chapter notes | 83–85 | part 1, S5.1–S5.2 |

---

## Appendix F: Device ledger

One line per slide: its main device, and its showpiece if any. The recurring elements (chrome, countdown ring, the n₀ milestone, the growth rail) are not counted as devices; callbacks are marked. Checked against the Ch. 1 video's ledger (`products/the-slower-computer-wins/OUTLINE.md`, Appendix F) and against part 1's: no device or showpiece is shared with either.

| Slide | Main device | Showpiece |
|---|---|---|
| S0-1 | a clamp whose two jaws ride n² and 2n² from n₀ = 6; one jaw dropped for O, the other for Ω (first use) | — |
| S0-2 | two ratio panels: n/n² sinking onto the zero line, n²/n running off the top; a pile of family tags beside an empty ladder | — |
| S1-1 | a ruler of integer posts, a bead, and two clips that snap to the posts | — |
| S1-2 | bundles of bundles; a ring of five slots that tokens walk round | — |
| S2-1 | a lever on a k track past a post at d, lighting five lamps | — |
| S2-2 | a road profile over a hill, down to sea level at 59 | — |
| S2-3 | two columns of markers climbing to a line at e | — |
| S3-1 | one log curve squashed by a constant into another | — |
| S3-2 | a scoreboard whose leader changes at 65,536 | — |
| S3-3 | two trails of steps that end on 27; countdown ring (recurring) | — |
| S4-1 | readouts closing in on 1 as n ticks from 1 to 10 | `DecimalNumber`/`Integer` updaters |
| S4-2 | ten columns of factors under a ceiling and over a half-height floor | — |
| S5-1 | a function box with a feedback loop | — |
| S5-2 | towers of twos losing a storey per log (first use) | — |
| S5-3 | three lanes of hops down from 65,536 | — |
| S5-4 | the same two machines chained in two orders; the tower (callback to S5-2); countdown ring (recurring) | — |
| S6-1 | squares in a spiral of quarter arcs | `Arc` golden construction |
| S6-2 | a row of correction bars that swing and die inside ±½ | — |
| S7-1 | masks lifted off disguised functions (first use of the thirty) | — |
| S7-2 | the ranked ladder of 24 rungs (callback to S7-1's thirty) | `SurroundingRectangle` sweep |
| S8-1 | a new chip clamped between two multiples and clicked onto its rung (callback to S0-1's clamp); the growth rail read whole | — |
