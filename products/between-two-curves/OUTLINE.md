**Split on 2026-12-17.** This combined outline was split into two standalone videos: `part1/OUTLINE.md`, *Between Two Curves* (21 slides in 7 sections, ≈ 11:24: the cold open and S1–S4 below, the true-or-false and other-dialects slides S11.3–S11.4, and a new outro), and `part2/OUTLINE.md`, *A Rung for Every Function* (21 slides in 9 sections, ≈ 12:37: a new cold open, S5–S11.2 below, and a new outro). Build from the part outlines, not from this one; it stays as the record of the combined plan.

# Between Two Curves *(working title)*
### How to say how fast a function grows, and where the common functions rank

*An outline for one explainer video of Cormen, Leiserson, Rivest & Stein, Introduction to Algorithms, 3rd ed. (MIT Press, 2009; `material/Intro-to-Algs.pdf`), Chapter 3, "Growth of Functions": the chapter opening, §3.1 Asymptotic notation, §3.2 Standard notations and common functions, the exercises, Problems 3-1 to 3-6 and the chapter notes. Book pp. 43–64, PDF pp. 64–85 (PDF page = book page + 21). Bracketed tags such as [§3.1] name the source and are for the builder only. Every number on screen or in the voice is recomputed by `check/check.py` (154 checks, all passing; Appendix A).*

A rendered video (Manim Community Edition 0.22.1, 1920×1080, 30 fps) of 39 scenes, with a new ElevenLabs voiceover: Clyde, `eleven_multilingual_v2` for drafts and `eleven_v4` for the final.
- **It is standalone.** It assumes no other video and never mentions one. The screen and the voice never say "the book", "the chapter", "section", "figure", "exercise", "problem 3-3", "theorem 3.1", a chapter number, "next video" or "the authors". The source's pointers back to its sorting chapter ("as we saw in Chapter 2") are dropped: insertion sort and merge sort are named only by their running times, and neither is taught or animated.
- **No people are named or drawn.** The chapter notes' history of the notation (who introduced which symbol, and when) is not used. Stirling's approximation keeps its name, as the standard name of a formula, with no portrait or date.
- **Every number is exact** and recomputed by `check/check.py` (Appendix A). Numbers rounded for display carry ≈ or "about". Pictures that are not in the source, such as the trucks under the gantry, the five input strips, the road maps, the scoreboard and the five-slot ring, carry a small *for example* or *illustration* label.
- **It clarifies or flags five things in the source** (Appendix A.2): "taking on all values in between" for the exponent 1 + sin n; the "or" in the two-variable definition of Exercise 3.1-8; the source's deliberate abuses of "=" and Θ(1); the iterated function that is not defined (√n down to 1); and the one place the notation describes x → 0 rather than n → ∞.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after the audio, then a 0.3 s hold; no end holds).
- **Three pause beats,** S2.5, S7.3 and S9.4, each a `<gap 4>` in the voiceover with the 4-second countdown ring top-right, a tick each second and a chime when it empties. During the gap only the ring moves, and nothing else sits in the top-right corner while it is up.
- **One animation per slide.** Each scene is one slide, and its animation is written directly under it (*Animation, slide S4-3 · …*). Steps are keyed to the voiceover's cues (*s2*) and to quoted words (*on "fourteenth"*), and the quoted words appear in the order the narration speaks them; the recording's word timestamps fix the times. The rules for those animations:
  - Each one shows the idea the narration is on at that moment. None is decoration.
  - At most one moving idea at a time, and it moves only while the narration is on it. Nothing moves while nothing is said.
  - Steps keyed to words sit at least ~0.6 s apart, and no multi-step move is planned in under a second. Where two words fall closer than that in the recording, the later step folds into the earlier one, never the reverse.
  - **Plain diagram motion is the main language.** Where a slide uses a metaphor, it comes from **a long road**: milestones, guard rails, a height-limit gantry, road signs, a road profile over a hill, maps at three scales, signposts with plates bolted under them. The road is never a race and never a conveyor.
  - **No device is used twice** in this video, except the four recurring elements below and the callbacks named as callbacks: the guard rails (S1.2, recalled in S2.3), the envelope (S3.1, recalled in S3.2), the filled frame (S4.1, recalled in S4.2), the exponent strip (S4.4, recalled in S11.4), the tower of twos (S9.2, recalled in S9.4), the thirty scattered functions (S11.1, recalled in S11.2), the 2²ⁿ block (S2.5, recalled in S11.3), and the band and the bar (S1.3 and S0.1, recalled in S12.1).
  - **Nothing repeats an earlier video's signature device** (`REMOTION_GUIDE.md` §11, the calculus outlines' Appendix F and the Ch. 1 outline's Appendix F): no race clock, no cabinets, no pigeonhole rack, no candidate meter, no balance beam, no stacked chips, no tape measures, no crossover that moves as a constant shrinks, no log-scaled axis, no conveyor, no glow on outliers, no line-to-curve morph, no staircase, no stamp, no protractor, no card gallery as the outro, no camera tipping edge-on, no grid crushed onto a line, no terms gliding through a matching transform. Verdicts are small ✓ and ✗ marks beside a number or a shape, never a slide's main idea.
- **Showpiece moves:** exactly five, each used once, for one meaning, on the slide where it means most. They were chosen from this video's pool and against the Ch. 1 video's five (ZoomedScene, DiGraph `change_layout`, ConvexHull, ValueTracker crossover, LogBase axes), so none does the same thing for the same meaning:
  - **`Axes.plot` with `get_area` between two curves** (S1-3): ½n² − 3n is caught between n²/14 and n²/2, and the band between those two curves fills from n₀ = 7 to the right edge, with the function running inside it. *The Θ sandwich: "trapped from n₀ on".*
  - **`Axes` with a moving vertical "for all n ≥ n₀" curtain** (S2-1): a translucent curtain slides in from the right over 100n and n², stops at n = 100, tries to go further, meets the place where 100n pokes above, and springs back. *Big O's n₀: "from here on, it never fails".*
  - **`DecimalNumber` and `Integer` readouts driven by an updater** (S8-1): a tracker on n runs from 1 to 10, and the readouts n!, Stirling's formula and their ratio tick with it; the ratio closes in on 1 (1.084 → 1.017 → 1.008) and ends framed by e^{1/121} and e^{1/120}. *Stirling's error shrinking. (The tracker drives readouts only, never a chart; there is no crossover.)*
  - **`Arc` golden-ratio construction** (S10-1): squares of sides 1, 1, 2, 3, 5, 8, 13 and 21 tile a 21 × 34 rectangle, and a quarter `Arc` in each joins into one spiral, while the rectangle's proportions settle toward φ. *Fibonacci numbers and the golden ratio.*
  - **A `SurroundingRectangle` sweep down a ranked list** (S11-2): the thirty functions of the ranking problem stand in 24 rungs, and one teal frame steps down them rung by rung as the voice names them, from 2^{2^{n+1}} to the constant 1. *The full order of growth.*

  Everything else is plain Manim motion: `Create`, `Write`, `FadeIn`/`FadeOut`, `.animate`, `GrowArrow`, `GrowFromEdge`, `GrowFromCenter`, `Rotate`, `MoveAlongPath`, `ReplacementTransform`, `TransformFromCopy`, `LaggedStart`, `Indicate`, `Circumscribe`, `Flash`, and the rate functions. Rules for the rest of the video:
  - No other slide fills an area between two plotted curves.
  - No other slide slides a curtain across axes.
  - No other slide drives readouts or figures from a tracker. Counts elsewhere change by `ReplacementTransform` of a label, and the countdown ring's own tracker is part of the kit.
  - No other slide draws arcs in squares or a spiral.
  - No other slide sweeps a frame along a list; elsewhere a highlight is an `Indicate` or a colour change.
  - No axis anywhere is log-scaled. S6.2 plots the *log of a ratio* on ordinary axes (a value, not a scale); S7.2 compares a log with a root on a scoreboard of numbers instead of a chart.
  - No slide moves the camera, and there is no `ThreeDScene` in this video.
- **Labels:** anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A lists them.
- **Maths on screen:** `MathTex`, with real subscripts (`c_1`, `n_0`, `F_{10}`, `a_d`), `\lg n` with a one-time caption *lg = log base 2*, `\le` not a typed ≤ in maths, `n!`, `2^{n+1}`, `\lg^* n`, `\lg^{(i)} n` against `\lg^i n`, `\lfloor x \rfloor`, `\lceil x \rceil`, `\phi`, `\hat\phi`. Fractions are `\tfrac{1}{2}` or 1/2, never ½. Use ⇒ (`\Rightarrow`) where an arrow is needed, never ⟹.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | About **23 min**: 39 scenes in 13 sections (11 plus a cold open and an outro), three 4 s pauses. 18,160 characters of voiceover at 13.5 per second is 22:25, plus 12 s of pauses and ~0.6 s per scene (23 s), **≈ 23:01**. Over the 20-minute aim because the chapter is two subjects (five notations, then a catalogue of functions ending in a 30-function ranking); see Appendix D for the split. |
| **Assumed audience** | Someone who has met running times like n² and n log n and wants to know exactly what the notation means. It needs school algebra, exponents and logarithms at the level of "log base two of 1024 is 10", and no calculus beyond the word "limit". |
| **Thesis** | To say how a function grows, trap it between constant multiples of a simpler function, from some point n₀ on. Θ traps it on both sides, O from above, Ω from below; little o and little ω say the gap grows without bound. These relations behave like ≤, ≥, =, < and >, except that some pairs of functions can't be compared at all. With them, the functions that keep turning up in algorithms fall into a ladder: iterated logs, logs, polylogs, polynomials, exponentials, factorials, and double exponentials, each class beating every one below it. |
| **One-line answer** | ½n² − 3n is Θ(n²) because, from n = 7 on, it stays between n²/14 and n²/2. |

**Terminology (each gets a plain-English caption the first time it is said):**
- **Order of growth**, **asymptotic efficiency**, **lower-order term**, **leading coefficient**.
- **Θ-notation**, **asymptotically tight bound**, **asymptotically nonnegative**, **O-notation** (upper bound), **Ω-notation** (lower bound), **o-notation**, **ω-notation**, **asymptotically smaller / larger**.
- **Worst case**, **best case**, **blanket statement**; **anonymous function**.
- **Transitivity**, **reflexivity**, **symmetry**, **transpose symmetry**, **trichotomy**.
- **Monotonically increasing / decreasing**, **strictly increasing**; **floor**, **ceiling**; **mod**, **remainder**, **equivalent modulo n**.
- **Polynomial**, **degree**, **polynomially bounded**; **exponential**, **e**; **logarithm** (lg, ln), **polylogarithmically bounded**; **factorial**, **Stirling's approximation**.
- **Functional iteration** f⁽ⁱ⁾, **iterated logarithm** lg\*; **Fibonacci numbers**, **golden ratio** φ and its **conjugate** φ̂.
- **Ω∞ ("omega infinity")**, **soft-O**.

### Notation on screen
- **Set definitions as in the source:** `\Theta(g(n)) = \{\, f(n) : \text{there exist positive constants } c_1, c_2, n_0 \text{ such that } 0 \le c_1 g(n) \le f(n) \le c_2 g(n) \text{ for all } n \ge n_0 \,\}`, split over two lines; O, Ω, o and ω the same way.
- **Membership:** `f(n) = \Theta(g(n))`, with a small lilac `\in` floated over the `=` the first time (S1.2) and once more (S3.1).
- **Logs:** `\lg n`, `\ln n`, `\lg^k n = (\lg n)^k`, `\lg\lg n`, `\lg^{(i)} n`, `\lg^* n`. A one-time caption *lg = log base 2* (S0.2) and *ln = natural log, base e* (S7.1).
- **Never more than ~3 lines of formal definition** on screen at once. Lists build one item at a time.
- **Big numbers** are set in JetBrains Mono with comma grouping (`3,628,800`, `65,536`), and powers in `MathTex` (`2^{65{,}536}`, `10^{80}`).

### Visual language
- **Ground and type,** as in the calculus kit: near-black ground `#16181d`, warm ink `#ebe7e0`, dim ink `#8b919c`, hairline `#343a46`, grid lines `#262b34`. Prose in **Figtree**; numbers, readouts and tallies in **JetBrains Mono**; maths in **`MathTex`** (TinyTeX). Noto Sans covers any symbol Figtree lacks (⌊ ⌋, ≡, ≈, ⇒ in captions).
- **Colour code:**
  - **blue `#6aa9ff`:** the function under study, f(n): the curve being classified, the values being fed in, the input strips;
  - **amber `#ffbf5e`:** answers: the class (`Θ(n²)`), the result of a check, the chips on the growth rail, the ranked ladder once swept; and the countdown ring;
  - **lilac `#b39dff`:** operations and procedures: the log and iteration machines, the loop brackets, relation arrows, the coefficient machine;
  - **teal `#5fd3e0`:** yardsticks and measurement: the bounds c·g(n), the constants c, c₁, c₂, n₀, the n₀ milestone, the curtain, the band, ratios and readouts;
  - **red `#ff6b6b`:** failure and blow-up: a bound that breaks, the region before n₀, a ✗;
  - **green `#5fd99a`:** a checked claim;
  - **paper `#c9ced6`** for plain numbers and **slate `#9aa3b5`** for frames, roads, rails, signs and unlit things.
- **Motion:** one new idea per beat; formulas change in place, never cut; every definition is followed at once by a worked instance with real numbers or a real picture.

### Recurring elements (not counted as devices)
1. **The chrome:** a section pill top-left and a segmented progress bar along the bottom, one segment per scene grouped by section, the current one lit (the calculus kit's `chrome`).
2. **The countdown ring:** amber, 4 s, top-right, a tick per second and a chime when it empties. S2.5, S7.3 and S9.4 only.
3. **The n₀ milestone:** a small teal milestone post, a rounded stone with `n_0` cut in it (and its value once known), planted on an n-axis with a dashed line rising from it. It debuts in S1.2 and appears in S1.3 (at 7), S2.1 (at 100), S2.3 (two merge into one), S6.2 (at 59) and S12.1.
4. **The growth rail:** a slim slate rail standing at the right edge, onto which small amber chips click in their order of growth, slowest at the bottom. It slides in only when a slide places a new chip, and out again: S6.1 (its debut: `n`, `n^2`, `n^3`), S6.2 (`2^n`), S7.2 (`\lg n`, `\lg^2 n`, `\sqrt n`), S8.2 (`n!`), S9.2 (`\lg^* n`), S10.2 (`F_n`), and S12.1 (all ten). Final order, bottom to top: `\lg^* n`, `\lg n`, `\lg^2 n`, `\sqrt n`, `n`, `n^2`, `n^3`, `F_n`, `2^n`, `n!`. It is not the S11.2 ranked ladder, which is a showpiece.

### Running examples (all from the source unless labelled; every figure in Appendix A)
- **The leading term (S0.1, the source's 2n² + 3n + 1):** n = 10: 200 + 30 + 1 = 231, leading share **86.6 %**; n = 100: 20,301, **98.5 %**; n = 1000: 2,003,001, **99.85 %**.
- **The sandwich (S1.3):** ½n² − 3n with c₁ = 1/14, c₂ = 1/2, n₀ = **7**; at n = 7 the function equals n²/14 = **3.5**. Another pair (*for example*): n²/10 from n = 8, and n².
- **Not Θ(n²) (S1.4):** 6n³ ≤ c₂n² ⇔ n ≤ c₂/6; c₂ = 600 holds to n = 100 and fails at **101** (6,181,806 > 6,120,600).
- **Any quadratic (S1.5):** c₁ = a/4, c₂ = 7a/4, n₀ = 2·max(|b|/a, √(|c|/a)); for 2n² + 3n + 1: **½, 7/2, 3**; at n = 3: 4.5 ≤ **28** ≤ 31.5.
- **Big O (S2.1):** 100n = O(n²) with c = 1, n₀ = **100**; at n = 150: 15,000 against 22,500.
- **Pause 1 (S2.5):** 2¹¹ = 2048 = 2 × 1024; 2²⁰ = 1,048,576 = 1024 copies of 1024; 2048 copies at n = 11, 4096 at n = 12.
- **Little o and ω (S4.1, S4.2):** 2n/n² = 2/n: 0.2, 0.02, 0.002; 2n²/n² = 2. (n²/2)/n = n/2: 5, 50, 500; (n²/2)/n² = ½.
- **Incomparable (S4.4):** 1 + sin 11 ≈ 0.00001, 11^{1+sin 11} ≈ 1; 1 + sin 33 ≈ 1.9999, 33^{1+sin 33} ≈ 1089.
- **Floors and mod (S5):** ⌊3.7⌋ = 3, ⌈3.7⌉ = 4, ⌊−2.3⌋ = −3, ⌈−2.3⌉ = −2; ⌈7/2⌉ + ⌊7/2⌋ = 4 + 3 = 7; ⌈⌈23/2⌉/3⌉ = ⌈12/3⌉ = 4 = ⌈23/6⌉; 17 mod 5 = 2, −7 mod 5 = 3, 22 mod 5 = 2.
- **Polynomial against nᵏ (S6.1, illustration):** p(n) = 4n³ − 2n + 7, p(100) = 3,999,807; p/n⁴ ≈ 0.04, p/n³ ≈ 4, p/n² ≈ 400.
- **The hill (S6.2, illustration):** 10 lg n − n peaks at n = 14 (≈ 24.1; 14¹⁰/2¹⁴ ≈ **1.77 × 10⁷**), crosses zero between 58 and 59; 2ⁿ > n¹⁰ for every n ≥ **59**.
- **e (S6.3):** partial sums 2, 2.5, 2.667, 2.708, 2.717, 2.718; (1 + 1/n)ⁿ: 2, 2.594 (n = 10), 2.705 (100), 2.717 (1000).
- **Logs (S7.1):** n = 256: lg n = 8, lg² n = 64, lg lg n = 3, lg n + 2 = 10 (not lg 258 ≈ 8.01); lg 4096 = 12, log₈ 4096 = 4.
- **Slow logs (S7.2):** ln 1.5 ≈ 0.405, between 1/3 and 1/2; scoreboard lg² n against √n: 16/4, 64/16, 144/64, **256/256** at n = 65,536, 400/1024, 1600/1,048,576.
- **Pause 2 (S7.3):** c = 3, n = 8: 3^{lg 8} = 27 = 8^{lg 3}.
- **Stirling (S8.1):** ratio n!/Stirling(n): **1.084** (n = 1), **1.017** (5), **1.008** (10); 10! = **3,628,800**, Stirling(10) ≈ 3,598,695.6, 0.83 % short; e^{1/121} ≈ 1.008299 < 1.008365 < e^{1/120} ≈ 1.008368.
- **Factorial's place (S8.2):** 2¹⁰ = 1,024 < 10! < 10¹⁰; lg 10! ≈ 21.8, 10 lg 10 ≈ 33.2, 5 lg 5 ≈ 11.6.
- **Iteration and lg\* (S9):** doubling 5: 10, 20, 40; lg⁽²⁾ 16 = 2, lg² 16 = 16; lg\* of 2, 4, 16, 65,536, 2^{65,536}: **1, 2, 3, 4, 5**; 2^{65,536} has **19,729** digits.
- **Counting down from 65,536 (S9.3):** n − 1 to 0: 65,536; n/2 to 1: 16; √n to 2: 256, 16, 4, 2 (4); √n toward 1 from 2: 1.414, 1.189, 1.091, 1.044, never reaching 1.
- **Pause 3 (S9.4):** n = 2^{65,536}: lg\* n = 5, lg\*(lg n) = 4, lg(lg\* n) = lg 5 ≈ 2.32.
- **Fibonacci (S10):** 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55; squares tile 21 × 34; 34/21 ≈ 1.619; φ ≈ 1.61803, φ̂ ≈ −0.61803; φ̂ powers −0.618, 0.382, −0.236; φ¹⁰/√5 ≈ **55.0036**.
- **Unmasked at n = 256 (S11.1):** (√2)⁸ = 16, 4⁸ = 65,536, 256^{1/8} = 2, 8⁸ = 16,777,216 = 256³.
- **The ranking (S11.2):** 30 functions, **24** classes (Appendix A.1).

### Pause beats (4 s countdown ring each)
1. **S2.5, Twice, or squared?** Is 2^{n+1} = O(2ⁿ)? Is 2^{2n} = O(2ⁿ)? *(Yes: 2^{n+1} = 2·2ⁿ, so c = 2. No: 2^{2n} = 2ⁿ·2ⁿ, and 2ⁿ outgrows any constant.)* [Exercise 3.1-4]
2. **S7.3, The same function.** For a constant c > 1, which of O, o, Ω, ω, Θ hold between n^{lg c} and c^{lg n}? *(They are equal, since a^{log_b c} = c^{log_b a}: O, Ω and Θ hold; o and ω don't. Check: c = 3, n = 8 gives 27 both ways.)* [Problem 3-2(e)]
3. **S9.4, Log of star, or star of log?** Which is asymptotically larger: lg(lg\* n) or lg\*(lg n)? *(lg\*(lg n) = lg\* n − 1, which is much larger than lg(lg\* n). At n = 2^{65,536}: 4 against ≈ 2.32.)* [Exercise 3.2-5]

### YouTube chapters (from the sections)
0:00 Cold open · Sandwiched · A ceiling and a floor · Notation inside formulas · Strictly smaller, strictly larger · Floors, ceilings and remainders · Polynomials and exponentials · Logarithms · Factorials · Applied again · Fibonacci and the golden ratio · The whole ladder · Outro. (`meta.py` fills in the times from the render.)

---

## S0. Cold open (~1.1 min) *[ch. 3 opening]*

**S0.1: The leading term takes over** [§3.1, p. 49's 2n² + 3n + 1; opening, p. 43]
- An exact running time, 2n² + 3n + 1, has a leading term and lower-order terms.
- The leading term's share: 86.6 % at n = 10, 98.5 % at n = 100, 99.85 % at n = 1000.
- For large inputs, constants and lower-order terms are swamped by the effect of the input size itself.

*Voiceover (F01):*
> Suppose an algorithm takes exactly two n squared, plus three n, plus one steps. {s1} At n equals ten, that's two hundred and thirty-one steps, and the two n squared part is about eighty-seven percent of them. {s2} At a hundred, it's ninety-eight and a half percent. {s3} At a thousand, ninety-nine point eight five. {s4} The smaller terms hardly matter, and the constant in front only scales things. What's left is the shape of the growth.

*Animation, slide S0-1 · The bar the leading term swallows*
- On "two n squared," `2n^2 + 3n + 1` writes top-centre in blue, its three terms in three tints (deep blue, mid blue, pale blue) that they keep in the bar below.
- **The device: one bar, ten units wide, split among the three terms, re-proportioned at each n.** s1: on "ten," the bar sets under the formula in three segments, widths 200 : 30 : 1, each in its term's tint (any segment narrower than 0.02 units is drawn at 0.02 so it stays visible); on "thirty-one" readouts under the segments, `200 · 30 · 1`, and the total `231` at the bar's right end; on "eighty-seven" the big segment is labelled `86.6\,\%`.
- s2: on "hundred," the bar keeps its width and the segments re-proportion (`.animate`, 1 s) to 20,000 : 300 : 1; the 3n segment thins to a sliver and the 1 to a hairline. Readouts `20{,}000 · 300 · 1`, total `20{,}301`; on "half" the label becomes `98.5\,\%`.
- s3: on "thousand," again, to 2,000,000 : 3,000 : 1, total `2{,}003{,}001`; on "eight five." `99.85\,\%`.
- s4: on "smaller terms" the two slivers tint red and drop off the bar's end; on "constant" the `2` in front of `n^2` dims to slate, with a small tag *only scales*; on "shape" the `n^2` alone lights amber, and a small parabola rises from the bar's right end.

**S0.2: The order of growth** [opening, p. 43]
- The order of growth characterizes efficiency and compares algorithms: once n is large enough, merge sort's Θ(n lg n) beats insertion sort's Θ(n²).
- Asymptotic efficiency: how the running time grows as the input size grows without bound.
- Ahead: five notations for comparing growth, then the functions that keep showing up.

*Voiceover (F02):*
> That shape is the order of growth. {s1} It's why merge sort, growing like n log n, beats insertion sort, growing like n squared, once inputs are large enough. {s2} Looking only at growth as the input grows without bound is studying asymptotic efficiency. {s3} So we need a precise language: five notations for comparing functions, {s4} and a field guide to the functions that keep turning up: floors and ceilings, polynomials, exponentials, logarithms, factorials, and a few stranger ones.

*Animation, slide S0-2 · Road signs to the horizon*
- On "order of growth." the amber parabola from S0.1 shrinks to the top-left, captioned *order of growth*.
- s1: on "merge sort," a lilac label *merge sort* with `\Theta(n \lg n)` sets at upper centre, and the one-time caption *lg = log base 2* under it; on "insertion sort," a second, *insertion sort* with `\Theta(n^2)`; on "large enough." a green ✓ beside merge sort and a dim tag *for large n*.
- **The device: a road running to the horizon, with signs along it.** s2: on "without bound" a slate road draws in perspective from the bottom edge to a vanishing point on a horizon line; milestone posts set along it, smaller with distance, marked `10`, `10^2`, `10^3`, `10^6`, `10^9` (`LaggedStart`, near to far), and a teal caption at the horizon, `n \to \infty`.
- s3: on "five notations" five amber road signs rise on the left verge, nearest first: `\Theta`, `O`, `\Omega`, `o`, `\omega`.
- s4: signs rise on the right verge as each is named: on "floors" `\lfloor x \rfloor\ \lceil x \rceil`; on "polynomials," `n^d`; on "exponentials," `2^n`; on "logarithms," `\lg n`; on "factorials," `n!`; on "stranger" two small far signs, `\lg^* n` and `\phi`.

---

## S1. Sandwiched (~2.8 min) *[§3.1]*

**S1.1: Notation describes functions** [p. 44]
- Asymptotic notation applies to functions. "Insertion sort's worst case is Θ(n²)" names the function an² + bn + c, with details abstracted away.
- The function may describe running time, space, or something unrelated to algorithms.
- For running times, say which: the worst case, or a blanket statement covering every input.

*Voiceover (F03):*
> What does the notation describe? Functions. {s1} Saying insertion sort's worst case is theta of n squared names a function, a n squared plus b n plus c, with the details thrown away. {s2} It might count time, or memory, or nothing to do with algorithms. {s3} And for running times, say which one: the worst case, or a statement covering every input.

*Animation, slide S1-1 · Frosted glass over the formula*
- On "Functions." a blue `f(n)` writes at centre inside a slate frame.
- s1: on "worst case" a lilac tag *insertion sort · worst case* clips to the frame's top; on "a n squared" `f(n)` re-writes in place as `an^2 + bn + c`; on "plus c," `a`, `b` and `c` light teal in turn.
- **The device: frosted glass that hides the details and carries the class.** On "thrown away." a pane of frosted glass slides down over the frame; the formula behind it greys and softens (opacity 0.25), and `\Theta(n^2)` writes on the glass in amber.
- s2: a socket on the frame's left takes one small icon per thing counted, each swapping out for the next: on "time," a stopwatch; on "memory," a memory chip; on "nothing" a bare curve, tagged *any function*.
- s3: on "worst case," five small blue input strips set in a row below (*illustration*), each with a teal time bar above it; the tallest bar gets a red edge, *worst case*. On "every input." a teal bracket spans all five: *blanket statement*.

**S1.2: Theta, defined** [p. 44–45, Figure 3.1(a)]
- Θ(g(n)) = { f(n) : there exist positive constants c₁, c₂ and n₀ with 0 ≤ c₁g(n) ≤ f(n) ≤ c₂g(n) for all n ≥ n₀ }.
- f is sandwiched between c₁g and c₂g from n₀ on. We write f(n) = Θ(g(n)) to mean membership; g is an asymptotically tight bound for f.
- Every member must be asymptotically nonnegative.

*Voiceover (F04):*
> Here's theta exactly. Theta of g of n is a set of functions. {s1} f of n belongs to it if there are positive constants c one, c two and n nought {s2} such that, for every n from n nought on, f of n lies between c one g of n and c two g of n. {s3} Before n nought, anything goes. {s4} We write f equals theta of g, though the equals sign means "is a member of": g is an asymptotically tight bound for f. {s5} And f must be nonnegative once n is large.

*Animation, slide S1-2 · The guard rails*
- On "set of functions." `\Theta(g(n)) = \{\, f(n) : \dots \,\}` writes at the top in amber.
- s1: `c_1`, `c_2` and `n_0` drop into the braces in teal, one per name: on "c one," on "c two" and on "n nought".
- **The device: two guard rails along a road, with f driving between them** (recalled in S2.3). s2: on "every n" a plain axes frame sets below, n to the right, no numbers (*illustration*, after the source's Figure 3.1(a)); on "n nought on," the n₀ milestone (recurring element 3, its debut) plants on the n-axis with a dashed line up; on "between" two teal rails draw left to right, `c_1 g(n)` below and `c_2 g(n)` above, and the blue `f(n)` draws between them, wavering but never touching a rail right of n₀. The condition writes under the title: `0 \le c_1 g(n) \le f(n) \le c_2 g(n) \text{ for all } n \ge n_0`.
- s3: on "anything goes." the strip left of n₀ dims to slate, and f's stretch there, which dips under the lower rail, dims with it.
- s4: on "equals" `f(n) = \Theta(g(n))` writes beside the graph; on "member" a small lilac `\in` floats up over its `=`. On "tight bound" a caption: *g is an asymptotically tight bound for f*.
- s5: on "nonnegative" the n-axis right of n₀ glows teal for a moment; f stays above it.

**S1.3: Sandwiching a real function** [p. 46]
- Show ½n² − 3n = Θ(n²): find c₁, c₂, n₀ with c₁n² ≤ ½n² − 3n ≤ c₂n² for all n ≥ n₀.
- Divide by n²: c₁ ≤ ½ − 3/n ≤ c₂. c₂ = ½ works for every n ≥ 1; c₁ = 1/14 works for n ≥ 7.
- So c₁ = 1/14, c₂ = ½, n₀ = 7. Other choices exist; what matters is that one does.

*Voiceover (F05):*
> Let's sandwich a real function: one half n squared, minus three n. Is it theta of n squared? {s1} We need c one n squared below it and c two n squared above it. Divide through by n squared. {s2} The middle becomes one half minus three over n. {s3} That's never above one half, so c two equals one half works for every n. {s4} From n equals seven on, it's at least one fourteenth, so c one equals one fourteenth works from there. {s5} With n nought equal to seven, the function is trapped for good. Other constants work too; what matters is that some exist.

*Animation, slide S1-3 · The band that holds*
- On "minus three n." axes set across the right two-thirds (n from 0 to 20, ticks every 5; y from −10 to 200, ticks every 50), and the blue curve `\tfrac12 n^2 - 3n` draws, dipping below zero between 0 and 6. On "n squared?" `\Theta(n^2)\,?` writes top-right in amber.
- s1: on "below it" a dashed teal ghost curve sets under the blue one, labelled `c_1 n^2`; on "above it." another above it, `c_2 n^2`. On "Divide" the inequality `c_1 n^2 \le \tfrac12 n^2 - 3n \le c_2 n^2` writes top-left and re-writes in place as `c_1 \le \tfrac12 - \tfrac3n \le c_2`.
- s2: on "three over n." the middle term `\tfrac12 - \tfrac3n` boxes in blue.
- s3: on "one half," the upper ghost becomes the solid teal curve `\tfrac12 n^2`; on "every n." a green ✓ beside `c_2 = \tfrac12`.
- s4: on "seven on," the n₀ milestone (recurring) plants at n = 7; on "one fourteenth," the lower ghost becomes the solid teal curve `\tfrac1{14} n^2`, and a dot marks where it touches the blue curve at n = 7, both equal to `3.5`; on "from there." a green ✓ beside `c_1 = \tfrac1{14}`.
- **Showpiece, `Axes.plot` with `get_area` between two curves.** s5: on "trapped" the band between the teal curves fills (`ax.get_area(upper, x_range=[7, 20], bounded_graph=lower)`, teal at 25 %), revealed from n₀ rightward over 1.2 s, with the blue curve running inside it to the right edge. On "for good." a small teal arrow carries the band on past the edge. The strip left of 7 tints faint red, captioned *before n₀: not checked*. On "Other constants" a second pair of dashed curves flickers on and off (*for example* `\tfrac1{10} n^2` from n = 8, and `n^2`); on "exist." the amber `\Theta(n^2)` loses its `?` and gets a green ✓.

**S1.4: A function that won't fit** [p. 46]
- 6n³ ≠ Θ(n²): suppose 6n³ ≤ c₂n² for all n ≥ n₀.
- Dividing by n²: n ≤ c₂/6, which fails for large n whatever the constant.

*Voiceover (F06):*
> Now a function that won't fit: six n cubed. Could it be theta of n squared? {s1} We'd need six n cubed at most c two n squared, from some point on. {s2} Divide by n squared: n would have to stay at most c two over six. {s3} Take c two equal to six hundred: that holds up to n equals a hundred, and fails at a hundred and one. {s4} Any constant fails somewhere. No ceiling of that form can hold it.

*Animation, slide S1-4 · The height-limit gantry*
- On "six n cubed." `6n^3` writes left in blue; on "n squared?" `\Theta(n^2)\,?` beside it in amber.
- s1: on "at most" `6n^3 \le c_2 n^2` writes below.
- s2: on "Divide" it re-writes in place as `n \le c_2 / 6`.
- **The device: a height-limit gantry over a road, and trucks that keep getting taller.** s3: on "six hundred:" a slate road crosses the lower half of the screen and a teal gantry spans it, its sign reading *max n = c₂/6 = 100*. Blue trucks (*illustration*), each a box labelled with its n and each a little taller than the last, roll under it from the left: on "a hundred," trucks 98, 99 and 100 pass, 100 just clearing it, with a small green ✓; on "a hundred and one." truck 101 clips the gantry, a red flash, and stops with a red ✗.
- s4: on "Any constant" the gantry rises (`.animate.shift(UP)`) and its sign changes to *max n = c₂/6*; on "fails somewhere." a quicker stream of trucks rolls under, each taller, until one clips it again with a red flash. On "No ceiling" the amber tag becomes `6n^3 \ne \Theta(n^2)` with a red ✗.

**S1.5: Throw away the small terms** [p. 46–47]
- Lower-order terms are insignificant for large n; the leading coefficient only scales c₁ and c₂.
- Any quadratic an² + bn + c with a > 0 is Θ(n²): c₁ = a/4, c₂ = 7a/4, n₀ = 2·max(|b|/a, √(|c|/a)). For 2n² + 3n + 1: c₁ = ½, c₂ = 7/2, n₀ = 3; at n = 3: 4.5 ≤ 28 ≤ 31.5.
- Any polynomial with positive leading coefficient is Θ(n^d); a constant is Θ(1).

*Voiceover (F07):*
> That's why lower-order terms can be dropped: for large n, a small slice of the leading term outweighs them. {s1} For a quadratic with positive leading coefficient a, take c one as a over four, and c two as seven a over four. {s2} For n nought, twice the larger of b over a and root c over a, ignoring signs. {s3} For two n squared plus three n plus one: one half, seven halves, and three. At three it's twenty-eight, between four and a half and thirty-one and a half. {s4} Any polynomial with positive leading coefficient is theta of n to its degree; a constant is theta of one.

*Animation, slide S1-5 · A machine that hands back the constants*
- On "dropped:" `an^2 + bn + c` writes top-left in blue; on "outweighs" its `bn + c` dims.
- **The device: a lilac machine with three input sockets (a, b, c) on top and three teal output trays (c₁, c₂, n₀) on its face.** s1: on "a over four," the first tray shows `c_1 = a/4`; on "seven a over four." the second, `c_2 = 7a/4`.
- s2: on "twice the larger" the third tray shows `n_0 = 2\max\big(|b|/a,\ \sqrt{|c|/a}\big)`.
- s3: on "two n squared" three blue tokens, `2`, `3` and `1`, drop into the sockets; the trays fill in turn: `\tfrac12` on "one half," `\tfrac72` on "seven halves," and `3` on "and three." On "twenty-eight," a vertical teal ruler sets beside the machine, marked `4.5` and `31.5`, with a blue bead at `28` between the marks; on "thirty-one and a half." a green ✓.
- s4: on "Any polynomial" a longer formula `a_5 n^5 + a_4 n^4 + \dots + a_1 n + a_0` sets below; on "degree;" every term but the first slides off to the right and fades, leaving `\Theta(n^5)` in amber. On "theta of one." a lone `7` re-writes in place as `\Theta(1)`.

---

## S2. A ceiling and a floor (~2.6 min) *[§3.1]*

**S2.1: Big O, a ceiling only** [p. 47, Figure 3.1(b)]
- O(g(n)) = { f(n) : there exist positive c and n₀ with 0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀ }: an upper bound to within a constant factor.
- Example: 100n = O(n²), with c = 1 and n₀ = 100.
- Θ is stronger: Θ(g(n)) ⊆ O(g(n)). O claims nothing about tightness.

*Voiceover (F08):*
> Theta bounds from both sides. With only a bound from above, we use big O. {s1} f of n is O of g of n if, for some positive c and n nought, f of n is at most c g of n from n nought on. {s2} Is a hundred n O of n squared? Try c equal to one. {s3} For small n, a hundred n is bigger. {s4} But from n equals a hundred on, n squared is on top, and stays there. {s5} Every theta bound is an O bound, but O claims nothing about tightness.

*Animation, slide S2-1 · The curtain that stops at n₀*
- On "big O." `O(g(n)) = \{\, f(n) : \dots \,\}` writes top-left in amber.
- s1: on "at most" its condition writes beneath: `0 \le f(n) \le c\,g(n) \text{ for all } n \ge n_0`.
- s2: on "a hundred n" axes set (n from 0 to 150, ticks every 50; y from 0 to 22,500, ticks every 5,000) and the blue line `100n` draws; on "n squared?" the teal curve `n^2` draws. On "one." a caption `c = 1`.
- s3: on "small n," the gap between line and curve on 0 < n < 100, where the line is above, fills faint red.
- **Showpiece, `Axes` with a moving "for all n ≥ n₀" curtain.** s4: on "from" a translucent teal curtain (a panel at 18 % opacity, its left edge a bright teal line captioned *for all n ≥ n₀*) slides in from the right end of the axes and glides left; on "a hundred on," it reaches n = 100 and stops. It tries to go on: it eases left to n = 90, the blue line inside it flashes red where it pokes above the curve, and it springs back to 100 (`there_and_back`, 0.8 s). The n₀ milestone (recurring) plants at 100. On "stays there." a small arrow carries the curtain on past the right end.
- s5: on "theta bound" a small inset sets top-right: the guard-rail icon from S1.2, `\Rightarrow`, a ceiling icon, captioned `\Theta(g(n)) \subseteq O(g(n))`; on "tightness." a teal bracket at n = 150 spans the gap between `15{,}000` and `22{,}500`, captioned *not tight*.

**S2.2: O from the shape of the code** [p. 47–48]
- O bounds can come from structure alone: two nested loops, indices at most n, O(1) work inside: O(n²).
- An O bound on the worst case bounds the running time on every input.
- "The running time is O(n²)": some f(n) = O(n²) bounds the time on every input of size n.

*Voiceover (F09):*
> You can often read an O bound off the code. {s1} Two nested loops, each index going up to at most n, with constant work inside: at most n squared pairs, so O of n squared. {s2} That bounds the worst case from above, so it bounds the running time on every input. {s3} That's what "the running time is O of n squared" means.

*Animation, slide S2-2 · Every pair a cell*
- On "off the code." two lilac brackets set at the left, one nested inside the other, labelled `i \le n` and `j \le n` (a schematic of loop structure, not code).
- **The device: an n × n grid of (i, j) cells, each holding at most a constant amount of work** (*for example* n = 8). s1: on "nested loops," an 8 × 8 slate grid sets at centre, rows labelled by i and columns by j; on "constant" one cell fills teal, tagged `O(1)`; on "pairs," the whole grid fills row by row (`LaggedStart`, 1.2 s); on "O of n squared." a bracket `\le 8^2 = 64` and the amber `O(n^2)`.
- s2: on "worst case" the grid shrinks to the left; at the right five small blue input strips of size 8 set in a row (*illustration*), each with a teal bar for its running time, of different heights; on "every input" a teal canopy line draws above all five at the grid's height, `64`, and no bar reaches it.
- s3: on "That's what" the canopy is labelled `f(n) \in O(n^2)`; on "means." each of the five bars brightens in turn under it.

**S2.3: Big Omega, a floor** [p. 48, Figure 3.1(c), Theorem 3.1]
- Ω(g(n)) = { f(n) : there exist positive c and n₀ with 0 ≤ c·g(n) ≤ f(n) for all n ≥ n₀ }: a lower bound to within a constant factor.
- f(n) = Θ(g(n)) if and only if f(n) = O(g(n)) and f(n) = Ω(g(n)).
- So an² + bn + c (a > 0) is both O(n²) and Ω(n²). In practice: prove the two halves, conclude Θ.

*Voiceover (F10):*
> Big omega is the mirror image: a lower bound. {s1} f of n is omega of g of n if, for some positive c and n nought, f of n is at least c g of n from n nought on. {s2} Put the two together: a function is theta of g exactly when it's both O of g and omega of g. {s3} So every quadratic with a positive leading coefficient is both. {s4} In practice: prove a ceiling, prove a floor, and the tight bound follows.

*Animation, slide S2-3 · A ceiling and a floor bolted into rails*
- On "mirror image:" the O definition from S2.1 sets small top-left; on "lower bound." its mirror `\Omega(g(n)) = \{\, f(n) : \dots \,\}` writes top-right in amber.
- s1: on "at least" its condition writes under it, `0 \le c\,g(n) \le f(n) \text{ for all } n \ge n_0`, and a right-hand panel draws (*illustration*, after the source's Figure 3.1(c)): a blue f with a teal floor `c\,g(n)` under it from its own n₀ milestone.
- **The device: a ceiling panel and a floor panel that slide together into the guard rails** (callback to S1.2). s2: on "two together:" a left-hand panel draws the same blue f with a teal ceiling `c'g(n)` above it from a different milestone (*illustration*, after Figure 3.1(b)). On "both" the two panels slide together and overlay into one: a single f, with the ceiling and the floor now the two rails of S1.2; the two milestones merge at the larger, which stays. On "omega of g." `f = \Theta(g) \iff f = O(g) \text{ and } f = \Omega(g)` writes under the merged panel.
- s3: on "quadratic" a tag `an^2 + bn + c,\ a > 0` clips onto the panel, with green ✓s beside *O* and *Ω*.
- s4: on "ceiling," the upper rail flashes; on "floor," the lower; on "follows." the `\Theta` in the statement gets a green ✓.

**S2.4: Insertion sort, between n and n²** [p. 49]
- "The running time is Ω(g(n))": every input of size n takes at least a constant times g(n), for large n; a bound on the best case.
- Insertion sort's best case is Ω(n), so its running time is Ω(n) and O(n²); both bounds are as tight as possible.
- Its running time is not Ω(n²) (sorted input runs in Θ(n)), but its worst-case running time is Ω(n²).

*Voiceover (F11):*
> A running time that's omega of g means every input takes at least a constant times g of n: a best-case bound. {s1} Insertion sort's best case is omega of n, so its running time is omega of n. {s2} It's also O of n squared: depending on the input, it lands anywhere between linear and quadratic. {s3} Both are tight. It's not omega of n squared, since sorted input finishes in linear time. {s4} But its worst case is omega of n squared. No contradiction: the worst case is one particular input at each size.

*Animation, slide S2-4 · A cloud of inputs between two walls*
- On "omega of g" axes set (n from 1 to 10, time upward, no numbers; *illustration*); on "best-case bound." one blue dot near the bottom of each n lights.
- s1: on "omega of n," a teal straight floor line `c\,n` draws just under those dots, labelled `\Omega(n)`.
- **The device: a cloud of input dots, one column per n, held between a straight floor and a curved ceiling.** s2: on "O of n squared:" a teal ceiling parabola draws, labelled `O(n^2)`; on "between" each n fills with a column of blue dots, one per input (*illustration*), all between floor and ceiling (`LaggedStart` by column).
- s3: on "tight" both walls flash; on "not omega of n squared," a dashed red curve `c\,n^2` (a small c) draws, and the bottom dot of each column, the sorted input, turns amber; toward the right the amber dots fall under the dashed curve, and a red ✗ sets beside `\Omega(n^2)`.
- s4: on "worst case is omega" the top dot of each column takes a red edge and a thin line joins them, hugging the ceiling, with a green ✓ `\Omega(n^2)` on that line. On "one particular input" one top dot is circled.

**S2.5: Your turn: twice, or squared?** [Exercise 3.1-4]
- Is 2^{n+1} = O(2ⁿ)? Is 2^{2n} = O(2ⁿ)?
- Yes: 2^{n+1} = 2·2ⁿ, so c = 2 works for every n.
- No: 2^{2n} = 2ⁿ·2ⁿ. At n = 10 that's 1024 copies of 2ⁿ, and the number of copies, 2ⁿ, outgrows any constant.

*Voiceover (F12):*
> Is two to the n plus one O of two to the n? And is two to the two n O of two to the n? {s1} Your turn. <gap 4> {s2} The first: yes. Two to the n plus one is two times two to the n, so c equals two works. {s3} The second: no. Two to the two n is two to the n, times two to the n. At n equals ten, that's one thousand and twenty-four copies. {s4} And the number of copies doubles with each step of n. No constant can keep up.

*Animation, slide S2-5 · Copies of one bar*
- On "n plus one" `2^{n+1}` writes at the left in blue; on "two to the two n" `2^{2n}` at the right; on "two to the n?" the question card sets bottom-left: *Is each one* `O(2^n)`?
- s1: on "turn." the countdown ring (recurring element 2) sets top-right. **Pause:** the ring empties over 4 s, a tick each second and a chime at the end. Nothing else moves.
- **The device: one teal bar standing for 2ⁿ, copied.** s2: on "two times" the bar sets under the left formula, labelled `2^{10} = 1024` (*n = 10*), and a copy slides in end to end with it: `2^{11} = 2048 = 2 \times 1024`. On "c equals two" a green ✓ and `c = 2`.
- s3: on "times two to the n." under the right formula the same bar stacks in copies, thin bars packed into a square block (recalled in S11.3); on "copies" the block's tag reads `1024 \text{ copies} = 1{,}048{,}576`.
- s4: on "doubles" the tag rolls to `2048 \text{ copies}` (n = 11), then `4096` (n = 12), the block widening each time; on "keep up." a red ✗ beside `2^{2n} = O(2^n)`.

---

## S3. Notation inside formulas (~1.3 min) *[§3.1]*

**S3.1: Unnamed functions** [p. 49–50]
- Alone on the right of "=", the notation means membership: n = O(n²) means n ∈ O(n²).
- Inside a formula it stands for an anonymous function: 2n² + 3n + 1 = 2n² + Θ(n) means some f(n) ∈ Θ(n) makes it true; here f(n) = 3n + 1.
- Merge sort's recurrence T(n) = 2T(n/2) + Θ(n). One anonymous function per appearance: Σ_{i=1}^{n} O(i) is one function of i, not O(1) + O(2) + ⋯ + O(n).

*Voiceover (F13):*
> Notation also sits inside formulas. Alone on the right, as in n equals O of n squared, the equals sign means "is in". {s1} Inside a formula, it stands for a function we don't bother to name. Two n squared plus three n plus one equals two n squared plus theta of n {s2} means some function in theta of n makes it true: here, three n plus one. {s3} Merge sort's running time is written this way: T of n equals two T of n over two, plus theta of n. {s4} One unnamed function per appearance: the sum of O of i, for i up to n, hides one function, not n of them.

*Animation, slide S3-1 · The sealed envelope*
- On "n squared," `n = O(n^2)` writes at the left; on "is in". the lilac `\in` floats above its `=`, as in S1.2.
- **The device: an amber envelope standing in for an unnamed function** (recalled in S3.2). s1: on "don't bother" `2n^2 + 3n + 1 = 2n^2 + \Theta(n)` writes at centre, its `\Theta(n)` printed on an amber envelope.
- s2: on "some function" the envelope's flap opens; on "three n plus one." `3n + 1` slides out in blue and lines up under the left side's `3n + 1` (`TransformFromCopy`), with a small green ✓ `3n + 1 \in \Theta(n)`.
- s3: on "Merge sort's" `T(n) = 2T(n/2) + \Theta(n)` writes below, its `\Theta(n)` on a second envelope; on "two T of n over two," three small grey scraps (`cn`, `+\,7`, `+\,2`, *illustration*) slide into its envelope and it seals.
- s4: on "sum of" `\sum_{i=1}^{n} O(i)` writes with one envelope round `O(i)`; on "not n of them." `O(1) + O(2) + \cdots + O(n)` writes beside it with an envelope on every term, and a red line strikes it through.

**S3.2: Notation on the left, and a sentence that says nothing** [p. 50; Exercise 3.1-3]
- 2n² + Θ(n) = Θ(n²): however the anonymous functions on the left are chosen, some choice on the right makes the equation true. The right side is coarser.
- Chains: 2n² + 3n + 1 = 2n² + Θ(n) = Θ(n²).
- "The running time is at least O(n²)" is meaningless: O(n²) contains functions as small as 0.

*Voiceover (F14):*
> The notation can sit on the left too: two n squared plus theta of n equals theta of n squared. {s1} The rule: however the unnamed functions on the left are chosen, some choice on the right makes it true. The right side is coarser. {s2} So we can chain: two n squared plus three n plus one, equals two n squared plus theta of n, equals theta of n squared. Each step loses detail. {s3} And "at least O of n squared" says nothing: O of n squared contains functions as small as you like, even zero.

*Animation, slide S3-2 · Street map, town map, county map*
- On "on the left too:" `2n^2 + \Theta(n) = \Theta(n^2)` writes at the top, both Θ terms on envelopes (callback to S3.1).
- s1: on "however" the left envelope opens on `3n + 1`, then `5n`, then `n + 40` (*for example*), and each time the right envelope opens on a matching blue function: `2n^2 + 3n + 1`, `2n^2 + 5n`, `2n^2 + n + 40`; on "coarser" both envelopes close.
- **The device: three road maps of the same ground at falling scales, one under each part of the chain.** s2: on "chain" three empty map panels set in a row; on "three n plus one" the left panel fills with a street map, every lane drawn, under `2n^2 + 3n + 1`; on "theta of n," the middle panel, a town map where the small lanes merge into one grey band (*Θ(n)*) beside a main road (*2n²*), under `= 2n^2 + \Theta(n)`; on "theta of n squared." the right panel, a county map with a single road (*Θ(n²)*), under `= \Theta(n^2)`. On "loses detail." an arrow runs under the three, *coarser*.
- s3: the maps shrink to the top. On "at least" the phrase *at least O(n²)* writes in red; on "as small" a small axes sets with a teal ceiling `c\,n^2`, and under it a fan of blue functions spreads down to a flat line on the axis, labelled `0`; on "even zero." a red ✗.

---

## S4. Strictly smaller, strictly larger (~2.3 min) *[§3.1]*

**S4.1: Little o** [p. 50–51]
- o(g(n)) = { f(n) : for any positive constant c there is n₀ > 0 with 0 ≤ f(n) < c·g(n) for all n ≥ n₀ }: an upper bound that is not asymptotically tight.
- O needs the bound for some c; o for every c. Equivalently, f(n)/g(n) → 0.
- 2n = o(n²): the ratio 2/n is 0.2 at 10, 0.02 at 100. 2n² ≠ o(n²): the ratio stays 2.

*Voiceover (F15):*
> Big O may or may not be tight: two n squared is O of n squared, tightly; two n is O of n squared, loosely. {s1} For a bound that's not tight, we use little o: for every positive c, however small, f eventually stays below c times g. {s2} Big O needs some c; little o needs every c. So f over g shrinks to zero. {s3} Two n over n squared is two over n: zero point two at ten, zero point zero two at a hundred, heading for zero. {s4} But two n squared over n squared is always two, never below one: not little o.

*Animation, slide S4-1 · Filled to the g line*
- On "tightly;" `2n^2 = O(n^2)` writes with a small teal *tight*; on "loosely." `2n = O(n^2)` with *not tight*.
- s1: on "little o:" `o(g(n)) = \{\, f(n) : \text{for every } c > 0 \text{ there is } n_0 \dots \,\}` writes in amber, with the condition `0 \le f(n) < c\,g(n)` under it.
- s2: on "some c;" the O condition sets beside it in grey with its *some c* boxed; on "every c." the o condition's *every c* boxes in amber. On "zero." `\lim_{n\to\infty} f(n)/g(n) = 0` writes underneath.
- **The device: a tall slate frame standing for g(n), filled from the bottom by f's share of it** (recalled in S4.2). The scale on the frame's side runs 0 to 2. s3: a left frame, `2n / n^2`; on "two over n:" its fill is labelled `2/n`; on "ten," the fill drops to 0.2; on "a hundred," to 0.02; on "zero." it drains to a hairline, and a green ✓ `2n = o(n^2)`.
- s4: a right frame, `2n^2 / n^2`, its fill at 2, full; on "always two," a small counter beside it ticks n = 10, 100, 1000 and the fill doesn't move; on "never below one:" a red line marks the level c = 1 on its side; on "not little o" a red ✗ `2n^2 \ne o(n^2)`.

**S4.2: Little omega** [p. 51; Exercise 3.1-7]
- ω(g(n)) = { f(n) : for any positive constant c there is n₀ > 0 with 0 ≤ c·g(n) < f(n) for all n ≥ n₀ }: a lower bound that is not asymptotically tight. f ∈ ω(g) ⇔ g ∈ o(f); f(n)/g(n) → ∞.
- n²/2 = ω(n): the ratio n/2 is 5 at 10, 50 at 100, and keeps growing. n²/2 ≠ ω(n²): the ratio stays ½.
- o(g(n)) ∩ ω(g(n)) is empty.

*Voiceover (F16):*
> Little omega is the same idea from below: for every positive c, f eventually stays above c times g. {s1} Equivalently, f over g grows without bound. {s2} n squared over two is little omega of n: divide by n, and n over two is five at ten, fifty at a hundred, and still climbing. {s3} But against n squared, the ratio sits at one half forever. {s4} And nothing is both little o and little omega of the same g.

*Animation, slide S4-2 · A flag that passes every mark*
- On "from below:" `\omega(g(n))` writes in amber with its condition `0 \le c\,g(n) < f(n)`.
- s1: on "Equivalently," `f \in \omega(g) \iff g \in o(f)` writes beneath; on "without bound." `\lim_{n\to\infty} f(n)/g(n) = \infty`.
- **The device: a teal flagpole marked every 10 units up to 60, and a blue flag that rises to the ratio.** s2: on "n over two" the flag is labelled `n/2`; on "five" it rises to 5 (*n = 10*); on "fifty" to 50 (*n = 100*), past five marks; on "climbing." it runs off the top of the pole with an arrow and the readout `n = 1000:\ 500`.
- s3: a second pole beside it, for `\tfrac{n^2/2}{n^2}`: on "one half" its flag stops at ½, under the first mark, and stays there as a small counter ticks n on; a red ✗ `n^2/2 \ne \omega(n^2)`.
- s4: on "both" the drained frame from S4.1 (callback) slides in beside the poles; on "the same g." `o(g(n)) \cap \omega(g(n)) = \emptyset` writes in amber with a red ✗ over the overlap.

**S4.3: Rules that carry over** [p. 51–52]
- Transitivity (all five notations), reflexivity (Θ, O, Ω), symmetry (Θ), transpose symmetry (O with Ω, o with ω).
- The analogy: O like ≤, Ω like ≥, Θ like =, o like <, ω like >. f is asymptotically smaller than g if f = o(g), larger if f = ω(g).

*Voiceover (F17):*
> These relations follow rules you know from numbers. {s1} Transitivity: n is O of n log n, and n log n is O of n squared, so n is O of n squared. That holds for all five. {s2} Reflexivity: every function is theta, O and omega of itself. {s3} Symmetry: f is theta of g exactly when g is theta of f. {s4} Transpose symmetry: f is O of g exactly when g is omega of f; likewise little o with little omega. {s5} So read O as at most, omega as at least, theta as equal, little o as strictly less, and little omega as strictly more.

*Animation, slide S4-3 · Arrows that chain, loop and turn round*
- On "from numbers." three blue tiles set in a row: `n`, `n \lg n`, `n^2`.
- **The device: relations drawn as lilac arrows between function tiles.** s1: on "n log n," an arrow labelled `O` grows from `n` to `n \lg n`; on "n squared," another from `n \lg n` to `n^2`; on "so" the two arrows join (`ReplacementTransform`) into one long arrow arching from `n` to `n^2`, labelled `O`. On "all five" five small tags `\Theta\ O\ \Omega\ o\ \omega` line up under it.
- s2: on "itself." a looped arrow springs from each tile back into itself, labelled `\Theta`.
- s3: on "exactly when" two new tiles `f` and `g` set below, joined by a two-headed arrow labelled `\Theta`.
- s4: on "omega of f;" an `O` arrow from f to g turns round (`Rotate` by 180° about its midpoint) and relabels `\Omega`; on "little o with little omega." an `o` arrow does the same and becomes `\omega`.
- s5: a row of five amber symbols sets; a copy of each flies down onto its number comparison (`TransformFromCopy`) as it is said: on "at most," `O \to \le`; on "at least," `\Omega \to \ge`; on "theta as equal," `\Theta \to =`; on "strictly less," `o \to <`; on "strictly more." `\omega \to >`.

**S4.4: Some pairs can't be compared** [p. 52]
- Trichotomy: for any two real numbers, exactly one of a < b, a = b, a > b holds. It does not carry over to functions.
- n and n^{1+sin n}: the exponent 1 + sin n swings between 0 and 2 forever, so neither is O nor Ω of the other.
- n = 11: exponent ≈ 0.00001, value ≈ 1. n = 33: exponent ≈ 1.9999, value ≈ 1089 ≈ 33².

*Voiceover (F18):*
> One rule from numbers doesn't carry over: any two numbers compare. {s1} Functions don't always. Compare n with n to the power one plus sine n. {s2} The exponent swings between zero and two, forever. {s3} At n equals eleven it's almost zero, so the function is about one, far below n. {s4} At thirty-three it's almost two, so the function is about a thousand and eighty-nine, far above n. {s5} It keeps doing that, so neither is O of the other, nor omega of the other.

*Animation, slide S4-4 · The exponent that never settles*
- On "doesn't carry over:" `a < b,\quad a = b,\quad a > b` writes at the top with *exactly one holds*, in paper.
- s1: on "Functions don't always." a red ✗ beside it, tagged *functions*; on "sine n." `n` and `n^{1 + \sin n}` write in blue.
- **The device: a horizontal strip for the exponent, 0 at the bottom and 2 at the top, with a dashed teal line at 1 (*the exponent of n itself*), and one dot per n** (recalled in S11.4). s2: on "swings" dots for n = 1 to 60 drop onto the strip at height 1 + sin n (`LaggedStart`, 1.5 s), scattering above and below the line with no settling.
- s3: on "eleven" the dot at n = 11 lights, hugging the bottom, with `1 + \sin 11 \approx 0.00001` and `11^{0.00001} \approx 1 < 11`.
- s4: on "thirty-three" the dot at n = 33 lights at the top: `1 + \sin 33 \approx 1.9999` and `33^{1.9999} \approx 1089 > 33`.
- s5: on "keeps" the strip compresses to the left and dots for n = 61 to 200 fill in; on "O of the other," a red ✗ by `O`; on "omega of the other." a red ✗ by `\Omega`.

---

## S5. Floors, ceilings and remainders (~1.3 min) *[§3.2]*

**S5.1: Monotone, floor, ceiling** [p. 53–54, eq. 3.3]
- Monotonically increasing: m ≤ n ⇒ f(m) ≤ f(n); strictly increasing: m < n ⇒ f(m) < f(n); decreasing likewise.
- ⌊x⌋ is the greatest integer ≤ x, ⌈x⌉ the least integer ≥ x: ⌊3.7⌋ = 3, ⌈3.7⌉ = 4; ⌊−2.3⌋ = −3, ⌈−2.3⌉ = −2. x − 1 < ⌊x⌋ ≤ x ≤ ⌈x⌉ < x + 1.
- For any integer n, ⌈n/2⌉ + ⌊n/2⌋ = n: 4 + 3 = 7. Both functions are monotonically increasing.

*Voiceover (F19):*
> Now the functions themselves. Monotonically increasing means a larger input never gives a smaller output; strictly increasing, always a larger one. {s1} The floor of x is the greatest integer at most x; the ceiling, the least integer at least x. {s2} For three point seven, the floor is three and the ceiling four. {s3} For minus two point three, they're minus three and minus two: the floor always goes down. {s4} Both are within one of x. And the ceiling of n over two plus its floor is n: for seven, four plus three.

*Animation, slide S5-1 · Snapping to the posts*
- On "Monotonically increasing" a small curve rises top-left with one flat stretch, tagged *increasing*; on "strictly increasing" a second beside it rises with no flat stretch, tagged *strictly*.
- **The device: a ruler of integer posts from −4 to 5 (plain slate ticks), a blue bead for x, and two amber clips that snap to the posts.** s1: on "floor of x" an amber clip labelled `\lfloor x \rfloor` hangs under the ruler; on "the ceiling," a second, `\lceil x \rceil`.
- s2: on "three point seven" the bead `x = 3.7` drops onto the ruler; on "is three" the floor clip snaps left to post 3; on "four." the ceiling clip snaps right to post 4.
- s3: on "minus two point three," the bead slides to −2.3; on "minus three" the floor clip snaps to −3, away from zero; on "minus two:" the ceiling clip to −2. On "goes down." the floor clip flashes.
- s4: on "within one" teal brackets on both sides of the bead show the two gaps, each `< 1`, and `x - 1 < \lfloor x \rfloor \le x \le \lceil x \rceil < x + 1` writes above the ruler. On "for seven," seven blue dots set in a row; on "four plus three." they part into a pile of 4, `\lceil 7/2 \rceil`, and a pile of 3, `\lfloor 7/2 \rfloor`.

**S5.2: Nesting and remainders** [p. 54, eqs. 3.4–3.9]
- ⌈⌈x/a⌉/b⌉ = ⌈x/(ab)⌉ and ⌊⌊x/a⌋/b⌋ = ⌊x/(ab)⌋: with x = 23, a = 2, b = 3, both sides are 4 (ceilings) and 3 (floors).
- a mod n = a − n⌊a/n⌋, and 0 ≤ a mod n < n: 17 mod 5 = 2; −7 mod 5 = 3.
- a ≡ b (mod n) when a and b leave the same remainder, equivalently when n divides b − a: 17 ≡ 22 (mod 5).

*Voiceover (F20):*
> Floors and ceilings nest: rounding up after dividing by a, then by b, matches dividing by a times b and rounding up once. {s1} Twenty-three over two, rounded up, is twelve; twelve over three is four; twenty-three over six, rounded up, is four as well. {s2} The floor gives remainders: a mod n is a minus n times the floor of a over n. Seventeen mod five is two. {s3} Even minus seven gets a remainder from zero to four: minus seven mod five is three. {s4} Seventeen and twenty-two are equivalent mod five: same remainder, and five divides their difference.

*Animation, slide S5-2 · Bundles, then a ring of five*
- On "nest:" `\big\lceil \lceil x/a \rceil / b \big\rceil = \lceil x/(ab) \rceil` writes at the top.
- s1: on "Twenty-three over two," 23 blue dots set in a row and teal loops bundle them in pairs: eleven pairs and one dot alone, which still gets a loop (rounding up); on "twelve;" the count `12`. On "over three" the 12 bundles are bundled again in threes: on "four;" `4`. On "twenty-three over six," a second row of 23 dots is bundled straight into sixes, three full and one partial; on "as well." `4`, and a green ✓ joins the two 4s.
- **The device: a ring of five slots, numbered 0 to 4, round which tokens walk.** s2: on "a mod n" `a \bmod n = a - n \lfloor a/n \rfloor` writes and the ring sets at the right; on "Seventeen" a blue token walks round the ring from slot 0, seventeen steps (three full turns and two more); on "two." it stops in slot 2, which lights amber.
- s3: on "minus seven" a second token walks backwards seven steps from slot 0, once round and two more; on "three." it stops in slot 3, which lights.
- s4: on "twenty-two" a third token walks 22 steps and lands in slot 2 beside the first; on "difference." `22 - 17 = 5` writes, with `17 \equiv 22 \pmod 5`.

---

## S6. Polynomials and exponentials (~2.0 min) *[§3.2; Problem 3-1]*

**S6.1: Polynomials against n to the k** [p. 55; Problem 3-1]
- A polynomial of degree d: p(n) = Σ a_i nⁱ with a_d ≠ 0. If a_d > 0, p(n) = Θ(n^d).
- Against nᵏ: k > d gives o (and O); k = d gives Θ; k < d gives ω (and Ω). For 4n³ − 2n + 7 at n = 100: ratio ≈ 0.04 (k = 4), ≈ 4 (k = 3), ≈ 400 (k = 2).
- Polynomially bounded: f(n) = O(nᵏ) for some constant k.

*Voiceover (F21):*
> A polynomial of degree d sums terms a i times n to the i, up to n to the d, with a nonzero leading coefficient. {s1} If that's positive, it's theta of n to the d. {s2} Compare four n cubed minus two n plus seven with n to the k. With k equal to four, at a hundred the ratio is about zero point zero four, and shrinking: little o. {s3} With k equal to three, it's about four: theta. With k equal to two, about four hundred and climbing: little omega. {s4} A function is polynomially bounded if it's O of n to the k for some constant k.

*Animation, slide S6-1 · A lever on the k track*
- On "degree d" `p(n) = \sum_{i=0}^{d} a_i n^i,\ a_d \ne 0` writes top-left.
- s1: on "positive," `a_d > 0 \Rightarrow p(n) = \Theta(n^d)` writes beneath.
- **The device: a slate track marked k = 1 to 5, a fixed teal post at d = 3, a lilac lever that slides along it, and five lamps above: `O`, `o`, `\Theta`, `\Omega`, `\omega`.** s2: on "four n cubed" `4n^3 - 2n + 7` writes in blue (*for example*); on "k equal to four," the lever slides to 4; on "zero point zero four," a teal readout `p(100)/100^4 \approx 0.04`; on "little o." the lamps `O` and `o` light green.
- s3: on "k equal to three," the lever slides onto the post; on "about four:" the readout `\approx 4`; on "theta." the lamps `O`, `\Theta` and `\Omega` light. On "k equal to two," the lever slides to 2; on "four hundred" `\approx 400`; on "little omega." the lamps `\Omega` and `\omega` light.
- s4: on "polynomially bounded" a teal bar sets over the track, *O(nᵏ) for some k*; on "some constant k." the growth rail (recurring element 4, its debut) slides in at the right edge, and chips `n`, `n^2`, `n^3` click onto it in order.

**S6.2: Any exponential beats any polynomial** [p. 55–56, eq. 3.10]
- aᵐaⁿ = a^{m+n}, (aᵐ)ⁿ = a^{mn}, a⁰ = 1, a⁻¹ = 1/a; for a ≥ 1, aⁿ is increasing in n.
- For a > 1 and any b: lim n^b/aⁿ = 0, so n^b = o(aⁿ).
- n¹⁰ against 2ⁿ: lg of the ratio is 10 lg n − n. It peaks at n = 14 (n¹⁰ ahead by ≈ 1.77 × 10⁷), crosses zero between 58 and 59, and falls for good: 2ⁿ > n¹⁰ for all n ≥ 59.

*Voiceover (F22):*
> Exponentials follow the familiar rules: a to the m times a to the n is a to the m plus n, and a to the m, all to the n, is a to the m n. {s1} The key fact: for any base above one, n to the b over a to the n goes to zero. Any exponential beats any polynomial. {s2} Try n to the tenth against two to the n, and follow the log of their ratio: ten log n, minus n. {s3} It climbs at first: near fourteen, n to the tenth leads by a factor of over seventeen million. {s4} Then it heads downhill: from fifty-nine on, two to the n leads for good.

*Animation, slide S6-2 · Over the hill to sea level*
- On "familiar rules:" `a^m a^n = a^{m+n}` writes top-left; on "all to the n," `(a^m)^n = a^{mn}` beneath.
- s1: on "goes to zero." `\lim_{n\to\infty} n^b / a^n = 0` writes in amber; on "beats" `n^b = o(a^n)` beside it.
- **The device: a road profile over a hill, sea level marking "equal".** s2: on "n to the tenth" axes set (n from 0 to 80, ticks every 20; y from −30 to 30, ticks every 10, the y-axis labelled *lg of the ratio*), with a dashed teal line at y = 0, *sea level: equal*; on "ten log n, minus n." the blue curve `10\lg n - n` draws from n = 1.
- s3: on "climbs" a small amber marker rides up the curve (`MoveAlongPath`); on "fourteen," it stops at the top, n = 14, y ≈ 24.1, with the readout `14^{10}/2^{14} \approx 1.77 \times 10^{7}`.
- s4: on "downhill:" the marker rides down; on "fifty-nine" it crosses sea level between 58 and 59, and the n₀ milestone (recurring) plants at 59, tagged `2^n > n^{10}`; on "for good." the curve falls on past the bottom-right, and the growth rail (recurring) slides in with `2^n` clicking on above `n^3`.

**S6.3: The number e** [p. 55–56, eqs. 3.11–3.14]
- e = 2.71828…; eˣ = 1 + x + x²/2! + x³/3! + ⋯. At x = 1 the partial sums are 2, 2.5, 2.667, 2.708, 2.717, 2.718.
- eˣ ≥ 1 + x; for |x| ≤ 1, 1 + x ≤ eˣ ≤ 1 + x + x². So eˣ = 1 + x + Θ(x²) as x → 0.
- lim (1 + x/n)ⁿ = eˣ: at x = 1, 2 (n = 1), 2.594 (n = 10), 2.717 (n = 1000).

*Voiceover (F23):*
> One base comes up again and again: e, about two point seven one eight. {s1} e to the x is one, plus x, plus x squared over two factorial, and so on. At x equals one the sums climb: two, two point five, two point six six seven, two point seven oh eight. {s2} e to the x is never below one plus x, and between minus one and one it's at most one plus x plus x squared. {s3} So near zero, e to the x is one plus x plus theta of x squared: here the notation describes x going to zero. {s4} Another route: one plus one over n, to the n. At ten it's two point five nine four; at a thousand, two point seven one seven.

*Animation, slide S6-3 · Two ways up to e*
- On "two point seven one eight." a dashed amber line sets across the upper third, `e = 2.71828\ldots`.
- **The device: two columns of markers climbing toward that line, one per route.** s1: on "one, plus x," the series writes top-left, `e^x = 1 + x + \tfrac{x^2}{2!} + \tfrac{x^3}{3!} + \cdots`; the left column's blue markers set as the sums are said: on "two," `2`; on "two point five," `2.5`; on "two point six six seven," `2.667`; on "two point seven oh eight." `2.708`, and two more follow at once, `2.717` and `2.718`, nearly touching the line.
- s2: the columns slide right and a small plot sets at the left on [−1, 1]: on "one plus x," the teal line `1 + x` and the blue curve `e^x` above it, touching at 0; on "x squared." the teal parabola `1 + x + x^2` draws, above `e^x` across [−1, 1].
- s3: on "theta of x squared:" `e^x = 1 + x + \Theta(x^2)` writes under the plot; on "going to zero." a small teal arrow `x \to 0` under it.
- s4: on "Another route:" `\lim_{n\to\infty}(1 + x/n)^n = e^x` writes, with `x = 1` lit under it, and the right column's first marker sets at `2` (n = 1); on "one over n," the term `(1 + 1/n)^n` boxes; then on "ten" `2.594`; on "a thousand," `2.717`.

---

## S7. Logarithms (~2.0 min) *[§3.2; Problem 3-2]*

**S7.1: Names and rules** [p. 56–57, eqs. 3.15–3.16]
- lg n = log₂ n, ln n = log_e n, lgᵏ n = (lg n)ᵏ, lg lg n = lg(lg n). A log applies only to the next term: lg n + k is (lg n) + k.
- a = b^{log_b a}, log_c(ab) = log_c a + log_c b, log_b aⁿ = n log_b a, log_b a = log_c a / log_c b, log_b(1/a) = −log_b a, log_b a = 1/log_a b, a^{log_b c} = c^{log_b a}.
- Changing base changes a log by a constant factor (lg 4096 = 12, log₈ 4096 = 4), so inside O just write lg n. Base 2 suits algorithms that split problems in two.

*Voiceover (F24):*
> Logarithms. Base two gets a short name, and so does base e, the natural log. {s1} Log squared of n is log n, squared; log log n is the log of the log. At two hundred and fifty-six, log n is eight, its square sixty-four, and log log n three. {s2} A log applies only to the next term: log n plus two is ten. {s3} The key rule is change of base: log base b of a is log base c of a, over log base c of b. {s4} Log base two of four thousand and ninety-six is twelve; log base eight is twelve over three: four. {s5} The base only changes a constant factor, so inside O it doesn't matter. Base two suits algorithms that split problems in two.

*Animation, slide S7-1 · One curve, squashed by a constant*
- On "short name," `\lg n = \log_2 n` writes top-left; on "natural log." `\ln n = \log_e n` beneath, with the one-time caption *ln = natural log, base e*.
- s1: on "Log squared" `\lg^2 n = (\lg n)^2`; on "log of the log." `\lg\lg n = \lg(\lg n)`. On "two hundred and fifty-six," a blue `256` token sets; on "eight," a lilac arrow `\lg` leads to `8`; on "sixty-four," a branch `(\cdot)^2` to `64`; on "three." a second `\lg` from 8 to `3`.
- s2: on "next term:" `\lg n + 2` writes with brackets round `\lg n` only, `= 8 + 2 = 10`; on "is ten." `\lg 258 \approx 8.01` beside it, struck through in red.
- **The device: one log curve squashed vertically by a constant into another.** s3: on "change of base:" `\log_b a = \dfrac{\log_c a}{\log_c b}` writes in amber; axes set below (n from 1 to 4,096, ticks every 1,024; y from 0 to 12) and the blue curve `\lg n` draws.
- s4: on "twelve;" a dot rides along the curve to n = 4,096, height 12; on "log base eight" the whole curve squashes vertically by a factor of three (`.animate.stretch(1/3, dim=1, about_edge=DOWN)`), relabelled `\log_8 n`, and the dot drops with it; on "four." the readout `12 / 3 = 4`.
- s5: on "constant factor," a ghost of the old curve flashes above the new one with a teal tag *÷ 3 everywhere*; on "inside O" `O(\log_8 n) = O(\lg n)` writes; on "in two." a small blue bar splits in two, then each half in two again.

**S7.2: Logs lose to any power** [p. 57, eq. 3.17]
- ln(1 + x) = x − x²/2 + x³/3 − ⋯ for |x| < 1; x/(1 + x) ≤ ln(1 + x) ≤ x for x > −1. At x = ½: 1/3 ≤ 0.405 ≤ 1/2.
- Polylogarithmically bounded: f(n) = O(lgᵏ n). Substituting lg n for n in n^b = o(aⁿ): lg^b n = o(n^a) for any a > 0.
- lg² n against √n: tied at n = 65,536 (both 256); √n is ahead from then on.

*Voiceover (F25):*
> Logs grow slowly. For small x, the natural log of one plus x is close to x: at one half, about zero point four oh five. {s1} How slowly? Put log n for n in the fact that exponentials beat polynomials: any power of log n is little o of any positive power of n. {s2} Any polynomial beats any polylogarithm. {s3} Take log squared n against root n. At sixty-five thousand five hundred and thirty-six they tie, both two hundred and fifty-six. {s4} From there on, root n pulls ahead and stays ahead.

*Animation, slide S7-2 · A scoreboard that changes leader*
- On "natural log of one plus x" `\ln(1 + x) = x - \tfrac{x^2}{2} + \tfrac{x^3}{3} - \cdots` writes top-left; on "one half," a short ruler from 0 to 0.6 sets under it with three marks, `\tfrac13`, `0.405` (blue) and `\tfrac12`, and `\tfrac{x}{1+x} \le \ln(1+x) \le x` beside it.
- s1: on "log n for n" the statement from S6.2, `n^b = o(a^n)`, writes; each `n` in it re-writes in place as `\lg n`, and `a^n` as `(2^a)^{\lg n} = n^a`; on "positive power of n." the result `\lg^b n = o(n^a)` boxes in amber.
- s2: on "polylogarithm." a caption: *polylogarithmically bounded: O(lgᵏ n)*.
- **The device: a scoreboard of three columns, n, `\lg^2 n` and `\sqrt n`, one row per n, with each row's leader lit green.** s3: on "log squared n" the headers set; on "root n." three rows fill (`LaggedStart`, 1.2 s): n = 16 (`16` against `4`), 256 (`64` against `16`), 4,096 (`144` against `64`), each led by `\lg^2 n`; on "tie," the row for 65,536 sets with both cells amber; on "two hundred and fifty-six." both cells read `256` and pulse.
- s4: on "pulls ahead" the row for 1,048,576 sets, `400` against `1{,}024`, with `\sqrt n` lit; on "stays ahead." a last row, `2^{40}`: `1{,}600` against `1{,}048{,}576`. The growth rail (recurring) slides in: `\lg n` and `\lg^2 n` click on below `n`, and `\sqrt n` between `\lg^2 n` and `n`.

**S7.3: Your turn: the same function** [Problem 3-2(e)]
- For a constant c > 1: which of O, o, Ω, ω, Θ hold between n^{lg c} and c^{lg n}?
- They are the same function: a^{log_b c} = c^{log_b a}. With c = 3, n = 8: 3^{lg 8} = 3³ = 27 and 8^{lg 3} = 27.
- So O, Ω and Θ: yes. o and ω: no.

*Voiceover (F26):*
> Compare n to the power log c with c to the power log n, for a constant c above one. Which of O, little o, omega, little omega and theta hold? {s1} Your turn. <gap 4> {s2} They're the same function: a log rule says a to the log c equals c to the log a. {s3} Try c equals three and n equals eight. Log of eight is three, so c to the log n is three cubed: twenty-seven. And eight to the log of three is twenty-seven too. {s4} So O, omega and theta hold; little o and little omega don't.

*Animation, slide S7-3 · Two trails to twenty-seven*
- On "log c" `n^{\lg c}` writes at the left in blue; on "log n," `c^{\lg n}` at the right; on "theta" a five-cell answer row sets below them, `O\ \ o\ \ \Omega\ \ \omega\ \ \Theta`, its cells empty, and the question card bottom-left: *Which hold?*
- s1: on "turn." the countdown ring (recurring) sets top-right. **Pause:** the ring empties over 4 s, a tick each second and a chime at the end. Nothing else moves.
- s2: on "same function:" an amber `=` sets between the two; on "c to the log a." the rule `a^{\log_b c} = c^{\log_b a}` writes under it.
- **The device: two trails of lilac steps, one under each function, that end on one number.** s3: on "n equals eight." both get `c = 3,\ n = 8`; on "Log of eight is three," the right trail steps `\lg 8 = 3`; on "twenty-seven." `3^3 = 27`. On "eight to the log of three" the left trail steps `8^{\lg 3} = 2^{3\lg 3}`, then on "twenty-seven too." `= 3^3 = 27`; the two 27s slide together into one.
- s4: on "theta hold;" the cells `O`, `\Omega` and `\Theta` fill green, *yes*; on "don't." `o` and `\omega` fill red, *no*.

---

## S8. Factorials (~1.2 min) *[§3.2]*

**S8.1: Stirling's approximation** [p. 57–58, eqs. 3.18, 3.20–3.21]
- n! = 1·2·3⋯n, with 0! = 1. Weak upper bound: n! ≤ nⁿ.
- Stirling: n! = √(2πn)(n/e)ⁿ(1 + Θ(1/n)). n!/Stirling(n) ≈ 1.084 at n = 1, 1.017 at 5, 1.008 at 10; 10! = 3,628,800, Stirling(10) ≈ 3,598,695.6 (0.83 % short).
- Exactly: n! = √(2πn)(n/e)ⁿ e^{α_n} with 1/(12n + 1) < α_n < 1/(12n).

*Voiceover (F27):*
> n factorial is one times two times three, up to n; zero factorial is one. {s1} Each factor is at most n, so n factorial is at most n to the n: a weak bound. {s2} Stirling's approximation is much closer: root two pi n, times n over e, to the n. {s3} Watch the ratio of n factorial to it as n climbs. At one, about one point oh eight. At five, one point oh one seven. At ten, one point oh oh eight: ten factorial is three million, six hundred and twenty-eight thousand, eight hundred, and the formula is under one percent short. {s4} The ratio is e to a power between one over twelve n plus one, and one over twelve n.

*Animation, slide S8-1 · The readout that closes in on one*
- On "two times three," `n! = 1 \cdot 2 \cdot 3 \cdots n` writes top-left; on "zero factorial" `0! = 1` beside it.
- s1: on "n to the n:" `n! \le n^n` writes beneath, with a small tag *weak*.
- s2: on "Stirling's approximation" `n! \approx \sqrt{2\pi n}\,\left(\tfrac{n}{e}\right)^n` writes in amber, boxed.
- **Showpiece, `DecimalNumber` and `Integer` readouts driven by an updater.** s3: on "climbs." a panel of four readouts sets at centre, each an `Integer` or `DecimalNumber` with an updater reading a tracker n (rounded to an integer): `n`, `n!` (comma-grouped), `\text{Stirling}(n)` and the ratio `n!/\text{Stirling}(n)`, with a teal bar under the ratio whose length is the ratio minus 1. On "At one," n = 1: `1`, `1`, `0.922`, ratio `1.084`. On "At five," the tracker runs to 5 (1.2 s, linear), the readouts ticking through 2, 3 and 4: `120`, `118.019`, ratio `1.017`, the bar shorter. On "At ten," it runs on to 10: `3{,}628{,}800`, `3{,}598{,}695.6`, ratio `1.008`. On "one percent short." a teal caption under the panel: `0.83\,\%` *short*.
- s4: on "a power between" the bar is matched against a dashed guide of length `1/(12n)`; on "one over twelve n plus one," two thin teal readouts frame the ratio from below and above at n = 10: `e^{1/121} \approx 1.008299`, then the ratio `1.008365`, then `e^{1/120} \approx 1.008368`; on "twelve n." `n! = \sqrt{2\pi n}\,(n/e)^n e^{\alpha_n},\ \ \tfrac{1}{12n+1} < \alpha_n < \tfrac{1}{12n}` writes under the panel.

**S8.2: Between 2ⁿ and nⁿ** [p. 58, eq. 3.19; Exercise 3.2-3]
- n! = o(nⁿ), n! = ω(2ⁿ), lg(n!) = Θ(n lg n).
- At n = 10: 2¹⁰ = 1,024 < 10! = 3,628,800 < 10¹⁰ = 10,000,000,000.
- lg(10!) ≈ 21.8, between ½·10·lg 5 ≈ 11.6 (half the factors ≥ n/2) and 10 lg 10 ≈ 33.2 (every factor ≤ n).

*Voiceover (F28):*
> So where does n factorial sit? {s1} Faster than two to the n, slower than n to the n: little omega of one, little o of the other. {s2} At ten: a thousand and twenty-four, about three point six million, and ten billion. {s3} Take logs, though, and the gap closes: log of n factorial is theta of n log n. {s4} Every factor is at most n, a ceiling; half are at least n over two, a floor; both are about n log n.

*Animation, slide S8-2 · Ten factors under a ceiling*
- **The device: ten blue columns standing side by side, heights 1 to 10, the factors of 10!.** On "where" the columns grow up from the floor (`LaggedStart`).
- s1: on "two to the n" a dashed teal line at height 2 runs across them; every column from 3 on stands above it and lights green: `n! = \omega(2^n)`. On "n to the n:" a dashed teal line at height 10 runs across the tops; only the last column reaches it: `n! = o(n^n)`.
- s2: three readouts set beside the columns as they are said: on "a thousand and twenty-four," `2^{10} = 1{,}024`; on "three point six million," `10! = 3{,}628{,}800`; on "ten billion." `10^{10} = 10{,}000{,}000{,}000`.
- s3: on "Take logs," the three readouts re-write in place as their logs: `10`, `\approx 21.8`, `\approx 33.2`; on "n log n." `\lg(n!) = \Theta(n \lg n)` writes in amber.
- s4: on "ceiling;" ghost columns of height 10 rise behind all ten: `\lg(n!) \le n\lg n \approx 33.2`; on "floor;" the five right-hand columns (6 to 10) are matched by ghosts cut at height 5, and the left five fade: `\lg(n!) \ge \tfrac{n}{2}\lg\tfrac{n}{2} \approx 11.6`. On "about n log n." the blue `21.8` sits bracketed between them, and the growth rail (recurring) slides in with `n!` clicking on above `2^n`.

---

## S9. Applied again (~2.2 min) *[§3.2; Problem 3-6]*

**S9.1: Applying a function again and again** [p. 58]
- f⁽ⁱ⁾(n) is f applied i times to n: f⁽⁰⁾(n) = n, f⁽ⁱ⁾(n) = f(f⁽ⁱ⁻¹⁾(n)). For f(n) = 2n, f⁽ⁱ⁾(n) = 2ⁱn: doubling 5 three times gives 40.
- Don't confuse lg⁽ⁱ⁾ n (lg applied i times) with lgⁱ n (lg n to the i-th power): lg⁽²⁾ 16 = 2, but lg² 16 = 16.

*Voiceover (F29):*
> We write f with a bracketed i on top for f applied i times in a row. {s1} If f doubles its input, applying it three times to five gives ten, twenty, forty: in general, two to the i times n. {s2} Careful with logs. Log, applied twice to sixteen, gives four, then two. {s3} But log of sixteen, squared, is four times four: sixteen. A bracketed i means applied; a plain power means raised to.

*Animation, slide S9-1 · The feedback loop*
- On "i times in a row." `f^{(i)}(n)` writes top-left with its definition: `f^{(0)}(n) = n,\ \ f^{(i)}(n) = f(f^{(i-1)}(n))`.
- **The device: a lilac box f with a return arrow from its output round to its input.** s1: on "doubles" the box is labelled `f(n) = 2n`; on "five" a blue token `5` enters; on "ten," it leaves as `10` and rides the return arrow back in (`MoveAlongPath`); on "twenty," `20`, back in; on "forty:" `40`, out to the right, with three tally marks on the loop. On "two to the i" `f^{(i)}(n) = 2^i n` and `f^{(3)}(5) = 40` write under it.
- s2: on "logs." the box relabels `\lg`; on "sixteen," a token `16` enters; on "four," `4` comes round; on "two." `2` leaves: `\lg^{(2)} 16 = 2`.
- s3: on "squared," beside it a straight pipe sets, a `\lg` box then a teal `(\cdot)^2` box with no loop: `16` enters, `4` passes, and on "four times four:" it leaves as `16`: `\lg^2 16 = 16`. On "means applied;" the superscript `(i)` lights lilac; on "raised to." the plain `2` lights teal.

**S9.2: Log star** [p. 58–59]
- lg\* n = min{ i ≥ 0 : lg⁽ⁱ⁾ n ≤ 1 }: how many times to apply lg before reaching 1 or less.
- lg\* 2 = 1, lg\* 4 = 2, lg\* 16 = 3, lg\* 65,536 = 4, lg\*(2^{65,536}) = 5.
- About 10⁸⁰ atoms in the observable universe, far fewer than 2^{65,536} (19,729 digits): in practice lg\* n ≤ 5.

*Voiceover (F30):*
> Now count the applications. Log star of n is how many times you take the log before reaching one or less. {s1} Log star of two is one; of four, two; of sixteen, three. {s2} Of sixty-five thousand five hundred and thirty-six, four: sixteen, four, two, one. {s3} And of two to the sixty-five thousand five hundred and thirty-six, just five. {s4} That number has nearly twenty thousand digits; the observable universe has about ten to the eighty atoms. In practice, log star of n is at most five.

*Animation, slide S9-2 · The tower that loses a storey per log*
- On "Log star" `\lg^* n = \min\{\, i \ge 0 : \lg^{(i)} n \le 1 \,\}` writes top-left in amber.
- **The device: towers of twos, in which each log knocks out the bottom storey** (recalled in S9.4). s1: on "two is one;" a one-storey tower `2` sets; one lilac `\lg` knock and it becomes `1`, count `1`. On "four, two;" the two-storey tower `2^2`: two knocks, count `2`. On "sixteen, three." `2^{2^2}`: three knocks, count `3`. (Each knock is 0.3 s; the three towers sit side by side.)
- s2: on "sixty-five thousand" the four-storey tower `2^{2^{2^2}} = 65{,}536` sets; one knock per value as the voice counts down: on "sixteen," the bottom storey drops out and the tower settles to `2^{2^2} = 16`; on "four," `2^2 = 4`; on "two," `2`; on "one." `1`, count `4`.
- s3: on "two to the" a five-storey tower sets, `2^{65{,}536}`; on "five." five knocks run (`LaggedStart`, 1 s), count `5`.
- s4: on "twenty thousand digits;" a paper ribbon unrolls from the tower off the right edge, tagged *19,729 digits*; on "ten to the eighty" a small chip `10^{80}` *atoms* sets beside it, tiny against the ribbon; on "at most five." the growth rail (recurring) slides in and `\lg^* n` clicks on at the very bottom.

**S9.3: Counting the steps down** [Problem 3-6]
- For increasing f and constant c: f\*_c(n) = min{ i ≥ 0 : f⁽ⁱ⁾(n) ≤ c }, which need not be defined.
- From 65,536: n − 1 to 0: 65,536 steps (n); n/2 to 1: 16 (lg n); n/2 to 2: 15; √n to 2: 4 (lg lg n); ∛n to 2: 3 (about log₃ lg n); lg n to 1: 4 (lg\* n); n/lg n to 2: 6 (order lg n / lg lg n).
- √n down to 1 never gets there: that count is undefined.

*Voiceover (F31):*
> The same count works for any increasing function: how many applications bring n down to some constant c? {s1} Start from sixty-five thousand five hundred and thirty-six. Subtracting one takes about n steps to reach zero. {s2} Halving takes sixteen steps to reach one: log n. {s3} Square roots go two hundred and fifty-six, sixteen, four, two: four steps to two, which is log log n. {s4} But square roots never get down to one, so for that pair the count isn't defined.

*Animation, slide S9-3 · Three lanes down from 65,536*
- On "increasing function:" `f^*_c(n) = \min\{\, i \ge 0 : f^{(i)}(n) \le c \,\}` writes top-left. On "some constant c?" a dim table sets at the right, one row per pair of the source's list, each with its count from 65,536 and its growth: `n-1,\ 0:\ 65{,}536\ (n)`; `\lg n,\ 1:\ 4\ (\lg^* n)`; `n/2,\ 1:\ 16\ (\lg n)`; `n/2,\ 2:\ 15`; `\sqrt n,\ 2:\ 4\ (\lg\lg n)`; `\sqrt n,\ 1:\ \text{never}`; `n^{1/3},\ 2:\ 3\ (\approx \log_3 \lg n)`; `n/\lg n,\ 2:\ 6\ (\Theta(\lg n/\lg\lg n))`. Each row lights when its lane runs.
- **The device: three lanes of hops side by side, each starting at a blue `65{,}536` token at the top and hopping down.** s1: lane 1, `n - 1`: on "Subtracting" its token starts down in a blur of tiny hops; on "about n steps" it lands with its tally `65{,}536` *steps*.
- s2: lane 2, `n/2`: on "Halving" the token hops in sixteen arcs, the first few labelled `32{,}768`, `16{,}384`, …; on "one:" tally `16`; on "log n." the tag `\lg n`.
- s3: lane 3, `\sqrt n`: one hop per value spoken: on "two hundred and fifty-six," `256`; on "sixteen," `16`; on "four," `4`; on "two:" `2`, tally `4`; on "log log n." the tag `\lg\lg n`.
- s4: lane 3 goes on, with a dashed teal floor at 1: on "never" its token hops `1.414`, `1.189`, `1.091`, `1.044`, each hop smaller, hovering just above the floor; on "isn't defined." a red tag *never reaches 1*, and the table's `never` row lights red.

**S9.4: Your turn: log of star, or star of log?** [Exercise 3.2-5]
- Which is asymptotically larger: lg(lg\* n) or lg\*(lg n)?
- lg\*(lg n) = lg\* n − 1: taking one lg first uses up one step. lg(lg\* n) is only the log of lg\* n.
- At n = 2^{65,536}: lg\* n = 5, lg\*(lg n) = 4, lg(lg\* n) = lg 5 ≈ 2.32. lg\*(lg n) is larger.

*Voiceover (F32):*
> Which grows faster: the log of log star n, or log star of log n? {s1} Your turn. <gap 4> {s2} Log star of log n is easy: taking one log first uses up one step, so it's log star n, minus one. {s3} The other is only a log. At n equals two to the sixty-five thousand five hundred and thirty-six, log star n is five, log star of log n is four, and the log of log star n is log five, about two point three. {s4} So log star of log n is asymptotically larger.

*Animation, slide S9-4 · The same two machines, in two orders*
- On "log star n," `\lg(\lg^* n)` writes at the left in blue; on "log n?" `\lg^*(\lg n)` at the right; the question card sets bottom-left: *Which is larger?*
- s1: on "turn." the countdown ring (recurring) sets top-right. **Pause:** the ring empties over 4 s, a tick each second and a chime at the end. Nothing else moves.
- **The device: two lilac machines, `\lg` and `\lg^*`, chained in opposite orders, one chain under each expression.** s2: on "one log first" the right chain's first box, `\lg`, lights; on "minus one." the right chain folds into a single readout `\lg^* n - 1`.
- s3: on "two to the sixty-five thousand" the five-storey tower from S9.2 (callback) drops a copy into each chain. On "five," the left chain's `\lg^*` box outputs `5`; on "four," the right chain's readout shows `4`; on "two point three." the left chain's `\lg` box turns the 5 into `\approx 2.32`.
- s4: on "asymptotically larger." the right readout gets a green ✓, and `\lg^*(\lg n) = \omega(\lg(\lg^* n))` writes in amber.

---

## S10. Fibonacci and the golden ratio (~1.2 min) *[§3.2]*

**S10.1: The Fibonacci squares** [p. 59, eqs. 3.22–3.24; Exercise 3.2-6]
- F₀ = 0, F₁ = 1, Fᵢ = Fᵢ₋₁ + Fᵢ₋₂: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, …
- Squares of sides 1, 1, 2, …, 21 tile a 21 × 34 rectangle; 34/21 ≈ 1.619.
- The golden ratio φ = (1 + √5)/2 ≈ 1.61803 and its conjugate φ̂ = (1 − √5)/2 ≈ −0.61803 are the roots of x² = x + 1.

*Voiceover (F33):*
> Fibonacci numbers start with zero and one; each one after is the sum of the two before. {s1} Zero, one, one, two, three, five, eight, thirteen, twenty-one, thirty-four, fifty-five. {s2} Lay squares with those sides edge to edge, with a quarter circle in each. {s3} The rectangle's shape settles: thirty-four by twenty-one is about one point six one nine. {s4} The limit is the golden ratio, phi, one plus root five over two, about one point six one eight. Phi and its partner, phi hat, are the roots of x squared equals x plus one.

*Animation, slide S10-1 · Squares in a spiral of quarter arcs*
- On "the two before." `F_0 = 0,\ F_1 = 1,\ F_i = F_{i-1} + F_{i-2}` writes top-left.
- s1: the sequence writes along the top, one number per number spoken, each new one joined to the two before it by two short lilac ticks.
- **Showpiece, `Arc` golden-ratio construction.** s2: on "squares" a blue square of side 1 sets at centre-right, then a second of side 1 beside it; on "edge to edge," squares of side 2, 3, 5, 8, 13 and 21 set one at a time (`LaggedStart`, 1.4 s), each against the long side, turning counter-clockwise; on "quarter circle" an amber quarter `Arc` draws inside each square from corner to corner, in order, the arcs joining into one continuous spiral (`Create`, 1.5 s).
- s3: on "thirty-four by twenty-one" the outer rectangle outlines in teal with its sides labelled `34` and `21`; on "one point six one nine." `34/21 \approx 1.619` writes, with the two before it flicking past beside it: `13/8 = 1.625`, `21/13 \approx 1.615`.
- s4: on "golden ratio, phi," `\phi = \tfrac{1+\sqrt5}{2} \approx 1.61803` writes in amber; on "phi hat," `\hat\phi = \tfrac{1-\sqrt5}{2} \approx -0.61803`; on "x plus one." `x^2 = x + 1` writes, with an arrow from each root into it.

**S10.2: Round and you're exact** [p. 59–60, eq. 3.25; Exercise 3.2-7]
- Fᵢ = (φⁱ − φ̂ⁱ)/√5.
- |φ̂| < 1, so |φ̂ⁱ|/√5 < 1/√5 < 1/2: Fᵢ is φⁱ/√5 rounded to the nearest integer. F₁₀ = 55: φ¹⁰/√5 ≈ 55.0036.
- So Fibonacci numbers grow exponentially.

*Voiceover (F34):*
> The exact formula: F i is phi to the i, minus phi hat to the i, over root five. {s1} Phi hat's powers flip sign and shrink: minus zero point six one eight, zero point three eight two, minus zero point two three six, toward zero. {s2} Divided by root five, that correction is always under one half. {s3} So F i is phi to the i over root five, rounded. For F ten, that's fifty-five point oh oh three six, which rounds to fifty-five. {s4} Fibonacci numbers grow exponentially, like powers of phi.

*Animation, slide S10-2 · A correction that swings and dies*
- On "exact formula:" `F_i = \dfrac{\phi^i - \hat\phi^i}{\sqrt5}` writes at the top; on "phi hat to the i," that term boxes teal.
- **The device: a row of teal bars hanging above and below a zero line, one per i, each the size of φ̂ⁱ.** s1: on "minus zero point six one eight," bar 1 hangs down, at the first mention after "shrink:"; on "zero point three eight two," bar 2 stands up; on "minus zero point two three six," bar 3 hangs down; on "toward zero." bars 4 to 10 follow, alternating and shrinking (`LaggedStart`, 1 s).
- s2: on "Divided by root five," all bars scale by 1/√5; on "one half." dashed red lines set at +½ and −½, and every bar sits well inside them (bar 1 reaches `-0.276`).
- s3: on "rounded" a blue dot for `\phi^i/\sqrt5` sits just off an integer tick and snaps onto it; on "fifty-five point oh oh three six," the readout `55.0036` writes; on "fifty-five." it snaps to `55 = F_{10}` with a green ✓.
- s4: on "exponentially," the growth rail (recurring) slides in and `F_n` clicks on just below `2^n`, tagged `\approx \phi^n / \sqrt5`.

---

## S11. The whole ladder (~2.4 min) *[Problems 3-3, 3-4, 3-5; chapter notes]*

**S11.1: Functions in disguise** [Problem 3-3(a), set-up]
- Rewrite before ranking: 2^{lg n} = n; 4^{lg n} = n²; (√2)^{lg n} = √n; n^{1/lg n} = 2; (lg n)^{lg n} = n^{lg lg n}.
- At n = 256 (lg n = 8): (√2)⁸ = 16 = √256; 4⁸ = 65,536 = 256²; 256^{1/8} = 2; 8⁸ = 16,777,216 = 256³ (lg lg 256 = 3).

*Voiceover (F35):*
> Now rank thirty functions by growth. Many are in disguise, so unmask them first. {s1} Two to the log n is just n. Four to the log n is n squared. {s2} Root two to the log n is root n. {s3} n to the one over log n is a constant: two. {s4} Log n to the log n is n to the log log n. Check at two hundred and fifty-six, where log n is eight: root two to the eighth is sixteen, the square root of two fifty-six. {s5} Four to the eighth is two fifty-six squared, and eight to the eighth is two fifty-six cubed, since log log n is three.

*Animation, slide S11-1 · Masks off*
- On "thirty functions" the thirty functions of the ranking problem scatter across the screen in slate, small and in no order (recalled in S11.2); on "disguise," five of them move forward and enlarge, each behind a slate mask frame.
- **The device: masks that lift off disguised functions.** Each mask lifts (shift up and fade) as the voice names the true face: s1: on "just n." `2^{\lg n}` unmasks to `n`; on "n squared." `4^{\lg n}` to `n^2`. s2: on "root n." `(\sqrt2)^{\lg n}` to `\sqrt n`. s3: on "two." `n^{1/\lg n}` to `2`. s4: on "log log n." `(\lg n)^{\lg n}` to `n^{\lg\lg n}`.
- On "is eight:" a blue tag sets, `n = 256,\ \lg n = 8`, and `256^{1/8} = 2` writes under the unmasked `2`. Each check writes under its pair as it is said: on "two fifty-six." `(\sqrt2)^8 = 16 = \sqrt{256}`; s5: on "squared," `4^8 = 65{,}536 = 256^2`; on "cubed," `8^8 = 16{,}777{,}216 = 256^3`; on "is three." `\lg\lg 256 = 3` lights beside it.

**S11.2: Thirty functions, ranked** [Problem 3-3(a); Exercise 3.2-4]
- Fastest to slowest, one rung per Θ-class: 2^{2^{n+1}}; 2^{2^n}; (n + 1)!; n!; eⁿ; n·2ⁿ; 2ⁿ; (3/2)ⁿ; (lg n)^{lg n} = n^{lg lg n}; (lg n)!; n³; n² = 4^{lg n}; n lg n = lg(n!); n = 2^{lg n}; (√2)^{lg n}; 2^{√(2 lg n)}; lg² n; ln n; √(lg n); ln ln n; 2^{lg\* n}; lg\* n = lg\*(lg n); lg(lg\* n); n^{1/lg n} = 1.
- 30 functions, 24 classes. (lg n)! outgrows every polynomial, so it is not polynomially bounded.

*Voiceover (F36):*
> Here's the ranking, fastest first. {s1} At the top, two to the two to the n plus one, then two to the two to the n, then the two factorials, then the exponentials: e to the n, n times two to the n, two to the n, and three halves to the n. {s2} Next, two that beat every polynomial without being exponential: n to the log log n, and log n factorial. {s3} Then n cubed, n squared, n log n, n, and root n. {s4} Then two to the root of two log n, and the logs: log squared n, natural log, root log n, and log log n. {s5} At the bottom: two to the log star n, log star n, log of log star n, and the constant one. Thirty functions, twenty-four classes.

*Animation, slide S11-2 · The ranked ladder*
- On "the ranking," the thirty functions from S11.1 (callback) fly into a ladder of 24 rungs in two columns, rungs 1 to 12 on the left and 13 to 24 on the right, fastest at the top left. Functions in the same class share a rung, side by side with an amber `=`: `(\lg n)^{\lg n} = n^{\lg\lg n}`, `n^2 = 4^{\lg n}`, `n\lg n = \lg(n!)`, `n = 2^{\lg n}`, `\lg^* n = \lg^*(\lg n)`, `n^{1/\lg n} = 1`. All are in paper.
- **Showpiece, a `SurroundingRectangle` sweep down the ranked list.** A teal frame steps from rung to rung (`Transform` from one rung's `SurroundingRectangle` to the next, 0.4 s per step), and each rung it leaves turns amber. Where the voice names a group, the frame spans the group's rungs first. s1: on "plus one," rung 1; on "two to the n, then" rung 2; on "factorials," rungs 3–4 together; on "exponentials:" rungs 5–8 together, then one rung per name: on "e to the n," rung 5; on "times two to the n," rung 6; on "two to the n, and" rung 7; on "three halves" rung 8.
- s2: on "log log n," rung 9; on "log n factorial." rung 10, and a small red tag *not polynomially bounded* clips to rungs 9 and 10.
- s3: on "n cubed," rung 11; on "n squared," rung 12; on "n log n," the frame crosses to the right column, rung 13; on "n, and" rung 14; on "root n." rung 15.
- s4: on "two to the root" rung 16; on "log squared n," 17; on "natural log" 18; on "root log n," 19; on "log log n." 20.
- s5: on "two to the log star n," 21; on "log star n," 22; on "log of log star n," 23; on "constant one." 24. On "twenty-four classes." the frame grows to take in the whole ladder, and `30 \text{ functions},\ 24 \text{ classes}` writes under it.

**S11.3: True or false** [Problem 3-4]
- True: f = O(g) ⇒ g = Ω(f); f + o(f) = Θ(f); f = O(g) ⇒ lg f = O(lg g) when lg g ≥ 1 and f ≥ 1.
- False: f = O(g) ⇒ g = O(f) (n, n²); f + g = Θ(min(f, g)) (n, n²); f = O(g) ⇒ 2^f = O(2^g) (2n, n); f = O(f²) (1/n); f = Θ(f(n/2)) (4ⁿ).

*Voiceover (F37):*
> A quick round of true or false. {s1} If f is O of g, is g O of f? False: n is O of n squared, not the other way round. {s2} If f is O of g, is g omega of f? True: transpose symmetry. {s3} If f is O of g, is two to the f O of two to the g? False: two n is O of n, but four to the n is not O of two to the n. {s4} Is f theta of f of n over two? False: four to the n again. {s5} Is f plus little o of f theta of f? True.

*Animation, slide S11-3 · Verdict signs with plates bolted under them*
- On "true or false." eight slate signposts set in two rows of four, one per claim, each written small: `f = O(g) \Rightarrow g = O(f)`; `f + g = \Theta(\min(f, g))`; `f = O(g) \Rightarrow \lg f = O(\lg g)`; `f = O(g) \Rightarrow 2^f = O(2^g)`; `f = O(f^2)`; `f = O(g) \Rightarrow g = \Omega(f)`; `f = \Theta(f(n/2))`; `f + o(f) = \Theta(f)`.
- **The device: each signpost turns green or red as it is judged, and a false one gets a red plate bolted under it with its counterexample.** s1: on "g O of f?" the first sign moves forward; on "False:" it turns red, and its plate drops into place: `f = n,\ g = n^2`.
- s2: on "g omega of f?" the sixth sign moves forward; on "True:" it turns green.
- s3: on "two to the g?" the fourth sign moves forward; on "False:" it turns red, and its plate: `f = 2n,\ g = n:\ 4^n \ne O(2^n)`, with a thumbnail of the 2²ⁿ block from S2.5 (callback).
- s4: on "n over two?" the seventh sign moves forward; on "False" it turns red, plate `f = 4^n:\ f(n/2) = 2^n`.
- s5: on "little o of f" the eighth sign moves forward; on "True." it turns green, and the three signs not spoken turn at once, each with its verdict: the second red (`f = n,\ g = n^2:\ n + n^2 \ne \Theta(n)`), the third green, the fifth red (`f = 1/n`).

**S11.4: Other dialects** [Problem 3-5; chapter notes]
- Not everyone defines the notations alike. Ω∞: f(n) ≥ c·g(n) ≥ 0 for infinitely many n. Then any two asymptotically nonnegative functions satisfy f = O(g) or f = Ω∞(g), or both; n and n^{1+sin n} are each Ω∞ of the other.
- O′: f = O′(g) iff |f| = O(g), allowing functions that dip below zero.
- Soft-O, Õ: O with log factors ignored: n lg³ n = Õ(n).

*Voiceover (F38):*
> Finally, not everyone defines these the same way. {s1} Some let omega need c times g below f only infinitely often. Then every pair of nonnegative functions compares. {s2} Even n and n to the one plus sine n are each omega-infinity of the other. {s3} Some apply O to absolute values. {s4} And soft-O ignores log factors: n times log cubed n is soft-O of n. Before trusting a symbol, read its definition.

*Animation, slide S11-4 · The comb of infinitely many n*
- On "same way." three small amber phrase cards set along the top, `\overset{\infty}{\Omega}`, `O'` and `\tilde O`, dim until named.
- s1: on "infinitely often." the first card lights and `f(n) \ge c\,g(n) \ge 0 \text{ for infinitely many } n` writes under it; on "compares." `f = O(g)\ \text{or}\ f = \overset{\infty}{\Omega}(g)`.
- **The device: a comb of infinitely many teeth, picked out of the exponent strip** (callback to S4.4, dots for n = 1 to 200). s2: on "Even n" the strip's dots dim; on "each" every dot above the line lights green, a comb of teeth that never ends (`n^{1+\sin n} \ge n` for infinitely many n); on "of the other." every dot below the line lights amber (`n \ge n^{1+\sin n}` for infinitely many n). Two small `\overset{\infty}{\Omega}` tags, one per colour, each get a ✓.
- s3: on "absolute values." the second card lights; a small blue curve dipping below its axis has the dip reflected up (`|f(n)|`), and `f = O'(g) \iff |f| = O(g)` writes.
- s4: on "soft-O" the third card lights; on "log cubed n" `n \lg^3 n = \tilde O(n)` writes, its `\lg^3 n` dimming; on "definition." the three cards line up together with a small tag *read the definition*.

---

## S12. Outro (~0.6 min)

**S12.1: Between two curves**
- Θ traps a function between two multiples of g from n₀ on; O is the ceiling, Ω the floor; o and ω say the gap grows without limit.
- The ladder: iterated logs < logs < polynomials < exponentials < factorials.
- Constants and lower-order terms fall away; the shape is what's left.

*Voiceover (F39):*
> So, to say how a function grows, trap it. {s1} Theta holds it between two multiples of g from n nought on; O gives the ceiling, omega the floor, and little o and little omega a gap that grows without limit. {s2} Every function has a place on the ladder: logs below polynomials, polynomials below exponentials, factorials above, and log star barely moving at the bottom. {s3} Constants and lower-order terms fall away. What's left is the shape, between two curves.

*Animation, slide S12-1 · The band and the rail, read again*
- On "trap it." the blue `\tfrac12 n^2 - 3n` curve from S1.3 (callback) draws on its axes.
- s1: on "two multiples" its two teal curves and the band return (callback to S1.3), with the n₀ milestone (recurring) at 7; on "ceiling," the upper curve flashes, tagged `O`; on "floor," the lower, tagged `\Omega`; on "without limit." the band's right end flares open, tagged `o,\ \omega`.
- **The device: the band and the growth rail together, read once more.** s2: on "ladder:" the growth rail (recurring) slides in at full height with all ten chips; chips light as they are named: on "logs" `\lg n` and `\lg^2 n`; on "polynomials," `n`, `n^2`, `n^3`; on "exponentials," `2^n`; on "factorials" `n!`; on "bottom." `\lg^* n`.
- s3: on "fall away." the bar from S0.1 (callback) appears small at the lower left and its two slivers drop off once more; on "between two curves." the title *Between Two Curves* writes under the band. Hold to the end of the audio.

---

## Appendix A: Facts and corrections

### A.1 Every figure, and where it comes from

All figures below are printed by `python3 check/check.py` (154 checks, all passing, run 2026-12-17). "Source" means the source text states it; "computed" means the checker derives it; "illustration" means it is a made-up example labelled on screen.

| Figure | Value | Kind |
|---|---|---|
| Leading term of 2n² + 3n + 1 (the source's example, p. 49) | 231, 86.6 %; 20,301, 98.5 %; 2,003,001, 99.85 % | source function; computed shares |
| Θ sandwich (p. 46) | ½n² − 3n with c₁ = 1/14, c₂ = ½, n₀ = 7; ½ − 3/7 = 1/14; equal to n²/14 = 3.5 at n = 7; 7 is the least n₀ for c₁ = 1/14 | source; computed |
| Other constants for the sandwich | n²/10 from n = 8; n² from n = 1 | illustration; computed |
| Axes of S1.3 | at n = 20: f = 140, n²/2 = 200, n²/14 ≈ 28.6; f < 0 on 0 < n < 6 | computed |
| 6n³ ≠ Θ(n²) (p. 46) | n ≤ c₂/6; c₂ = 600: equality at 100 (6,000,000), fails at 101 (6,181,806 > 6,120,600) | source argument; illustration constant; computed |
| Any quadratic (p. 46) | c₁ = a/4, c₂ = 7a/4, n₀ = 2·max(|b|/a, √(|c|/a)); verified on 400 random quadratics | source; computed |
| 2n² + 3n + 1 | c₁ = ½, c₂ = 7/2, n₀ = 3; at n = 3: 4.5 ≤ 28 ≤ 31.5 | computed from the source's recipe |
| 100n = O(n²) | c = 1, n₀ = 100 (100n ≤ n² ⇔ n ≥ 100); at n = 150: 15,000, 22,500; at 90: 9,000 > 8,100 | illustration; computed |
| Linear functions are O(n²) (p. 47) | c = a + |b|, n₀ = max(1, −b/a) | source; computed |
| Nested loops | 8 × 8 = 64 cells | illustration (n = 8) |
| Pause 1 (Ex. 3.1-4) | 2¹⁰ = 1024, 2¹¹ = 2048 = 2 × 1024, 2²⁰ = 1,048,576; copies 1024, 2048, 4096 at n = 10, 11, 12 | source question; computed |
| 2n² + 3n + 1 = 2n² + Θ(n) (p. 49) | f(n) = 3n + 1, with 3n ≤ 3n + 1 ≤ 4n for n ≥ 1 | source; computed |
| S3.2 right-hand choices | 2n² + 3n + 1, 2n² + 5n, 2n² + n + 40, each between 2n² and 3n² from n = 7 | illustration; computed |
| Little o (p. 50) | 2n = o(n²): 2/n = 0.2, 0.02, 0.002; 2n² ≠ o(n²): ratio 2 | source examples; computed ratios |
| Little ω (p. 51) | n²/2 = ω(n): n/2 = 5, 50, 500; n²/2 ≠ ω(n²): ratio ½ | source examples; computed ratios |
| Trichotomy fails (p. 52) | 1 + sin 11 ≈ 0.0000098, 11^{1+sin 11} ≈ 1.00002; 1 + sin 33 ≈ 1.99991, 33^{1+sin 33} ≈ 1088.7 ≈ 1089; exponents below 0.01 and above 1.99 keep recurring to n = 200,000 | source example; computed instances |
| Floors and ceilings (p. 54) | ⌊3.7⌋ = 3, ⌈3.7⌉ = 4, ⌊−2.3⌋ = −3, ⌈−2.3⌉ = −2; ⌈7/2⌉ + ⌊7/2⌋ = 7 | illustration values; computed |
| Nesting (eqs. 3.4–3.5) | ⌈23/2⌉ = 12, ⌈12/3⌉ = 4 = ⌈23/6⌉; ⌊23/2⌋ = 11, ⌊11/3⌋ = 3 = ⌊23/6⌋ | illustration; computed; identities checked on a grid |
| mod (eqs. 3.8–3.9) | 17 mod 5 = 2, −7 mod 5 = 3, 22 mod 5 = 2; 5 ∣ 22 − 17 | illustration; computed |
| Polynomial vs nᵏ | p(n) = 4n³ − 2n + 7, p(100) = 3,999,807; /n⁴ ≈ 0.04, /n³ ≈ 4, /n² ≈ 400 | illustration; computed |
| The hill | 10 lg n − n: integer peak at 14, ≈ 24.1; 14¹⁰/2¹⁴ ≈ 1.77 × 10⁷; zero between 58 and 59; 2ⁿ > n¹⁰ for 59 ≤ n ≤ 5000 (and for all n ≥ 59), but not at 58 | illustration; computed |
| e (eqs. 3.11–3.14) | e = 2.71828…; partial sums 2, 2.5, 2.667, 2.708, 2.717, 2.718; (1 + 1/n)ⁿ = 2, 2.594, 2.705, 2.717 for n = 1, 10, 100, 1000 | source formulas; computed values |
| Logs | lg 256 = 8, lg² 256 = 64, lg lg 256 = 3, lg 256 + 2 = 10, lg 258 ≈ 8.01; lg 4096 = 12, log₈ 4096 = 4 | illustration; computed |
| ln(1 + x) at x = ½ | ≈ 0.405, between 1/3 and 1/2 | computed |
| Scoreboard lg² n vs √n | 16: 16/4; 256: 64/16; 4096: 144/64; 65,536: 256/256; 2²⁰: 400/1024; 2⁴⁰: 1600/1,048,576; √n > lg² n for all n > 65,536 (sampled to 2⁴⁰⁰) | illustration; computed |
| Pause 2 (Problem 3-2(e)) | 3^{lg 8} = 27 = 8^{lg 3}; n^{lg c} = c^{lg n} | source question; computed |
| Problem 3-2, whole table (not on screen) | a: O, o; b: O, o; c: none; d: Ω, ω; e: O, Ω, Θ; f: O, Ω, Θ | computed (checker records the answers) |
| Stirling (eqs. 3.18, 3.20–3.21) | ratio 1.084 (n = 1; Stirling(1) ≈ 0.922), 1.017 (n = 5; ≈ 118.019), 1.008 (n = 10); 10! = 3,628,800, Stirling(10) ≈ 3,598,695.6, 0.83 % short; e^{1/121} ≈ 1.008299 < 1.008365 < e^{1/120} ≈ 1.008368; bounds hold for n = 1 … 60 | source formulas; computed |
| Factorial's place | 2¹⁰ = 1,024 < 3,628,800 < 10¹⁰; lg 10! ≈ 21.8; 10 lg 10 ≈ 33.2; 5 lg 5 ≈ 11.6 | computed |
| Iteration (p. 58) | f(n) = 2n: 5 → 10 → 20 → 40; f⁽ⁱ⁾(n) = 2ⁱn; lg⁽²⁾ 16 = 2, lg² 16 = 16 | source rule; illustration values |
| lg\* (p. 58–59) | 1, 2, 3, 4, 5 for 2, 4, 16, 65,536, 2^{65,536}; 2^{65,536} has 19,729 digits; 10⁸⁰ < 2^{65,536} | source values; computed digits |
| Problem 3-6 from 65,536 | n − 1 → 0: 65,536; lg n → 1: 4; n/2 → 1: 16; n/2 → 2: 15; √n → 2: 4; √n → 1: never; ∛n → 2: 3 (= ⌈log₃ lg n⌉); n/lg n → 2: 6 (order lg n / lg lg n); √ from 2: 1.414, 1.189, 1.091, 1.044 | source question; computed |
| Pause 3 (Ex. 3.2-5) | at 2^{65,536}: 5, 4, lg 5 ≈ 2.32; lg\*(lg n) = lg\* n − 1 for all n = 2^L, L ≤ 5000 | source question; computed |
| Fibonacci (eqs. 3.22–3.25) | 0 … 55; φ ≈ 1.61803, φ̂ ≈ −0.61803; 34/21 ≈ 1.619, 13/8 = 1.625, 21/13 ≈ 1.615; squares 1 … 21 tile 21 × 34; φ̂ⁱ: −0.618, 0.382, −0.236; φ̂/√5 ≈ −0.276; φ¹⁰/√5 ≈ 55.0036; formula and rounding exact for i = 0 … 39 | source; computed |
| Disguises at n = 256 | (√2)⁸ = 16; 4⁸ = 65,536 = 256²; 256^{1/8} = 2; 8⁸ = 16,777,216 = 256³ ≈ 16.8 million; lg lg 256 = 3 | computed |
| Ranking (Problem 3-3(a)) | 30 functions, 24 classes, order as in S11.2; each class's members differ by a bounded amount, each class beats the next at every sample (numerical evidence at n = 2^8 … 2^48, 2^16 … 2^{2^20} and the towers 2^16, 2^65,536, 2^2^65,536; the checker also fails a deliberately swapped order) | source list; computed |
| Problem 3-4 | counterexamples n/n², n + n² vs n, 2n vs n (4ⁿ vs 2ⁿ), 1/n, 4ⁿ vs 2ⁿ; truths sampled | source conjectures; computed |
| Ω∞ for n vs n^{1+sin n} | sin n ≥ 0 and sin n ≤ 0 each for over 9,000 of n ≤ 20,000 | computed |

### A.2 Corrections, clarifications and dated statements

1. **"the value of the exponent in n^{1+sin n} oscillates between 0 and 2, taking on all values in between"** [p. 52, PDF p. 73]. For integer n, sin n never equals ±1 and takes only countably many values; it comes arbitrarily close to every value in [−1, 1] without taking them all. The conclusion (n and n^{1+sin n} are incomparable) is right. *Decision:* the voice says "swings between zero and two, forever", and the strip shows dots near both ends (n = 11 and n = 33), not "every value".
2. **Exercise 3.1-8's "for all n ≥ n₀ or m ≥ m₀"** [p. 53, PDF p. 74]. With "or", the bound must hold on every row and every column past n₀ or m₀, a far stronger condition than the usual two-variable definition, which uses "and" (both large). It reads as a slip. *Decision:* the exercise is not used; Appendix E says so.
3. **The abuses of "=" and of Θ(1)** [pp. 45, 46–47]. The source says plainly that "f(n) = Θ(g(n))" means membership and that Θ(1) leaves the variable unstated. *Decision:* the video says "the equals sign really means 'is a member of'" (S1.2) and shows the `∈` twice; Θ(1) is used only for "a constant" (S1.5).
4. **e^x = 1 + x + Θ(x²) as x → 0** [p. 56]. The only place the notation describes a limit at zero, not at infinity. *Decision:* the voice says so (S6.3), and the screen adds `x → 0`.
5. **Problem 3-6's f\*_c "need not be well defined"** [p. 63]. For f(n) = √n and c = 1 it never is: square roots of a number above 1 stay above 1. *Decision:* S9.3 shows the hops hovering above 1 and says the count isn't defined.
6. **The atoms estimate** [p. 59]. "About 10⁸⁰" is an estimate, still the usual one. *Decision:* the voice says "about ten to the eighty".
7. **Pointers back to the sorting chapter** (insertion sort's an² + bn + c, its Θ(n) on sorted input, merge sort's Θ(n lg n) and recurrence) [pp. 43, 44, 47–49]. *Decision:* these are stated as facts about running times, with no reference to where they were derived and no animation of either algorithm.
8. **No source errors in the numbers.** Every formula and value the chapter states that the video uses (the sandwich constants, the quadratic recipe, the lg\* values, Stirling's bounds, Fibonacci rounding) was recomputed and holds.

---

## Appendix B: Pronunciation and spoken forms

| Written | Spoken |
|---|---|
| Θ(g(n)) | "theta of g of n" |
| O(n²) | "O of n squared"; "big O" when contrasted with little o |
| Ω(n) | "omega of n"; "big omega" once (S2.3) |
| o(n²), ω(n) | "little o of n squared", "little omega of n" |
| Ω∞ | "omega-infinity" |
| Õ | "soft-O" |
| n₀ | "n nought" |
| c₁, c₂ | "c one", "c two" |
| lg n | "log n" (with the one-time caption *lg = log base 2*) |
| ln n | "the natural log of n" |
| lg² n, lg lg n | "log squared n", "log log n" |
| lg\* n | "log star n" |
| f⁽ⁱ⁾ | "f applied i times" ("f with a bracketed i on top" once, S9.1) |
| ⌊x⌋, ⌈x⌉ | "the floor of x", "the ceiling of x" |
| a mod n | "a mod n" |
| aᵢ nⁱ | "a i times n to the i" |
| an² + bn + c | "a times n squared, plus b times n, plus c" (not "a n squared", which the voice may read as "an") |
| 2^{n+1}, 2^{2n} | "two to the n plus one", "two to the two n" |
| 2^{2^n} | "two to the two to the n" |
| n^{1+sin n} | "n to the power one plus sine n" |
| n! | "n factorial"; (lg n)! "log n factorial" |
| φ, φ̂ | "phi" (rhymes with "fly"; respell "fye" if the draft says "fee"), "phi hat" |
| √5 | "root five" |
| Fᵢ, F₁₀ | "F i", "F ten" |
| 65,536 | "sixty-five thousand five hundred and thirty-six" |
| 2^{65,536} | "two to the sixty-five thousand five hundred and thirty-six" |
| 3,628,800 | "three million, six hundred and twenty-eight thousand, eight hundred" |
| 1.017, 1.008 | "one point oh one seven", "one point oh oh eight" |
| 55.0036 | "fifty-five point oh oh three six" |

- All numbers in the voiceover are written as words, so the TTS doesn't guess. The `{sN}` marks and `<gap 4>` are stripped from the spoken text by the TTS tool and kept as cue times.
- No audio tags. If a draft reads a line flat, add at most one tag to that scene, and reset with a neutral tag after it (tag bleed).
- Listen for "O" read as "zero" or "oh" in "O of": it should be the letter. If the draft says "zero", respell as "big-O" in that line only.

---

## Appendix C: Build plan for Manim CE

A Manim project in `products/between-two-curves/manim/`, with new narration, built the way the Ch. 1 video was (`products/the-slower-computer-wins/manim/`, and its `STORYBOARD_NOTES.md`).

```
manim/
  kit.py             copied from products/the-slower-computer-wins/manim/kit.py and changed (below)
  narration/F01.txt … F39.txt   the voiceover above, with {sN} cues and <gap 4>
  audio/F01.mp3 + F01.js …      written by tools/tts.mjs
  timing.json        estimated by tools/estimate.py; rebuilt from audio/FNN.js by tools/timing.mjs
  sfx/               tick, chime (and nothing else), copied from the Ch. 1 project
  fonts/             Figtree, JetBrains Mono, Noto Sans, copied from the Ch. 1 project
  scenes/f01.py … f39.py        one Scene class per slide: F01 … F39
  tools/render.sh, estimate.py, timing.mjs, words.py, stills.py, concat.py, meta.py, tts.mjs
  out/between-two-curves.mp4, chapters.txt, .srt, thumbnail.png
```

1. **Environment:** `tools/manim/.venv` at the repo root (Manim CE 0.22.1); export TinyTeX's bin onto PATH before rendering (`DecimalNumber`, `Integer` and every `MathTex` need it). `render.sh` finds the venv itself; run `stills.py`, `concat.py` and `meta.py` with `tools/manim/.venv/bin/python`.
2. **Copy unchanged:** `tools/render.sh`, `tools/words.py`, `tools/estimate.py`, `tools/tts.mjs`, `fonts/`, the two sfx.
3. **Copy and change:**
   - `tools/timing.mjs`: loop to 39.
   - `tools/stills.py`, `tools/concat.py`, `tools/meta.py`: `SLUG = "between-two-curves"`, `FIDS` F01 … F39, and the 13 `SECTIONS`: `("Cold open", 2), ("Sandwiched", 5), ("A ceiling and a floor", 5), ("Notation inside formulas", 2), ("Strictly smaller, strictly larger", 4), ("Floors, ceilings and remainders", 2), ("Polynomials and exponentials", 3), ("Logarithms", 3), ("Factorials", 2), ("Applied again", 4), ("Fibonacci and the golden ratio", 2), ("The whole ladder", 4), ("Outro", 1)`. `meta.py`'s scene-count assert becomes 39.
   - `kit.py`: keep the palette, fonts, `T`/`N`/`X`/`note`/`mixed`, `check`/`cross`/`card`/`boxed`/`bg_rect`, `dot`, the `Kit` mixin (`at`, `room`, `fit`, `sfx`, `ring`, `countdown`, `finish`) and `Base`; keep the word-key tolerance (a word up to 0.3 s early still matches `at("w:…")`) and the 0.3 s tail. Replace `SECTIONS` and its assert (39). Drop `Cabinet`, `InstanceStrip`, `Meter`, `RaceClock`, `CityGrid` and `BaseZoom`. Add:
     - `Milestone(label, value=None)` (recurring element 3): a rounded teal stone with `n_0` cut in it, `plant(ax, n)` returning the animation that sets it and its dashed line;
     - `GrowthRail()` and `Chip(tex)` (recurring element 4): `rail.place(chip, rank)` slides the rail in, clicks the chip into its slot and slides the rail out; the rail keeps its chips between scenes by being rebuilt from a list of ranks (`RAIL_ORDER`);
     - `Rails(ax, lower, upper)`: the guard-rail pair (S1.2, recalled in S2.3 and as an icon in S2.1);
     - `Envelope(tex)`: an amber envelope that `open()`s and `seal()`s (S3.1, S3.2);
     - `Tower(k)`: a k-storey tower of twos with `knock()` (S9.2, S9.4);
     - `ExponentStrip(n_max)`: the 0–2 strip with a dot per n at 1 + sin n (S4.4, S11.4).
4. **Narration:** `node tools/tts.mjs` drafts with `eleven_multilingual_v2`; `--final` voices with `eleven_v4`. Check the spoken forms (Appendix B) by ear on the drafts: "phi", "O of", "n nought", "log star", "sine n", and the long numbers.
5. **Timing:** every step uses `self.at(key)` on a cue (`'s2'`) or on a word (`'w:fourteenth'`), in the order the narration speaks the words; steps at least ~0.6 s apart, and no multi-step move under 1 s. Before TTS, `tools/estimate.py` writes an estimated timing.json; after the final voicing, `node tools/timing.mjs` replaces it and `tools/words.py F05` lists the words with times. `self.countdown()` plays the ring over `gaps[0]` in F12, F26 and F32. `self.finish()` ends each scene at its duration + 0.3 s.
6. **Showpieces, to test before building their scenes** (tiny `-ql` renders in the scratchpad, then a 1920×1080 still each):
   - **S1-3 (F05) `get_area`:** `ax.get_area(upper, x_range=[7, 20], bounded_graph=lower, color=TEAL, opacity=0.25)`. Reveal it left to right with `UpdateFromAlphaFunc` rebuilding the area over `[7, 7 + 13α]` (not a tracker). Check the band's left edge sits exactly on the milestone line and that the blue curve is drawn above the area (z-index).
   - **S2-1 (F08) curtain:** a `Rectangle` clipped to the axes' plotting box (its right edge pinned at n = 150), moved by `.animate.move_to` on its left edge's x via `ax.c2p`. The nudge to n = 90 is one `there_and_back` animation; the red flash is the segment of `100n` on [90, 100] built with `ax.plot(..., x_range=[90, 100])`.
   - **S8-1 (F27) readouts:** `n = ValueTracker(1)`; `Integer(…, group_with_commas=True)` for n!, `DecimalNumber(num_decimal_places=3)` for Stirling and the ratio (one decimal for Stirling(10), as `3{,}598{,}695.6`), each with `add_updater(lambda m: m.set_value(F(round(n.get_value()))))`. Run the tracker with `rate_func=linear` so the integer steps are evenly spaced. The six-place bracket readouts at s4 are static `DecimalNumber`s. Asserts in the scene pin 1.084, 1.017, 1.008 and 1.008299 < 1.008365 < 1.008368.
   - **S10-1 (F33) arcs:** place squares by the standard spiral (right, up, left, down, …) and give each `Arc(radius=s, start_angle=θ, angle=PI/2, arc_center=corner)`; assert each arc's end point equals the next arc's start point (to 1e-6), so the spiral is continuous.
   - **S11-2 (F36) sweep:** the 24 rungs as a `VGroup` of rows; the frame is `SurroundingRectangle(rung, buff=0.08)` re-targeted with `Transform` per step; a group span is `SurroundingRectangle(VGroup(*rungs))`. The left-to-right column jump at rung 13 is one `Transform` with `path_arc=-PI/4`. At this density, set the MathTex at font size ~30; check the two-function rungs fit the column width.
7. **Order:** stills first, at every cue and every quoted word in this outline (low quality for layout; full size for the showpieces). Review them against this outline and the restraint rules: one moving idea; nothing moving in silence; only the ring moving in a gap; the top-right clear under the ring; the growth rail clear of the chrome; real subscripts; 1/2 not ½; ⇒ not ⟹. Then render all 39 (`tools/render.sh full F01 … F39`, one at a time or in parallel streams with separate `MEDIA` folders), then `concat.py`, then `meta.py`.
8. **Not part of this plan:** publishing, uploading and committing.

---

## Appendix D: Decisions

- **Title and slug: *Between Two Curves*, `between-two-curves`.** The chapter's central picture is Figure 3.1(a): a function trapped between c₁g(n) and c₂g(n) from n₀ on. The title names that picture, the video's first showpiece fills it in, and the outro ends on it. Alternatives: *Up to a Constant*; *Past n Nought*; *Trapped From Here On*.
- **Manim, as the user asked.** This chapter is mostly mathematics, which is what the repo's Manim rule is for.
- **One video, about 23 minutes.** The chapter is 22 pages, half of them a catalogue of functions. It fits in 39 slides at ≈ 23:01 after two trimming passes; cutting further would drop whole topics (e, Fibonacci, the Problem 3-4 round). If a split is wanted, it falls cleanly after S4 (≈ 10 min: the notations) and before S5 (≈ 13 min: the functions and the ladder).
- **The pause beats:** Exercise 3.1-4 (S2.5), Problem 3-2(e) (S7.3) and Exercise 3.2-5 (S9.4). Each has one checkable answer, and they sit in three different parts (notation, logarithms, iterated logs). Problem 3-2(e) was chosen over the other rows because its answer ("they're the same function") rests on a log rule just introduced.
- **The other exercises and problems:** the proof exercises (3.1-1, 3.1-2, 3.1-5, 3.1-6, 3.2-1, 3.2-2, 3.2-3, 3.2-7, 3.2-8) are not proved on screen; where their statement matters it is stated and shown with numbers (Theorem 3.1 in S2.3, n! = ω(2ⁿ) and o(nⁿ) in S8.2, the Fibonacci formula in S10.2). Problems 3-1, 3-3(a), 3-4, 3-5 and 3-6 each get a slide. Appendix E lists every one.
- **Sorting is referred to, never shown.** Insertion sort's Θ(n²) worst case, Θ(n) on sorted input and Ω(n) best case, and merge sort's Θ(n lg n) and recurrence, are named as facts about running times. S2.2's grid is the loop structure the source describes (pairs of indices), with no code and no sorting. A video on sorting algorithms is being outlined alongside this one and owns their mechanics.
- **No crossover-as-constant-shrinks, no log axes.** Ch. 1's video used both for growth comparisons. Here growth is compared by a curtain (S2.1), a filled frame (S4.1), a flagpole with evenly spaced marks (S4.2), a hill of the log-ratio on ordinary axes (S6.2: the y-values are logs, the axis is linear), a scoreboard of numbers (S7.2), columns of factors (S8.2) and the ranked ladder (S11.2). The S8.1 tracker drives readouts only.
- **The road metaphor** gives the notation a physical reading: guard rails (Θ), a gantry no constant can raise high enough (not Θ), milestones (n₀), maps that coarsen (asymptotic equations), a road profile over a hill (polynomial against exponential), signposts (true or false). It is used where it helps, and plain diagrams carry the rest.
- **The growth rail** gathers the standard functions as they are met (S6–S10), so the S11.2 ranking arrives as a fuller version of something the viewer has watched being built.
- **Stirling's name stays** as the name of a formula; the chapter notes' history (who introduced O, o, Ω and Θ, and when) is left out with all the other citations.
- **Open choices for the user:**
  - The title (alternatives above).
  - Whether S6.3 (the number e) stays: it is the least connected to growth rates, though the source covers it and S8.1 uses e.
  - Whether S11.4 (other dialects) should end the content, or S11.2 (the ranking), with S11.4 moved before S11.3.

---

## Appendix E: Coverage

Every point in the chapter, where it is communicated, and how. "Spoken" means the voice says it; "on screen" means it is shown.

| Point | Page (PDF) | Slide(s) | How |
|---|---|---|---|
| Order of growth characterizes efficiency; merge sort Θ(n lg n) beats insertion sort Θ(n²) for large n | 64 | S0.2 | both |
| Constants and lower-order terms dominated for large inputs | 64 | S0.1 | both |
| Asymptotic efficiency; asymptotically more efficient is best for all but small inputs | 64 | S0.2 | both (the second half spoken as "once the input is large enough") |
| Notations defined on ℕ; extending to reals or restricting is an "abuse", but don't misuse | 64–65 | — | dropped: a convention with no picture; the video uses n as a whole number throughout |
| Asymptotic notation applies to functions; an² + bn + c abstracted as Θ(n²) | 65 | S1.1 | both |
| Functions may describe space or things unrelated to algorithms | 65 | S1.1 | both |
| Which running time: worst case vs a blanket statement for all inputs | 65 | S1.1 | both |
| Θ definition; "sandwiched"; f(n) = Θ(g(n)) means membership | 65–66 | S1.2 | both |
| Figure 3.1(a), (b), (c) | 66 | S1.2 (a), S2.3 (b, c), S2.1 (b's idea with real functions) | on screen (*after the source's figure*) |
| Asymptotically tight bound | 66 | S1.2 | both |
| Asymptotically nonnegative / positive; Θ(g) empty otherwise | 66 | S1.2 | both (nonnegative); "positive" in S11.3's "positive for large n" |
| ½n² − 3n = Θ(n²) with c₁ = 1/14, c₂ = ½, n₀ = 7 | 67 | S1.3 | both |
| 6n³ ≠ Θ(n²) | 67 | S1.4 | both |
| Lower-order terms insignificant; coefficient only scales c₁, c₂ | 67 | S1.5 | both |
| Any quadratic: c₁ = a/4, c₂ = 7a/4, n₀ = 2·max(|b|/a, √(|c|/a)) | 67 | S1.5 | both |
| Polynomials are Θ(n^d) | 67 | S1.5, S6.1 | both |
| Θ(1) for constants; the abuse; λ-calculus footnote | 67–68 | S1.5 | Θ(1) both; footnote dropped (a notational aside) |
| O-notation definition; upper bound within a constant factor | 68 | S2.1 | both |
| Θ(g) ⊆ O(g); any quadratic is O(n²) | 68 | S2.1, S2.3 | both |
| Linear an + b is O(n²) with c = a + |b|, n₀ = max(1, −b/a) | 68 | S2.1 | spoken through 100n = O(n²); the recipe in A.1, checked |
| O doesn't claim tightness; literature sometimes uses O for Θ | 68 | S2.1 | both (the literature remark dropped) |
| O bound from loop structure (O(1) per inner iteration, n² pairs) | 68–69 | S2.2 | both |
| O bound on worst case bounds every input; Θ worst case doesn't carry to every input (sorted input Θ(n)) | 69 | S2.2, S2.4 | both |
| "Running time is O(n²)" as an abuse: a function bounding every input of size n | 69 | S2.2 | both |
| Ω-notation definition; lower bound | 69 | S2.3 | both |
| Theorem 3.1: Θ iff O and Ω; usual use: prove both halves | 69 | S2.3 | both (stated, not proved) |
| Ω for running time = best-case lower bound; insertion sort Ω(n) and O(n²), both tight; not Ω(n²), worst case Ω(n²) | 70 | S2.4 | both |
| Notation alone on the right = membership | 70 | S3.1 | both |
| Notation inside a formula = anonymous function; 2n² + 3n + 1 = 2n² + Θ(n) | 70 | S3.1 | both |
| T(n) = 2T(n/2) + Θ(n) | 70 | S3.1 | both |
| One anonymous function per appearance; Σ O(i) vs O(1) + ⋯ + O(n) | 70–71 | S3.1 | both |
| Notation on the left: for any choice on the left, some choice on the right; coarser | 71 | S3.2 | both |
| Chaining 2n² + 3n + 1 = 2n² + Θ(n) = Θ(n²) | 71 | S3.2 | both |
| o-notation definition; 2n = o(n²), 2n² ≠ o(n²); some c vs every c; lim f/g = 0 | 71–72 | S4.1 | both |
| Some authors use the limit as the definition | 72 | — | dropped (S11.4 makes the general point about differing definitions) |
| ω-notation; f ∈ ω(g) iff g ∈ o(f); n²/2 = ω(n), ≠ ω(n²); lim = ∞ | 72 | S4.2 | both |
| Transitivity, reflexivity, symmetry, transpose symmetry | 72–73 | S4.3 | both |
| Analogy with ≤, ≥, =, <, >; asymptotically smaller/larger | 73 | S4.3 | both (the two terms in the bullets only) |
| Trichotomy fails; n vs n^{1+sin n} | 73 | S4.4 | both (A.2 item 1) |
| Exercise 3.1-1 (max(f, g) = Θ(f + g)) | 73 | — | dropped: a proof |
| Exercise 3.1-2 ((n + a)^b = Θ(n^b)) | 73 | — | dropped: a proof (S1.5's polynomial point covers whole-number b) |
| Exercise 3.1-3 ("at least O(n²)" is meaningless) | 74 | S3.2 | both |
| Exercise 3.1-4 (2^{n+1}, 2^{2n}) | 74 | S2.5 | pause beat |
| Exercise 3.1-5 (prove Theorem 3.1) | 74 | S2.3 | theorem stated, not proved |
| Exercise 3.1-6 (Θ iff worst O and best Ω) | 74 | S2.4 | shown in effect for insertion sort, not proved |
| Exercise 3.1-7 (o ∩ ω empty) | 74 | S4.2 | both |
| Exercise 3.1-8 (two-variable O) | 74 | — | dropped: an extension; A.2 item 2 |
| Monotonically increasing/decreasing; strictly | 74 | S5.1 | both |
| Floor, ceiling; eq. 3.3; ⌈n/2⌉ + ⌊n/2⌋ = n | 75 | S5.1 | both |
| Eqs. 3.4–3.5 (nesting) | 75 | S5.2 | both (ceilings spoken; floors in the bullets) |
| Eqs. 3.6–3.7 (⌈a/b⌉ ≤ (a + b − 1)/b, ⌊a/b⌋ ≥ (a − b + 1)/b) | 75 | — | dropped: technical bounds with no use in the video |
| Floor and ceiling are monotonically increasing | 75 | S5.1 | bullets |
| Modular arithmetic: a mod n, eq. 3.8–3.9; equivalence mod n; n divides b − a; ≢ | 75 | S5.2 | both (≢ dropped) |
| Polynomial of degree d; asymptotically positive iff a_d > 0; Θ(n^d) | 76 | S6.1 | both |
| n^a increasing for a ≥ 0, decreasing for a ≤ 0 | 76 | — | dropped: a side remark |
| Polynomially bounded | 76 | S6.1, S11.2 | both |
| Exponential identities; aⁿ increasing for a ≥ 1; 0⁰ = 1 | 76 | S6.2 | two identities spoken, the rest in the bullets; 0⁰ dropped |
| Eq. 3.10: lim n^b/aⁿ = 0, n^b = o(aⁿ) | 76 | S6.2 | both |
| e and eq. 3.11 (series) | 76 | S6.3 | both |
| Eqs. 3.12–3.13 (e^x ≥ 1 + x; 1 + x ≤ e^x ≤ 1 + x + x²) | 77 | S6.3 | both |
| e^x = 1 + x + Θ(x²) as x → 0 | 77 | S6.3 | both (A.2 item 4) |
| Eq. 3.14 (lim (1 + x/n)ⁿ = e^x) | 77 | S6.3 | both |
| Log notations lg, ln, lgᵏ, lg lg; precedence (lg n + k) | 77 | S7.1 | both |
| lg_b n strictly increasing for b > 1 | 77 | — | dropped: implicit in every log picture |
| Log identities incl. eqs. 3.15, 3.16 | 77 | S7.1 (all on screen, change of base spoken), S7.3 (3.16 spoken) | both |
| Base change is a constant factor; "lg n" inside O; base 2 natural | 78 | S7.1 | both |
| ln(1 + x) series; eq. 3.17 | 78 | S7.2 | both |
| Polylogarithmically bounded; lg^b n = o(n^a) via substitution | 78 | S7.2 | both |
| n! definition; n! ≤ nⁿ | 78 | S8.1 | both |
| Stirling's approximation, eq. 3.18 | 78–79 | S8.1 | both |
| Eq. 3.19 (n! = o(nⁿ), ω(2ⁿ), lg(n!) = Θ(n lg n)) | 79 | S8.2 | both |
| Eqs. 3.20–3.21 (e^{α_n}, 1/(12n + 1) < α_n < 1/(12n)) | 79 | S8.1 | both |
| Functional iteration f⁽ⁱ⁾; f(n) = 2n gives 2ⁱn | 79 | S9.1 | both |
| lg⁽ⁱ⁾ n vs lgⁱ n; defined only while positive | 79 | S9.1 | both (the "defined only while positive" proviso dropped) |
| lg\* definition and values 1–5 | 79 | S9.2 | both |
| Atoms ~10⁸⁰ ≪ 2^{65,536}; lg\* n > 5 rare | 80 | S9.2 | both |
| Fibonacci recurrence (3.22) and sequence | 80 | S10.1 | both |
| Golden ratio and conjugate as roots of x² = x + 1 (3.23–3.24) | 80 | S10.1 | both |
| Fᵢ = (φⁱ − φ̂ⁱ)/√5; |φ̂ⁱ|/√5 < ½; eq. 3.25 rounding; exponential growth | 80–81 | S10.2 | both |
| Exercise 3.2-1 (sums and compositions of increasing functions) | 81 | — | dropped: a proof |
| Exercise 3.2-2 (prove eq. 3.16) | 81 | S7.3 | the identity is used and checked with numbers |
| Exercise 3.2-3 (prove 3.19, n! = ω(2ⁿ), o(nⁿ)) | 81 | S8.2 | the statements, shown with columns and numbers |
| Exercise 3.2-4 (⌈lg n⌉! and ⌈lg lg n⌉! polynomially bounded?) | 81 | S11.2 | first half: (lg n)! is not polynomially bounded (spoken); second half (yes) dropped |
| Exercise 3.2-5 (lg(lg\* n) vs lg\*(lg n)) | 81 | S9.4 | pause beat |
| Exercise 3.2-6 (φ, φ̂ satisfy x² = x + 1) | 81 | S10.1 | stated, checked |
| Exercise 3.2-7 (Fibonacci formula by induction) | 81 | S10.2 | formula stated, not proved |
| Exercise 3.2-8 (k ln k = Θ(n) ⇒ k = Θ(n/ln n)) | 81 | — | dropped: a proof with no picture |
| Problem 3-1 (p(n) vs nᵏ: O, Ω, Θ, o, ω) | 82 | S6.1 | both (the five lamps) |
| Problem 3-2 (the O/o/Ω/ω/Θ table) | 82 | S7.3 | row e as the pause; the whole table's answers in A.1 only |
| Problem 3-3(a) (rank 30 functions, classes) | 82–83 | S11.1, S11.2 | both |
| Problem 3-3(b) (a function neither O nor Ω of any) | 83 | — | dropped: a construction (a function that is 0 on odd n and 2^{2^{n+2}} on even n works); S4.4 makes the same "incomparable" point |
| Problem 3-4 (eight conjectures) | 83 | S11.3 | five spoken, all eight on screen |
| Problem 3-5 (Ω∞, O′, Õ) | 83–84 | S11.4 | (a) spoken; (b) touched ("every pair compares"); (c) O′ defined, the Theorem 3.1 question dropped; (d) Õ defined, the analogues of Ω and Θ dropped |
| Problem 3-6 (iterated functions f\*_c) | 84 | S9.3 | four rows spoken, all eight on screen |
| Chapter notes: history of O, o, Ω, Θ; references | 85 | — | dropped: citations and names |
| Chapter notes: authors define the notations differently | 85 | S11.4 | both |

---

## Appendix F: Device ledger

One line per slide: its main device, and its showpiece if any. The recurring elements (chrome, countdown ring, the n₀ milestone, the growth rail) are not counted as devices; callbacks are marked.

| Slide | Main device | Showpiece |
|---|---|---|
| S0-1 | one bar split among 2n², 3n and 1, re-proportioned until the leading term swallows it | — |
| S0-2 | a road to the horizon, with milestones and a road sign per notation and per function family | — |
| S1-1 | frosted glass over the formula, carrying the class | — |
| S1-2 | two guard rails along a road, f driving between them (first use) | — |
| S1-3 | the band between n²/14 and n²/2 filling from n₀ = 7 | `Axes.plot` + `get_area` |
| S1-4 | a height-limit gantry and trucks that keep getting taller | — |
| S1-5 | a machine that takes a, b, c and hands back c₁, c₂, n₀; a bead between two marks | — |
| S2-1 | a curtain "for all n ≥ n₀" that stops at 100 and springs back from 90 | `Axes` + moving curtain |
| S2-2 | an n × n grid of (i, j) cells; a canopy over every input | — |
| S2-3 | a ceiling panel and a floor panel sliding together into the guard rails (callback to S1-2) | — |
| S2-4 | a cloud of input dots between a straight floor and a curved ceiling | — |
| S2-5 | one bar for 2ⁿ, copied twice, then packed into a block of 2ⁿ copies; countdown ring (recurring) | — |
| S3-1 | an envelope standing in for an unnamed function (first use) | — |
| S3-2 | street map, town map, county map under the chain; envelopes (callback to S3-1) | — |
| S4-1 | a frame for g filled by f's share: one drains, one stays full (first use) | — |
| S4-2 | a flag passing every mark on a pole; the drained frame (callback to S4-1) | — |
| S4-3 | relation arrows that chain, loop and turn round | — |
| S4-4 | the exponent strip: dots at 1 + sin n that never settle (first use) | — |
| S5-1 | a ruler of integer posts, a bead, and two clips that snap to the posts | — |
| S5-2 | bundles of bundles; a ring of five slots that tokens walk round | — |
| S6-1 | a lever on a k track past a post at d, lighting five lamps | — |
| S6-2 | a road profile over a hill, down to sea level at 59 | — |
| S6-3 | two columns of markers climbing to a line at e | — |
| S7-1 | one log curve squashed by a constant into another | — |
| S7-2 | a scoreboard whose leader changes at 65,536 | — |
| S7-3 | two trails of steps that end on 27; countdown ring (recurring) | — |
| S8-1 | readouts closing in on 1 as n ticks from 1 to 10 | `DecimalNumber`/`Integer` updaters |
| S8-2 | ten columns of factors under a ceiling and over a half-height floor | — |
| S9-1 | a function box with a feedback loop | — |
| S9-2 | towers of twos losing a storey per log (first use) | — |
| S9-3 | three lanes of hops down from 65,536 | — |
| S9-4 | the same two machines chained in two orders; the tower (callback to S9-2); countdown ring (recurring) | — |
| S10-1 | squares in a spiral of quarter arcs | `Arc` golden construction |
| S10-2 | a row of correction bars that swing and die inside ±½ | — |
| S11-1 | masks lifted off disguised functions (first use of the thirty) | — |
| S11-2 | the ranked ladder of 24 rungs (callback to S11-1's thirty) | `SurroundingRectangle` sweep |
| S11-3 | signposts turning green or red, with counterexample plates; the 2²ⁿ block (callback to S2-5) | — |
| S11-4 | a comb of infinitely many teeth picked from the exponent strip (callback to S4-4) | — |
| S12-1 | the band and the growth rail read again (callbacks to S1-3 and S0-1) | — |
