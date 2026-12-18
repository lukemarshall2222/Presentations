# The Slower Computer Wins *(working title)*
### What an algorithm is, which problems algorithms solve, and why a better method beats a faster machine

*An outline for one explainer video of Cormen, Leiserson, Rivest & Stein, Introduction to Algorithms, 3rd ed. (MIT Press, 2009; `material/Intro-to-Algs.pdf`), Chapter 1, "The Role of Algorithms in Computing": §1.1 Algorithms, §1.2 Algorithms as a technology, the exercises, Problem 1-1 and the chapter notes. Book pp. 5–14, PDF pp. 26–36 (PDF page = book page + 21); the Part I introduction (PDF pp. 24–25) was read for context. Bracketed tags such as [§1.1] name the source and are for the builder only. Every number on screen or in the voice is recomputed by `check/check.py` (60 checks, all passing; Appendix A).*

A rendered video (Manim Community Edition 0.22.1, 1920×1080, 30 fps) of 37 scenes, with a new ElevenLabs voiceover: Clyde, `eleven_multilingual_v2` for drafts and `eleven_v4` for the final.
- **It is standalone.** It assumes no other video and never mentions one. The screen and the voice never say "the book", "the chapter", "section", "figure", "exercise", "problem 1-1", "Part I", a chapter number, "next video" or "the authors". The source's many forward pointers ("Chapter 24", "Chapter 31", …) are dropped. Where they matter, a method is named by what it is ("dynamic programming", "linear programming"), never by where it is taught.
- **No people are named or drawn.** No authors, no portraits, and no citations from the chapter notes. The source's "world's craftiest programmer" and "average programmer" stay roles, not figures: a name plate on a cabinet, never a person.
- **Every number is exact** and recomputed by `check/check.py` (Appendix A). Numbers rounded for display carry ≈ or "about". Pictures that are not in the source, such as the city grid, the DNA strands, the parts library, the nail board and the delivery stops, carry a small *for example* or *illustration* label.
- **It corrects or dates three things in the source** (Appendix A.2): the gene count, "faster than any computer at the time of writing", and the unstated month and year lengths in the growth table.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after the audio, then a 0.3 s hold; no end holds).
- **Three pause beats,** S5.5, S7.5 and S8.1, each a `<gap 4>` in the voiceover with the 4-second countdown ring top-right, a tick each second and a chime when it empties. During the gap only the ring moves, and nothing else sits in the top-right corner while it is up.
- **One animation per slide.** Each scene is one slide, and its animation is written directly under it (*Animation, slide S4-3 · …*). Steps are keyed to the voiceover's cues (*s2*) and to quoted words (*on "factorial"*); the recording's word timestamps fix the times. The rules for those animations:
  - Each one shows the idea the narration is on at that moment. None is decoration.
  - At most one moving idea at a time, and it moves only while the narration is on it. Nothing moves while nothing is said.
  - **Plain diagram motion is the main language.** Where a slide uses a metaphor, it comes from **a parcel depot**: a sorting rack of pigeonholes, address labels, a route board, delivery vans, a loading dock, a time clock. The depot is never a conveyor belt.
  - **No device is used twice** in this video, except the five recurring elements below and the callbacks named as callbacks: the city grid (S4.1, recalled in S4.5), the pigeonhole rack (S1.3, recalled in S10.1), the race clock (S0.1, recalled in S7.3 and S10.1) and the delivery depot (S5.4, recalled in S5.5).
  - **Nothing repeats an earlier video's signature device** (`REMOTION_GUIDE.md` §11, and the calculus outlines' Appendix F): no conveyor, no glow on outliers, no line-to-curve morph, no staircase, no stamp, no protractor, no card gallery as the outro, no camera tipping edge-on, no grid crushed onto a line, no terms gliding through a matching transform. Verdicts are small ✓ and ✗ marks beside a number or a shape, never a slide's main idea.
- **Showpiece moves:** exactly five, each used once, for one meaning, on the slide where it means most. They were chosen against the showpieces of the nine Manim calculus videos, so that none does the same thing for the same meaning:
  - **`ZoomedScene`, a magnifying inset** (S3-1): three billion base pairs drawn as one thin bar across the screen, and a magnifier that slides along it showing the letters inside a sliver too small to see. Scale that only algorithms can handle. *(First use in any video.)*
  - **A `DiGraph` with an animated `change_layout`** (S4-3): a tangle of six parts and their "is used by" arrows rearranges itself into one row in which every arrow points right. An order exists, and it can be found without trying all 720. *(Earlier `Graph` showpieces were a tree of terms and a two-column layout; this is the first directed graph, and the first that means an ordering.)*
  - **The `ConvexHull` mobject** (S4-4): a loose rubber band, a circle round twelve nails, snaps tight onto their hull (`Transform` into `ConvexHull(*nails)`), and the eight nails where it turns light up. *(First use.)*
  - **A `ValueTracker` driving an `always_redraw` family** (S7-2): c₁ shrinks from 1/2 to 1/8 to 1/64, the curve c₁n² flattens, and the crossover with n lg n slides out, from 5 to 44 to 589, but never disappears. *(This pattern recurs across the series; here it means "always a crossover", a new meaning.)*
  - **`Axes` with a logarithmic axis (`LogBase`)** (S8-2): eight running times on one log-scaled axis of problem size, from 1 to 10³². Each row's reach in one second stretches to its reach in one century, and the polynomial rows leap while the exponential and factorial rows barely move. *(First use.)*

  Everything else is plain Manim motion: `Create`, `Write`, `FadeIn`/`FadeOut`, `.animate`, `GrowArrow`, `GrowFromEdge`, `GrowFromCenter`, `Rotate`, `MoveAlongPath`, `ReplacementTransform`, `TransformFromCopy`, `LaggedStart`, `Indicate`, `Circumscribe`, `Wiggle`, and the rate functions. Rules for the rest of the video:
  - No other slide drives a figure from a tracker. The candidate meter counts by `ReplacementTransform` of its digits, and the countdown ring's own tracker is part of the kit.
  - No other slide uses a graph mobject; the road and network pictures are plain `Line`s and `Dot`s.
  - No other slide uses a log axis or the zoom inset.
  - No slide moves the camera, and there is no `ThreeDScene` in this video.
- **Labels:** anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A lists them.
- **Maths on screen:** `MathTex`, with real subscripts (`c_1`, `a_n`, `a'_1`), `\lg n` with a one-time caption *lg = log base 2*, `\le` not a typed ≤ in maths, `n!`, `2^n`, `10^7`. Fractions are `\tfrac{1}{2}` or 1/2, never ½. Use ⇒ (`\Rightarrow`) where an arrow is needed, never ⟹.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | About **19½ min**: 37 scenes in 11 sections, three 4 s pauses. 15,426 characters of voiceover at 13.5 per second is 19:03, plus 12 s of pauses and ~0.6 s per scene, **≈ 19:36**. |
| **Assumed audience** | Someone who can program a little, or is about to learn, and has heard of sorting. It needs no algorithms, no logarithms beyond "how many times you halve", and no proofs. |
| **Thesis** | An algorithm is a precise procedure that turns an input into an output. It is correct only if it halts with the right output on every instance of its problem. The interesting problems have huge numbers of candidate solutions and few right ones; some have no efficient solution anyone knows, and some aren't searches at all. Because computers are fast but not infinitely fast, how an algorithm's running time grows with the input matters more than raw hardware. A slow machine running n lg n beats a machine a thousand times faster running n². So algorithms are a technology, like hardware, and they lie under every other technology a computer uses. |
| **One-line answer** | Speed comes from the method as much as from the machine: 2n² on the fast computer takes 20,000 s, and 50 n lg n on the slow one takes ≈ 1163 s. |

**Terminology (each gets a plain-English caption the first time it is said):**
- **Algorithm**, **input**, **output**, **computational problem**, **instance**, **sorting**, **permutation**, **nondecreasing**.
- **Correct**, **halts**, **solves**; **error rate**.
- **Graph**, **vertex**, **shortest path**; **subsequence**, **longest common subsequence**, **dynamic programming**; **topological sorting**, **factorial**; **convex hull**, **convex polygon**; **linear programming**; **public-key cryptography**, **digital signature**.
- **Discrete Fourier transform**, **time domain**, **frequency domain**, **fast Fourier transform (FFT)**.
- **Data structure**.
- **Efficient**, **NP-complete**, **travelling salesman problem**, **approximation algorithm**.
- **Clock speed**, **power density**, **core**, **multicore**, **parallel computer**, **multithreaded algorithm**.
- **Running time**, **constant factor**, **lg n** (log base 2), **crossover point**, **insertion sort**, **merge sort**.

### Notation on screen
- **Sequences in angle brackets:** `\langle a_1, a_2, \dots, a_n \rangle`. The output is `\langle a'_1, a'_2, \dots, a'_n \rangle` with `a'_1 \le a'_2 \le \dots \le a'_n`.
- **Running times:** `c_1 n^2`, `c_2\, n \lg n`, `c_1 \cdot n \cdot n` against `c_2 \cdot n \cdot \lg n`; `2n^2` and `50\, n \lg n` instructions.
- **The race arithmetic, as in the source:** `\frac{2\cdot(10^7)^2 \text{ instructions}}{10^{10} \text{ instructions/second}} = 20{,}000 \text{ seconds}` and `\frac{50\cdot 10^7 \lg 10^7 \text{ instructions}}{10^7 \text{ instructions/second}} \approx 1163 \text{ seconds}`.
- **Never more than ~3 lines of formal definition** on screen at once. Lists build one item at a time.
- **Big numbers** are set in JetBrains Mono with thin-space or comma grouping (`1,262,816`, `3,000,000,000`), and powers of ten in `MathTex` (`10^{10}`).

### Visual language
- **Ground and type,** as in the calculus kit: near-black ground `#16181d`, warm ink `#ebe7e0`, dim ink `#8b919c`, hairline `#343a46`, grid lines `#262b34`. Prose in **Figtree**; numbers, readouts and the meter in **JetBrains Mono**; maths in **`MathTex`** (TinyTeX). Noto Sans covers any symbol Figtree lacks (⟨ ⟩, ≤, ≈, ⇒ in captions).
- **Colour code:**
  - **blue `#6aa9ff`:** inputs: the input sequence, the signal samples, the nails, the start of a route;
  - **amber `#ffbf5e`:** outputs: the sorted sequence, answers, the hull, the chosen route, the frequency bars; and the countdown ring;
  - **lilac `#b39dff`:** algorithms and procedures: method cards, step labels, the state ledger's arrows;
  - **teal `#5fd3e0`:** measurement: time, counts of candidates (the meter), distances, crossover markers;
  - **red `#ff6b6b`:** failure and blow-up: a wrong answer, a run that never halts, heat, exponential growth;
  - **green `#5fd99a`:** a checked answer and the winning route;
  - **paper `#c9ced6`** for plain numbers and **slate `#9aa3b5`** for frames, racks, cabinets and unlit things.
- **Motion:** one new idea per beat; formulas change in place, never cut; every definition is followed at once by a worked instance with real numbers or a real picture.

### Recurring elements (not counted as devices)
1. **The chrome:** a section pill top-left and a segmented progress bar along the bottom, one segment per scene grouped by section, the current one lit (the calculus kit's `chrome`).
2. **The countdown ring:** amber, 4 s, top-right, a tick per second and a chime when it empties. S5.5, S7.5 and S8.1 only.
3. **The two cabinets, A and B:** two slate machine cabinets on a loading dock. A is tall, with three amber status lamps and a plate *A · 10¹⁰ instructions/s*. B is squat, with one lamp and a plate *B · 10⁷ instructions/s*. Each has a lilac method card slotted in its front: *insertion sort* in A, *merge sort* in B (from S0.2). They appear in S0.1, S0.2, S7.3, S7.4 and S10.1.
4. **The instance strip:** six cells holding `31 41 59 26 41 58`, blue, in JetBrains Mono. The two 41s carry tiny tags *a* and *b*, so a tie stays visible. Sorted, the cells turn amber: `26 31 41 41 58 59`. It debuts in S1.3 and appears small in S1.1, S1.4, S2.1 and S10.1.
5. **The candidate meter:** a teal mechanical counter bottom-right, its digits rolling (`ReplacementTransform` per digit, odometer-style), with a caption naming what it counts: routes, subsequences, orders, subsets, loops. S4.1–S4.4, S4.5 (all four readings at once) and S5.4.

### Running examples (all from the source unless labelled; every figure in Appendix A)
- **The sorting instance:** `⟨31, 41, 59, 26, 41, 58⟩ → ⟨26, 31, 41, 41, 58, 59⟩`.
- **The race:** 10⁷ numbers (≈ 80 MB as eight-byte integers). A: 10¹⁰ instructions/s, insertion sort in 2n² instructions, **20,000 s ≈ 5.56 h** ("more than 5.5 hours"). B: 10⁷ instructions/s, merge sort in 50 n lg n instructions, **≈ 1162.7 s ≈ 19.4 min** ("less than 20 minutes"). B is **≈ 17.2×** faster. With 10⁸ numbers: A **2,000,000 s ≈ 23.1 days**, B **≈ 13,288 s ≈ 3.69 h**, ratio **≈ 151**.
- **lg n:** lg 1000 ≈ 9.97 ≈ 10; lg 10⁶ ≈ 19.93 ≈ 20; lg 10⁷ ≈ 23.25.
- **The crossover (c₂ = 1, illustration):** c₁ = 1/2 → n = 5; c₁ = 1/8 → n = 44; c₁ = 1/64 → n = 589.
- **City grid (illustration):** corner-to-corner routes that never revisit an intersection: 3×3 grid 12, 4×4 184, 5×5 8,512, 6×6 **1,262,816**.
- **Subsequence:** `⟨B, C, E, G⟩` of `⟨A, B, C, D, E, F, G⟩`. DNA strands (illustration) `ACCGGTC` and `GTCGTTC`: 2⁷ = 128 subsequences each, 16,384 pairs; longest common subsequence length **4** (`GGTC`, also `CGTC`).
- **Parts library (illustration):** bracket, bolt, wheel, axle, frame, cart; cart uses frame, axle, wheel; frame uses bracket and bolt; axle and wheel use bolt. 6! = **720** orders, **18** valid. 20 parts: 20! ≈ **2.4 × 10¹⁸** orders.
- **Nail board (illustration):** 12 nails, 2¹² = **4,096** subsets; the hull has **8** corners.
- **Delivery depot (illustration):** depot at the origin, 7 stops; 7! = 5,040 orders. Best loop **≈ 28.6** km; a quick nearest-stop-first loop **≈ 32.6** km, about **14 %** longer.
- **Toy public key (illustration):** 61 × 53 = 3233.
- **Pause 2:** 8n² < 64 n lg n exactly for **2 ≤ n ≤ 43** (8 lg 43 ≈ 43.4 > 43; 8 lg 44 ≈ 43.7 < 44).
- **Pause 3:** 100n² < 2ⁿ first at **n = 15** (n = 14: 19,600 vs 16,384; n = 15: 22,500 vs 32,768), and for every n after.
- **Growth chart (f(n) microseconds; century = 100 × 365 days, ≈ 3.15 × 10⁹ s):** largest n in one second → one century. lg n: 2^1,000,000 (a number with **301,030** digits) → 2^(3.15×10¹⁵); √n: 10¹² → ≈ 9.9 × 10³⁰; n: 10⁶ → ≈ 3.15 × 10¹⁵; n lg n: **62,746** → ≈ 6.9 × 10¹³; n²: **1,000** → **56,156,922**; n³: **100** → **146,645**; 2ⁿ: **19** → **51**; n!: **9** → **17**.

### Pause beats (4 s countdown ring each)
1. **S5.5, Alike and different.** How are the shortest-path problem and the travelling salesman problem alike, and how are they different? *(Alike: both seek the least total distance through a road network, with huge numbers of candidate routes. Different: a shortest path goes from one point to another; the salesman must visit every stop and return. Shortest paths have efficient algorithms; the salesman problem is NP-complete.)* [Exercise 1.1-4]
2. **S7.5, When does insertion sort win?** 8n² against 64 n lg n on one machine. *(Divide by 8n: insertion sort wins while n < 8 lg n, that is, for 2 ≤ n ≤ 43.)* [Exercise 1.2-2]
3. **S8.1, The smallest n.** 100n² against 2ⁿ: the smallest n for which 100n² is faster. *(n = 15.)* [Exercise 1.2-3]

### YouTube chapters (from the sections)
0:00 Cold open · What an algorithm is · Correct · Where algorithms work · Many candidates, few answers · Structures, technique and hard problems · Infinitely fast? · n against log n · How far a century goes · A technology · Outro. (`meta.py` fills in the times from the render.)

---

## S0. Cold open (~0.8 min)

**S0.1: The race** [§1.2]
- Two computers each sort ten million numbers.
- A is 1000 times faster and runs code from the craftiest programmer. B is slow, and runs an average programmer's code through a poor compiler.
- B finishes in under 20 minutes; A takes more than five and a half hours.

*Voiceover (F01):*
> Two computers each have to sort the same ten million numbers. {s1} Computer A is a thousand times faster, and the world's craftiest programmer wrote its code. {s2} Computer B is slow, and its code came from an average programmer, through a poor compiler. {s3} B finishes in under twenty minutes. A takes more than five and a half hours.

*Animation, slide S0-1 · The race clock*
- On "computers" the two cabinets (recurring element 3) set on a loading dock, A on the left, B on the right, their plates blank. On "ten million" a blue pallet of number cells, `10^7` stencilled on it, splits into two identical pallets that slide into each cabinet's hatch.
- s1: on "thousand" A's plate fills, *A · 10¹⁰ instructions/s*, and its three amber lamps light; on "craftiest" a lilac card slides into its slot, *hand-tuned machine code*.
- s2: on "slow," B's plate fills, *B · 10⁷ instructions/s*, one lamp; on "average" its card slides in, *high-level language*, and on "poor compiler" a small slate gear with a chipped tooth sets beside the card.
- **The device: the race clock** (recalled in S7.3 and S10.1). s3: between the cabinets a large time clock, a 6-hour dial marked in hours, with two hands starting at 12, a teal one for B and a slate one for A. On "B finishes" B's hand sweeps to 19.4 min (a thin teal wedge) and stops; B's lamp turns green with a small ✓ and the readout *19.4 min*. On "A takes" A's hand keeps going, all the way round past 5 h to 5 h 33 min, its wedge filling the dial in slate; on "half hours." it stops, and the readout *5.56 h*.

**S0.2: It wasn't the hardware**
- The difference was the method: A used insertion sort, B merge sort.
- That method is an algorithm.
- Three questions: what is an algorithm; what problems do algorithms solve; why does the choice matter as much as hardware?

*Voiceover (F02):*
> The difference wasn't the hardware. It was the method. {s1} A used one way of sorting, and B used a cleverer one. {s2} A method like that is an algorithm. {s3} So: what exactly is an algorithm? What kinds of problems do algorithms solve? And why can choosing one matter as much as choosing fast hardware?

*Animation, slide S0-2 · Under the plate*
- The dock from S0.1 sits as it ended. On "hardware." the two hardware plates dim to slate. On "method." both cabinets' front panels swing open (`Rotate` about their hinge edge), showing each method card's back.
- **The device: the method cards turned face out.** s1: on "one way" A's card flips (`Rotate` about its vertical axis, 180°) to read *insertion sort*; on "cleverer" B's card flips to *merge sort*. Both are lilac.
- s2: on "algorithm." the two cards lift out of the cabinets and meet at centre, and a lilac bracket over them reads *algorithm*. The cabinets fade to the sides.
- s3: three address labels drop onto a slate shelf, one per question: on "exactly" *What is an algorithm?*; on "problems" *Which problems do algorithms solve?*; on "matter" *Why does the choice matter?* Each label's string ties to the shelf as it lands.

---

## S1. What an algorithm is (~1.7 min) *[§1.1]*

**S1.1: Input, steps, output**
- An algorithm is any well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output.
- It is a sequence of computational steps that transform the input into the output.

*Voiceover (F03):*
> Informally, an algorithm is any well-defined computational procedure that takes some value, or set of values, as input, {s1} and produces some value, or set of values, as output. {s2} In other words, it's a sequence of computational steps that transform the input into the output.

*Animation, slide S1-1 · The state ledger*
- On "procedure" a lilac caption writes the definition's first half: *a well-defined computational procedure*. On "input," a small instance strip (recurring element 4) sets at the top-left of a ruled ledger page, its cells blue, labelled *input*.
- s1: on "output." an empty row of six cells, outlined amber, sets at the foot of the page, labelled *output*.
- **The device: the state ledger, where each step writes the next line.** s2: on "sequence" the page's ruled lines light one by one. On "steps" the procedure runs (*illustration: three steps of a simple sort*): each step is a lilac arrow down the left margin, labelled *step 1*, *step 2*, *step 3*, and under it the state is rewritten as a new line, with the changed cells flashing (step 1 moves 26 to the front; steps 2 and 3 each swap a neighbouring pair). On "transform" the last line copies down into the output row (`TransformFromCopy`) and turns amber: `26 31 41 41 58 59`. A bracket down the margin reads *the algorithm*.

**S1.2: A problem and an algorithm**
- An algorithm is a tool for solving a well-specified computational problem.
- The problem statement specifies, in general terms, the desired input/output relationship.
- The algorithm describes a specific procedure for achieving it. (One problem, many algorithms.)

*Voiceover (F04):*
> You can also see an algorithm as a tool for solving a well-specified computational problem. {s1} The problem statement says, in general terms, what output should go with each input. {s2} The algorithm is one specific procedure for getting there. {s3} And a single problem can have many different algorithms.

*Animation, slide S1-2 · A keyhole and its keys*
- On "problem." a slate plate sets at centre with a keyhole cut in it, labelled *problem*.
- s1: on "statement" the keyhole's outline is captioned *what output goes with each input*, and on "each input" a blue input card and an amber output card hang at its two sides, joined by a dotted line through the hole.
- **The device: a keyhole cut to the problem, and keys that open it.** s2: on "procedure" a lilac key slides into the hole; its bit is a row of small step blocks. On "there." it turns, the dotted line becomes solid, and the plate swings open a crack.
- s3: on "many" two more keys slide in beside the first (`LaggedStart`), with different bits (different blocks, different lengths), and each turns the same lock. Small tags under them: *one problem*, *many algorithms*.

**S1.3: Sorting, stated exactly**
- Input: a sequence of n numbers ⟨a₁, …, aₙ⟩. Output: a permutation ⟨a′₁, …, a′ₙ⟩ with a′₁ ≤ a′₂ ≤ … ≤ a′ₙ.
- ⟨31, 41, 59, 26, 41, 58⟩ → ⟨26, 31, 41, 41, 58, 59⟩.
- One particular input like this is an instance of the problem.

*Voiceover (F05):*
> Here's the classic example: sorting. {s1} The input is a sequence of n numbers, a one through a n. {s2} The output is a reordering of them, a permutation, in which each number is no bigger than the next. {s3} Give a sorting algorithm thirty-one, forty-one, fifty-nine, twenty-six, forty-one, fifty-eight, and it returns twenty-six, thirty-one, forty-one, forty-one, fifty-eight, fifty-nine. {s4} One particular input like that is called an instance of the problem.

*Animation, slide S1-3 · The pigeonhole rack*
- On "sorting." the word writes as the slide's title card, top-left.
- s1: on "sequence" `\textbf{Input: } \langle a_1, a_2, \dots, a_n \rangle` writes in blue, its cells drawn as a row of blank parcels.
- s2: on "reordering" `\textbf{Output: } \langle a'_1, a'_2, \dots, a'_n \rangle` writes in amber, the parcels re-laid in a new order; on "permutation," a lilac tag *permutation*; on "no bigger" the condition `a'_1 \le a'_2 \le \dots \le a'_n` writes underneath, each ≤ lighting in turn.
- **The device: a depot's pigeonhole rack** (recalled in S10.1). s3: the definitions move to the top. The instance strip (recurring element 4, its debut) sets at the left as the numbers are said, one cell per number: on "thirty-one," … "fifty-eight," (`LaggedStart`, keyed to the spoken numbers). A slate rack of six pigeonholes sets at the right, labelled *1st … 6th*. On "returns" each parcel flies into its pigeonhole along an arc (`path_arc`), turning amber as it lands; the two 41s land side by side with their *a*, *b* tags. As the sorted numbers are said, each pigeonhole's number lights in turn.
- s4: on "instance" a brown shipping label ties onto the input strip, reading *instance*, and a dim caption under it: *one particular input*.

**S1.4: Which sort is best?**
- Sorting is fundamental: many programs use it as an intermediate step, so there are many good sorting algorithms.
- The best one for a job depends on the number of items; how sorted they already are; restrictions on the values; the computer's architecture; the storage (main memory, disks, even tapes).

*Voiceover (F06):*
> Sorting is fundamental, because so many programs use it as an intermediate step, so there are plenty of good sorting algorithms to choose from. {s1} Which one is best depends on the job: how many items there are, {s2} how sorted they already are, {s3} what values they can take, {s4} the computer's architecture, {s5} and where the data lives: main memory, disks, or even tapes.

*Animation, slide S1-4 · The selector desk*
- On "intermediate" three small slate program boxes set at the left, each with a sort block in its middle (*sort*, lilac), joined in a chain. On "plenty" a shelf of six lilac method cards sets at the top, face down, captioned *many sorting algorithms*.
- **The device: a selector desk of five sliders, with the lit card changing as the job changes** (*illustration*: which card lights is schematic, not a claim about a named algorithm). s1: on "best" a slate desk sets below the shelf with five slider tracks; on "how many" the first slider (*number of items*) rises, and one card on the shelf lights.
- s2: on "sorted" the second slider (*already sorted?*) moves, and the light hops to another card. s3: on "values" the third (*value range*). s4: on "architecture," the fourth (*architecture*). s5: on "lives:" the fifth (*storage*) clicks through three detents as the voice names them: on "memory," on "disks," on "tapes." The light hops each time. A small instance strip sits at the desk's corner throughout.

---

## S2. Correct (~0.8 min) *[§1.1]*

**S2.1: Correct on every instance**
- Correct: for every input instance, it halts with the correct output. A correct algorithm solves the problem.
- An incorrect one might not halt on some input, or might halt with a wrong answer.
- Incorrect algorithms can be useful if their error rate can be controlled, as in some methods for finding large primes. Ordinarily, we want correct ones.

*Voiceover (F07):*
> An algorithm is correct if, for every input instance, it halts with the correct output. Then we say it solves the problem. {s1} An incorrect algorithm might never halt on some inputs, {s2} or it might halt with a wrong answer. {s3} Surprisingly, an incorrect algorithm can still be useful, if we can control how often it's wrong. Some methods for finding large prime numbers work that way. {s4} Ordinarily, though, we want algorithms that are correct.

*Animation, slide S2-1 · Every instance through the gate*
- **The device: a gate that every instance must pass.** On "correct" a lilac gate (the algorithm) stands at centre with a slot on each side. On "every" a queue of instance strips forms at its left, some long, some short, some already sorted (`LaggedStart`), and on "halts" they pass through one after another and come out amber, each earning a small ✓. On "solves" a green bracket over the outflow: *solves the problem*.
- s1: on "never halt" one strip enters and doesn't come out: a lilac spinner over the gate turns and keeps turning, with a red *still running…* tag. On "inputs," the spinner dims (it is still turning) and the queue resumes.
- s2: on "wrong answer." one strip comes out as `26 41 31 …`, out of order; the misplaced cells flash red and a small ✗ sets beside it.
- s3: on "control" a teal dial on the gate's side reads *wrong at most 1 time in 2^{50}* (*illustration*), and its needle eases down to it. On "prime numbers" a small amber number card, `…7919`, passes through with a ✓ and the tag *probably prime*.
- s4: on "correct." the dial and the stray strips fade, and the gate passes three more strips cleanly.

**S2.2: Any language, if precise**
- An algorithm can be specified in English, as a computer program, or even as a hardware design.
- The only requirement is a precise description of the procedure.

*Voiceover (F08):*
> You can write an algorithm down in plain English, as a computer program, or even as a hardware design. {s1} The only requirement is that the description is precise: it has to say exactly which procedure to follow.

*Animation, slide S2-2 · Three scripts, one trace*
- **The device: one procedure in three scripts, each leaving the same trace.** On "English," a Figtree card *repeatedly swap any two neighbours that are out of order* sets at the left. On "program," a code card (JetBrains Mono, three lines of a swap loop, *illustration*) sets in the middle. On "hardware" a slate circuit sketch (a row of compare-and-swap boxes wired in a ladder) sets at the right. Under each, a small instance strip.
- s1: on "precise:" the three strips run their procedures at once, and each leaves the same sequence of swaps, drawn as a lilac trace line under it. The three traces slide together and overlap exactly. On "exactly" a fourth card appears above, *sort them somehow*; its strip shudders (`Wiggle`) and leaves no trace, and a red *not precise* tag sets beside it.

---

## S3. Where algorithms work (~1.8 min) *[§1.1]*

**S3.1: Three billion letters**
- The Human Genome Project: determine the sequence of the ~3 billion chemical base pairs in human DNA, store it in databases, build tools to analyse it. Each step needs sophisticated algorithms.
- The savings: time, for people and machines, and money, since more information comes from the same lab work.

*Voiceover (F09):*
> Sorting is far from the only problem algorithms solve. Take the human genome: about three billion chemical base pairs. {s1} Working out that sequence, storing it in databases, and building tools to analyse it all take sophisticated algorithms. {s2} The savings are in time, for people and for machines, and in money, because more information comes out of the same laboratory work.

*Animation, slide S3-1 · A magnifier on three billion letters*
- On "genome:" a thin bar sets across the full width of the screen, coloured by a fine four-colour noise (A, C, G, T as four tints, *illustration*). On "three billion" it is captioned `\approx 3{,}000{,}000{,}000` *base pairs*.
- **Showpiece, `ZoomedScene`: the magnifier.** On "base pairs." a small frame appears on the bar, and the zoomed camera's display opens above it, showing that sliver magnified until single letters can be read: `…GATTCACGTAACCTG…`. The frame slides a short way along the bar (`.animate.shift`) and the letters in the display stream past. A caption under the display: *this window: 15 letters · the whole strand: 3 billion*.
- s1: the display closes. On "sequence," a blue *read* tag pins to the bar's left end; on "databases," a slate stack of storage drawers sets below, and a copy of the bar folds into it; on "analyse" a lilac magnifier glyph and the word *analyse*. On "sophisticated algorithms." the three tags are joined by a lilac bracket, *algorithms*.
- s2: on "time," a teal clock dial with a wedge that shrinks; on "money," an amber coin stack that grows; on "information" the bar brightens.

**S3.2: The internet**
- The internet lets people everywhere quickly access and retrieve large amounts of information.
- Algorithms find good routes for data to travel, and search engines quickly find the pages where particular information lives.

*Voiceover (F10):*
> The internet lets people all over the world find and retrieve huge amounts of information quickly. {s1} Behind it, algorithms find good routes for the data to travel, {s2} and search engines use them to find, fast, the pages where a particular piece of information lives.

*Animation, slide S3-2 · Routes and a card catalogue*
- On "world" a ring of eight slate nodes sets (a schematic network, *illustration*), with a blue client node at the left and a server at the right. On "information" a few faint data lines join them.
- s1: on "routes" three possible routes from client to server light in turn, in teal, each with its total delay; on "travel," the shortest turns green and a small blue packet rides along it (`MoveAlongPath`).
- **The device: the card catalogue jump.** s2: the network shrinks left. On "search" a slate cabinet of 26 index drawers sets at the right, labelled A–Z. A query card, *convex*, drops in. On "fast," it jumps straight to drawer C (no scan); the drawer slides out, and a card with three page numbers pops up. On "lives." the three pages fan out beside it in amber.

**S3.3: Commerce and secrets**
- Electronic commerce depends on the privacy of personal information: credit card numbers, passwords, bank statements.
- Its core technologies, public-key cryptography and digital signatures, are based on numerical algorithms and number theory.

*Voiceover (F11):*
> Electronic commerce lets people buy and sell goods and services online, and it depends on keeping personal information private: credit card numbers, passwords, bank statements. {s1} Its core technologies, public-key cryptography and digital signatures, are built on numerical algorithms and on number theory.

*Animation, slide S3-3 · Open padlocks, one key*
- On "online," two slate figures-free terminals set at the left and right, a line between them. On "private:" three blue cards slide along the line, *card number*, *password*, *statement*; on "statements." a dashed eavesdropper's tap on the line reads them, and they flash red.
- **The device: open padlocks handed out; only one key opens them.** s1: on "public-key" the right terminal hands out a stack of open amber padlocks to anyone on the line; the left terminal snaps one shut round its card, and the eavesdropper's tap now reads only a locked box. On "signatures," the right terminal's reply gets a lilac seal ring drawn round its corner and a ✓ (a ring, not a stamp). On "number theory." the padlock opens out into the numbers behind it (*illustration*, a toy public key): `61 \times 53 = 3233`, with *easy to multiply, hard to undo* under it.

**S3.4: Scarce resources**
- Allocating scarce resources in the most beneficial way: where an oil company drills to maximize expected profit; where a political candidate buys advertising to maximize the chance of winning; how an airline assigns crews to flights most cheaply, covering every flight and meeting the regulations; where an internet service provider adds resources.
- All of these can be solved with linear programming.

*Voiceover (F12):*
> Businesses often need to spend scarce resources in the best possible way. {s1} An oil company choosing where to drill to maximize its expected profit. {s2} A political campaign choosing where to buy advertising to maximize its chance of winning. {s3} An airline assigning crews to flights as cheaply as possible, with every flight covered and every crew rule met. {s4} An internet provider choosing where to add capacity. {s5} All of these can be solved with a technique called linear programming.

*Animation, slide S3-4 · The best corner*
- On "scarce" four small vignettes pin to the corners of the screen as they are named, each a slate icon with a one-word tag: s1 on "drill" an oil derrick (*profit*); s2 on "advertising" a billboard (*votes*); s3 on "crews" a plane with three crew badges (*cost*), and on "rule" a small rule card clips to it; s4 on "capacity." a server rack (*service*).
- **The device: a feasible region and an objective line sliding to its best corner** (*illustration*). s5: on "linear" the four vignettes shrink to the edges, and at the centre a set of constraint lines draws one by one, the region they leave shading blue; on "programming." an amber objective line sets across the region and slides (`.animate.shift`) in its improving direction until it just touches one corner, which lights green with a ✓ and the caption *the best allocation*.

---

## S4. Many candidates, few answers (~3.4 min) *[§1.1]*

**S4.1: The shortest route**
- A road map with the distance between each pair of adjacent intersections; find the shortest route from one intersection to another.
- The number of possible routes can be huge, even without routes that cross themselves.
- Model the map as a graph, and find the shortest path from one vertex to another: efficiently solvable.

*Voiceover (F13):*
> Some problems are easy to state and hopeless to solve by trying everything. You're given a road map, with the distance between each pair of neighbouring intersections, {s1} and you want the shortest route from one intersection to another. {s2} Even if no route is allowed to cross itself, the number of possible routes can be enormous. {s3} So we model the map as a graph, and look for the shortest path from one vertex to another. And that can be done efficiently.

*Animation, slide S4-1 · The city grid*
- **The device: the city grid** (recalled in S4.5). On "road map," a 6 × 6 grid of streets draws (*illustration*), its intersections as small slate dots; on "distance" each block gets a small teal distance (1 to 4 km, *illustration*).
- s1: on "shortest route" the top-left intersection turns blue (*start*) and the bottom-right amber (*finish*).
- s2: on "cross itself," one teal route draws through the grid, winding but never revisiting a dot; on "routes" it is replaced by another, and another (three routes, each drawn and erased in turn). The candidate meter (recurring element 5, its debut) sets bottom-right, captioned *routes*. On "enormous." its digits roll up to `1,262,816`. A small dim note beside it: *6 × 6 grid; 5 × 5: 8,512; 4 × 4: 184*.
- s3: on "graph," the streets thin into edges and the dots grow into vertices, keeping their distances: the map becomes a graph. On "vertex" the start and finish are relabelled *s* and *t*. On "efficiently." the shortest path draws in green, edge by edge, and its total appears beside *t* (the sum of its edge lengths, computed by the builder for the chosen distances).

**S4.2: Longest common subsequence**
- Two sequences X = ⟨x₁, …, xₘ⟩ and Y = ⟨y₁, …, yₙ⟩. A subsequence is the sequence with some (or all, or none) elements removed: ⟨B, C, E, G⟩ of ⟨A, …, G⟩.
- A longest common subsequence measures similarity, for instance of two DNA strands.
- X and Y have 2ᵐ and 2ⁿ subsequences: matching them all takes far too long unless m and n are small. Dynamic programming solves it much more efficiently.

*Voiceover (F14):*
> Next: two sequences of symbols, X and Y. {s1} A subsequence of X is X with some of its elements removed, or all of them, or none. B, C, E, G is a subsequence of A through G. {s2} We want a longest common subsequence: the longest one that appears in both. Its length measures how similar the two are: two strands of DNA, say. {s3} But a sequence of m symbols has two to the m subsequences, so matching them all up is hopeless unless the sequences are tiny. {s4} A general technique called dynamic programming does it far more efficiently.

*Animation, slide S4-2 · Punch out, then tie*
- On "symbols," two rows of letter tiles set: X above, Y below, blank for now, with `X = \langle x_1, \dots, x_m \rangle` and `Y = \langle y_1, \dots, y_n \rangle` at their left.
- **The device: letters punched out of a strip, and threads tied between matching letters.** s1: on "removed," a strip `A B C D E F G` sets at centre; on "B, C, E, G" the tiles A, D and F punch out (drop and fade) and the survivors close up: `B C E G`, tagged *subsequence*.
- s2: on "both." X and Y fill (*for example*): `A C C G G T C` and `G T C G T T C`. On "longest" teal threads tie G–G, G–G, T–T and C–C across the two rows, in order and never crossing; the four tied tiles lift out into a row, `G G T C`. On "similar" a teal readout: *length 4*. On "DNA," a small double-helix glyph beside the rows.
- s3: on "two to the m" the candidate meter (recurring element 5) rolls to `128` (*subsequences of X*), then on "matching" to `16,384` (*pairs to compare*), with a dim note *m = n = 7*. On "hopeless" a second dim line under it: *m = n = 30: over 10^{18} pairs* (2³⁰ × 2³⁰ > 10¹⁸).
- s4: on "dynamic programming" a small 8 × 8 slate grid sets beside the strands, and its cells fill row by row (`LaggedStart`, fast), ending at a lit corner cell, `4`. A caption: *fill a table instead of trying every pair*.

**S4.3: Parts before the parts that use them**
- A mechanical design from a library of parts, where parts may include other parts: list the parts so each appears before any part that uses it.
- n parts have n! possible orders; the factorial grows faster than even an exponential, so we can't generate and check every order.
- This is topological sorting, and it has an efficient solution.

*Voiceover (F15):*
> A mechanical design is built from a library of parts, and a part can include other parts. {s1} We need to list the parts so that each one comes before anything that uses it. {s2} With n parts, there are n factorial possible orders, and the factorial grows faster than even an exponential. So we can't just generate every order and check it. {s3} This is called topological sorting, and it, too, can be solved efficiently.

*Animation, slide S4-3 · The tangle combs out*
- On "library" six slate part tiles set in a loose tangle (*illustration*): *bracket*, *bolt*, *wheel*, *axle*, *frame*, *cart*. On "other parts." lilac arrows draw from each part to the part that uses it: bolt → axle, bolt → wheel, bolt → frame, bracket → frame, frame → cart, axle → cart, wheel → cart. The arrows cross every which way.
- s1: on "before" a slate row of six empty slots sets along the bottom, captioned *each part before anything that uses it*.
- s2: on "factorial" the candidate meter rolls to `720` (*orders*); on "check" it shows a second line, `18 valid`. On "exponential." a small chart sets top-right: `2^n` and `n!` as two rising columns of dots for n = 1 … 8, the `n!` column overtaking at n = 4 and racing off the top. A dim note: *20 parts: 20! \approx 2.4 \times 10^{18} orders*.
- **Showpiece, `DiGraph` with an animated `change_layout`.** s3: on "topological" the tangle is a `DiGraph`; it re-lays itself (`change_layout` to fixed positions in one row, in a valid order: bracket, bolt, wheel, axle, frame, cart), and its arrows straighten. On "efficiently." every arrow now points right, and each lights green in turn as it is checked. The meter dims.

**S4.4: A rubber band round the nails**
- The convex hull of n points: the smallest convex polygon containing them.
- Picture the points as nails in a board and stretch a rubber band round them all: it shows the hull, and the nails where it turns are the hull's vertices.
- Any of the 2ⁿ subsets could be the vertices, and their order matters too: many choices. There are good methods to find it.

*Voiceover (F16):*
> One more: n points in the plane. {s1} Their convex hull is the smallest convex polygon that contains them all. Picture each point as a nail sticking out of a board, {s2} then stretch a rubber band around all of them and let it go. {s3} Each nail where the band makes a turn is a corner of the hull. {s4} Any of the two to the n subsets of the points might be the corners, and we need them in the right order, too. There are good methods that find it quickly.

*Animation, slide S4-4 · The band snaps tight*
- On "points" twelve blue dots set on a pale board (*for example*; the positions in `check.py`).
- s1: on "convex hull" a caption: *the smallest convex polygon containing them all*. On "nail" each dot grows a short slate shadow, so it reads as a nail.
- **Showpiece, `ConvexHull`.** s2: on "rubber band" an amber circle sets well outside all twelve nails, stretched; on "let it go." it `Transform`s into `ConvexHull(*nails)` over about 0.8 s with a slight overshoot ease, snapping tight.
- s3: on "turn" the eight nails where the band bends light amber, one after another round the hull (`LaggedStart(Indicate)`); the four inside stay blue. Caption: *8 corners*.
- s4: on "subsets" the candidate meter rolls to `4,096` (*subsets of 12 nails*); on "order," the eight corners get small numbers 1 to 8 round the band. On "quickly." a small ✓ beside the band.

**S4.5: What they share**
- Many candidate solutions, the overwhelming majority of which do not solve the problem; finding one that does, or the best one, is the challenge.
- Practical applications: a trucking or railroad company saves labour and fuel on shorter paths; an internet router needs a shortest path to route a message quickly; a driver from New York to Boston wants directions.

*Voiceover (F17):*
> These problems have two things in common. {s1} First, they have many candidate solutions, and the overwhelming majority don't solve the problem. Finding one that does, or the best one, is the real challenge. {s2} Second, they're practical. A trucking or rail company pays less for labour and fuel on shorter routes. {s3} A router on the internet needs a short path to send a message quickly. {s4} And someone driving from New York to Boston just wants good directions.

*Animation, slide S4-5 · One needle*
- **The device: four meter readings pour into one haystack, and one needle in it glows.** s1: on "candidate" four small copies of the candidate meter line up across the top, reading `1,262,816` *routes*, `16,384` *pairs*, `720` *orders*, `4,096` *subsets*. On "majority" each tips out a stream of grey straws that piles into one haystack at centre. On "best" a single green needle glows inside the stack, and a teal ring circles it, with the caption *the one that works, or the best*.
- The city grid returns (callback to S4.1) with its green shortest path. s2: on "trucking" a small amber van rides the path (`MoveAlongPath`), and a fuel gauge beside the grid ticks down less than a dashed longer route's would. s3: on "router" a blue packet rides the same path, faster. s4: on "directions." the grid's corners get two labels, *New York* and *Boston*, and the path draws once more as a driving line with turn arrows.

**S4.6: No list of candidates**
- Not every problem has easily identified candidates. The discrete Fourier transform of signal samples converts the time domain to the frequency domain: coefficients giving the strength of each frequency.
- It lies at the heart of signal processing, with uses in data compression and multiplying large polynomials and integers.
- The fast Fourier transform (FFT) computes it efficiently, and can be built as a hardware circuit.

*Voiceover (F18):*
> Not every problem has a set of candidates to search through. Take samples of a signal. {s1} The discrete Fourier transform converts them from the time domain to the frequency domain: a set of numbers that tells you how strong each frequency is. {s2} It's at the heart of signal processing, and it's used in data compression and to multiply huge polynomials and integers. {s3} An efficient algorithm for it, the fast Fourier transform, or F-F-T, can even be laid out as a hardware circuit.

*Animation, slide S4-6 · Unweaving a wave*
- On "signal." a blue wave draws (*illustration*: the sum of three sines, at 1, 3 and 5 cycles), and sixteen sample dots drop onto it along a time axis labelled *time*.
- **The device: the wave unweaves into its strands, and each strand falls onto a frequency axis as a bar.** s1: on "converts" the wave splits into three thinner sines stacked above one another (`TransformFromCopy` ×3); on "frequency domain:" each sine collapses sideways into an amber bar standing on a second axis labelled *frequency*, at 1, 3 and 5, heights matching the sines' amplitudes. On "strong" the three bars pulse in turn.
- s2: on "signal processing," a waveform icon; on "compression" a file icon that shrinks; on "polynomials" `(x + 1)(x + 2)`; on "integers." `1234 \times 5678`. Each is a small tag along the bottom.
- s3: on "fast Fourier" the bars slide aside and an 8-point butterfly network draws in lilac, three stages of crossing wires (`LaggedStart(Create)` by stage); on "circuit." its wires turn slate and its nodes become small chips. Caption: *the same algorithm, as wiring*.

---

## S5. Structures, technique and hard problems (~3.9 min) *[§1.1]*

**S5.1: Data structures**
- A data structure is a way to store and organize data so as to make access and modification easy.
- No single data structure works well for all purposes; know the strengths and limits of several.

*Voiceover (F19):*
> Algorithms work on data, and how that data is kept matters. {s1} A data structure is a way to store and organize data so that it's easy to get at and to change. {s2} No single data structure works well for every purpose, so it pays to know the strengths and limits of several.

*Animation, slide S5-1 · Two shelves, two jobs*
- On "data," seven parcels with numbers set in a heap.
- s1: on "store" they file onto a slate shelf in seven numbered bays (*an array*), and on "organize" a second copy files into a chain of linked boxes, each with a lilac arrow to the next (*a linked list*). Captions under each.
- **The device: two shelves given the same two jobs.** s2: on "every purpose," two job cards drop in: *fetch the 5th* and *insert in the middle*. *Fetch*: the shelf's bay 5 lights at once (✓, one step); the chain walks box by box, a teal counter reaching 5 (✗). *Insert*: the chain opens one arrow and splices the new box in (✓, two arrows changed); on the shelf, every parcel after the middle slides one bay right, a teal counter reaching 4 (✗). On "several." the two ✓s light, one under each shelf: *each is best at something*.

**S5.2: Technique, not only recipes**
- You can use known algorithms like a cookbook, but you will meet problems with no published algorithm.
- Technique lets you design algorithms, show they give the correct answer, and understand their efficiency.
- Some ideas address specific problems (medians and order statistics, minimum spanning trees, maximum flow); others are general techniques (divide-and-conquer, dynamic programming, amortized analysis).

*Voiceover (F20):*
> You can treat known algorithms like recipes in a cookbook. But someday you'll meet a problem nobody has published an algorithm for. {s1} Then you need technique: ways to design an algorithm yourself, show that it gives the correct answer, and understand how efficient it is. {s2} Some of these ideas belong to particular problems, like finding medians, minimum spanning trees, or the maximum flow through a network. {s3} Others are general techniques: divide and conquer, dynamic programming, amortized analysis.

*Animation, slide S5-2 · The recipe box runs out*
- On "cookbook." a slate recipe box sets at the left, its cards fanning up (*sort*, *search*, *shortest path*, …). On "nobody" a new problem card drops in, `?`, and the box searches: its cards flick past and none matches; the `?` card stays outside, red-edged.
- **The device: the recipe box runs out, and a workbench opens beside it.** s1: on "technique:" a slate workbench slides in at the right. On "design" a lilac pencil draws a small flow sketch on it; on "correct" a ✓ checks the sketch; on "efficient" a teal stopwatch sets beside it. The `?` card's red edge turns lilac.
- s2: on "particular problems," three problem plates hang above the bench, one per name: on "medians," a row of bars with the middle lit; on "spanning trees," a small tree of edges joining six dots; on "maximum flow" a pipe network with arrows.
- s3: on "general techniques:" three tools set on the bench, one per name: on "divide" a cleaver splitting a strip in two; on "dynamic programming," a small filled table; on "amortized analysis." a piggy bank (cheap steps saving up for a costly one).

**S5.3: Hard problems**
- The usual measure of efficiency is speed. For some problems no efficient solution is known: the NP-complete problems.
- No efficient algorithm has been found for any, and no one has proved that none exists.
- If any one has an efficient algorithm, all of them do.
- Several resemble problems with efficient algorithms: a small change in the statement can make a big change in the best known algorithm.

*Voiceover (F21):*
> Most of the time the goal is an efficient algorithm, and the usual measure of efficiency is speed. {s1} But for some problems, no efficient solution is known. An interesting family of them is called N-P complete. {s2} No one has ever found an efficient algorithm for one, and no one has ever proved that one can't exist. {s3} And if an efficient algorithm exists for any one of them, then efficient algorithms exist for all of them. {s4} Some look almost exactly like problems we can solve efficiently. A small change to the problem statement can make a big change to the best known algorithm.

*Animation, slide S5-3 · The web that lights all at once*
- On "speed." a teal stopwatch sets top-left beside the word *efficient*.
- s1: on "N-P complete." nine slate problem cards set in a loose ring (*for example*: *travelling salesman*, *satisfiability*, *scheduling*, *clique*, …, four named and the rest blank), captioned *NP-complete*.
- s2: on "found" each card shows a dim `?` where its algorithm would go; on "proved" a slate scale sets below, its two pans *found one* and *proved none* both empty, level.
- **The device: a web of threads that lights all at once.** s3: on "any one" lilac threads draw between the cards, a web where every card is joined to the others through a few links. On "exists" one card lights green; on "all of them." the light runs along every thread (`LaggedStart(Indicate)` outward by distance), until all nine glow. Then the light fades back: no one has lit the first card.
- s4: on "almost exactly" two cards set side by side below, *shortest simple path* and *longest simple path* (*for example*), identical apart from one word. On "small change" the one word flashes. On "big change" the shortest card turns green (*efficient*), and the longest card turns red and joins the web.

**S5.4: Recognize it, then approximate**
- NP-complete problems arise surprisingly often. Searching for an efficient algorithm for one is likely fruitless; showing it NP-complete lets you work on a good, not necessarily best, solution instead.
- A delivery company loads trucks at a central depot; each visits several addresses and returns. It wants the order of stops with the least total distance: the travelling-salesman problem, NP-complete.
- Under certain assumptions, efficient approximation algorithms give a distance not too far above the smallest.

*Voiceover (F22):*
> These problems come up surprisingly often in practice. Try to find an efficient algorithm for one, and you'll probably spend a long time searching for nothing. {s1} Show that it's N-P complete instead, and you can spend that time on an efficient algorithm that gives a good answer, if not the best possible. {s2} Here's one. A delivery company loads each truck at a central depot every morning. The truck visits several addresses, and must be back at the depot by evening. {s3} To cut costs, the company wants the order of stops with the lowest total distance. That's the travelling salesman problem, and it's N-P complete. {s4} But under certain assumptions, there are efficient algorithms whose routes are not much longer than the shortest. They're called approximation algorithms.

*Animation, slide S5-4 · The depot's two loops*
- On "searching" a lilac magnifier wanders a dim field in slow circles, finding nothing; on "nothing." it stops and greys.
- s1: on "N-P complete" the magnifier drops a small red tag *NP-complete* onto the field; on "good answer," the field clears to a single amber route sketch, with a caption *good, if not the best*.
- **The device: the delivery depot** (recalled in S5.5). s2: on "depot" a slate depot building sets at the centre of a pale street map (*illustration*); on "truck" a small van parks at it. On "addresses," seven blue address pins drop around it (the stops in `check.py`); on "evening." a dashed loop sketches out and back.
- s3: on "order" the candidate meter rolls to `5,040` (*orders of 7 stops*). On "lowest total distance." the best loop draws in green, `\approx 28.6` km. On "salesman" a tag *travelling salesman*, and on "complete." a red *NP-complete* tag.
- s4: on "efficient algorithms" a second, amber loop draws (the nearest-stop-first loop, *illustration*): the van rides it (`MoveAlongPath`). On "not much longer" its length writes, `\approx 32.6` km, and a teal bracket between the two numbers reads *about 14 % longer*. On "approximation algorithms." the amber loop is captioned *approximation*.

**S5.5: Your turn: alike and different**
- How are the shortest-path and travelling-salesman problems similar? How are they different?
- Alike: both seek the least total distance on a road network; both have enormous numbers of candidate routes.
- Different: shortest path goes from one point to another; the salesman visits every stop and returns. Shortest paths: efficient algorithms. Travelling salesman: NP-complete, none known.

*Voiceover (F23):*
> How are the shortest path problem and the travelling salesman problem alike, and how are they different? {s1} Your turn. <gap 4> {s2} Alike: both look for the least total distance through a network of roads, and both have an enormous number of candidate routes. {s3} Different: a shortest path just gets from one point to another, while the salesman has to visit every stop and come home again. And that difference matters. Shortest paths have efficient algorithms. For the travelling salesman, none is known.

*Animation, slide S5-5 · Path over loop*
- On "shortest path" the city grid's green path (callback to S4.1) sets small at the left; on "travelling salesman" the depot's green loop (callback to S5.4) sets small at the right. On "different?" the question card sets bottom-left.
- s1: on "turn." the countdown ring (recurring element 2) sets top-right. **Pause:** the ring empties over 4 s, a tick each second and a chime at the end. Nothing else moves.
- **The device: the path laid over the loop.** s2: on "Alike:" both pictures slide to the centre and overlay, scaled to share a frame. On "distance" both turn teal and a teal caption *least total distance* sets above. On "candidate routes." a meter reading under each, `1,262,816` and `5,040`.
- s3: on "one point" the path's two ends flash, *s* and *t*; on "every stop" the loop's seven pins flash in order round it, and on "home again." the depot flashes. On "efficient algorithms." the path gets a green ✓ *efficient*; on "none is known." the loop gets a red tag *NP-complete*.

**S5.6: Parallelism**
- Clock speeds rose steadily for years; but power density increases superlinearly with clock speed, so fast enough chips risk melting.
- Chips now contain several processing cores: several sequential computers on one chip, a kind of parallel computer.
- Getting the best from them needs algorithms designed for parallelism; a model of multithreaded algorithms has advantages in theory and underlies successful programs, including a championship chess program.

*Voiceover (F24):*
> For many years, processor clock speeds rose at a steady rate. {s1} But power density grows faster than clock speed, so beyond a certain speed, a chip risks melting. {s2} So chips now carry several processing cores: in effect, several computers on a single chip, a kind of parallel computer. {s3} To get the best out of them, algorithms have to be designed with parallelism in mind. One model of multithreaded algorithms has even been the basis of a championship chess program.

*Animation, slide S5-6 · A chip that splits to cool*
- On "clock speeds" a slate chip sets at centre, and a teal clock-speed curve beside it rises steadily (*illustration*, no axes values).
- s1: on "power density" the chip's fill warms from slate through amber to red (`interpolate_color`), and small red heat lines rise from it; on "melting." the curve hits a dashed red ceiling and flattens along it.
- **The device: the chip splits into cores to cool.** s2: on "several" the chip divides along two seams into four cores (`.animate.shift` apart a little), and each cools back to slate. On "parallel computer." each core gets a small lamp.
- s3: on "parallelism" a lilac task tree sets above the cores: one task forks into two, then four, each branch dropping onto a core, and the four lamps light together; on "chess program." the tree's root is captioned with a small knight glyph.

---

## S6. Infinitely fast? (~0.7 min) *[§1.2]*

**S6.1: If computers were infinitely fast**
- If computers were infinitely fast and memory free, you would still study algorithms: to show your method terminates with the correct answer.
- With infinite speed, any correct method would do; you'd use the easiest to implement, within good engineering practice.

*Voiceover (F25):*
> Suppose computers were infinitely fast, and memory was free. Would there be any reason left to study algorithms? {s1} Yes. You'd still want to show that your method finishes, and that it gives the correct answer. {s2} But any correct method would do. You'd probably pick whichever was easiest to implement, as long as it was well designed and documented.

*Animation, slide S6-1 · Two boxes still to tick*
- On "infinitely fast," a slate speed dial sets at the left, its needle swinging to a painted `\infty`; on "free." a memory chip beside it with a price tag *0*.
- **The device: a checklist where the speed boxes vanish and two boxes stay.** On "reason" a clipboard sets at the right with four boxes: *fast*, *small*, *halts*, *correct*. s1: on "Yes." *fast* and *small* strike through and fade; on "finishes," *halts* ticks green; on "correct answer." *correct* ticks green.
- s2: on "any correct method" three lilac method cards of different lengths fan out below; on "easiest" the shortest card lifts to the front, and on "documented." a small *docs* tab clips onto it.

**S6.2: But they aren't**
- Computers are fast but not infinitely fast; memory is inexpensive but not free.
- Computing time and space in memory are bounded resources. Algorithms that are efficient in time or space help you use them wisely.

*Voiceover (F26):*
> Of course, computers are fast, but not infinitely fast, and memory is cheap, but not free. {s1} Computing time is a bounded resource, and so is space in memory. {s2} Algorithms that are efficient in time, or in space, help you spend them wisely.

*Animation, slide S6-2 · The ∞ falls off the dial*
- **The device: the ∞ falls off the dial, and two budget jars appear.** On "not infinitely" the `\infty` on the speed dial from S6.1 cracks and drops off the bottom of the screen, and the dial gets real numbers; on "not free." the chip's price tag swings to a teal amount.
- s1: on "time" a teal jar labelled *time* sets centre-left with a fill line marked *budget*; on "memory." a second jar, *space*.
- s2: on "efficient" two programs pour into the jars side by side (*illustration*): a wasteful one fills both past the line, in red; an efficient one leaves both jars under it, green ✓. On "wisely." the red one drains away.

---

## S7. n against log n (~3.0 min) *[§1.2]*

**S7.1: A factor of n against a factor of lg n**
- Different algorithms for the same problem can differ in efficiency far more than hardware and software do.
- Insertion sort takes time ≈ c₁n², merge sort ≈ c₂ n lg n; insertion sort usually has the smaller constant (c₁ < c₂).
- Written as c₁·n·n against c₂·n·lg n: a factor of n against a factor of lg n. lg 1000 ≈ 10; lg 10⁶ ≈ 20.

*Voiceover (F27):*
> Different algorithms for the same problem often differ in efficiency far more than differences in hardware and software ever do. {s1} Insertion sort takes time roughly c one times n squared to sort n items, where c one is a constant that doesn't depend on n. {s2} Merge sort takes roughly c two times n log n. Here, log means log base two. And insertion sort usually has the smaller constant. {s3} Write them as c one times n times n, and c two times n times log n. Then the real difference is a factor of n against a factor of log n. {s4} When n is a thousand, log n is about ten. When n is a million, log n is only about twenty.

*Animation, slide S7-1 · Two tape measures*
- On "algorithms" the two lilac method cards from S0.2 set side by side, *insertion sort* and *merge sort*.
- s1: on "roughly" `c_1 n^2` writes under insertion sort; on "constant" the `c_1` lights teal, captioned *doesn't depend on n*.
- s2: on "Merge sort" `c_2\, n \lg n` writes under merge sort; on "log base two." a dim caption: *lg n = log₂ n: how many times you can halve n*; on "smaller constant." `c_1 < c_2` sets between them.
- s3: on "c one times n times n," the first formula re-writes in place as `c_1 \cdot n \cdot n`; on "c two times n times log n." the second as `c_2 \cdot n \cdot \lg n`. On "factor" the shared `c \cdot n` parts dim, and the two remaining factors, `n` and `\lg n`, box in teal.
- **The device: two tape measures pulled out side by side.** s4: on "thousand," two teal tapes unroll from the boxed factors: *n* to 1,000 units and *lg n* to 10, the tape scale shown in tick marks. On "million," the n tape whips out past the right edge of the screen, its readout `1{,}000{,}000`, while the lg n tape creeps from 10 to `\approx 20`.

**S7.2: There is always a crossover**
- Insertion sort usually wins for small n; once n is large enough, lg n against n outweighs the constants.
- However much smaller c₁ is than c₂, there is always a crossover point beyond which merge sort is faster.

*Voiceover (F28):*
> For small inputs, insertion sort usually runs faster. But once n is big enough, merge sort's log n beats insertion sort's n by more than enough to make up for its bigger constant. {s1} Make c one as small as you like. {s2} The crossover moves further out, {s3} but there's always a point beyond which merge sort wins.

*Animation, slide S7-2 · The crossover that won't go away*
- On "small inputs," axes set (n from 0 to 700, time from 0 to 8,000; *illustration*, c₂ = 1). On "insertion sort" a blue curve `\tfrac12 n^2` draws; on "merge sort's" an amber curve `n \lg n`. On "constant." a teal marker sets where they cross, with the readout *crossover n = 5*, and the region past it shades amber, *merge sort faster*.
- **Showpiece, `ValueTracker` + `always_redraw`.** c₁ is a `ValueTracker`; the blue curve, the crossover marker, the shaded region and a `DecimalNumber`-free readout (the integer crossover, from a precomputed table) are rebuilt from it every frame. s1: on "small" c₁ eases from 1/2 to 1/8 over about 1.2 s; the blue curve flattens and the marker slides right to *n = 44*.
- s2: on "further out," c₁ eases on to 1/64; the curve flattens further and the marker slides out to *n = 589*. A dim trail of the marker's earlier positions stays.
- s3: on "always" the marker pulses; on "wins." the amber region beyond it brightens, with the caption *beyond the crossover: merge sort, every time*. The tracker stops; nothing else moves.

**S7.3: The race, worked out**
- Sorting 10 million numbers: as 8-byte integers about 80 MB, which fits in an inexpensive laptop's memory many times over.
- A: 10 billion instructions/s; insertion sort coded by the craftiest programmer in machine language, 2n² instructions. B: 10 million instructions/s; merge sort by an average programmer in a high-level language with an inefficient compiler, 50 n lg n instructions.
- A: 2·(10⁷)² / 10¹⁰ = 20,000 s, more than 5.5 hours. B: 50·10⁷ lg 10⁷ / 10⁷ ≈ 1163 s, under 20 minutes. B is more than 17 times faster.

*Voiceover (F29):*
> Now back to the race. Each computer sorts ten million numbers. As eight-byte integers, that's about eighty megabytes, which fits easily in an ordinary laptop's memory. {s1} Imagine computer A does ten billion instructions a second, and its hand-tuned insertion sort needs two n squared instructions. {s2} Computer B does just ten million a second, and its merge sort needs fifty n log n. {s3} So A takes two times ten million squared, divided by ten billion: twenty thousand seconds. That's more than five and a half hours. {s4} B takes fifty times ten million times log of ten million, divided by ten million: about eleven hundred and sixty-three seconds. That's under twenty minutes. {s5} The slower computer wins, by a factor of more than seventeen.

*Animation, slide S7-3 · Two printout tapes*
- The two cabinets (recurring element 3) return with the race clock (callback to S0.1) small between them. On "ten million" a pallet marked `10^7` sets in front; on "eighty megabytes," it is captioned `10^7 \times 8 \text{ bytes} \approx 80 \text{ MB}`, and on "laptop's memory." a laptop outline sets beside it with the pallet sliding into a small corner of its memory bar.
- s1: on "ten billion" A's plate brightens, `10^{10}` *instructions/s*; on "two n squared" its card shows `2n^2`.
- s2: on "ten million" B's plate brightens, `10^7`; on "fifty n log n." its card shows `50\, n \lg n`.
- **The device: each cabinet prints its own arithmetic on a paper tape.** s3: on "two times" A's printer slot feeds out a tape, and on it the fraction `\frac{2\cdot(10^7)^2}{10^{10}}` writes; on "twenty thousand" `= 20{,}000 \text{ s}`; on "five and a half" `> 5.5 \text{ h}`.
- s4: on "fifty times" B's tape feeds out: `\frac{50\cdot 10^7 \lg 10^7}{10^7}`; on "eleven hundred" `\approx 1163 \text{ s}`; on "twenty minutes." `< 20 \text{ min}`.
- s5: on "slower computer" the race clock (callback) replays its S0.1 sweep at double speed; on "seventeen." the two tapes' results slide together into `20{,}000 / 1163 \approx 17.2`, boxed green over B.

**S7.4: Ten times the data**
- Sorting 100 million numbers: insertion sort on A takes more than 23 days; merge sort on B under four hours.
- As the problem grows, so does merge sort's relative advantage.

*Voiceover (F30):*
> Now make it a hundred million numbers, and the gap gets wider. {s1} Insertion sort on computer A takes more than twenty-three days. {s2} Merge sort on computer B takes less than four hours. {s3} The bigger the problem, the bigger merge sort's advantage.

*Animation, slide S7-4 · A wall calendar and a watch*
- On "hundred million" the pallet in front of the cabinets grows to `10^8`.
- **The device: a wall calendar tearing for A, a watch for B.** s1: on "twenty-three days." a wall calendar beside A tears off its pages one by one (`LaggedStart`), each landing in a drift on the floor, and stops on page 24 with the readout `2{,}000{,}000 \text{ s} \approx 23.1 \text{ days}`.
- s2: on "four hours." a small watch beside B: its hand sweeps from 12 to just short of 4 (3 h 41 min), readout `\approx 13{,}288 \text{ s} \approx 3.7 \text{ h}`.
- s3: on "bigger the problem," the cabinets shrink up, and a small teal chart draws below: B's advantage against n, with two points, `\approx 17` at `10^7` and `\approx 151` at `10^8`, joined by a rising line that continues dashed off the right edge (*grows with n*).

**S7.5: Your turn: when does insertion sort win?**
- On one machine, insertion sort takes 8n² steps and merge sort 64 n lg n. For which n does insertion sort beat merge sort?
- 8n² < 64 n lg n ⇔ n < 8 lg n. True for 2 ≤ n ≤ 43 (8 lg 43 ≈ 43.4 > 43; 8 lg 44 ≈ 43.7 < 44).

*Voiceover (F31):*
> On the same machine, insertion sort takes eight n squared steps, and merge sort takes sixty-four n log n. For which values of n does insertion sort win? {s1} Your turn. <gap 4> {s2} Divide both sides by eight n. Insertion sort wins as long as n is less than eight log n. {s3} At forty-three, eight log n is about forty-three point four: still a win. At forty-four, it's about forty-three point seven: a loss. {s4} So insertion sort wins for every n from two up to forty-three.

*Animation, slide S7-5 · The balance tips at 44*
- On "eight n squared" `8n^2` writes in blue at the left; on "sixty-four n log n." `64\, n \lg n` in amber at the right. On "win?" the question card sets bottom-left: *For which n is* `8n^2 < 64\, n \lg n`?
- s1: on "turn." the countdown ring sets top-right. **Pause:** the ring empties over 4 s, a tick each second and a chime at the end. Nothing else moves.
- s2: on "Divide" a `\div 8n` tag slides under both sides; on "less than" the inequality rewrites in place as `n < 8 \lg n`.
- **The device: a balance beam weighed at each n.** s3: a slate beam sets below, `n` on its left pan and `8 \lg n` on its right. On "forty-three," the pans read `43` and `\approx 43.4`; the right pan sits lower and a green ✓ *insertion sort wins*. On "forty-four," they read `44` and `\approx 43.7`, and the beam tips the other way, a red ✗.
- s4: on "two up to forty-three." a number line from 1 to 50 sets under the beam, with a green bar over 2 … 43 and a small note at 1: *n = 1: merge sort takes 0 steps*.

---

## S8. How far a century goes (~1.4 min) *[§1.2, Problem 1-1]*

**S8.1: Your turn: the smallest n**
- On one machine, 100n² against 2ⁿ: the smallest n for which 100n² is faster.
- n = 14: 19,600 vs 16,384 (slower). n = 15: 22,500 vs 32,768 (faster), and faster for every larger n. Answer: 15.

*Voiceover (F32):*
> One more. On the same machine, one algorithm takes a hundred n squared steps, and another takes two to the n. What's the smallest n for which the hundred n squared one is faster? {s1} Your turn. <gap 4> {s2} At fourteen, a hundred n squared is nineteen thousand six hundred, and two to the n is sixteen thousand three hundred and eighty-four. Still slower. {s3} At fifteen, it's twenty-two thousand five hundred against thirty-two thousand seven hundred and sixty-eight. Faster, and it stays faster from then on. The answer is fifteen.

*Animation, slide S8-1 · Two columns of chips*
- On "hundred n squared" `100n^2` writes in blue; on "two to the n." `2^n` in red. On "faster?" the question card sets bottom-left: *Smallest n with* `100n^2 < 2^n`?
- s1: on "turn." the countdown ring sets top-right. **Pause:** the ring empties over 4 s, a tick each second and a chime at the end. Nothing else moves.
- **The device: two columns of stacked chips, one per algorithm, rebuilt for each n.** s2: on "fourteen," two columns of slate chips stack up side by side, one chip per thousand steps: the blue column to 19.6, the red to 16.4, with mono readouts `19{,}600` and `16{,}384`; on "slower." a red ✗ over the blue column.
- s3: on "fifteen," the blue column grows a little, to `22{,}500`; the red column doubles, to `32{,}768`, overtaking. On "stays faster" a ghost of n = 16 flickers behind (the red column doubling again, to `65{,}536`). On "fifteen." a green ✓ and the boxed answer `n = 15`.

**S8.2: What a century buys**
- If each step takes a microsecond, how large a problem can each running time solve in a given time?
- In one second: n² → 1,000; n³ → 100; 2ⁿ → 19; n! → 9.
- In one century (≈ 3.15 × 10⁹ times longer): n² → ≈ 56 million; n³ → ≈ 147,000; 2ⁿ → 51; n! → 17.

*Voiceover (F33):*
> Now turn the question round. If each step takes a microsecond, how big a problem can you solve in a given time? {s1} In one second, an n squared algorithm can handle a thousand items. n cubed, a hundred. Two to the n, nineteen. n factorial, nine. {s2} Now give each of them a whole century: over three billion times as long. {s3} n squared now reaches about fifty-six million, and n cubed about a hundred and forty-seven thousand. {s4} But two to the n only reaches fifty-one, and n factorial seventeen. For exponential running times, a century of waiting buys almost nothing.

*Animation, slide S8-2 · The century stretch*
- **Showpiece, `Axes` with a logarithmic axis (`LogBase`).** On "microsecond," a horizontal axis of problem size draws across the screen on a log scale, from `10^0` to `10^{32}`, ticks every four powers of ten; eight row labels set down the left: `\lg n`, `\sqrt n`, `n`, `n \lg n`, `n^2`, `n^3`, `2^n`, `n!`. A caption: *largest n solvable, at 1 µs a step*.
- s1: each row gets a blue dot at its one-second reach, placed on the log axis as the voice names it: on "thousand" `n^2` at 1,000; on "hundred." `n^3` at 100; on "nineteen." `2^n` at 19; on "nine." `n!` at 9. The other rows fill quietly at the same time (`n` at 10⁶, `\sqrt n` at 10¹², `n \lg n` at 62,746). The `\lg n` row's dot is off the right end, so an arrow leaves the axis with the note *2^{1{,}000{,}000}: a number with 301,030 digits*.
- s2: on "century:" a teal caption *× 3.15 × 10⁹* sets above the axis. Each dot stretches out to its century reach as an amber bar (`GrowFromEdge`), all eight together.
- s3: on "fifty-six million," the `n^2` bar's end is labelled `56{,}156{,}922`; on "hundred and forty-seven thousand." the `n^3` bar's `146{,}645`. The polynomial bars are long: `n` to ≈ 3.15 × 10¹⁵, `\sqrt n` to ≈ 10³¹.
- s4: on "fifty-one," the `2^n` bar's end is labelled `51`, and on "seventeen." the `n!` bar's `17`. Both bars are barely longer than their dots. On "almost nothing." those two rows tint red, and their small bars pulse once.

---

## S9. A technology (~1.6 min) *[§1.2]*

**S9.1: Algorithms are a technology**
- Algorithms, like hardware, are a technology. Total system performance depends on choosing efficient algorithms as much as on choosing fast hardware.
- Algorithms are advancing as rapidly as other computer technologies.

*Voiceover (F34):*
> So algorithms are a technology, just like computer hardware. {s1} How well a whole system performs depends as much on choosing efficient algorithms as on choosing fast hardware. {s2} And algorithms are advancing just as fast as the rest of computing.

*Animation, slide S9-1 · A two-piston engine*
- **The device: a two-piston engine driving one flywheel.** On "technology," a slate engine block sets at centre with two cylinders: the left piston labelled *hardware*, the right *algorithms*, both linked by rods to one flywheel labelled *system performance*.
- s1: on "as much" both pistons pump in turn and the flywheel turns; on "efficient algorithms" the algorithm piston's stroke lengthens and the wheel speeds up; on "fast hardware." the hardware piston's does too. The two strokes are equal in length.
- s2: on "advancing" both pistons speed up together (*illustration*), and a small teal readout over the flywheel climbs.

**S9.2: Under every application**
- Even with advanced architectures, GUIs, object-oriented systems, web technologies and fast networking, algorithms matter.
- A route-planning web service needs hardware, a GUI, networking, maybe object orientation, and also algorithms: finding routes, rendering maps, interpolating addresses.
- An application with no algorithmic content of its own still rests on them: hardware design, GUI design, network routing, and the compiler, interpreter or assembler.

*Voiceover (F35):*
> With fast processors, easy graphical interfaces, object-oriented systems, web technologies, and fast networks, do algorithms still matter? Yes. {s1} A web service that plans journeys needs all of those things, and it also needs algorithms: to find routes, to draw maps, and to pin down where an address actually is. {s2} And even an application with no algorithms of its own rests on them. The hardware it runs on was designed with algorithms. Its graphical interface relies on them. Its network routes its data with them. {s3} And unless it was written in machine code, it went through a compiler, an interpreter, or an assembler, and those are full of algorithms.

*Animation, slide S9-2 · Strata under an app*
- On "matter?" five slate tiles set in a row along the top, one per technology as it is named: on "processors," *architecture*; on "interfaces," *GUI*; on "object-oriented" *objects*; on "web" *web*; on "networks," *networking*.
- s1: on "journeys" a small app window sets at centre, a map with a route on it. On "routes," the route lights with a lilac *algorithm* tag; on "maps," the map tiles redraw with another; on "address" a pin drops between two house numbers with a third.
- **The device: a cross-section of the ground under the app, every stratum holding algorithms.** s2: on "rests on" the ground under the app window slices open (a vertical cut), showing strata in four colours of slate. One stratum per sentence: on "hardware" *hardware design*; on "graphical interface" *GUI*; on "network" *network routing*. In each, small lilac shapes like fossils light up, each tagged *algorithm*.
- s3: on "compiler," the deepest stratum, *compiler · interpreter · assembler*, lights; on "full of algorithms." it is the most densely packed of all.

**S9.3: Larger problems than ever**
- Computers keep growing, and we use them on larger problems than ever; that is where differences between algorithms become most prominent.
- A solid base of algorithmic knowledge separates truly skilled programmers from novices: you can do some things without it, and much, much more with it.

*Voiceover (F36):*
> And as computers keep growing, we use them on larger problems than ever before, which is exactly where the differences between algorithms show most. {s1} A solid grounding in algorithms is one of the things that separates truly skilled programmers from novices. {s2} With modern tools, you can get some things done without knowing much about algorithms. With a good background in them, you can do much, much more.

*Animation, slide S9-3 · The fog clears*
- On "larger problems" B's advantage chart from S7.4 (callback) sets small at the left, its dashed line extending further right; on "show most." its right end brightens.
- **The device: a fog-covered map, cleared by what you know.** s1: on "grounding" a pale map of a landscape sets at the right, almost all under grey fog, with a small clear patch round a blue marker. On "skilled" the clear patch grows a little.
- s2: on "some things" a few nearby features show in the clear patch (*sort*, *search*); on "much, much more." the fog rolls back across most of the map (`.animate` on a mask), revealing the problems from this video as landmarks: the city grid, the DNA strands, the parts row, the nail board, the depot.

---

## S10. Outro (~0.5 min)

**S10.1: The slower computer won**
- An algorithm: a precise procedure from input to output. Correct: halts with the right output on every instance.
- The interesting problems have many candidates and few answers; some have no efficient solution we know of.
- How the running time grows can matter more than a thousand-fold faster machine.

*Voiceover (F37):*
> An algorithm is a precise procedure that turns an input into an output. {s1} It's correct if it halts with the right answer on every instance. {s2} The interesting problems have many candidates and few answers, and for some, nobody knows an efficient solution. {s3} And how a method's running time grows can matter more than a machine a thousand times faster. The slower computer won.

*Animation, slide S10-1 · The clock, read again*
- On "precise procedure" the instance strip (recurring element 4) sets at the left and the pigeonhole rack (callback to S1.3) at the right; on "output." the strip's cells fly into the rack once more, amber.
- s1: on "every instance." three more small strips drop into the rack's slot one after another, each coming out sorted with a ✓.
- s2: on "many candidates" the candidate meter (recurring element 5) rolls once through its four readings; on "efficient solution." it stops on a red `?`.
- **The device: the race clock read again, with the hands labelled.** s3: the race clock (callback to S0.1) sets at centre with the two cabinets beside it. On "grows" its two hands get labels: A's hand `2n^2`, B's hand `50\, n \lg n`. On "thousand times" A's three lamps blaze; on "won." B's hand stops at 19.4 min and its lamp turns green. The title *The Slower Computer Wins* writes under the clock. Hold to the end of the audio.

---

## Appendix A: Facts and corrections

### A.1 Every figure, and where it comes from

All figures below are printed by `python3 check/check.py` (60 checks, all passing, run 2026-12-17). "Source" means the source text states it; "computed" means the checker derives it; "illustration" means it is a made-up example labelled on screen.

| Figure | Value | Kind |
|---|---|---|
| Sorting instance | ⟨31, 41, 59, 26, 41, 58⟩ → ⟨26, 31, 41, 41, 58, 59⟩ | source; output checked |
| 10⁷ eight-byte integers | 8 × 10⁷ B = 80 MB | source; computed |
| A's time | 2 · (10⁷)² / 10¹⁰ = 20,000 s = 5.56 h (> 5.5 h) | source; computed |
| B's time | 50 · 10⁷ · lg 10⁷ / 10⁷ ≈ 1162.7 s ≈ 19.4 min (< 20 min) | source (≈ 1163); computed |
| Ratio | ≈ 17.2 ("more than 17") | source; computed |
| A is faster in raw power by | 10¹⁰ / 10⁷ = 1000 | source |
| 10⁸ numbers | A 2,000,000 s ≈ 23.1 days (> 23 days); B ≈ 13,288 s ≈ 3.69 h (< 4 h); ratio ≈ 151 | source (days, hours); computed |
| lg n | lg 1000 ≈ 9.97 ≈ 10; lg 10⁶ ≈ 19.93 ≈ 20; lg 10⁷ ≈ 23.25 | source; computed |
| Crossover, c₂ = 1 | c₁ = 1/2 → 5; 1/8 → 44; 1/64 → 589 | illustration; computed |
| Crossover of the race's own constants on one machine | 2n² > 50 n lg n from n = 190 | computed (builder's note, not on screen) |
| City grid routes | 3×3: 12; 4×4: 184; 5×5: 8,512; 6×6: 1,262,816 | illustration; computed by exhaustive search |
| Subsequence | ⟨B, C, E, G⟩ of ⟨A, …, G⟩; 2⁷ = 128 subsequences | source; computed |
| DNA strands | ACCGGTC, GTCGTTC: 16,384 pairs; LCS length 4 (GGTC, CGTC) | illustration; computed two ways |
| m = n = 30 | 2³⁰ × 2³⁰ > 10¹⁸ pairs | computed |
| Parts library | 6! = 720 orders, 18 valid | illustration; computed |
| 20 parts | 20! ≈ 2.43 × 10¹⁸ | computed |
| n! against 2ⁿ | n! > 2ⁿ for every n ≥ 4 (and 3! < 2³) | computed |
| Nail board | 12 nails, 4,096 subsets, 8 hull corners | illustration; computed |
| Delivery depot | 7 stops, 5,040 orders; best loop ≈ 28.6; nearest-stop-first ≈ 32.6, ≈ 14 % longer | illustration; computed by brute force |
| Toy public key | 61 × 53 = 3233 | illustration |
| Pause 2 | 8n² < 64 n lg n ⇔ 2 ≤ n ≤ 43 (8 lg 43 ≈ 43.4; 8 lg 44 ≈ 43.7) | source question; computed |
| Pause 3 | 100n² < 2ⁿ first at n = 15 (19,600 vs 16,384; 22,500 vs 32,768), and for all n ≥ 15 | source question; computed |
| Growth chart | see the running examples above; century / second = 3,153,600,000 | source question; computed |
| 2^1,000,000 | 301,030 decimal digits | computed |

### A.2 Corrections and dated statements

1. **"identifying all the 100,000 genes in human DNA"** [PDF p. 27]. That was an early estimate; today's catalogues count about 20,000 protein-coding genes. *Decision:* the voice and the screen give only the base-pair count ("about three billion"), which is still right (≈ 3.1 × 10⁹), and no gene count.
2. **"10 billion instructions per second (faster than any single sequential computer at the time of this writing)"** [PDF p. 33]. This is true of 2009 and not a claim to repeat as current. *Decision:* the voice says "Imagine computer A does ten billion instructions a second", a hypothetical, and drops the parenthesis.
3. **The growth table leaves month and year undefined** [Problem 1-1, PDF pp. 35–36]. *Decision:* only the second and century columns are shown, with century = 100 × 365 days (3,153,600,000 s), stated in the caption. With 365.25-day years the century cells change only slightly (2ⁿ and n! stay 51 and 17).
4. **Not an error, but a trap:** in the 8n² vs 64 n lg n question, n = 1 gives merge sort 0 steps (lg 1 = 0), so insertion sort doesn't win there. The answer is "2 to 43", not "up to 43"; the screen notes n = 1.
5. **Forward pointers removed:** the source sends the reader to later chapters for primes (31), shortest paths (24), search and hashing (11, 32), cryptography (31), linear programming (29), graphs (Part VI, Appendix B), LCS (15), topological sort (22), convex hull (33), FFT (30), medians (9), spanning trees (23), flow (26), divide-and-conquer (4), dynamic programming (15), amortized analysis (17), NP-completeness (34), approximation (35) and multithreading (27). None of these is said or shown.
6. **The longest-simple-path card in S5.3** is an example from outside this chapter (a standard one), labelled *for example*. The source only says that "several NP-complete problems are similar, but not identical, to problems for which we do know of efficient algorithms".
7. **The ≈ 14 % approximation in S5.4** is a nearest-stop-first loop on an illustrative map, not one of the guaranteed approximation algorithms the source alludes to. The caption says only *about 14 % longer*, with no guarantee claimed.

---

## Appendix B: Pronunciation and spoken forms

| Written | Spoken |
|---|---|
| lg n | "log n" (with the one-time caption *lg = log base 2*) |
| n lg n | "n log n" |
| c₁, c₂ | "c one", "c two" |
| n², 2n², 8n², 100n² | "n squared", "two n squared", … |
| 2ⁿ | "two to the n" |
| n! | "n factorial" |
| 10⁷, 10⁸, 10¹⁰ | "ten million", "a hundred million", "ten billion" |
| NP-complete | "N-P complete" |
| FFT | "F-F-T" (once, after "fast Fourier transform") |
| a₁ … aₙ | "a one through a n" |
| ⟨…⟩ | not read |
| ≈ 1163 | "about eleven hundred and sixty-three" |
| 43.4, 43.7 | "forty-three point four", "forty-three point seven" |

- All numbers in the voiceover are written as words, so the TTS doesn't guess. The `{sN}` marks and `<gap 4>` are stripped from the spoken text by the TTS tool and kept as cue times.
- No audio tags. If a draft reads a line flat, add at most one tag to that scene, and reset with a neutral tag after it (tag bleed).

---

## Appendix C: Build plan for Manim CE

A Manim project in `products/the-slower-computer-wins/manim/`, **with new narration**. The calculus videos reused recordings, so this is the first Manim video to need a TTS step.

```
manim/
  kit.py             copied from products/close-enough/manim/kit.py and cut down (below)
  narration/F01.txt … F37.txt   the voiceover above, with {sN} cues and <gap 4>
  audio/F01.mp3 + F01.js …      written by tools/tts.mjs (below)
  timing.json        built from audio/FNN.js by tools/timing.mjs
  sfx/               tick, chime (and nothing else), copied from close-enough/manim/sfx
  fonts/             Figtree, JetBrains Mono, Noto Sans, copied from close-enough/manim/fonts
  scenes/f01.py … f37.py        one Scene class per slide: F01 … F37
  tools/render.sh, timing.mjs, words.py, stills.py, concat.py, meta.py, tts.mjs
  out/the-slower-computer-wins.mp4, chapters.txt, .srt, thumbnail.png
```

1. **Environment:** `tools/manim/.venv` at the repo root (Manim CE 0.22.1). `render.sh` finds it itself; run `stills.py`, `concat.py` and `meta.py` with `tools/manim/.venv/bin/python`.
2. **Copy unchanged:** `tools/render.sh`, `tools/words.py`, `fonts/`, the two sfx.
3. **Copy and change:**
   - `tools/timing.mjs`: loop to 37.
   - `tools/stills.py`, `tools/concat.py`, `tools/meta.py`: `SLUG = "the-slower-computer-wins"`, `FIDS` F01 … F37, and the 11 `SECTIONS`: `("Cold open", 2), ("What an algorithm is", 4), ("Correct", 2), ("Where algorithms work", 4), ("Many candidates, few answers", 6), ("Structures, technique and hard problems", 6), ("Infinitely fast?", 2), ("n against log n", 5), ("How far a century goes", 2), ("A technology", 3), ("Outro", 1)`. `meta.py`'s `assert k == 35` becomes 37.
   - `kit.py`: keep the palette, fonts, `T`/`N`/`X`/`note`/`mixed`, `check`/`cross`/`card`/`boxed`/`bg_rect`, `dot`, the `Kit` mixin (`at`, `room`, `fit`, `sfx`, `ring`, `countdown`, `finish`) and `Base`. Replace `SECTIONS` and its `assert` (37). Drop `Machine`, the crease, the tolerance pair, `hatched_half`, `lobes`, `view`, `iso`, `wire_sphere`, `Base3D`, `BaseLT` and `BaseCam`. Add `Cabinet(name, rate, lamps)` (recurring element 3), `InstanceStrip(values, tags)` (4), `Meter(value, caption)` with a `roll_to(value)` animation that `ReplacementTransform`s changed digits only (5), and `RaceClock()` (the S0.1 device and its callbacks).
   - **New base for S3.1:** `class BaseZoom(Kit, ZoomedScene)`. Its `add_chrome` must keep the chrome out of the zoomed camera's view, and the zoomed display gets an opaque backing so the bar under it doesn't show through.
4. **Narration, new:** copy `tools/tts.mjs` from a Remotion project (`products/rtic-guide/part1/video/tools/tts.mjs`) and adapt it to read `narration/FNN.txt` and write `audio/FNN.mp3` plus `audio/FNN.js` in the calculus format (`window.NARR["F01"] = {duration, cues: {s1: …}, gaps: [{at, d}], words: [{w, s}], …}`), which `timing.mjs` already reads. Draft with `eleven_multilingual_v2`; voice the final with `eleven_v4` (`--final`). Check the spoken forms (Appendix B) by ear on the drafts before the final.
5. **Timing:** every step uses `self.at(key)` on a cue (`'s2'`) or on a word's recorded start (`'14.08s'`); after the final voicing, `tools/words.py F05` lists the words with times, to turn this outline's quoted words into keys. `self.countdown()` plays the ring over `gaps[0]` in F23, F31 and F32. `self.finish()` ends each scene at its duration + 0.3 s.
6. **Showpieces, to test before building their scenes** (tiny `-ql` renders in the scratchpad, then a 1920×1080 still each):
   - **S3-1 (F09) `ZoomedScene`:** `zoom_factor` so the 15-letter window fills the display; the letters are real `Text` on the bar (only the window's few hundred, not 3 billion), positioned under the frame's path.
   - **S4-3 (F15) `DiGraph`:** `change_layout` to an explicit position dict (one row, the valid order bracket, bolt, wheel, axle, frame, cart), not a networkx layout, so the order is fixed run to run. Check the arrow tips redraw as the vertices move (the calculus videos found that `Graph` edges needed per-frame redraws in one case).
   - **S4-4 (F16) `ConvexHull`:** `Transform(Circle(...), ConvexHull(*nail_points))`; both are given the same number of points, or the morph blobs. If it does, `Circle` → `Polygon` with the hull's 8 vertices plus interpolated points.
   - **S7-2 (F28) `ValueTracker`:** the crossover readout takes integers from a precomputed table keyed by c₁ (5, 44, 589 at the three stops; a computed value in between), never a float; the region uses `Axes.get_area` rebuilt each frame.
   - **S8-2 (F33) `LogBase`:** `Axes(x_range=[0, 32, 4], x_axis_config={"scaling": LogBase(custom_labels=True)})`. Check that bars from n = 9 to 17 are visible at all (they are tiny on 32 decades); if not, give the 2ⁿ and n! rows a magnified tick under them, not a different scale.
7. **Order:** stills first, at every cue and every quoted word in this outline (low quality for layout; full size for the showpieces). Review them against this outline and the restraint rules: one moving idea; nothing moving in silence; only the ring moving in a gap; the top-right clear under the ring; the meter clear of the chrome; real subscripts; 1/2 not ½; ⇒ not ⟹. Then render all 37 (`tools/render.sh full F01 … F37`, one at a time), then `concat.py`, then `meta.py`.
8. **Not part of this plan:** publishing, uploading and committing.

---

## Appendix D: Decisions

- **Manim, at the user's request.** The repo's default is Manim for maths videos and Remotion for the rest, and this chapter is mostly not maths. It was asked for in the Manim style, so it is built that way; its maths (growth rates, the race, the crossover, the log chart) is where Manim's showpieces earn their place.
- **One video, not two.** The chapter is ten pages; at ~19½ min it fits one video. A split after S5 (≈ 12 min and ≈ 7½ min) is possible if wanted.
- **The race opens and closes the video.** The source keeps it for §1.2; here it is the cold open and the title, because it is the chapter's most vivid single claim, and it is paid off with the real arithmetic in S7.3.
- **The exercises:** three became pause beats (1.1-4, 1.2-2, 1.2-3), and Problem 1-1 became S8.2, shown for its second and century columns only. The open-ended ones (1.1-1, 1.1-2, 1.1-3, 1.1-5, 1.2-1) have no single answer to check, so they are dropped. S9.2 effectively answers 1.2-1.
- **Insertion sort and merge sort are named but not taught.** The source only gives their running times here; how they work isn't in these pages. The video doesn't animate either algorithm's mechanism. S1.1's three steps are a schematic sort, labelled *illustration*.
- **The cabinets are not people.** "The world's craftiest programmer" and "an average programmer" are said by the voice and shown only as the cards' contents (*hand-tuned machine code*, *high-level language*), never as figures.
- **The NP-complete web in S5.3** is a picture of "if one, then all", not a map of real reductions; four of its cards are named with well-known NP-complete problems and the rest are blank.
- **Open choices for the user:**
  - The title. Alternatives: *Smarter Beats Faster*; *A Thousand Times Slower*; *Faster Than the Hardware*.
  - Whether S5.6 (parallelism) should stay; it is the least connected beat.
  - Whether to keep the fog map in S9.3 or end S9 on the strata (S9.2).

---

## Appendix E: Coverage

Every point in the chapter, where it is communicated, and how. "Spoken" means the voice says it; "on screen" means it is shown.

| Point | Page (PDF) | Slide(s) | How |
|---|---|---|---|
| Questions: what are algorithms, why study them, their role relative to other technologies | 26 | S0.2 | both |
| Algorithm: well-defined computational procedure, input → output | 26 | S1.1 | both |
| A sequence of computational steps transforming input into output | 26 | S1.1 | both |
| A tool for solving a well-specified computational problem; the problem states the input/output relationship; the algorithm a specific procedure | 26 | S1.2 | both |
| The sorting problem: input ⟨a₁…aₙ⟩; output a permutation, nondecreasing | 26 | S1.3 | both |
| Example instance ⟨31, 41, 59, 26, 41, 58⟩ → ⟨26, 31, 41, 41, 58, 59⟩ | 26 | S1.3 | both |
| Instance: the input satisfying the problem's constraints | 26 | S1.3 | both |
| Sorting is fundamental (an intermediate step); many good sorting algorithms | 27 | S1.4 | both |
| Best sort depends on number of items, presortedness, value restrictions, architecture, storage (memory, disks, tapes) | 27 | S1.4 | both |
| Correct: halts with the correct output for every instance; solves the problem | 27 | S2.1 | both |
| Incorrect: may not halt, or halts with a wrong answer | 27 | S2.1 | both |
| Incorrect algorithms can be useful with a controlled error rate (large primes) | 27 | S2.1 | both |
| Ordinarily concerned only with correct algorithms | 27 | S2.1 | spoken |
| Specified in English, as a program, or as hardware; must be precise | 27 | S2.2 | both |
| Human Genome Project: base pairs, databases, analysis tools; savings in time and money | 27 | S3.1 | both (gene count dropped, A.2) |
| Internet: routes for data; search engines | 27–28 | S3.2 | both |
| E-commerce: privacy; public-key cryptography, digital signatures; numerical algorithms and number theory | 28 | S3.3 | both |
| Allocating scarce resources: oil wells, campaign advertising, airline crews, ISP resources; linear programming | 28 | S3.4 | both |
| Shortest route on a road map; huge numbers of routes; model as a graph; shortest path; efficient | 28 | S4.1 | both |
| Longest common subsequence: subsequence definition and example; similarity (DNA); 2ᵐ, 2ⁿ subsequences; dynamic programming | 28–29 | S4.2 | both |
| Topological sort: parts before the parts that use them; n! orders; factorial beats exponential; efficient | 29 | S4.3 | both |
| Convex hull: smallest convex polygon; nails and rubber band; vertices where it turns; 2ⁿ subsets and their order; good methods | 29 | S4.4 | both |
| Two characteristics: many candidates, mostly wrong; practical applications (trucking/rail, internet routing, New York to Boston directions) | 29 | S4.5 | both |
| Not every problem has candidates: DFT, time to frequency domain; signal processing, compression, multiplying polynomials and integers; FFT; hardware circuit | 30 | S4.6 | both |
| Data structures: store and organize for access and modification; no single one best | 30 | S5.1 | both |
| Technique: design your own, show correctness, understand efficiency; problem-specific vs general techniques (with examples) | 30 | S5.2 | both |
| "Cookbook" use | 30 | S5.2 | spoken ("recipes in a cookbook") |
| Efficiency usually means speed | 30 | S5.3 | both |
| NP-complete: none found efficient, none proved impossible; one efficient ⇒ all; similar to easy problems, small change, big difference | 30–31 | S5.3 | both |
| Why know NP-completeness: arises often; avoid fruitless search; go for good, not best | 31 | S5.4 | both |
| Delivery trucks and the travelling-salesman problem; NP-complete; approximation algorithms | 31 | S5.4 | both |
| Parallelism: clock speeds stalled; power density superlinear; multicore as parallel computers; multithreaded algorithms; championship chess program | 31 | S5.6 | both |
| Exercise 1.1-1 (example needing sorting or hull) | 32 | — | dropped: open-ended |
| Exercise 1.1-2 (other measures of efficiency) | 32 | — | dropped: open-ended (S6.2 names time and space) |
| Exercise 1.1-3 (a data structure's strengths and limits) | 32 | — | dropped: open-ended (S5.1 shows one comparison) |
| Exercise 1.1-4 (shortest path vs TSP) | 32 | S5.5 | pause beat |
| Exercise 1.1-5 (best vs approximately best) | 32 | — | dropped: open-ended (S5.4 makes the distinction) |
| If computers were infinitely fast: still show termination and correctness; any correct method; easiest, well engineered | 32 | S6.1 | both |
| Time and memory are bounded resources; efficiency in time or space | 32 | S6.2 | both |
| Algorithms differ in efficiency more than hardware and software do | 33 | S7.1 | both |
| Insertion sort c₁n², merge sort c₂ n lg n, lg = log₂, c₁ < c₂ | 33 | S7.1 | both |
| c₁·n·n against c₂·n·lg n; lg 1000 ≈ 10, lg 10⁶ ≈ 20 | 33 | S7.1 | both |
| Insertion faster for small n; always a crossover however small c₁ | 33 | S7.2 | both |
| The race: 10⁷ numbers, 80 MB, A 10¹⁰ / 2n², B 10⁷ / 50 n lg n, 20,000 s vs ≈ 1163 s, 17× | 33–34 | S0.1, S7.3 | both |
| 10⁸ numbers: > 23 days vs < 4 hours; advantage grows with n | 34 | S7.4 | both |
| Algorithms as a technology; total system performance; advances | 34 | S9.1 | both |
| Other technologies (architecture, GUIs, OO, web, networking); route-planning service needs algorithms (routes, maps, addresses) | 34 | S9.2 | both |
| Even without algorithmic content: hardware design, GUI design, network routing, compilers/interpreters/assemblers | 34–35 | S9.2 | both |
| Larger problems than ever; differences show at large sizes | 35 | S9.3 | both |
| Algorithmic knowledge separates skilled programmers from novices; "much, much more" | 35 | S9.3 | both |
| Exercise 1.2-1 (application needing algorithms) | 35 | S9.2 | answered by example |
| Exercise 1.2-2 (8n² vs 64 n lg n) | 35 | S7.5 | pause beat |
| Exercise 1.2-3 (100n² vs 2ⁿ) | 35 | S8.1 | pause beat |
| Problem 1-1 (largest n per time and f(n)) | 35–36 | S8.2 | second and century columns, both |
| Chapter notes: other textbooks | 36 | — | dropped: citations, and no people named |
| Part I introduction (what later chapters cover) | 24–25 | — | dropped: about the book's structure |

---

## Appendix F: Device ledger

One line per slide: its main device, and its showpiece if any. The recurring elements (chrome, countdown ring, the two cabinets, the instance strip, the candidate meter) are not counted as devices; callbacks are marked.

| Slide | Main device | Showpiece |
|---|---|---|
| S0-1 | the race clock: one dial, two hands, B's stopping at 19.4 min and A's going round past 5 h (first use) | — |
| S0-2 | the method cards turned face out of the opened cabinets; question labels tied to a shelf | — |
| S1-1 | the state ledger: each step writes the next line | — |
| S1-2 | a keyhole cut to the problem, and several keys that open it | — |
| S1-3 | the depot's pigeonhole rack, parcels flying to their rank (first use) | — |
| S1-4 | a selector desk of five sliders, the lit method card hopping | — |
| S2-1 | every instance through a gate; a spinner that never stops; an error-rate dial | — |
| S2-2 | one procedure in three scripts leaving one trace; the vague script leaves none | — |
| S3-1 | a magnifier sliding along three billion letters | `ZoomedScene` |
| S3-2 | routes lighting on a network; the card-catalogue jump | — |
| S3-3 | open padlocks handed out, one key opens them | — |
| S3-4 | a feasible region and an objective line sliding to its best corner | — |
| S4-1 | the city grid: routes drawn and erased, the meter rolling to 1,262,816, then map → graph (first use) | — |
| S4-2 | letters punched out of a strip; threads tied between matching letters; a table filling | — |
| S4-3 | a tangle of parts combing out into one row | `DiGraph` + `change_layout` |
| S4-4 | a rubber band snapping tight round the nails | `ConvexHull` |
| S4-5 | four meter readings poured into a haystack with one glowing needle; the city grid's path ridden by van, packet and car (callback to S4-1) | — |
| S4-6 | a wave unwoven into strands that fall as frequency bars; a butterfly network as wiring | — |
| S5-1 | two shelves (array, chain) given the same two jobs | — |
| S5-2 | the recipe box runs out; a workbench with tools and problem plates | — |
| S5-3 | a web of threads lighting all at once from one card; two cards differing in one word | — |
| S5-4 | the delivery depot's two loops, best and approximate (first use) | — |
| S5-5 | the path laid over the loop (callbacks to S4-1 and S5-4); countdown ring (recurring) | — |
| S5-6 | a chip warming to red that splits into cores to cool; a task tree forking onto them | — |
| S6-1 | a checklist where the speed boxes vanish and halts / correct stay | — |
| S6-2 | the ∞ falls off the dial; two budget jars | — |
| S7-1 | two tape measures, n and lg n, pulled out side by side | — |
| S7-2 | the crossover that won't go away as c₁ shrinks | `ValueTracker` + `always_redraw` |
| S7-3 | each cabinet prints its arithmetic on a paper tape; the race clock replays (callback to S0-1) | — |
| S7-4 | a wall calendar tearing for A, a watch for B; the advantage line | — |
| S7-5 | a balance beam weighed at n = 43 and 44; countdown ring (recurring) | — |
| S8-1 | two columns of stacked chips rebuilt for each n; countdown ring (recurring) | — |
| S8-2 | each running time's reach stretched from a second to a century | `Axes` with `LogBase` |
| S9-1 | a two-piston engine, hardware and algorithms, driving one flywheel | — |
| S9-2 | a cross-section under an app, every stratum holding algorithms | — |
| S9-3 | a fog-covered map cleared by what you know; the advantage line (callback to S7-4) | — |
| S10-1 | the pigeonhole rack (callback to S1-3); the race clock read again with labelled hands (callback to S0-1) | — |
