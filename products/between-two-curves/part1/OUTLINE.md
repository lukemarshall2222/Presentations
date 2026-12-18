# Between Two Curves *(working title)*
### What Θ, O, Ω, o and ω say about how a function grows, and how to use them

*An outline for one explainer video of Cormen, Leiserson, Rivest & Stein, Introduction to Algorithms, 3rd ed. (MIT Press, 2009; `material/Intro-to-Algs.pdf`), Chapter 3, "Growth of Functions": the chapter opening, §3.1 Asymptotic notation and its exercises, Problems 3-4 and 3-5, and the chapter notes' remark that authors define the notations differently. Book pp. 43–53 and 62–64, PDF pp. 64–74 and 83–85 (PDF page = book page + 21). This is part 1 of two standalone videos split on 2026-12-17 from the combined outline `../OUTLINE.md`; the other, *A Rung for Every Function* (`../part2/OUTLINE.md`), covers §3.2 and the ranking problems. Bracketed tags such as [§3.1] name the source and are for the builder only. Every number on screen or in the voice is recomputed by `../check/check.py` (185 checks, all passing; Appendix A).*

A rendered video (Manim Community Edition 0.22.1, 1920×1080, 30 fps) of 21 scenes, with a new ElevenLabs voiceover: Clyde, `eleven_multilingual_v2` for drafts and `eleven_v4` for the final.
- **It is standalone.** It assumes no other video and never mentions one. The screen and the voice never say "the book", "the chapter", "section", "figure", "exercise", "problem 3-4", "theorem 3.1", a chapter number, "part one", "last time", "next video" or "the authors". It doesn't preview or point to the catalogue of functions (floors, logarithms, factorials, the ranking), which it doesn't cover. The source's pointers back to its sorting chapter ("as we saw in Chapter 2") are dropped: insertion sort and merge sort are named only by their running times, and neither is taught or animated.
- **No people are named or drawn.** The chapter notes' history of the notation (who introduced which symbol, and when) is not used.
- **Every number is exact** and recomputed by `../check/check.py` (Appendix A). Numbers rounded for display carry ≈ or "about". Pictures that are not in the source, such as the trucks under the gantry, the five input strips and the road maps, carry a small *for example* or *illustration* label.
- **It clarifies or flags three things in the source** (Appendix A.2): "taking on all values in between" for the exponent 1 + sin n; the "or" in the two-variable definition of Exercise 3.1-8; and the source's deliberate abuses of "=" and Θ(1).
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after the audio, then a 0.3 s hold; no end holds).
- **One pause beat,** S2.5, a `<gap 4>` in the voiceover with the 4-second countdown ring top-right, a tick each second and a chime when it empties. During the gap only the ring moves, and nothing else sits in the top-right corner while it is up.
- **One animation per slide.** Each scene is one slide, and its animation is written directly under it (*Animation, slide S4-3 · …*). Steps are keyed to the voiceover's cues (*s2*) and to quoted words (*on "fourteenth"*), and the quoted words appear in the order the narration speaks them; the recording's word timestamps fix the times. The rules for those animations:
  - Each one shows the idea the narration is on at that moment. None is decoration.
  - At most one moving idea at a time, and it moves only while the narration is on it. Nothing moves while nothing is said.
  - Steps keyed to words sit at least ~0.6 s apart, and no multi-step move is planned in under a second. Where two words fall closer than that in the recording, the later step folds into the earlier one, never the reverse.
  - **Plain diagram motion is the main language.** Where a slide uses a metaphor, it comes from **a long road**: milestones, guard rails, a height-limit gantry, road signs, maps at three scales, signposts with plates bolted under them. The road is never a race and never a conveyor.
  - **No device is used twice** in this video, except the three recurring elements below and the callbacks named as callbacks: the guard rails (S1.2, recalled in S2.3), the envelope (S3.1, recalled in S3.2), the filled frame (S4.1, recalled in S4.2), the exponent strip (S4.4, recalled in S5.2 and S6.1), the 2²ⁿ block (S2.5, recalled in S5.1), the five relation pairs (S4.3, recalled in S6.1), and the band and the bar (S1.3 and S0.1, recalled in S6.1).
  - **Nothing repeats an earlier video's signature device** (`REMOTION_GUIDE.md` §11, the calculus outlines' Appendix F and the Ch. 1 outline's Appendix F): no race clock, no cabinets, no pigeonhole rack, no candidate meter, no balance beam, no stacked chips, no tape measures, no crossover that moves as a constant shrinks, no log-scaled axis, no conveyor, no glow on outliers, no line-to-curve morph, no staircase, no stamp, no protractor, no card gallery as the outro, no camera tipping edge-on, no zoom that dives into a figure, no grid crushed onto a line, no terms gliding through a matching transform. Verdicts are small ✓ and ✗ marks beside a number or a shape, never a slide's main idea.
- **Showpiece moves:** three, each used once, for one meaning, on the slide where it means most. They were chosen against the Ch. 1 video's five (ZoomedScene, DiGraph `change_layout`, ConvexHull, ValueTracker crossover, LogBase axes), the calculus videos' camera zooms, and the three that *A Rung for Every Function* uses (tracker-driven readouts, the `Arc` golden spiral, the `SurroundingRectangle` sweep), so none does the same thing for the same meaning:
  - **`Axes.plot` with `get_area` between two curves** (S1-3): ½n² − 3n is caught between n²/14 and n²/2, and the band between those two curves fills from n₀ = 7 to the right edge, with the function running inside it. *The Θ sandwich: "trapped from n₀ on".*
  - **`Axes` with a moving vertical "for all n ≥ n₀" curtain** (S2-1): a translucent curtain slides in from the right over 100n and n², stops at n = 100, tries to go further, meets the place where 100n pokes above, and springs back. *Big O's n₀: "from here on, it never fails".*
  - **`MovingCameraScene` climb** (S4-2): the ratio n/2 rises as a flag past the top of the screen, and the camera follows it up the pole, past the marks for 100, 200, 300 and 400, to 500 at n = 1000, then drops back to the start. *Little ω: "grows without bound", too tall for any fixed frame.* (Added in the split so that this part has three showpieces; see Appendix D. It is a climb at constant scale, not the zoom the calculus videos used.)

  Everything else is plain Manim motion: `Create`, `Write`, `FadeIn`/`FadeOut`, `.animate`, `GrowArrow`, `GrowFromEdge`, `GrowFromCenter`, `Rotate`, `MoveAlongPath`, `ReplacementTransform`, `TransformFromCopy`, `LaggedStart`, `Indicate`, `Circumscribe`, `Flash`, and the rate functions. Rules for the rest of the video:
  - No other slide fills an area between two plotted curves.
  - No other slide slides a curtain across axes.
  - No other slide moves the camera. The climb in S4-2 keeps the scale fixed (no zoom), and the chrome rides with the frame.
  - No slide drives readouts or figures from a tracker. Counts change by `ReplacementTransform` of a label, and the countdown ring's own tracker is part of the kit.
  - No axis anywhere is log-scaled, and there is no `ThreeDScene` in this video.
- **Labels:** anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A lists them.
- **Maths on screen:** `MathTex`, with real subscripts (`c_1`, `n_0`, `a_5`), `\lg n` with a one-time caption *lg = log base 2*, `\le` not a typed ≤ in maths, `2^{n+1}`, `n^{1+\sin n}`, `\overset{\infty}{\Omega}`, `\tilde O`. Fractions are `\tfrac{1}{2}` or 1/2, never ½. Use ⇒ (`\Rightarrow`) where an arrow is needed, never ⟹.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | About **11½ min**: 21 scenes in 7 sections (5 plus a cold open and an outro), one 4 s pause. 9,016 characters of voiceover at 13.5 per second is 11:08, plus 4 s of pause and ~0.6 s per scene (13 s), **≈ 11:24**. Within the 10–13 minute aim for each half of the split (Appendix D). |
| **Assumed audience** | Someone who has met running times like n² and n log n and wants to know exactly what the notation means. It needs school algebra, logarithms only as the name in "n log n", and no calculus beyond the word "limit". |
| **Thesis** | To say how a function grows, trap it between constant multiples of a simpler function, from some point n₀ on. Θ traps it on both sides, O from above, Ω from below; little o and little ω say the gap grows without bound. These relations behave like ≤, ≥, =, < and >, except that some pairs of functions can't be compared at all, and not everyone defines them the same way. |
| **One-line answer** | ½n² − 3n is Θ(n²) because, from n = 7 on, it stays between n²/14 and n²/2. |

**Terminology (each gets a plain-English caption the first time it is said):**
- **Order of growth**, **asymptotic efficiency**, **lower-order term**, **leading coefficient**.
- **Θ-notation**, **asymptotically tight bound**, **asymptotically nonnegative**, **O-notation** (upper bound), **Ω-notation** (lower bound), **o-notation**, **ω-notation**, **asymptotically smaller / larger**.
- **Worst case**, **best case**, **blanket statement**; **anonymous function**.
- **Transitivity**, **reflexivity**, **symmetry**, **transpose symmetry**, **trichotomy**.
- **Ω∞ ("omega infinity")**, **soft-O**.

### Notation on screen
- **Set definitions as in the source:** `\Theta(g(n)) = \{\, f(n) : \text{there exist positive constants } c_1, c_2, n_0 \text{ such that } 0 \le c_1 g(n) \le f(n) \le c_2 g(n) \text{ for all } n \ge n_0 \,\}`, split over two lines; O, Ω, o and ω the same way.
- **Membership:** `f(n) = \Theta(g(n))`, with a small lilac `\in` floated over the `=` the first time (S1.2) and once more (S3.1).
- **Logs:** `\lg n` only, with a one-time caption *lg = log base 2* (S0.2). It appears in `n \lg n` (S0.2, S4.3), in one of S5.1's claims and in S5.2's soft-O example.
- **Never more than ~3 lines of formal definition** on screen at once. Lists build one item at a time.
- **Big numbers** are set in JetBrains Mono with comma grouping (`6,181,806`, `1,048,576`), and powers in `MathTex` (`2^{20}`).

### Visual language
- **Ground and type,** as in the calculus kit: near-black ground `#16181d`, warm ink `#ebe7e0`, dim ink `#8b919c`, hairline `#343a46`, grid lines `#262b34`. Prose in **Figtree**; numbers, readouts and tallies in **JetBrains Mono**; maths in **`MathTex`** (TinyTeX). Noto Sans covers any symbol Figtree lacks (≈, ⇒, ∞ in captions).
- **Colour code:**
  - **blue `#6aa9ff`:** the function under study, f(n): the curve being classified, the values being fed in, the input strips, the trucks;
  - **amber `#ffbf5e`:** answers: the class (`Θ(n²)`), the result of a check, the relation symbols; and the countdown ring;
  - **lilac `#b39dff`:** operations and procedures: the loop brackets, relation arrows, the coefficient machine;
  - **teal `#5fd3e0`:** yardsticks and measurement: the bounds c·g(n), the constants c, c₁, c₂, n₀, the n₀ milestone, the guard rails, the curtain, the band, the flagpole, ratios and readouts;
  - **red `#ff6b6b`:** failure and blow-up: a bound that breaks, the region before n₀, a ✗;
  - **green `#5fd99a`:** a checked claim;
  - **paper `#c9ced6`** for plain numbers and **slate `#9aa3b5`** for frames, roads, rails, signs and unlit things.
- **Motion:** one new idea per beat; formulas change in place, never cut; every definition is followed at once by a worked instance with real numbers or a real picture.

### Recurring elements (not counted as devices)
1. **The chrome:** a section pill top-left and a segmented progress bar along the bottom, one segment per scene grouped by section, the current one lit (the calculus kit's `chrome`). In S4.2 it rides with the camera frame.
2. **The countdown ring:** amber, 4 s, top-right, a tick per second and a chime when it empties. S2.5 only.
3. **The n₀ milestone:** a small teal milestone post, a rounded stone with `n_0` cut in it (and its value once known), planted on an n-axis with a dashed line rising from it. It debuts in S1.2 and appears in S1.3 (at 7), S2.1 (at 100), S2.3 (two merge into one) and S6.1 (at 7).

### Running examples (all from the source unless labelled; every figure in Appendix A)
- **The leading term (S0.1, the source's 2n² + 3n + 1):** n = 10: 200 + 30 + 1 = 231, leading share **86.6 %**; n = 100: 20,301, **98.5 %**; n = 1000: 2,003,001, **99.85 %**.
- **The sandwich (S1.3):** ½n² − 3n with c₁ = 1/14, c₂ = 1/2, n₀ = **7**; at n = 7 the function equals n²/14 = **3.5**. Another pair (*for example*): n²/10 from n = 8, and n².
- **Not Θ(n²) (S1.4):** 6n³ ≤ c₂n² ⇔ n ≤ c₂/6; c₂ = 600 holds to n = 100 and fails at **101** (6,181,806 > 6,120,600).
- **Any quadratic (S1.5):** c₁ = a/4, c₂ = 7a/4, n₀ = 2·max(|b|/a, √(|c|/a)); for 2n² + 3n + 1: **½, 7/2, 3**; at n = 3: 4.5 ≤ **28** ≤ 31.5.
- **Big O (S2.1):** 100n = O(n²) with c = 1, n₀ = **100**; at n = 150: 15,000 against 22,500.
- **Pause (S2.5):** 2¹¹ = 2048 = 2 × 1024; 2²⁰ = 1,048,576 = 1024 copies of 1024; 2048 copies at n = 11, 4096 at n = 12.
- **Little o and ω (S4.1, S4.2):** 2n/n² = 2/n: 0.2, 0.02, 0.002; 2n²/n² = 2. (n²/2)/n = n/2: 5, 50, 500 (the flag the camera follows to 500 at n = 1000); (n²/2)/n² = ½.
- **Incomparable (S4.4):** 1 + sin 11 ≈ 0.00001, 11^{1+sin 11} ≈ 1; 1 + sin 33 ≈ 1.9999, 33^{1+sin 33} ≈ 1089.
- **True or false (S5.1, the source's eight claims):** counterexamples n and n²; 2n and n, where 2^{2n} = 4ⁿ is not O(2ⁿ); 4ⁿ, where f(n/2) = 2ⁿ; 1/n.
- **Other dialects (S5.2):** n and n^{1+sin n} are each Ω∞ of the other; n lg³ n = Õ(n).

### Pause beat (4 s countdown ring)
1. **S2.5, Twice, or squared?** Is 2^{n+1} = O(2ⁿ)? Is 2^{2n} = O(2ⁿ)? *(Yes: 2^{n+1} = 2·2ⁿ, so c = 2. No: 2^{2n} = 2ⁿ·2ⁿ, and 2ⁿ outgrows any constant.)* [Exercise 3.1-4]

### YouTube chapters (from the sections)
0:00 Cold open · Sandwiched · A ceiling and a floor · Notation inside formulas · Strictly smaller, strictly larger · True, false and other dialects · Outro. (`meta.py` fills in the times from the render.)

---

## S0. Cold open (~1.0 min) *[ch. 3 opening]*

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
- Ahead: five notations for comparing growth, what each one promises, and how they behave inside formulas.

*Voiceover (F02):*
> That shape is the order of growth. {s1} It's why merge sort, growing like n log n, beats insertion sort, growing like n squared, once inputs are large enough. {s2} Looking only at growth as the input grows without bound is studying asymptotic efficiency. {s3} So we need a precise language: five notations for comparing functions, {s4} what each one promises, and how they behave inside formulas.

*Animation, slide S0-2 · Road signs to the horizon*
- On "order of growth." the amber parabola from S0.1 shrinks to the top-left, captioned *order of growth*.
- s1: on "merge sort," a lilac label *merge sort* with `\Theta(n \lg n)` sets at upper centre, and the one-time caption *lg = log base 2* under it; on "insertion sort," a second, *insertion sort* with `\Theta(n^2)`; on "large enough." a green ✓ beside merge sort and a dim tag *for large n*.
- **The device: a road running to the horizon, with signs along it.** s2: on "without bound" a slate road draws in perspective from the bottom edge to a vanishing point on a horizon line; milestone posts set along it, smaller with distance, marked `10`, `10^2`, `10^3`, `10^6`, `10^9` (`LaggedStart`, near to far), and a teal caption at the horizon, `n \to \infty`.
- s3: on "five notations" five amber road signs rise on the left verge, nearest first: `\Theta`, `O`, `\Omega`, `o`, `\omega`.
- s4: signs rise on the right verge: on "promises," three slate signs, nearest first, reading *both sides*, *above* and *below* (`LaggedStart`, 1 s); on "inside formulas." a far sign, `2n^2 + \Theta(n)`.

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
- s3: on "times two to the n." under the right formula the same bar stacks in copies, thin bars packed into a square block (recalled in S5.1); on "copies" the block's tag reads `1024 \text{ copies} = 1{,}048{,}576`.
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
- **The device: a teal flagpole marked every 10 units, its first 60 filling the screen's height, and a blue flag that rises to the ratio.** s2: on "n over two" the flag is labelled `n/2`; on "five" it rises to 5 (*n = 10*); on "fifty" to 50 (*n = 100*), past five marks, near the top of the screen.
- **Showpiece, `MovingCameraScene` climb.** On "climbing." the flag keeps rising and the camera frame follows it up (1.5 s, smooth, no zoom): the pole goes on above the old top edge, marked every 10 and labelled every 100, and the labels `100`, `200`, `300` and `400` pass as the camera rises; the flag stops at 500 with the readout `n = 1000:\ 500` beside it. The chrome rides with the frame, and nothing else on the slide moves.
- s3: on "n squared," the camera drops back to its starting frame (0.8 s), where an amber arrow at the top of the screen points up the pole, tagged `500 \text{ at } n = 1000`, and a second pole sets beside the first, for `\tfrac{n^2/2}{n^2}`; on "one half" its flag stops at ½, under the first mark, and stays there as a small counter ticks n on; a red ✗ `n^2/2 \ne \omega(n^2)`.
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
- **The device: a horizontal strip for the exponent, 0 at the bottom and 2 at the top, with a dashed teal line at 1 (*the exponent of n itself*), and one dot per n** (recalled in S5.2). s2: on "swings" dots for n = 1 to 60 drop onto the strip at height 1 + sin n (`LaggedStart`, 1.5 s), scattering above and below the line with no settling.
- s3: on "eleven" the dot at n = 11 lights, hugging the bottom, with `1 + \sin 11 \approx 0.00001` and `11^{0.00001} \approx 1 < 11`.
- s4: on "thirty-three" the dot at n = 33 lights at the top: `1 + \sin 33 \approx 1.9999` and `33^{1.9999} \approx 1089 > 33`.
- s5: on "keeps" the strip compresses to the left and dots for n = 61 to 200 fill in; on "O of the other," a red ✗ by `O`; on "omega of the other." a red ✗ by `\Omega`.

---

## S5. True, false and other dialects (~1.0 min) *[Problems 3-4, 3-5; chapter notes]*

**S5.1: True or false** [Problem 3-4]
- True: f = O(g) ⇒ g = Ω(f); f + o(f) = Θ(f); f = O(g) ⇒ lg f = O(lg g) when lg g ≥ 1 and f ≥ 1.
- False: f = O(g) ⇒ g = O(f) (n, n²); f + g = Θ(min(f, g)) (n, n²); f = O(g) ⇒ 2^f = O(2^g) (2n, n); f = O(f²) (1/n); f = Θ(f(n/2)) (4ⁿ).

*Voiceover (F19):*
> A quick round of true or false. {s1} If f is O of g, is g O of f? False: n is O of n squared, not the other way round. {s2} If f is O of g, is g omega of f? True: transpose symmetry. {s3} If f is O of g, is two to the f O of two to the g? False: two n is O of n, but four to the n is not O of two to the n. {s4} Is f theta of f of n over two? False: four to the n again. {s5} Is f plus little o of f theta of f? True.

*Animation, slide S5-1 · Verdict signs with plates bolted under them*
- On "true or false." eight slate signposts set in two rows of four, one per claim, each written small: `f = O(g) \Rightarrow g = O(f)`; `f + g = \Theta(\min(f, g))`; `f = O(g) \Rightarrow \lg f = O(\lg g)`; `f = O(g) \Rightarrow 2^f = O(2^g)`; `f = O(f^2)`; `f = O(g) \Rightarrow g = \Omega(f)`; `f = \Theta(f(n/2))`; `f + o(f) = \Theta(f)`.
- **The device: each signpost turns green or red as it is judged, and a false one gets a red plate bolted under it with its counterexample.** s1: on "g O of f?" the first sign moves forward; on "False:" it turns red, and its plate drops into place: `f = n,\ g = n^2`.
- s2: on "g omega of f?" the sixth sign moves forward; on "True:" it turns green.
- s3: on "two to the g?" the fourth sign moves forward; on "False:" it turns red, and its plate: `f = 2n,\ g = n:\ 4^n \ne O(2^n)`, with a thumbnail of the 2²ⁿ block from S2.5 (callback).
- s4: on "n over two?" the seventh sign moves forward; on "False" it turns red, plate `f = 4^n:\ f(n/2) = 2^n`.
- s5: on "little o of f" the eighth sign moves forward; on "True." it turns green, and the three signs not spoken turn at once, each with its verdict: the second red (`f = n,\ g = n^2:\ n + n^2 \ne \Theta(n)`), the third green, the fifth red (`f = 1/n`).

**S5.2: Other dialects** [Problem 3-5; chapter notes]
- Not everyone defines the notations alike. Ω∞: f(n) ≥ c·g(n) ≥ 0 for infinitely many n. Then any two asymptotically nonnegative functions satisfy f = O(g) or f = Ω∞(g), or both; n and n^{1+sin n} are each Ω∞ of the other.
- O′: f = O′(g) iff |f| = O(g), allowing functions that dip below zero.
- Soft-O, Õ: O with log factors ignored: n lg³ n = Õ(n).

*Voiceover (F20):*
> Finally, not everyone defines these the same way. {s1} Some let omega need c times g below f only infinitely often. Then every pair of nonnegative functions compares. {s2} Even n and n to the one plus sine n are each omega-infinity of the other. {s3} Some apply O to absolute values. {s4} And soft-O ignores log factors: n times log cubed n is soft-O of n. Before trusting a symbol, read its definition.

*Animation, slide S5-2 · The comb of infinitely many n*
- On "same way." three small amber phrase cards set along the top, `\overset{\infty}{\Omega}`, `O'` and `\tilde O`, dim until named.
- s1: on "infinitely often." the first card lights and `f(n) \ge c\,g(n) \ge 0 \text{ for infinitely many } n` writes under it; on "compares." `f = O(g)\ \text{or}\ f = \overset{\infty}{\Omega}(g)`.
- **The device: a comb of infinitely many teeth, picked out of the exponent strip** (callback to S4.4, dots for n = 1 to 200). s2: on "Even n" the strip's dots dim; on "each" every dot above the line lights green, a comb of teeth that never ends (`n^{1+\sin n} \ge n` for infinitely many n); on "of the other." every dot below the line lights amber (`n \ge n^{1+\sin n}` for infinitely many n). Two small `\overset{\infty}{\Omega}` tags, one per colour, each get a ✓.
- s3: on "absolute values." the second card lights; a small blue curve dipping below its axis has the dip reflected up (`|f(n)|`), and `f = O'(g) \iff |f| = O(g)` writes.
- s4: on "soft-O" the third card lights; on "log cubed n" `n \lg^3 n = \tilde O(n)` writes, its `\lg^3 n` dimming; on "definition." the three cards line up together with a small tag *read the definition*.

---

## S6. Outro (~0.5 min)

**S6.1: Between two curves**
- Θ traps a function between two multiples of g from n₀ on; O is the ceiling, Ω the floor; o and ω say the gap grows without limit.
- The five behave like ≤, ≥, =, < and >, except that some pairs can't be compared.
- Constants and lower-order terms fall away; the shape is what's left.

*Voiceover (F21):*
> So, to say how a function grows, trap it. {s1} Theta holds it between two multiples of g from n nought on; O gives the ceiling, omega the floor, and little o and little omega a gap that grows without limit. {s2} They behave like at most, at least, equal, strictly less and strictly more, except that some pairs can't be compared. {s3} Constants and lower-order terms fall away. What's left is the shape, between two curves.

*Animation, slide S6-1 · The band, the row and the bar, read again*
- On "trap it." the blue `\tfrac12 n^2 - 3n` curve from S1.3 (callback) draws on its axes.
- s1: on "two multiples" its two teal curves and the band return (callback to S1.3), with the n₀ milestone (recurring) at 7; on "ceiling," the upper curve flashes, tagged `O`; on "floor," the lower, tagged `\Omega`; on "without limit." the band's right end flares open, tagged `o,\ \omega`.
- **The device: the band read once more, with the five relations and the restless strip beside it.** s2: on "behave like" the axes slide to the left half of the screen. On "at most," the row of five from S4.3 (callback) sets at the right, one pair per line, `O \to \le`, `\Omega \to \ge`, `\Theta \to =`, `o \to <`, `\omega \to >`, each pair lighting amber in turn as the voice runs through them (`LaggedStart`, 2 s); on "can't be compared." a small copy of the exponent strip from S4.4 (callback) sets under the row, its dots scattering on both sides of the line, with a red `?`.
- s3: on "fall away." the bar from S0.1 (callback) appears small at the lower left and its two slivers drop off once more; on "between two curves." the title *Between Two Curves* writes under the band. Hold to the end of the audio.

---

## Appendix A: Facts and corrections

### A.1 Every figure, and where it comes from

All figures below are printed by `python3 check/check.py`, run from `products/between-two-curves/` (185 checks, all passing, run 2026-12-17). The checker serves both parts and labels its checks by the combined outline's slide numbers: S0–S4 here keep their numbers, this part's S5.1 and S5.2 are the combined S11.3 and S11.4, and the checks new in the split are labelled *Part 1 …*. The checker also recomputes this outline's scene, section and character counts and its runtime (§0). "Source" means the source text states it; "computed" means the checker derives it; "illustration" means it is a made-up example labelled on screen.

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
| Pause (Ex. 3.1-4) | 2¹⁰ = 1024, 2¹¹ = 2048 = 2 × 1024, 2²⁰ = 1,048,576; copies 1024, 2048, 4096 at n = 10, 11, 12 | source question; computed |
| 2n² + 3n + 1 = 2n² + Θ(n) (p. 49) | f(n) = 3n + 1, with 3n ≤ 3n + 1 ≤ 4n for n ≥ 1 | source; computed |
| S3.2 right-hand choices | 2n² + 3n + 1, 2n² + 5n, 2n² + n + 40, each between 2n² and 3n² from n = 7 | illustration; computed |
| Little o (p. 50) | 2n = o(n²): 2/n = 0.2, 0.02, 0.002; 2n² ≠ o(n²): ratio 2 | source examples; computed ratios |
| Little ω (p. 51) | n²/2 = ω(n): n/2 = 5, 50, 500; n²/2 ≠ ω(n²): ratio ½ | source examples; computed ratios |
| The camera climb (S4.2) | the flag stops at n/2 = 500 (n = 1000), 50 marks of 10 up the pole; the screen holds the first six marks (to 60), so the climb passes the labels 100, 200, 300 and 400 | computed |
| Trichotomy fails (p. 52) | 1 + sin 11 ≈ 0.0000098, 11^{1+sin 11} ≈ 1.00002; 1 + sin 33 ≈ 1.99991, 33^{1+sin 33} ≈ 1088.7 ≈ 1089; exponents below 0.01 and above 1.99 keep recurring to n = 200,000 | source example; computed instances |
| Problem 3-4 (S5.1) | counterexamples n/n², n + n² vs n, 2n vs n (4ⁿ vs 2ⁿ), 1/n, 4ⁿ vs 2ⁿ; truths sampled | source conjectures; computed |
| Ω∞ for n vs n^{1+sin n} (S5.2) | sin n ≥ 0 and sin n ≤ 0 each for over 9,000 of n ≤ 20,000 | computed |
| Soft-O (S5.2) | n lg³ n = Õ(n) (k = 3) | source example |
| The outro (S6.1) | recalls the S1.3 band, n₀ = 7, unchanged | computed (as S1.3) |

### A.2 Corrections, clarifications and dated statements

1. **"the value of the exponent in n^{1+sin n} oscillates between 0 and 2, taking on all values in between"** [p. 52, PDF p. 73]. For integer n, sin n never equals ±1 and takes only countably many values; it comes arbitrarily close to every value in [−1, 1] without taking them all. The conclusion (n and n^{1+sin n} are incomparable) is right. *Decision:* the voice says "swings between zero and two, forever", and the strip shows dots near both ends (n = 11 and n = 33), not "every value".
2. **Exercise 3.1-8's "for all n ≥ n₀ or m ≥ m₀"** [p. 53, PDF p. 74]. With "or", the bound must hold on every row and every column past n₀ or m₀, a far stronger condition than the usual two-variable definition, which uses "and" (both large). It reads as a slip. *Decision:* the exercise is not used; Appendix E says so.
3. **The abuses of "=" and of Θ(1)** [pp. 45, 46–47]. The source says plainly that "f(n) = Θ(g(n))" means membership and that Θ(1) leaves the variable unstated. *Decision:* the video says "the equals sign means 'is a member of'" (S1.2) and shows the `∈` twice; Θ(1) is used only for "a constant" (S1.5).
4. **Pointers back to the sorting chapter** (insertion sort's an² + bn + c, its Θ(n) on sorted input and Ω(n) best case, merge sort's Θ(n lg n) and recurrence) [pp. 43, 44, 47–49]. *Decision:* these are stated as facts about running times, with no reference to where they were derived and no animation of either algorithm.
5. **No source errors in the numbers.** Every formula and value this part uses (the sandwich constants, the quadratic recipe, the little-o and little-ω ratios, the Problem 3-4 verdicts) was recomputed and holds.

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
| an² + bn + c | "a times n squared, plus b times n, plus c" (not "a n squared", which the voice may read as "an") |
| 2^{n+1}, 2^{2n} | "two to the n plus one", "two to the two n" |
| n^{1+sin n} | "n to the power one plus sine n" |
| f(n/2) | "f of n over two" |
| 1,048,576 | "one million, forty-eight thousand, five hundred and seventy-six" (on screen only; the voice says "one thousand and twenty-four copies") |

- All numbers in the voiceover are written as words, so the TTS doesn't guess. The `{sN}` marks and `<gap 4>` are stripped from the spoken text by the TTS tool and kept as cue times.
- No audio tags. If a draft reads a line flat, add at most one tag to that scene, and reset with a neutral tag after it (tag bleed).
- Listen for "O" read as "zero" or "oh" in "O of": it should be the letter. If the draft says "zero", respell as "big-O" in that line only.

---

## Appendix C: Build plan for Manim CE

A Manim project in `products/between-two-curves/part1/manim/`, with new narration, built the way the Ch. 1 video was (`products/the-slower-computer-wins/manim/`, and its `STORYBOARD_NOTES.md`).

```
part1/manim/
  kit.py             copied from products/the-slower-computer-wins/manim/kit.py and changed (below)
  narration/F01.txt … F21.txt   the voiceover above, with {sN} cues and <gap 4>
  audio/F01.mp3 + F01.js …      written by tools/tts.mjs
  timing.json        estimated by tools/estimate.py; rebuilt from audio/FNN.js by tools/timing.mjs
  sfx/               tick, chime (and nothing else), copied from the Ch. 1 project
  fonts/             Figtree, JetBrains Mono, Noto Sans, copied from the Ch. 1 project
  scenes/f01.py … f21.py        one Scene class per slide: F01 … F21
  tools/render.sh, estimate.py, timing.mjs, words.py, stills.py, concat.py, meta.py, tts.mjs
  out/between-two-curves.mp4, chapters.txt, .srt, thumbnail.png
```

1. **Environment:** `tools/manim/.venv` at the repo root (Manim CE 0.22.1); export TinyTeX's bin onto PATH before rendering (every `MathTex` needs it). `render.sh` finds the venv itself; run `stills.py`, `concat.py` and `meta.py` with `tools/manim/.venv/bin/python`.
2. **Copy unchanged:** `tools/render.sh`, `tools/words.py`, `tools/estimate.py`, `tools/tts.mjs`, `fonts/`, the two sfx.
3. **Copy and change:**
   - `tools/timing.mjs`: loop to 21.
   - `tools/stills.py`, `tools/concat.py`, `tools/meta.py`: `SLUG = "between-two-curves"`, `FIDS` F01 … F21, and the 7 `SECTIONS`: `("Cold open", 2), ("Sandwiched", 5), ("A ceiling and a floor", 5), ("Notation inside formulas", 2), ("Strictly smaller, strictly larger", 4), ("True, false and other dialects", 2), ("Outro", 1)`. `meta.py`'s scene-count assert becomes 21.
   - `kit.py`: keep the palette, fonts, `T`/`N`/`X`/`note`/`mixed`, `check`/`cross`/`card`/`boxed`/`bg_rect`, `dot`, the `Kit` mixin (`at`, `room`, `fit`, `sfx`, `ring`, `countdown`, `finish`) and `Base`; keep the word-key tolerance (a word up to 0.3 s early still matches `at("w:…")`) and the 0.3 s tail. Replace `SECTIONS` and its assert (21). Drop `Cabinet`, `InstanceStrip`, `Meter`, `RaceClock`, `CityGrid` and `BaseZoom`. Add:
     - `Milestone(label, value=None)` (recurring element 3): a rounded teal stone with `n_0` cut in it, `plant(ax, n)` returning the animation that sets it and its dashed line;
     - `Rails(ax, lower, upper)`: the guard-rail pair (S1.2, recalled in S2.3 and as an icon in S2.1);
     - `Envelope(tex)`: an amber envelope that `open()`s and `seal()`s (S3.1, S3.2);
     - `ExponentStrip(n_max)`: the 0–2 strip with a dot per n at 1 + sin n (S4.4, S5.2, S6.1);
     - `BaseCam(Kit, MovingCameraScene)` for S4.2 only, copied from the calculus kit (`products/close-enough/manim/kit.py`): its `add_chrome` gives the chrome an updater that keeps it on the frame. The climb doesn't zoom, so the chrome only translates and no stroke needs holding.
4. **Narration:** `node tools/tts.mjs` drafts with `eleven_multilingual_v2`; `--final` voices with `eleven_v4`. Check the spoken forms (Appendix B) by ear on the drafts: "O of", "n nought", "sine n", "omega-infinity", "soft-O".
5. **Timing:** every step uses `self.at(key)` on a cue (`'s2'`) or on a word (`'w:fourteenth'`), in the order the narration speaks the words; steps at least ~0.6 s apart, and no multi-step move under 1 s. Before TTS, `tools/estimate.py` writes an estimated timing.json; after the final voicing, `node tools/timing.mjs` replaces it and `tools/words.py F05` lists the words with times. `self.countdown()` plays the ring over `gaps[0]` in F12. `self.finish()` ends each scene at its duration + 0.3 s.
6. **Showpieces, to test before building their scenes** (tiny `-ql` renders in the scratchpad, then a 1920×1080 still each):
   - **S1-3 (F05) `get_area`:** `ax.get_area(upper, x_range=[7, 20], bounded_graph=lower, color=TEAL, opacity=0.25)`. Reveal it left to right with `UpdateFromAlphaFunc` rebuilding the area over `[7, 7 + 13α]` (not a tracker). Check the band's left edge sits exactly on the milestone line and that the blue curve is drawn above the area (z-index).
   - **S2-1 (F08) curtain:** a `Rectangle` clipped to the axes' plotting box (its right edge pinned at n = 150), moved by `.animate.move_to` on its left edge's x via `ax.c2p`. The nudge to n = 90 is one `there_and_back` animation; the red flash is the segment of `100n` on [90, 100] built with `ax.plot(..., x_range=[90, 100])`.
   - **S4-2 (F16) camera climb:** `class F16(BaseCam)`. Build the pole to its full height (500, marks every 10, labels every 100) before the climb, with the part above the frame off screen. `self.camera.frame.save_state()`; the climb is one `play` of `self.camera.frame.animate.move_to(...)` together with the flag's rise to 500, `run_time=1.5`, `smooth`, with the readout riding beside the flag by updater; the return is `Restore(self.camera.frame)`, `run_time=0.8`. Check that the chrome stays put on screen through both moves, that the labels 100–400 are readable as they pass, and that nothing outside the pole and flag changes during the climb.
7. **Order:** stills first, at every cue and every quoted word in this outline (low quality for layout; full size for the showpieces). Review them against this outline and the restraint rules: one moving idea; nothing moving in silence; only the ring moving in the gap; the top-right clear under the ring; real subscripts; 1/2 not ½; ⇒ not ⟹. Then render all 21 (`tools/render.sh full F01 … F21`, one at a time or in parallel streams with separate `MEDIA` folders), then `concat.py`, then `meta.py`.
8. **Not part of this plan:** publishing, uploading and committing.

---

## Appendix D: Decisions

- **Split on 2026-12-17 from the combined outline (`../OUTLINE.md`, 39 slides, ≈ 23:01) into two standalone videos.** This one, part 1, is the notation; part 2, *A Rung for Every Function* (`../part2/OUTLINE.md`), is the catalogue of functions and the ranking. Part 1: *Between Two Curves*, 21 slides in 7 sections, ≈ 11:24. Part 2: *A Rung for Every Function*, 21 slides in 9 sections, ≈ 12:37.
- **Titles.**
  - **Part 1: *Between Two Curves*, `between-two-curves` (folder `part1/`).** The series title fits this half best: its central picture is the source's Figure 3.1(a), a function trapped between c₁g(n) and c₂g(n) from n₀ on, which this part's first showpiece fills in and its outro ends on.
  - **Part 2: *A Rung for Every Function*, `a-rung-for-every-function` (folder `part2/`).** That half's story is a ladder: the growth rail fills chip by chip, the thirty functions are ranked rung by rung, and its outro clamps one more function onto its rung. The title says the claim the ladder makes, in the style of *The Slower Computer Wins*. Alternatives: *Log Star Barely Moves*; *Any Exponential Wins*.
- **Where the cut falls.** The combined outline proposed cutting after S4. That cut is kept, with one change: the combined S11.3 (true or false, Problem 3-4) and S11.4 (other dialects, Problem 3-5 and the chapter notes) come into this part as S5.1 and S5.2. Both are about the notations, not the functions. Both lean on this part's material: S11.3 on transpose symmetry (S4.3) and the 2²ⁿ block (S2.5), and S11.4 on n against n^{1+sin n} and the exponent strip (S4.4). Left in part 2, each would need its own re-teaching. The move also balances the two parts (≈ 11:24 against ≈ 12:37) and brings part 2 toward 12 minutes without dropping a topic.
- **Changes from the combined outline,** all forced by the cut:
  - **Title block and §0:** rewritten for this part: 21 scenes, 7 sections, one pause beat, three showpieces, three recurring elements (the growth rail belongs to part 2).
  - **S0.2:** its last beat previewed the catalogue of functions ("a field guide to the functions that keep turning up …"), which this part doesn't cover. The bullet, the voiceover from s3 on and the s4 animation now preview what this part does: what each notation promises, and how the notations behave inside formulas. The signs on the right verge read *both sides*, *above*, *below* and `2n^2 + \Theta(n)` instead of the function families.
  - **S2.5 and S4.4:** their notes "(recalled in S11.3)" and "(recalled in S11.4)" now read "(recalled in S5.1)" and "(recalled in S5.2)".
  - **S4.2:** the animation's s2 and s3 carry the added showpiece (below). The flag no longer "runs off the top of the pole"; the camera follows it to 500 and drops back. The voiceover is unchanged.
  - **S5 (new section, *True, false and other dialects*):** the combined S11.3 and S11.4, renumbered S5.1 (F19) and S5.2 (F20). Their bullets, voiceover and animation are unchanged; their callbacks (to S2.5 and S4.4) keep their numbers.
  - **S6 Outro (new):** the combined S12.1 closed both halves: the band, the growth rail and the bar. The rail and the ladder beat belong to part 2, so s2 now reads the five relation pairs from S4.3 and the exponent strip from S4.4 (both callbacks) beside the band: "They behave like at most, at least, equal, strictly less and strictly more, except that some pairs can't be compared." s1 and s3 are as written in S12.1.
  - **Renumbering:** slides F01–F18 keep their numbers; F37 and F38 become F19 and F20; the outro is F21.
- **The added showpiece.** Part 1 kept two of the combined five (`get_area`, the curtain), so it needed a third. The combined outline names its showpieces and says they came from "this video's pool", but it doesn't list the rest of that pool. The third was therefore picked from the Manim CE features in `MANIM_CE_REPORT.md` §3.8. The checks: none of the Ch. 1 video's five; none of part 2's three (tracker readouts, the `Arc` spiral, the `SurroundingRectangle` sweep); and not the camera *zoom* the calculus videos used (diving into nested squares, a ×10 zoom). It is a **`MovingCameraScene` climb** in S4-2: the camera follows little ω's ratio up past the top of the screen and back. Its single meaning: "grows without bound", too tall for any fixed frame. The combined outline's rule "No slide moves the camera" is lifted for this one slide.
- **The pause beat:** S2.5 (Exercise 3.1-4), exactly as written. The other two pause beats (Problem 3-2(e) and Exercise 3.2-5) fall in part 2.
- **The other exercises and problems in this half:** the proof exercises (3.1-1, 3.1-2, 3.1-5, 3.1-6) are not proved on screen; where their statement matters it is stated and shown with numbers (Theorem 3.1 in S2.3). Problems 3-4 and 3-5 each get a slide (S5.1, S5.2). Appendix E lists every one.
- **Sorting is referred to, never shown.** Insertion sort's Θ(n²) worst case, Θ(n) on sorted input and Ω(n) best case, and merge sort's Θ(n lg n) and recurrence, are named as facts about running times. S2.2's grid is the loop structure the source describes (pairs of indices), with no code and no sorting.
- **No crossover-as-constant-shrinks, no log axes.** Growth is compared by a curtain (S2.1), a filled frame (S4.1) and a flagpole the camera climbs (S4.2).
- **The road metaphor** gives the notation a physical reading: guard rails (Θ), a gantry no constant can raise high enough (not Θ), milestones (n₀), maps that coarsen (asymptotic equations), signposts (true or false). It is used where it helps, and plain diagrams carry the rest.
- **Open choices for the user:**
  - Whether S5 (true or false, other dialects) should stay here or go back to part 2 (it would then need its own set-up there).
  - Whether the S4-2 camera climb is the third showpiece wanted, or one from the original pool if that list still exists.
  - The title for part 2 (alternatives above).

---

## Appendix E: Coverage

This part's share of the chapter: the opening, §3.1, Exercises 3.1, Problems 3-4 and 3-5, and the chapter notes. Every point in that share, where it is communicated, and how. "Spoken" means the voice says it; "on screen" means it is shown. The rest of the chapter is covered by *A Rung for Every Function* (pointers at the end).

| Point | Page (PDF) | Slide(s) | How |
|---|---|---|---|
| Order of growth characterizes efficiency; merge sort Θ(n lg n) beats insertion sort Θ(n²) for large n | 64 | S0.2 | both |
| Constants and lower-order terms dominated for large inputs | 64 | S0.1 | both |
| Asymptotic efficiency; asymptotically more efficient is best for all but small inputs | 64 | S0.2 | both (the second half spoken as "once inputs are large enough") |
| Notations defined on ℕ; extending to reals or restricting is an "abuse", but don't misuse | 64–65 | — | dropped: a convention with no picture; the video uses n as a whole number throughout |
| Asymptotic notation applies to functions; an² + bn + c abstracted as Θ(n²) | 65 | S1.1 | both |
| Functions may describe space or things unrelated to algorithms | 65 | S1.1 | both |
| Which running time: worst case vs a blanket statement for all inputs | 65 | S1.1 | both |
| Θ definition; "sandwiched"; f(n) = Θ(g(n)) means membership | 65–66 | S1.2 | both |
| Figure 3.1(a), (b), (c) | 66 | S1.2 (a), S2.3 (b, c), S2.1 (b's idea with real functions) | on screen (*after the source's figure*) |
| Asymptotically tight bound | 66 | S1.2 | both |
| Asymptotically nonnegative / positive; Θ(g) empty otherwise | 66 | S1.2 | both (nonnegative); "asymptotically positive", Problem 3-4's standing assumption, is not said |
| ½n² − 3n = Θ(n²) with c₁ = 1/14, c₂ = ½, n₀ = 7 | 67 | S1.3, S6.1 | both |
| 6n³ ≠ Θ(n²) | 67 | S1.4 | both |
| Lower-order terms insignificant; coefficient only scales c₁, c₂ | 67 | S1.5 | both |
| Any quadratic: c₁ = a/4, c₂ = 7a/4, n₀ = 2·max(|b|/a, √(|c|/a)) | 67 | S1.5 | both |
| Polynomials are Θ(n^d) | 67 | S1.5 | both (part 2's S2.1 returns to it against nᵏ) |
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
| Some authors use the limit as the definition | 72 | — | dropped (S5.2 makes the general point about differing definitions) |
| ω-notation; f ∈ ω(g) iff g ∈ o(f); n²/2 = ω(n), ≠ ω(n²); lim = ∞ | 72 | S4.2 | both |
| Transitivity, reflexivity, symmetry, transpose symmetry | 72–73 | S4.3 | both |
| Analogy with ≤, ≥, =, <, >; asymptotically smaller/larger | 73 | S4.3, S6.1 | both (the two terms in the bullets only) |
| Trichotomy fails; n vs n^{1+sin n} | 73 | S4.4, S6.1 | both (A.2 item 1) |
| Exercise 3.1-1 (max(f, g) = Θ(f + g)) | 73 | — | dropped: a proof |
| Exercise 3.1-2 ((n + a)^b = Θ(n^b)) | 73 | — | dropped: a proof (S1.5's polynomial point covers whole-number b) |
| Exercise 3.1-3 ("at least O(n²)" is meaningless) | 74 | S3.2 | both |
| Exercise 3.1-4 (2^{n+1}, 2^{2n}) | 74 | S2.5 | pause beat |
| Exercise 3.1-5 (prove Theorem 3.1) | 74 | S2.3 | theorem stated, not proved |
| Exercise 3.1-6 (Θ iff worst O and best Ω) | 74 | S2.4 | shown in effect for insertion sort, not proved |
| Exercise 3.1-7 (o ∩ ω empty) | 74 | S4.2 | both |
| Exercise 3.1-8 (two-variable O) | 74 | — | dropped: an extension; A.2 item 2 |
| Problem 3-4 (eight conjectures) | 83 | S5.1 | five spoken, all eight on screen |
| Problem 3-5 (Ω∞, O′, Õ) | 83–84 | S5.2 | (a) spoken; (b) touched ("every pair compares"); (c) O′ defined, the Theorem 3.1 question dropped; (d) Õ defined, the analogues of Ω and Θ dropped |
| Chapter notes: history of O, o, Ω, Θ; references | 85 | — | dropped: citations and names |
| Chapter notes: authors define the notations differently | 85 | S5.2 | both |

**Covered by *A Rung for Every Function* (`../part2/OUTLINE.md`, its Appendix E has the rows):**

| Point | Page (PDF) | Where |
|---|---|---|
| §3.2: monotonicity, floors and ceilings, modular arithmetic | 74–75 | part 2, S1.1–S1.2 |
| §3.2: polynomials, exponentials, e | 76–77 | part 2, S2.1–S2.3 |
| §3.2: logarithms, polylogarithms | 77–78 | part 2, S3.1–S3.2 |
| §3.2: factorials, Stirling's approximation | 78–79 | part 2, S4.1–S4.2 |
| §3.2: functional iteration, lg\* | 79–80 | part 2, S5.1–S5.2 |
| §3.2: Fibonacci numbers, φ and φ̂ | 80–81 | part 2, S6.1–S6.2 |
| Exercises 3.2-1 to 3.2-8 | 81 | part 2 (pause beat Exercise 3.2-5 in S5.4) |
| Problems 3-1, 3-2, 3-3, 3-6 | 82–84 | part 2, S2.1, S3.3 (pause beat), S7.1–S7.2, S5.3 |
| Θ, O, Ω, o, ω as used there | 65–72 | part 2's cold open recaps them (S0.1–S0.2) |

---

## Appendix F: Device ledger

One line per slide: its main device, and its showpiece if any. The recurring elements (chrome, countdown ring, the n₀ milestone) are not counted as devices; callbacks are marked. Checked against the Ch. 1 video's ledger (`products/the-slower-computer-wins/OUTLINE.md`, Appendix F) and against part 2's: no device or showpiece is shared with either.

| Slide | Main device | Showpiece |
|---|---|---|
| S0-1 | one bar split among 2n², 3n and 1, re-proportioned until the leading term swallows it | — |
| S0-2 | a road to the horizon, with milestones and a road sign per notation and per promise | — |
| S1-1 | frosted glass over the formula, carrying the class | — |
| S1-2 | two guard rails along a road, f driving between them (first use) | — |
| S1-3 | the band between n²/14 and n²/2 filling from n₀ = 7 | `Axes.plot` + `get_area` |
| S1-4 | a height-limit gantry and trucks that keep getting taller | — |
| S1-5 | a machine that takes a, b, c and hands back c₁, c₂, n₀; a bead between two marks | — |
| S2-1 | a curtain "for all n ≥ n₀" that stops at 100 and springs back from 90 | `Axes` + moving curtain |
| S2-2 | an n × n grid of (i, j) cells; a canopy over every input | — |
| S2-3 | a ceiling panel and a floor panel sliding together into the guard rails (callback to S1-2) | — |
| S2-4 | a cloud of input dots between a straight floor and a curved ceiling | — |
| S2-5 | one bar for 2ⁿ, copied twice, then packed into a block of 2ⁿ copies (first use); countdown ring (recurring) | — |
| S3-1 | an envelope standing in for an unnamed function (first use) | — |
| S3-2 | street map, town map, county map under the chain; envelopes (callback to S3-1) | — |
| S4-1 | a frame for g filled by f's share: one drains, one stays full (first use) | — |
| S4-2 | a flag passing every mark on a pole, followed up by the camera; the drained frame (callback to S4-1) | `MovingCameraScene` climb (added in the split) |
| S4-3 | relation arrows that chain, loop and turn round (first use of the five relation pairs) | — |
| S4-4 | the exponent strip: dots at 1 + sin n that never settle (first use) | — |
| S5-1 | signposts turning green or red, with counterexample plates; the 2²ⁿ block (callback to S2-5) | — |
| S5-2 | a comb of infinitely many teeth picked from the exponent strip (callback to S4-4) | — |
| S6-1 | the band, the five relation pairs and the strip read again (callbacks to S1-3, S4-3, S4-4); the bar (callback to S0-1) | — |
