**Split on 2026-12-17.** This one-video outline was split into two standalone videos: part 1, *Sorted So Far* (`part1/OUTLINE.md`: S0–S6 with a reworded S0.2 and a new outro; 20 slides in 8 sections, ≈ 12:02), and part 2, *Cut the Deck* (`part2/OUTLINE.md`: a new two-slide cold open, then S7–S12 renumbered S1–S6 and a new outro; 21 slides in 8 sections, ≈ 12:51). The part outlines are the ones to build from. This outline is kept as it was, as the record of the whole chapter in one video; its runtime and check-count figures are for that single video (`check/check.py` now checks the part outlines: 148 checks).

# Sorted So Far *(working title)*
### How to write an algorithm down, prove it correct, count its steps, and beat it by dividing the work

*An outline for one explainer video of Cormen, Leiserson, Rivest & Stein, Introduction to Algorithms, 3rd ed. (MIT Press, 2009; `material/Intro-to-Algs.pdf`), Chapter 2, "Getting Started": §2.1 Insertion sort (with the pseudocode conventions), §2.2 Analyzing algorithms, §2.3 Designing algorithms (§2.3.1 the divide-and-conquer approach, §2.3.2 analyzing divide-and-conquer algorithms), the exercises, Problems 2-1 to 2-4 and the chapter notes. Book pp. 16–42, PDF pp. 37–63 (PDF page = book page + 21). Bracketed tags such as [§2.1] name the source and are for the builder only. Every number on screen or in the voice is recomputed by `check/check.py` (118 checks, all passing; Appendix A).*

A rendered video (Manim Community Edition 0.22.1, 1920×1080, 30 fps) of 38 scenes, with a new ElevenLabs voiceover: Clyde, `eleven_multilingual_v2` for drafts and `eleven_v4` for the final.
- **It is standalone.** It assumes no other video and never mentions one. The screen and the voice never say "the book", "the chapter", "section", "figure", "exercise", "problem 2-4", "appendix", a chapter number, "next video" or "the authors". The source's forward pointers ("Chapter 3", "Chapter 4", "Appendix A", "Chapter 5") are dropped. Θ is used informally, as the source does here, and is glossed once as *grows like*; it is never defined with constants.
- **No people are named or drawn**, and no citations from the chapter notes.
- **Every number is exact** and recomputed by `check/check.py` (Appendix A). Numbers rounded for display carry ≈ or "about". Pictures that are not in the source (the real-language code card, the database, the five-vertex graph, the 720-order histogram, the two card piles in S7.3, the 32-leaf tree, the 1,000-key search) carry a small *for example* or *illustration* label.
- **It corrects or sharpens four things in the source** (Appendix A.2): the word-size claim (c lg n bits with c = 1 cannot hold n), the average-case t_j ("about j/2"; exactly (j+1)/2), the bottom-up picture of merge sort (true merges, not the true call order), and the loose comparison of pseudocode loops with Python's.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after the audio, then a 0.3 s hold; no end holds).
- **Three pause beats,** S5.5, S9.3 and S11.3, each a `<gap 4>` in the voiceover with the 4-second countdown ring top-right, a tick each second and a chime when it empties. During the gap only the ring moves, and nothing else sits in the top-right corner while it is up.
- **One animation per slide.** Each scene is one slide, and its animation is written directly under it (*Animation, slide S4-1 · …*). Steps are keyed to the voiceover's cues (*s2*) and to quoted words (*on "sentinel"*), **in the order the narration speaks them**; the recording's word timestamps fix the times. The rules for those animations:
  - Each one shows the idea the narration is on at that moment. None is decoration.
  - At most one moving idea at a time, and it moves only while the narration is on it. Nothing moves while nothing is said.
  - At least ~0.6 s between two keyed steps, and no multi-step move planned in under a second. Where the voice names several things quickly (the five spoken pairs in S5.5, the runs in S9.2), each step lands on its own word and lasts ≤ 0.5 s.
  - Every procedure shown runs for real: each array state, merge order, tally and count on screen is the one `check.py` computes (Appendix A).
  - **Plain diagram motion is the main language.** Where a slide uses a metaphor, it comes from **a card table**: a felt table, face-down piles, a fan of cards in the hand, a cut card, the floor of a pile. Never a casino: no chips, no dealer, no shoe.
  - **No device is used twice** in this video, except the six recurring elements below and the callbacks named as callbacks: the three spots on the felt (S0.2, recalled in S13.1), the dot triangle (S5.3, recalled in S13.1), the bush (S10.4, recalled in S13.1), the merge of Figure 2.3 (S8.2, recalled in S9.2 and S12.2).
  - **Nothing repeats an earlier video's signature device**, nor any device in the companion video's ledger (Appendix F of `products/the-slower-computer-wins/OUTLINE.md`): no race clock, no cabinets, no pigeonhole rack, no rolling-digit meter, no state ledger, no balance beam, no stacked chip columns, no tape measures, no `ZoomedScene`, no `DiGraph.change_layout`, no `ConvexHull`, no `ValueTracker` crossover, no log axis. And from the calculus outlines: no conveyor, no glow on outliers, no line-to-curve morph, no staircase outline, no stamp, no protractor, no card gallery as the outro, no camera tipping edge-on, no grid crushed onto a line, no terms gliding through `TransformMatchingTex`. Formulas change by `ReplacementTransform` of the changed part only. Verdicts are small ✓ and ✗ marks beside a number or a shape, never a slide's main idea.
  - **Kept clear for the asymptotic-notation video:** no shaded band between two bounding curves, and no threshold marker on a plotted axis. S6.2 shows growth by the sizes of numbers and terms, not by curves on axes.
- **Showpiece moves:** exactly five, each used once, for one meaning, on the slide where it means most. None is a Chapter 1 showpiece:
  - **A hand-built pseudocode listing with a moving line highlight** (S1-3): a lilac bar walks INSERTION-SORT line by line as it runs on ⟨5, 2, 4, 6, 1, 3⟩, with j, i and key in a register panel and the array changing beside it. *The program counter, made visible.*
  - **A `Brace` whose span and label rewrite themselves** (S2-1): the brace under A[1 .. j−1] stretches as j goes 2, 3, 4, 5, 6, and its label rewrites, `A[1..1]` → `A[1..5]`, while a ghost row above shows the keys that started there. *The loop invariant's region, growing and staying true.*
  - **A `MobjectTable`** (S5-1): the cost × times table, with the listing's own lines as its first column; each row's product slides out into T(n). *Running time as bookkeeping.*
  - **`ArcBetweenPoints` flows** (S8-2): each of MERGE's eight basic steps draws an arc from L[i] or R[j] up to A[k], and the card rides it; the eight arcs stay as traces. *One arc per step: n steps for n cards, so merging is linear.*
  - **A `Graph` with `layout="tree"`** (S10-2): T(n) expands into the recursion tree for 2T(n/2) + cn, level by level, with each level's sum, cn, set at its right. *Where the n lg n comes from.*

  Everything else is plain Manim motion: `Create`, `Write`, `FadeIn`/`FadeOut`, `.animate`, `GrowArrow`, `GrowFromEdge`, `Rotate`, `MoveAlongPath` on straight or angular paths, `ReplacementTransform`, `TransformFromCopy`, `LaggedStart`, `Indicate`, `Circumscribe`, `Wiggle`. Rules for the rest of the video:
  - No other slide moves a highlight through a listing. Elsewhere listings are static; lines are pointed at by lilac margin bars or underlines.
  - No other slide uses `Brace` or `BraceLabel`. Other spans use straight slate brackets (three `Line`s).
  - No other slide uses a `Table` mobject. The short columns in S10.3 are plain text.
  - No other slide uses `ArcBetweenPoints`, `CurvedArrow` or any arc path. Every other card move is a straight slide or an angular hop (S12.2).
  - No other slide uses a `Graph` mobject. The trees in S7.1, S10.3, S10.4, S12.1 and S12.2 are plain `Line`s and `Dot`s.
  - No slide moves the camera, and there is no `ThreeDScene` in this video.
- **Labels:** anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A lists them.
- **Maths on screen:** `MathTex`, with real subscripts (`c_1`, `t_j`, `a_i`), `A[1\,..\,j-1]` for subarrays, `\lg n` with a one-time caption *lg = log base 2* (S10.3), `\Theta(n^2)`, `\lfloor (p+r)/2 \rfloor`, `\infty`. Fractions are `\tfrac{n}{2}` or n/2, never ½. Use ⇒ (`\Rightarrow`) where an arrow is needed, never ⟹.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | About **23 min**: 38 scenes in 14 sections (cold open, 12 sections, outro), three 4 s pauses. 18,197 characters of voiceover at 13.5 per second is 22:28, plus 12 s of pauses and ~0.6 s per scene (23 s), **≈ 23:03**. Longer than the companion video because the chapter is 27 pages with two algorithms, two correctness proofs and two analyses. |
| **Assumed audience** | Someone who can program a little and knows what sorting is. It needs no proofs beyond "a base case and a step", and no logarithms beyond "how many times you can halve n". |
| **Thesis** | An algorithm can be written down precisely, proved correct with a loop invariant (true at the start, kept by each pass, useful at the end), and measured by counting how many times each line runs. Counting insertion sort's lines gives a linear best case and a quadratic worst case; keeping only the growth rate gives Θ(n²). Dividing the work instead (split, sort each half, merge) gives merge sort, whose recursion tree has lg n + 1 levels each costing cn, so it runs in Θ(n lg n) and wins on large inputs. |
| **One-line answer** | Insertion sort keeps its left part "sorted so far" and costs Θ(n²) in the worst case; merge sort's tree is lg n + 1 levels of cn, so Θ(n lg n). |

**Terminology (each gets a plain-English caption the first time it is said):**
- **Insertion sort**, **key**, **array**, **subarray** `A[1..j]`, **in place**, **pseudocode**.
- **Loop invariant**, **initialization**, **maintenance**, **termination**, **induction** (base case, inductive step).
- **Block structure**, **loop counter**, **comment**, **object**, **attribute**, **pointer**, **NIL**, **pass by value**, **short-circuit**.
- **Random-access machine (RAM)**, **instruction**, **word**, **input size**, **running time**, **primitive step**, **cost** `c_i`, **t_j**.
- **Best case**, **worst case**, **average case**, **linear**, **quadratic**, **order of growth**, **leading term**, **Θ** (informally: *grows like*).
- **Incremental**, **recursive**, **divide and conquer** (divide, conquer, combine), **merge**, **merge sort**, **sentinel**, **bottoms out**.
- **Recurrence**, **recursion tree**, **level**, **leaf**, **lg n** (log base 2).
- **Selection sort**, **bubble sort**, **linear search**, **binary search**, **inversion**.

### Notation on screen
- **The array** as Figure 2.2 draws it: cells with their index above, in dim mono; `A[i]`, `A[1\,..\,j-1]`, `A[p\,..\,q]`.
- **The listings** as the source prints them: small-caps procedure names (INSERTION-SORT(A), MERGE(A, p, q, r), MERGE-SORT(A, p, r)), bold keywords (**for**, **to**, **while**, **and**, **if**, **else**, **let**, **downto**), italic variables, `=` for assignment, `//` for comments, dim line numbers.
- **Running times:** `T(n)`, `c_1 n + c_2(n-1) + \dots`, `\sum_{j=2}^{n} t_j`, `an + b`, `an^2 + bn + c`, `\Theta(n^2)`, `\Theta(n \lg n)`.
- **The recurrence:** `T(n) = \begin{cases} c & n = 1 \\ 2T(n/2) + cn & n > 1 \end{cases}`.
- **Never more than ~3 lines of formal definition** on screen at once. Lists build one item at a time.
- **Big numbers** in JetBrains Mono with comma grouping (`1{,}503{,}496`), powers of ten in `MathTex` (`10^{11}`).

### Visual language
- **Ground and type,** as in the companion kit: near-black ground `#16181d`, warm ink `#ebe7e0`, dim ink `#8b919c`, hairline `#343a46`, grid lines `#262b34` (also the felt of the card table). Prose in **Figtree**; numbers, indices, tallies and registers in **JetBrains Mono**; maths and pseudocode in **`MathTex`** (TinyTeX). Noto Sans covers any symbol Figtree lacks (⟨ ⟩, ≤, ∞, ⇒ in captions).
- **Colour code:**
  - **blue `#6aa9ff`:** inputs: unsorted keys, the pile on the table, the array before it is sorted;
  - **amber `#ffbf5e`:** outputs: the sorted part ("sorted so far"), merged runs, final answers; and the countdown ring;
  - **lilac `#b39dff`:** algorithms and procedures: listings, the moving line highlight, margin bars, the cut card, the merge arcs, the `j` marker;
  - **teal `#5fd3e0`:** measurement: costs `c_i`, `t_j`, tallies, comparisons, level sums, counts, the register panel;
  - **red `#ff6b6b`:** failure: a loop test that fails, a rejected instruction, a sort that isn't a permutation, negative totals;
  - **green `#5fd99a`:** checked: an invariant that holds, a correct result;
  - **paper `#c9ced6`** for plain numbers and **slate `#9aa3b5`** for frames, cells, face-down card backs, trees and unlit things;
  - **the key cell** is ink-filled (`#ebe7e0`) with ground-coloured text, as Figure 2.2's black cell is.
- **Motion:** one new idea per beat; formulas change in place, never cut; every definition is followed at once by a worked instance with real numbers or a real picture.

### Recurring elements (not counted as devices)
1. **The chrome:** a section pill top-left and a segmented progress bar along the bottom, one segment per scene grouped by section, the current one lit (the companion kit's `chrome`).
2. **The countdown ring:** amber, 4 s, top-right, a tick per second and a chime when it empties. S5.5, S9.3 and S11.3 only.
3. **The cards:** playing cards as Figure 2.1 draws them: a paper face with a large mono number and a small club pip, a slate rounded edge; a face-down card is slate with a fine diagonal hatch. A card turns face up by a quick horizontal squash and stretch (`stretch(0)` then back, 0.3 s), never by `Rotate`. They appear in S0.1 (the fan), S7.2 (the deck), S7.3 (two piles), S8.1 (the ∞ cards) and S13.1 (the fan).
4. **The array strip:** Figure 2.2's row of square cells, index numbers above in dim mono, values in blue mono; the sorted part tints amber; the key cell is ink-filled; a lilac `j` marker under the current position. Debuts in S1.1; used in S1.3, S2.1–S2.4, S5.2, S5.3, S8.1–S8.3.
5. **The listings:** INSERTION-SORT (8 lines), MERGE (17 lines) and MERGE-SORT (5 lines), on a slate card, typeset as in the source (Notation above). Static everywhere except S1.3's showpiece. Debuts in S1.2.
6. **The tally pad:** a small slate pad bottom-right with two rows, *tests* and *moves* (or one row, captioned), filled with teal tally marks in bundles of five (four strokes and a slash). Marks are drawn, never rolled like digits. S5.2, S5.3, S5.5, S11.1.

### Running examples (all from the source unless labelled; every figure in Appendix A)
- **Figure 2.1's hand:** 2♣, 4♣, 5♣, 10♣ in the hand, 7♣ inserted between 5 and 10. Dealt as 5, 2, 10, 4, then 7 (the order is an illustration; the hand is the source's).
- **Figure 2.2's array:** `⟨5, 2, 4, 6, 1, 3⟩ → ⟨1, 2, 3, 4, 5, 6⟩`. States at the start of each pass: j = 2 `5 2 4 6 1 3`; j = 3 `2 5 4 6 1 3`; j = 4 `2 4 5 6 1 3`; j = 5 `2 4 5 6 1 3`; j = 6 `1 2 4 5 6 3`. While-tests t_j = 2, 2, 1, 5, 4 (sum 14); moves 1, 1, 0, 4, 3 (sum 9 = its inversions).
- **Best and worst for n = 6:** sorted `⟨1..6⟩`: 5 tests, 0 moves; reversed `⟨6..1⟩`: 20 tests, 15 moves. With every line costing 1: best 5n − 4 = **26**, worst (3/2)n² + (7/2)n − 4 = **71**.
- **All 720 orders of six keys:** moves per order are 0 … 15 with counts 1, 5, 14, 29, 49, 71, 90, 101, 101, 90, 71, 49, 29, 14, 5, 1; average **7.5**.
- **Pause 1 (inversions):** `⟨2, 3, 8, 6, 1⟩` has five: (2,1), (3,1), (8,6), (8,1), (6,1); insertion sort makes 5 moves on it. Six keys at most 15.
- **The leading term (every cost 1):** n = 10: 150 of 181 (≈ 83 %); n = 100: 15,000 of 15,346 (≈ 98 %); n = 1000: 1,500,000 of 1,503,496 (> 99.7 %).
- **Order of growth (illustration):** 1000n² vs n³: n = 10: 100,000 vs 1,000; n = 10,000: 10¹¹ vs 10¹². The source's n³/1000 − 100n² − 100n + 3: at n = 1000 it is −99,099,997; at n = 10⁶ the cube term (10¹⁵) is ≈ 9.99999 times the other terms' total.
- **Two card piles (illustration, Figure 2.1's cards):** `⟨2, 7, 10⟩` and `⟨4, 5⟩` merge as 2, 4, 5, then the right pile is empty and 7, 10 follow: 5 basic steps.
- **Figure 2.3's merge:** MERGE(A, 9, 12, 16) on `A[9..16] = ⟨2, 4, 5, 7, 1, 2, 3, 6⟩`: L = ⟨2, 4, 5, 7, ∞⟩, R = ⟨1, 2, 3, 6, ∞⟩; the eight steps take 1 (R), 2 (L), 2 (R), 3 (R), 4 (L), 5 (L), 6 (R), 7 (L); r − p + 1 = 8. State (e), k = 13: A[9..12] = 1 2 2 3, L[i] = 4, R[j] = 6.
- **MERGE-SORT's split:** p = 1, r = 5: q = 3, so ⌈5/2⌉ = 3 keys left, ⌊5/2⌋ = 2 right.
- **Figure 2.4:** `⟨5, 2, 4, 7, 1, 3, 2, 6⟩` → runs `2 5 | 4 7 | 1 3 | 2 6` → `2 4 5 7 | 1 2 3 6` → `1 2 2 3 4 5 6 7`.
- **Pause 3:** `⟨3, 41, 52, 26, 38, 57, 9, 49⟩` → `3 41 | 26 52 | 38 57 | 9 49` → `3 26 41 52 | 9 38 49 57` → `3 9 26 38 41 49 52 57`.
- **Figure 2.5 drawn for n = 8:** 15 nodes, 4 levels, each level 8c, total 32c = 8c·3 + 8c. n = 1024: 11 levels.
- **T(2) = 2, T(n) = 2T(n/2) + n:** T(2, 4, 8, 16) = 2, 8, 24, 64 = n lg n.
- **Selection and bubble (illustration):** column `⟨3, 6, 1, 5, 2, 4⟩`; n = 6 always 15 comparisons. Not-a-permutation "sort": `⟨3, 1, 4, 1⟩ → ⟨1, 1, 1, 1⟩`.
- **Small leaves (illustration):** n = 32, k = 4: 8 bundles, 3 rounds of merging.
- **Search (illustration):** linear search on n = 1000: worst 1000 checks, average 500.5; binary search at most 10 checks.
- **Pause 2 (illustration):** inserting 3 into `⟨2, 4, 5, 7, 9, 11, 12, 15⟩` by binary search: 3 probes, then 7 moves. Reversed six keys: still 15 moves.
- **Counting inversions:** Figure 2.3's merge jumps 4 + 3 + 3 + 1 = 11; Figure 2.4's array has 2 (left half) + 1 (right half) + 11 (across) = **14**.
- **Machine model:** n = 1,000,000: lg n ≈ 19.93, about 20 bits. Input size of 1234 × 5678: 11 + 13 = 24 bits (illustration).

### Pause beats (4 s countdown ring each)
1. **S5.5, Find the inversions.** List the five inversions of ⟨2, 3, 8, 6, 1⟩. *(Two and one, three and one, eight and six, eight and one, six and one. Insertion sort's moves equal the inversions; reverse order has the most, n(n−1)/2.)* [Problem 2-4 a–c]
2. **S9.3, Before the last merge.** Merge sort on ⟨3, 41, 52, 26, 38, 57, 9, 49⟩: the two sorted halves just before the last merge. *(⟨3, 26, 41, 52⟩ and ⟨9, 38, 49, 57⟩, from runs 3 41, 26 52, 38 57, 9 49; then ⟨3, 9, 26, 38, 41, 49, 52, 57⟩.)* [Exercise 2.3-1]
3. **S11.3, Binary search inside insertion sort.** Does finding each key's place by binary search make insertion sort Θ(n lg n)? *(No: the comparisons drop to about lg j per key, but every bigger key still moves one place right, so reverse order still costs n(n−1)/2 moves: Θ(n²).)* [Exercise 2.3-6]

### YouTube chapters (from the sections)
0:00 Cold open · Insertion sort · Why it works · Conventions · The machine we count on · Counting the steps · Order of growth · Divide and conquer · Merge, line by line · Merge sort · The recursion tree · Other sorts, other searches · Merge sort, tuned · Outro. (`meta.py` fills in the times from the render.)

---

## S0. Cold open (~1.0 min)

**S0.1: A hand of cards** [§2.1, Figure 2.1]
- Most people sort a hand of cards the same way: the left hand starts empty, the cards lie face down on the table.
- Take one card at a time, compare it with the cards in the hand from right to left, and slide it into place.
- At every moment, the cards in the hand are sorted.

*Voiceover (F01):*
> Pick up a hand of cards one at a time, and you probably sort it without thinking. {s1} Your left hand starts empty, and the cards lie face down on the table. {s2} You take one card at a time and slide it into its place. Five. Then two, in front of it. Then ten, at the end. Then four, between two and five. {s3} Now the seven. Compare it with the cards in your hand, from right to left: smaller than ten, bigger than five. {s4} So it goes between them. And at every moment, the cards in your hand are sorted.

*Animation, slide S0-1 · The fan that opens a gap*
- On "cards" a felt table (a wide rounded rectangle in `#262b34`, hairline edge) sets across the lower two-thirds of the frame. On "one at a time," a face-down pile (recurring element 3, its debut) sets on the felt's right, captioned *table*.
- s1: on "empty," an empty fan holder sets on the felt's left: five dashed card outlines in a shallow fan (each tilted −12° … +12° about a point below), captioned *left hand*. On "face down" the pile's top card edge catches a single slate highlight.
- **The device: a fan that opens a gap for each card.** s2: on "Five." the top card lifts, turns face up as it slides straight left (squash-flip, 0.5 s), and settles in the fan: 5♣. On "two," the next card turns up, 2♣; on "in front of it." the 5 slides one slot right and 2 drops into the gap it leaves. On "ten," 10♣ settles at the right end. On "four," 4♣ turns up; on "between two and five." 5 and 10 slide right together and 4 drops into the opened gap.
- s3: on "seven." the top card turns up, 7♣, and hovers above the fan's right end. On "smaller than ten," it hovers over the 10, and a teal `<` sets between them. On "bigger than five." it slides left over the 5, and a teal `>` sets.
- s4: on "between them." the 10 slides right, opening a gap, and the 7 drops into it; the two comparison marks fade. On "every moment," the five numbers light amber left to right (2, 4, 5, 7, 10), and on "sorted." a thin amber line underlines the fan.

**S0.2: Three questions**
- That method is insertion sort.
- Does it always work? How long does it take as the input grows? Is there a faster way?
- Proving, counting and comparing: the work of designing and analysing algorithms. A second sort, merge sort, wins on large inputs.

*Voiceover (F02):*
> That method has a name: insertion sort. {s1} But does it work every time, for every hand? {s2} How long does it take, as the hand gets bigger? {s3} And is there a faster way? {s4} Those three questions are what designing and analysing algorithms is about. Along the way, we'll build a second sort, merge sort, that wins on large inputs.

*Animation, slide S0-2 · Three spots on the felt*
- On "insertion sort." the fan from S0.1 shrinks to the felt's top-left corner, and a lilac label *insertion sort* sets under it.
- **The device: three marked spots on the felt, each waiting for its card** (recalled in S13.1). Three dashed slate card outlines set in a row across the felt as the first question begins.
- s1: on "every time," a card drops face up onto the first spot: *correct?*; on "every hand?" three small ghost fans of different sizes flicker round it.
- s2: on "How long" a card drops onto the second spot: *how long?*, with a small teal tally glyph; on "bigger?" a ghost fan beside it grows from 5 cards to 10.
- s3: on "faster way?" a card drops onto the third spot: *faster?*, with a lilac glyph of a deck cut in two.
- s4: on "designing" a dim caption sets under spot 3, *divide and conquer*; on "analysing" captions under spots 1 and 2, *loop invariant* and *count the steps*. On "merge sort," the third card gains a lilac line *merge sort*; on "large inputs." a small teal `n →` beside it.

---

## S1. Insertion sort (~1.7 min) *[§2.1]*

**S1.1: Keys in an array**
- Sorting: input ⟨a₁, …, aₙ⟩; output a permutation ⟨a′₁, …, a′ₙ⟩ with a′₁ ≤ … ≤ a′ₙ.
- The numbers to sort are the keys; they arrive as an array A[1 .. n].
- Insertion sort sorts in place: at most a constant number of keys are ever outside the array.

*Voiceover (F03):*
> Let's make it precise. The input is a sequence of n numbers, a one through a n. {s1} The output is a reordering of them, in which each number is no bigger than the next. {s2} The numbers being sorted are called keys, and they arrive in an array, A, with positions one through n. {s3} Insertion sort rearranges the keys inside that array, and keeps at most a constant number of them anywhere else at any time. That's called sorting in place.

*Animation, slide S1-1 · One spare pocket*
- On "sequence" `\textbf{Input: } \langle a_1, a_2, \dots, a_n \rangle` writes top-left in blue.
- s1: on "reordering" `\textbf{Output: } \langle a'_1, a'_2, \dots, a'_n \rangle` writes under it in amber; on "no bigger" the condition `a'_1 \le a'_2 \le \dots \le a'_n` writes beneath, each ≤ lighting in turn.
- s2: on "keys," six blue tokens `5 2 4 6 1 3` set in a loose row mid-screen, captioned *keys*. On "array," the array strip (recurring element 4, its debut) sets below them: six slate cells, and the tokens drop into them (`LaggedStart`, 0.8 s). On "one through n." the index row `1 … 6` lights teal left to right, and `A[1\,..\,n]` sets at the strip's left.
- **The device: one spare pocket.** s3: on "inside" a dashed slate outline draws round the strip, captioned *the array*. On "constant number" a single small slate pocket labelled *key* sets above the strip, outside the outline; the token 2 lifts into it and drops back. On "in place." the strip grows ghost copies to the right, to 12 cells and then 24, while the pocket stays one slot; caption *in place: the same few spare slots, however large n is*.

**S1.2: Pseudocode**
- Pseudocode uses whatever is clearest, even English; it ignores data abstraction, modularity and error handling.
- INSERTION-SORT(A): for j = 2 to A.length, take key = A[j]; move larger keys of A[1 .. j−1] one place right; drop key into the gap.

*Voiceover (F04):*
> We'll write algorithms in pseudocode. It says each step in whatever way is clearest, even in English. {s1} And it leaves out software engineering, like data abstraction, modularity and error handling, so the idea stands out. {s2} Here's insertion sort. {s3} For each position j from two to n, take the key at A of j. {s4} While the value to its left is bigger, move that value one place right. {s5} Then drop the key into the gap.

*Animation, slide S1-2 · The scaffolding falls away*
- **The device: a real program's scaffolding falls away, leaving the idea.** On "pseudocode." a slate code card sets at centre holding a fourteen-line insertion sort in a C-like language (*illustration*, tagged *real code*): a typed function header, a null-pointer check, a length check with an error return, braces on their own lines, typed declarations. On "English." one line inside the loop is replaced in place by a Figtree sentence: *insert A[j] into the sorted sequence A[1..j−1]*.
- s1: on "data abstraction," the type declarations tint red and drop off the card; on "modularity," the function header and the braces; on "error handling," the null and length checks. Each group falls straight down and fades. The remaining lines close up.
- s2: on "insertion sort." the remaining lines re-set as the INSERTION-SORT listing (recurring element 5, its debut): eight numbered lines, the English sentence now line 3's comment.
- s3: on "For each position j" a lilac margin bar sets beside lines 1–2, labelled *take the key*.
- s4: on "While the value to its left" a second lilac bar sets beside lines 4–7, labelled *make room*; on "one place right." line 6 underlines in lilac.
- s5: on "drop the key" a third bar sets beside line 8, labelled *drop it in*.

**S1.3: Insertion sort, running** [Figure 2.2]
- Figure 2.2: INSERTION-SORT on ⟨5, 2, 4, 6, 1, 3⟩. The key is taken from A[j], compared with the values to its left (line 5), larger values move right (line 6), the key drops in (line 8).
- Result ⟨1, 2, 3, 4, 5, 6⟩, sorted in place.

*Voiceover (F05):*
> Watch it run on five, two, four, six, one, three. {s1} First, j is two, so the key is two, and i starts at one. Five is bigger than the key, so five moves right, and i drops to zero. Now the loop test fails, and the key drops into place. {s2} Next, the key is four. It passes five, and lands after two. {s3} The key six is already bigger than five, so nothing moves. {s4} The key one has to pass six, five, four and two, all the way to the front. {s5} And the key three passes six, five and four, and stops just after two. {s6} One, two, three, four, five, six. Sorted, in place.

*Animation, slide S1-3 · The program counter walks the listing*
- On "Watch" the listing (recurring element 5) sets at the left; on "five, two, four, six, one, three." the array strip sets at the right with those values, and above it a teal register panel of three mono cells, `j`, `i`, `key`, all blank.
- **Showpiece: a hand-built listing with a moving line highlight.** A lilac bar (the line's bounding rectangle, fill opacity 0.18, lilac edge) sits on the line being executed. It moves with `.animate.move_to(...)` and `stretch_to_fit_height`, 0.35 s per move. Each move lands on its word:
  - s1 (j = 2, every line): on "j is two," line 1, register `j = 2`, cell 2 turns ink-filled (the key cell); on "the key is two," line 2, `key = 2`, a copy of the 2 rises into the register; on "i starts at one." line 4, `i = 1`, a teal caret under cell 1; on "Five is bigger" line 5, cell 1 tints teal with a `>`; on "five moves right," line 6, the 5 slides straight right into cell 2; on "drops to zero." line 7, `i = 0`, the caret steps off the strip's left end; on "test fails," line 5 again, and the bar's edge flashes red; on "drops into place." line 8, the 2 drops from the register into cell 1. Cells 1–2 tint amber.
  - s2 (j = 3): on "four." the bar jumps to line 2, `j = 3`, `key = 4`; on "passes five," it stretches to cover lines 5–7 (the while body, *the while band*) and the 5 slides right; on "lands after two." line 8, the 4 drops into cell 2. Cells 1–3 amber.
  - s3 (j = 4): on "six" line 2; on "bigger than five," line 5 with a red edge (the test fails at once); on "nothing moves." line 8, and the 6 drops back into cell 4, where it was. Cells 1–4 amber.
  - s4 (j = 5): on "one" line 2; on "six," "five," "four" and "two," the while band pulses once per word and that value slides one cell right; on "front." line 8, and the 1 drops into cell 1. Cells 1–5 amber.
  - s5 (j = 6): on "three" line 2; on "six," "five" and "four" the band pulses and each slides right; on "stops" line 5 with a red edge, the caret under the 2; on "after two." line 8, and the 3 drops into cell 3.
  - s6: on "One," the bar sits on line 1 a last time, `j = 7`, and fades; on each spoken number, one to six, that cell lights amber in turn. On "in place." the register panel's single `key` cell pulses once: the only spare slot used.

---

## S2. Why it works (~2.1 min) *[§2.1]*

**S2.1: Sorted so far**
- At the start of each pass of the for loop, A[1 .. j−1] (the hand) holds the keys originally in A[1 .. j−1], in sorted order; A[j] is the card being inserted, A[j+1 .. n] the pile still on the table.
- This is a loop invariant.

*Voiceover (F06):*
> Why does it always work? Look at the array at the start of each pass. {s1} Everything left of j, A of one through j minus one, is your hand: {s2} the keys that started there, now in sorted order. {s3} A of j is the card in your fingers, and the rest is the pile on the table. {s4} A statement that's true at the start of every pass is called a loop invariant. {s5} Here it is at j equals two, three, four, five and six. Each time, the sorted part holds exactly the keys that started there.

*Animation, slide S2-1 · The brace that rewrites itself*
- On "each pass." the array strip sets at the state for j = 2, `5 2 4 6 1 3`, cell 2 ink-filled, the lilac `j` marker under it.
- **Showpiece: a `Brace` whose span and label rewrite themselves.** s1: on "left of j," a slate brace grows under cell 1 with the label `A[1\,..\,j-1]`; on "your hand:" a small card-fan glyph sets above the bracketed cell.
- s2: on "started there," a dim ghost row sets above the strip, showing over the bracketed cells the keys that started there (`5`); on "sorted order." the bracketed cells tint amber and the brace's label rewrites to `A[1\,..\,1]`.
- s3: on "your fingers," the ink-filled cell 2 pulses; on "pile" cells 3–6 take a face-down hatch overlay, captioned *still on the table*.
- s4: on "loop invariant." a lilac card writes above the strip: *At the start of each pass, A[1..j−1] holds the keys that started in A[1..j−1], in sorted order.* The hatch fades.
- s5: the strip, the brace and its label rewrite at each spoken j (each a 0.5 s `Transform` of the brace to its new span and of the label to its new text): on "two," the brace pulses where it is; on "three," the strip shows `2 5 | 4 6 1 3`, brace over cells 1–2, label `A[1\,..\,2]`, ghost row `5 2`; on "four," `2 4 5 | 6 1 3`, `A[1\,..\,3]`, ghost `5 2 4`; on "five" `2 4 5 6 | 1 3`, `A[1\,..\,4]`, ghost `5 2 4 6`; on "six." `1 2 4 5 6 | 3`, `A[1\,..\,5]`, ghost `5 2 4 6 1`. The `j` marker steps right each time. On "exactly" the ghost values and the bracketed values pulse together (the same keys, in a different order), and a green ✓ sets at the label.

**S2.2: Three things to show**
- Initialization: true before the first iteration. Maintenance: true before one iteration ⇒ true before the next. Termination: at the end, the invariant gives a useful property.
- Like induction: initialization is the base case, maintenance the inductive step. Unlike induction, we stop when the loop ends.

*Voiceover (F07):*
> A loop invariant needs three things. {s1} Initialization: it's true before the first pass. {s2} Maintenance: if it's true before one pass, it's true before the next. {s3} Together, those make it true before every pass, like a proof by induction: a base case and an inductive step. {s4} Third, termination: when the loop ends, the invariant tells us something useful. {s5} Unlike induction, which goes on forever, we stop when the loop stops, and read off the answer.

*Animation, slide S2-2 · A ladder with a landing*
- **The device: a ladder that ends at a landing.** On "three things" a slate ladder draws at the left, five rungs, with a flat landing at its top; three empty tag outlines set at the right.
- s1: on "Initialization:" the bottom rung lights green, and the first tag fills: *initialization: true before the first pass*.
- s2: on "Maintenance:" a short teal arrow climbs from rung 1 to rung 2 and rung 2 lights green; the second tag fills: *maintenance: true before one pass ⇒ true before the next*. On "next." the arrow repeats up the ladder, rungs 3, 4 and 5 lighting green in turn (`LaggedStart`, 1.2 s).
- s3: on "every pass," all five rungs pulse together; on "induction:" two small dim tags slide in beside the first two: *base case*, *inductive step*.
- s4: on "termination:" the landing lights amber, and the third tag fills: *termination: the invariant says something useful*.
- s5: on "forever," a dashed ghost ladder continues up from the landing and off the top of the frame, captioned *induction: forever*. On "stop" the ghost ladder fades out; on "read off the answer." an amber card *sorted* sets on the landing with a green ✓.

**S2.3: Initialization and maintenance**
- Initialization: when j = 2, A[1 .. 1] is the single original key: trivially sorted.
- Maintenance: the body moves A[j−1], A[j−2], … one place right until it finds the key's position (lines 4–7), then inserts it (line 8). A[1 .. j] now holds the original A[1 .. j], sorted; incrementing j keeps the invariant.

*Voiceover (F08):*
> For insertion sort, initialization is easy. When j is two, the sorted part is just A of one: a single card, the one that was there, and trivially sorted. {s1} Maintenance: during a pass, the loop moves A of j minus one, then A of j minus two, and so on, one place to the right, {s2} until it finds where the key belongs, {s3} and drops it in. {s4} Now A of one through j holds the same keys as before, in sorted order. Adding one to j makes the invariant true again.

*Animation, slide S2-3 · The gap that walks left*
- On "easy." the strip sets at j = 2: `5 2 4 6 1 3`, only cell 1 bright. On "single card," cell 1 gets an amber frame; on "trivially sorted." a green ✓ beside it.
- **The device: a gap that walks left.** s1: the strip re-sets at j = 6, `1 2 4 5 6 | 3`, cells 1–5 amber. On "during a pass," the 3 lifts out of cell 6 into the key pocket above, leaving a dashed empty cell: the gap. On "j minus one," the 6 slides right into the gap, and the gap is now cell 5. On "j minus two," the 5 slides right; the gap is cell 4. On "so on," the 4 slides right; the gap is cell 3.
- s2: on "belongs," a teal `\le` flashes between the 2 and the key: the gap stops at cell 3.
- s3: on "drops it in." the 3 drops into cell 3.
- s4: on "same keys" a dim ghost row above shows the cells' values before the pass (`1 2 4 5 6 3`), and cells 1–6 tint amber; on "sorted order." a green ✓. On "Adding one to j" the lilac `j` marker steps right, past cell 6, to a dashed cell 7; on "true again." the ✓ pulses.

**S2.4: Termination**
- The for loop ends when j > A.length = n; j grows by 1, so then j = n + 1.
- Substituting n + 1 for j: A[1 .. n] holds the original A[1 .. n], in sorted order. That is the whole array: insertion sort is correct.

*Voiceover (F09):*
> Termination. The outer loop stops when j goes past n. Since j goes up by one each time, at that moment j is exactly n plus one. {s1} Put n plus one in place of j in the invariant: A of one through n holds the keys that started there, in sorted order. {s2} But A of one through n is the whole array. {s3} So the whole array is sorted, and insertion sort is correct.

*Animation, slide S2-4 · Substitute and read off*
- On "goes past n." the sorted strip `1 2 3 4 5 6` sets with a teal `n = 6` above cell 6 and the dashed cell 7 beyond it; on "up by one" the `j` marker steps from cell 6 to the dashed cell; on "n plus one." `j = n + 1 = 7` writes beside the marker.
- **The device: the invariant with a value put in.** s1: the lilac invariant card from S2.1 sets at the top. On "in place of j" the `j` inside `A[1\,..\,j-1]` lifts out and `n+1` drops into its slot (`ReplacementTransform` of that part only); on "one through n" the expression rewrites in place to `A[1\,..\,n]`; on "sorted order." the card's words *in sorted order* light amber.
- s2: on "whole array." a green outline draws round all six cells, and the dashed cell 7 fades.
- s3: on "correct." a green ✓ and the word *correct* set beside the strip.

---

## S3. Conventions (~0.7 min) *[§2.1, "Pseudocode conventions"]*

**S3.1: The shape of the code**
- Indentation shows block structure (no begin/end): the while body is lines 6–7, not 8. `to` counts up, `downto` down; a loop counter keeps its value after the loop, the first value past the bound. `//` starts a comment.
- Compound data are objects with attributes (A.length); an object variable is a pointer: after y = x, setting x.f = 3 makes y.f = 3. NIL points to nothing.
- Parameters are passed by value (for objects, the pointer is copied); `and` and `or` short-circuit. *(On screen only: local variables, `i = j = e`, `by`, multiple return values, `error`.)*

*Voiceover (F10):*
> A few conventions. Indentation shows which lines belong to which block, so the while loop's body is just lines six and seven. {s1} A for loop counts up with to, or down with downto. When it ends, its counter keeps the first value past the bound, which is why j ended at n plus one. {s2} Two slashes start a comment. {s3} Compound data are objects with attributes, like A dot length, and a variable holding an object is really a pointer to it. After y equals x, setting x dot f to three makes y dot f three as well. {s4} Parameters are passed by value, and the boolean operators short-circuit.

*Animation, slide S3-1 · Rails instead of begin and end*
- **The device: begin and end evaporate and leave rails.** On "conventions." the INSERTION-SORT listing sets at the left of centre with dim `begin` and `end` words at the start and end of each block (*illustration*). On "Indentation" those words drift up and fade, and two vertical lilac rails remain in the indentation: one beside lines 2–8, a shorter one beside lines 6–7. On "six and seven." the short rail brightens and lines 6–7 tint; line 8 stays outside it, with a small slate tag *not in the while loop*.
- s1: on "to," a mono row sets at the right, `for j = 2 to 5`, its counter ticking `2 3 4 5` in teal; on "downto." a second row, `for j = 5 downto 2`, ticking `5 4 3 2`. On "past the bound," each counter steps once more and stays, in amber: `6` and `1`. On "n plus one." a third small row, `for j = 2 to n`, ends at `n + 1`.
- s2: on "comment." line 3 of the listing greys, its `//` lit lilac.
- s3: the rows fade. On "objects" a slate box sets at the right with two attribute slots, `length: 6` and `f: 1` (*illustration*); on "pointer to it." a tag `x` sets beside it, joined to the box by a straight line. On "y equals x," a second tag `y` sets below, its line running to the same box; on "three as well." the slot changes `f: 1 → f: 3`, and the line from `y` pulses, `y.f = 3`.
- s4: on "by value," a small called-procedure frame takes a copy of tag `x`, its line to the same box; on "short-circuit." two small gates set in a row, `x \ne \text{NIL}` and `x.f = y`, and with `x = NIL` the first swings shut in red while the second stays dim, *never evaluated*. A dim footer, on screen only: *variables are local · i = j = e assigns both · by sets a step · return can hand back several values · error: the caller handles it*.

---

## S4. The machine we count on (~1.3 min) *[§2.2]*

**S4.1: The random-access machine**
- Analysis predicts the resources an algorithm needs, usually time. It needs a model: the RAM, one processor, instructions one after another.
- Instructions as in real computers (arithmetic, data movement, control), each constant time. No instruction that sorts.
- Words of c lg n bits (c a constant ≥ 1). No caches or virtual memory; still a good predictor.

*Voiceover (F11):*
> Analysing an algorithm means predicting what it costs, usually in time. For that we need a model of the machine: the random-access machine, one processor running one instruction after another. {s1} Its instructions are the ones real computers have: arithmetic, moving data, and control, like branches and calls. Each takes constant time. {s2} There's no instruction that sorts. If there were, sorting would take one step, and the model would tell us nothing. {s3} A word holds a constant times log n bits: enough to index the input, but no more. {s4} And the model ignores caches and virtual memory, yet still predicts real performance well.

*Animation, slide S4-1 · The instruction that won't fit the rack*
- On "time." a teal stopwatch glyph sets beside the title *analysis*. On "random-access machine," a slate machine panel sets at the left: a memory grid and one processor lamp, captioned *RAM*. On "one instruction after another." a single file of slate instruction tiles slides into the processor, the lamp blinking once per tile; when two tiles arrive together, one waits until the other has passed.
- s1: a slate rack sets at the right. On "arithmetic," tiles fill its first shelf: `add` `sub` `mul` `div` `mod` `floor` `ceil`; on "moving data," the second: `load` `store` `copy`; on "control," the third: `branch` `call` `return`. On "constant time." every tile gets a small teal `1` tag.
- **The device: the instruction that won't fit the rack.** s2: on "sorts." a red tile `sort` slides toward the rack; on "one step," it sits in a gap for a moment with a teal `1` tag; on "nothing." it is pushed back out with a red ✗ and fades.
- s3: on "log n bits:" a register of slate bit cells sets below the rack, captioned `c \lg n` *bits*; for n = 1,000,000 it shows 20 cells (`\lg 10^6 \approx 19.93`, *c = 1*). On "index the input," a teal pointer from the register reaches the last cell of a long dim memory row. On "no more." the register tries to stretch to hundreds of cells, and snaps back with a red edge.
- s4: on "caches" two dim icons set by the machine, *cache* and *virtual memory*, struck with a thin slate line: *not modelled*; on "performance well." a green ✓ by the machine.

**S4.2: Input size and running time**
- Sorting more keys takes longer; inputs of one size can differ (how sorted already). So running time is a function of input size.
- Input size: number of items (sorting), number of bits (multiplying integers), two numbers (vertices and edges of a graph).
- Running time = number of primitive steps; each execution of line i takes constant time cᵢ.

*Voiceover (F12):*
> Bigger inputs take longer, and even inputs of one size can differ, depending on how sorted they already are. So running time is a function of the input's size. {s1} What size means depends on the problem. For sorting, it's the number of items. {s2} For multiplying two integers, it's the number of bits. {s3} For a graph, it's two numbers: vertices and edges. {s4} The running time counts primitive steps. We'll say each execution of line i takes a constant time, c sub i.

*Animation, slide S4-2 · A ruler for each kind of input*
- On "Bigger inputs" a tall blue stack of cells and a short one set side by side at the left. On "one size" two six-cell strips set, `1 2 3 5 4 6` and `6 5 4 3 2 1`; on "how sorted" each gets a small teal tally of its moves: one mark, and three bundles of five. On "input's size." `T(n)` writes, the `n` lit teal.
- **The device: a different ruler for each kind of input.** s1: the strips fade. On "number of items." six cards set in a row and a teal ruler under them reads `n = 6`.
- s2: on "multiplying" `1234 \times 5678` sets (*for example*); on "bits." each factor unrolls into its binary digits, `10011010010` and `1011000101110`, and a teal ruler runs under each: `11` and `13`, summed to `n = 24` *bits*.
- s3: on "graph," five dots and six plain lines set (*for example*); on "vertices and edges." two teal rulers, `V = 5` and `E = 6`.
- s4: on "primitive steps." the three rulers shrink to a row at the top, and the INSERTION-SORT listing sets. On "line i" teal price tags hang on the lines, `c_1` … `c_8`, with line 3 tagged `0`; on "c sub i." line 5's tag pulses twice.

---

## S5. Counting the steps (~3.2 min) *[§2.2]*

**S5.1: The cost and times table** [the table on PDF p. 47]
- Each line i has cost cᵢ and runs some number of times: line 1 n times (the last test ends the loop); lines 2, 4, 8 n − 1 times; the comment costs 0.
- t_j = how many times the while test (line 5) runs for that j; lines 6–7 run t_j − 1 times.
- T(n) = c₁n + c₂(n−1) + c₄(n−1) + c₅ Σ t_j + c₆ Σ (t_j−1) + c₇ Σ (t_j−1) + c₈(n−1).

*Voiceover (F13):*
> Now count. Give each line of insertion sort a cost, and count how many times it runs. {s1} The for loop's test runs n times: once for each j from two to n, plus the final test that ends the loop. {s2} The lines inside run n minus one times. The comment costs nothing. {s3} The while test is the interesting one. Call the number of times it runs for a given j, t sub j. So that line runs t sub j times for each j, {s4} and the two lines in its body run one fewer: t sub j minus one. {s5} Multiply each cost by its count, and add them all up. That's T of n, the running time.

*Animation, slide S5-1 · The cost and times table*
- **Showpiece: `MobjectTable`.** On "Give each line" a three-column table sets: the first column holds the listing's eight lines (copied from the listing as mobjects), the other two are headed *cost* and *times*, their cells empty, slate rules between rows.
- s1: on "n times:" row 1 fills, `c_1` and `n`; on "final test" a small teal tag attaches to that *times* cell: *+1: the test that ends the loop*.
- s2: on "n minus one times." rows 2, 4 and 8 fill, `c_2`, `c_4`, `c_8`, each with `n-1` (`LaggedStart`, 0.9 s); on "nothing." row 3 fills `0` and `n-1`, its line dim.
- s3: on "t sub j." a teal definition tag sets above the table: `t_j` = *how many times line 5 runs for this j*. On "for each j," row 5 fills, `c_5` and `\sum_{j=2}^{n} t_j`.
- s4: on "one fewer:" rows 6 and 7 fill, `c_6`, `c_7`, each with `\sum_{j=2}^{n} (t_j - 1)`.
- s5: on "Multiply" each row's cost and times cells slide right out of the table and join into a product (rows 1 to 8, `LaggedStart`, 1.2 s). On "add them all up." the products line up into one sum under the table: `T(n) = c_1 n + c_2(n-1) + c_4(n-1) + c_5 \sum t_j + c_6 \sum (t_j - 1) + c_7 \sum (t_j - 1) + c_8(n-1)`. On "running time." `T(n)` gets a teal box.

**S5.2: The best case**
- The best case: an already sorted array. Each A[i] ≤ key at the first test, so t_j = 1.
- T(n) = (c₁+c₂+c₄+c₅+c₈)n − (c₂+c₄+c₅+c₈) = an + b: a linear function of n.

*Voiceover (F14):*
> Even for one size, the running time depends on which input you get. {s1} The best case is an array that's already sorted. Each key looks left once, sees a value no bigger than itself, and stays put. So t sub j is one, for every j. {s2} Add it up, and the running time is a times n, plus b, for constants a and b that depend on the line costs. {s3} That's a linear function of n. Six sorted keys take just five while-tests, and not a single move.

*Animation, slide S5-2 · Five glances, no moves*
- On "which input" the T(n) sum from S5.1 shrinks to the top of the frame.
- **The device: each key glances left once.** s1: on "already sorted." the strip sets, `1 2 3 4 5 6`, all amber. On "looks left once," the keys 2 to 6 in turn each cast a short straight teal dashed line to the neighbour on their left, which flashes `\le` (`LaggedStart`, 1.2 s); on "stays put." nothing moves, and the tally pad (recurring element 6, its debut) sets bottom-right with five marks in its *tests* row and none in *moves*. On "one, for every j." every `t_j` in the sum is replaced by `1` (`ReplacementTransform` of those parts only).
- s2: on "Add it up," the sum rewrites in place to `(c_1+c_2+c_4+c_5+c_8)\,n - (c_2+c_4+c_5+c_8)`; on "a times n, plus b," it rewrites to `an + b`.
- s3: on "linear function" a dim caption *linear in n*; on "five while-tests," the tally's bundle of five pulses; on "single move." a teal `0` sets in the empty *moves* row. A small dim note: *every cost 1: 5n − 4 = 26 steps for n = 6*.

**S5.3: The worst case**
- The worst case: reverse sorted. Each key is compared with every key to its left: t_j = j.
- Σ_{j=2}^{n} j = n(n+1)/2 − 1; Σ_{j=2}^{n} (j−1) = n(n−1)/2.
- T(n) = (c₅/2 + c₆/2 + c₇/2)n² + (c₁ + c₂ + c₄ + c₅/2 − c₆/2 − c₇/2 + c₈)n − (c₂ + c₄ + c₅ + c₈) = an² + bn + c: quadratic.

*Voiceover (F15):*
> The worst case is an array in reverse order. {s1} Now every key has to pass every key to its left, all the way to the front. So t sub j equals j. {s2} Adding j from two to n gives n times n plus one, over two, minus one. And adding j minus one gives n times n minus one, over two. {s3} Put those in, and the running time is a n squared, plus b n, plus c: a quadratic function of n. {s4} Six keys in reverse order take twenty while-tests and fifteen moves.

*Animation, slide S5-3 · Two triangles make a rectangle*
- On "reverse order." the strip sets, `6 5 4 3 2 1`, in blue.
- s1: on "every key to its left," a triangle of teal dots grows below the strip, one row per key from j = 2 to 6, row j holding j − 1 dots (1, 2, 3, 4, 5), each dot one move (`LaggedStart` by row, 1.2 s). On "equals j." each row gains one slate dot at its end, the test that ends it: row j now has j marks.
- **The device: two triangles of dots make a rectangle** (recalled in S13.1). s2: on "n plus one, over two, minus one." `\sum_{j=2}^{n} j = \tfrac{n(n+1)}{2} - 1` writes at the right, with `= 20` for n = 6 beside the 20 marks. On "j minus one" the slate dots dim, leaving the 15 teal ones; on "n minus one, over two." a copy of the teal triangle turns 180° (`Rotate`) and slots against it, filling a 5 × 6 rectangle of 30 dots; `\sum_{j=2}^{n} (j-1) = \tfrac{n(n-1)}{2}` writes, `= 15`, and the copy fades.
- s3: on "Put those in," the T(n) sum at the top rewrites in place to the long quadratic form, then on "a n squared, plus b n, plus c:" to `an^2 + bn + c`. On "quadratic" a dim caption *quadratic in n*.
- s4: on "twenty while-tests" the tally pad's *tests* row fills with four bundles; on "fifteen moves." the *moves* row fills with three. A small dim note: *every cost 1: (3/2)n² + (7/2)n − 4 = 71 steps for n = 6*.

**S5.4: Why the worst case**
- The worst case is an upper bound: a guarantee. It occurs often (searching for something absent). The average case is often about as bad: t_j ≈ j/2, still quadratic.
- Over all 720 orders of six keys, insertion sort averages 7.5 moves, half the worst case's 15.
- A good best case promises little: almost any algorithm can get one by checking for a special input first.

*Voiceover (F16):*
> Usually we study the worst case, for three reasons. {s1} It's a guarantee: the algorithm never takes longer. {s2} It happens often: search for something that isn't there, and you check everything. {s3} And the average case is often nearly as bad. In a random order, each key passes about half the keys to its left, so t sub j is about j over two: still quadratic. {s4} Over all seven hundred and twenty orders of six keys, insertion sort averages seven and a half moves: exactly half the worst case's fifteen. {s5} A good best case, though, promises little. Almost any algorithm can get one, by checking first for one special input.

*Animation, slide S5-4 · Every input of size six, in one histogram*
- On "three reasons." three small slate number tags, 1, 2, 3, set down the left edge.
- **The device: all 720 inputs of size six, sorted into one histogram by how many moves they cost** (*computed*). s1: on "guarantee:" a histogram draws, sixteen slate bars for 0 to 15 moves, heights 1, 5, 14, 29, 49, 71, 90, 101, 101, 90, 71, 49, 29, 14, 5, 1 (`GrowFromEdge` from the baseline, left to right, 1.0 s); on "never takes longer." a teal vertical line sets at 15, *worst case: nothing beyond this*. Tag 1 lights.
- s2: on "often:" tag 2 lights and a small side panel sets at the right: eight slate database rows and a query card `v = 42` (*for example*); on "isn't there," a teal scan line passes all eight rows, each getting a small ✗; on "everything." the caption *every row checked*.
- s3: tag 3 lights. On "nearly as bad." the bars tint by a soft teal gradient; on "j over two:" a teal marker drops to the histogram's middle; on "still quadratic." a dim caption *average: quadratic too*.
- s4: on "seven hundred and twenty" all sixteen bars pulse together (their counts sum to 720); on "seven and a half" the marker sits at `7.5`; on "fifteen." two equal straight teal brackets span 0 to 7.5 and 7.5 to 15 under the axis.
- s5: on "best case" the single bar at 0 moves lights; on "special input." it gets a slate tag *one input in 720* and a small red ✗ *promises little*.

**S5.5: Your turn: find the inversions** [Problem 2-4]
- An inversion: positions i < j with A[i] > A[j]. List the five inversions of ⟨2, 3, 8, 6, 1⟩.
- (2,1), (3,1), (8,6), (8,1), (6,1). Each insertion-sort move removes one inversion, so moves = inversions, and its time grows with n + inversions.
- Reverse order has the most: n(n−1)/2; for six keys, 15.

*Voiceover (F17):*
> An inversion is a pair of positions where the earlier value is bigger than the later one. {s1} Two, three, eight, six, one has five inversions. Can you find them? {s2} Your turn. <gap 4> {s3} Two and one. Three and one. Eight and six. Eight and one. And six and one. {s4} Each move insertion sort makes carries a bigger key past a smaller one, undoing exactly one inversion. So its moves equal the inversions. {s5} Reverse order has the most: every pair, n times n minus one, over two. Fifteen, for six keys.

*Animation, slide S5-5 · Every crossing is an inversion*
- On "inversion" the definition writes: `i < j` and `A[i] > A[j]`; on "later one." two small cells, `7` then `4`, join by a short teal line, *an inversion*.
- s1: on "Two, three, eight, six, one" the strip `2 3 8 6 1` sets (`LaggedStart`, keyed to the spoken numbers); on "find them?" the question card sets bottom-left: *List the five inversions of ⟨2, 3, 8, 6, 1⟩*.
- s2: on "turn." the countdown ring (recurring element 2) sets top-right. **Pause:** the ring empties over 4 s, a tick each second and a chime at the end. Nothing else moves.
- **The device: the crossing diagram.** s3: the question card dims. On "Two" the sorted row `1 2 3 6 8` sets below the strip, and five straight slate lines join each key to its own place in the sorted row (0.8 s); two lines cross exactly when their pair is an inversion. On each spoken pair, that crossing gets a teal dot and a small tag: on "Two and one." `(2, 1)`; on "Three and one." `(3, 1)`; on "Eight and six." `(8, 6)`; on "Eight and one." `(8, 1)`; on "six and one." `(6, 1)`. (The five crossings are at five distinct points; `check.py` checks it.)
- s4: on "Each move" insertion sort runs on the strip in miniature; on each of its five moves one crossing's dot fades, and the tally pad's *moves* row gets one mark (5 in all). On "equal the inversions." a teal `5 = 5`, and under it, dim, `T(n) = \Theta(n + \text{inversions})`.
- s5: on "Reverse order" the strip re-sets as `6 5 4 3 2 1`; on "n minus one, over two." `\tfrac{n(n-1)}{2}` writes; on "Fifteen," `= 15` and a green ✓.

---

## S6. Order of growth (~1.3 min) *[§2.2]*

**S6.1: Keep the leading term**
- Two abstractions already: real costs → constants cᵢ → constants a, b, c. One more: only the rate of growth matters, so keep the leading term an² and drop its coefficient.
- With every cost 1, the worst case is (3/2)n² + (7/2)n − 4; the n² term is ≈ 83 % of it at n = 10, ≈ 98 % at 100, > 99.7 % at 1000.
- Insertion sort's worst case is Θ(n²), "theta of n squared".

*Voiceover (F18):*
> We've simplified twice already: real costs became constants c sub i, and those became a, b and c. {s1} One more step: what matters is the rate of growth, so keep only the leading term, a n squared. {s2} Say every line costs one. Then the worst case is one and a half n squared, plus three and a half n, minus four. {s3} At ten keys, the n squared term is about eighty-three percent of that. At a hundred, about ninety-eight. At a thousand, over ninety-nine point seven. {s4} Drop its constant, too, and what's left is n squared. Insertion sort's worst case is theta of n squared.

*Animation, slide S6-1 · A share bar that one term takes over*
- On "simplified twice" three slate cards set in a row, *real costs* → `c_i` → `a, b, c`, joined by straight arrows; on "a, b and c." the first two dim as the third lights.
- s1: on "rate of growth," `an^2 + bn + c` writes; on "leading term," `an^2` gets an amber box and the rest dims.
- s2: on "costs one." the caption *for example: every line costs 1*; on "minus four." `\tfrac{3}{2}n^2 + \tfrac{7}{2}n - 4` writes under it.
- **The device: a share bar that one term takes over.** s3: a full-width horizontal bar sets, split into an amber part (`\tfrac32 n^2`) and a slate part (the rest), with a teal readout of n at its left. On "ten keys," n = 10: the amber part takes 83 % of the bar, readout `150` *of* `181`; on "a hundred," n = 100: 98 %, `15{,}000` *of* `15{,}346`; on "a thousand," n = 1000: 99.8 %, `1{,}500{,}000` *of* `1{,}503{,}496`, and the slate part is a hairline. Each change is a 0.5 s `.animate` of the split point.
- s4: on "constant," the `\tfrac32` lifts off the amber label and fades; on "n squared." the label reads `n^2`; on "theta of n squared." `\Theta(n^2)` writes, boxed amber, with a dim caption *Θ, used informally: grows like*.

**S6.2: Lower order wins on large inputs**
- More efficient = lower order of growth of the worst-case running time.
- Constants and lower terms can favour the higher order on small inputs; for large enough inputs, Θ(n²) beats Θ(n³).
- n³/1000 − 100n² − 100n + 3 is Θ(n³).

*Voiceover (F19):*
> A lower order of growth means a more efficient algorithm. {s1} On small inputs, constants can hide that: at ten, a thousand n squared is a hundred thousand, but n cubed is only a thousand. {s2} On large inputs, growth wins: at ten thousand, it's ten to the eleven against ten to the twelve. {s3} So even n cubed over a thousand, minus a hundred n squared, minus a hundred n, plus three, is theta of n cubed. {s4} At a thousand, it's below zero. At a million, the cube term is nearly ten times all the rest.

*Animation, slide S6-2 · Terms that swell with their weight*
- **The device: each term drawn at a size set by its value** (its height grows with the number of digits in its value). On "more efficient" two expressions set side by side (*for example*): `1000\,n^2` and `n^3`, the same size, with a slate caption *time*.
- s1: on "at ten," a teal `n = 10` sets above; on "a hundred thousand," `1000n^2` swells and shows `= 100{,}000`; on "only a thousand." `n^3` shrinks and shows `= 1{,}000`; a small green ✓ (*less time*) sets under `n^3`.
- s2: on "ten thousand," the readout changes to `n = 10{,}000`; on "ten to the eleven" `1000n^2` shows `= 10^{11}` at its new size; on "ten to the twelve." `n^3` swells past it, `= 10^{12}`, and the ✓ moves under `1000n^2`.
- s3: on "n cubed over a thousand," the pair fades and `\tfrac{n^3}{1000} - 100n^2 - 100n + 3` writes, each term in its own slate box, all one size; on "theta of n cubed." `= \Theta(n^3)` writes after it.
- s4: on "At a thousand," `n = 1000`: the boxes re-size to their values, `10^6`, `10^8`, `10^5`, `3`, the `-100n^2` box biggest; on "below zero." a total under them reads `-99{,}099{,}997` in red. On "a million," `n = 10^6`: `10^{15}`, `10^{14}`, `10^8`, `3`; the `\tfrac{n^3}{1000}` box swells over the others and the total turns paper, `\approx 9.0 \times 10^{14}`; on "nearly ten times" a teal tag between the first box and the rest, `\approx 10\times`.

---

## S7. Divide and conquer (~1.5 min) *[§2.3, §2.3.1]*

**S7.1: Incremental, or divide and conquer**
- Insertion sort is incremental: with A[1 .. j−1] sorted, insert A[j] to get A[1 .. j] sorted.
- Divide and conquer: recursive. Divide into smaller instances of the same problem; conquer them recursively (directly if small); combine their solutions.

*Voiceover (F20):*
> Insertion sort is incremental: with A of one through j minus one sorted, it inserts one more key. {s1} Here's another design. Many algorithms are recursive: they call themselves on smaller pieces of the problem. {s2} Divide the problem into smaller instances of the same problem. {s3} Conquer them recursively, or directly, if they're small enough. {s4} Then combine their answers into an answer for the whole. That's divide and conquer.

*Animation, slide S7-1 · Frames inside frames*
- On "incremental:" a short amber strip at the top grows by one cell; on "one more key." another, with a dim caption *incremental: one more each step*.
- **The device: a frame that splits into smaller copies of itself.** s1: on "recursive:" a slate frame sets at centre, its title tab reading *sort · size 8*; on "smaller pieces" two faint, smaller copies of the same frame show inside it.
- s2: on "Divide" the frame splits along a lilac seam into two frames, each with the same title tab at the smaller size, *sort · size 4*; on "same problem." each splits again, *sort · size 2*: four small frames.
- s3: on "Conquer" the four frames each split into two *size 1* frames; on "small enough." those eight tick green, *solve directly*.
- s4: on "combine" the frames join back up pairwise, each join flashing amber along its seam (size 2, then 4, then 8, 1.2 s in all); on "divide and conquer." three tags set down the right side: *divide · conquer · combine*.

**S7.2: Merge sort in three steps**
- Divide the n-element sequence into two of n/2; conquer: sort both recursively with merge sort; combine: merge the two sorted halves.
- The recursion bottoms out at length 1: already sorted.

*Voiceover (F21):*
> Merge sort follows that pattern exactly. {s1} Divide: split the n keys into two halves of n over two. {s2} Conquer: sort each half, recursively, with merge sort. {s3} Combine: merge the two sorted halves into one sorted answer. {s4} The recursion bottoms out at a single key, which is already sorted, so there's nothing to do.

*Animation, slide S7-2 · The cut card*
- On "pattern" a face-down deck of eight cards (recurring element 3) sets on the felt.
- **The device: a lilac cut card that splits the deck.** s1: on "Divide:" a lilac cut card slides into the middle of the deck, and the deck parts at it into two piles of four, each labelled `n/2`.
- s2: on "Conquer:" each pile is wrapped by a small dashed lilac frame labelled *merge sort* (a recursive call), and on "recursively," a tiny cut card inside each frame flicks in and out. On "merge sort." each pile turns face up as a sorted fan, amber.
- s3: on "Combine:" the two sorted fans slide together, and a lilac label *merge* sets between them; on "sorted answer." they become one amber fan of eight.
- s4: on "single key," one card alone sets at the right, face up, with a green ✓ and the caption *length 1: already sorted*.

**S7.3: Merging two piles**
- Two sorted piles face up, smallest on top. Take the smaller top card, place it face down on the output pile; repeat until one pile is empty, then place the rest of the other.
- Each basic step takes constant time; at most n steps, so merging takes Θ(n) time.

*Voiceover (F22):*
> The real work is the merge. Picture two piles of cards, face up, each sorted with its smallest on top. {s1} Compare the two top cards, take the smaller, and put it face down on an output pile. {s2} Repeat: four, then five. When one pile runs out, put the rest of the other on the output. {s3} Each step compares just two cards, so it takes constant time, and there are at most n steps: merging is theta of n. {s4} Machines that merged two decks of punched cards in one pass were built as early as nineteen thirty-eight.

*Animation, slide S7-3 · Two piles feed one*
- On "two piles of cards," two face-up piles (recurring element 3) set on the felt, spread slightly so every card shows: left `2 7 10`, right `4 5`, smallest on top (*for example*); an output spot outlined below them.
- **The device: two face-up piles feeding one face-down pile.** s1: on "two top cards," a teal tick-line joins the 2 and the 4; on "smaller," the 2 lights; on "face down" the 2 slides straight down onto the output spot and turns face down, and the left pile's 7 is now on top.
- s2: on "four," the tick-line joins 7 and 4, and the 4 slides down and turns over; on "five." the 5 does the same. On "runs out," the right pile's spot is empty, outlined in dashed red; on "rest" the 7 and 10 slide down together onto the output.
- s3: on "two cards," the tick-line glyph flashes once; on "constant time," five small teal `1` marks set beside the output pile, one per card placed (three compared steps, then the two cards of the leftover pile); on "n steps:" `\le n`, with `n = 5`; on "theta of n." `\Theta(n)`.
- s4: on "punched cards" a slate glyph of a collator (two input hoppers feeding one tray) sets small at the right, with the tag *1938*.

---

## S8. Merge, line by line (~1.9 min) *[§2.3.1]*

**S8.1: Sentinels**
- MERGE(A, p, q, r), p ≤ q < r, A[p .. q] and A[q+1 .. r] sorted. n₁ = q − p + 1, n₂ = r − q; copy into L[1 .. n₁+1], R[1 .. n₂+1].
- L[n₁+1] = R[n₂+1] = ∞, a sentinel: never the smaller card unless both are showing, and by then every real card is placed. So the loop just runs exactly r − p + 1 steps.

*Voiceover (F23):*
> In code, merge takes an array and three positions, p, q and r, where A of p through q and A of q plus one through r are each sorted. {s1} It copies the two runs into new arrays, L and R, each with one extra slot. {s2} In that slot goes a sentinel: a card marked infinity. {s3} Now the code never asks whether a pile is empty. Infinity can't be the smaller card until both sentinels show, and by then every real card is placed. {s4} So the loop just runs r minus p plus one steps.

*Animation, slide S8-1 · An infinity card at the floor of each pile*
- On "three positions," the MERGE listing (recurring element 5) sets at the left, lines 1–17 small; the array strip sets at the right with indices 9 to 16 and values `2 4 5 7 1 2 3 6`, and markers `p`, `q`, `r` under cells 9, 12 and 16. On "p through q" cells 9–12 tint amber; on "q plus one through r" cells 13–16 tint amber.
- s1: on "copies" the two runs copy down (`TransformFromCopy`) into two short strips, `L` with indices 1–5 and `R` with indices 1–5, each with an empty fifth cell; on "extra slot." the two fifth cells outline in lilac. A lilac margin bar marks lines 1–7.
- **The device: an infinity card at the floor of each pile.** s2: on "sentinel:" a slate card marked `\infty` slides into each fifth cell, and a hatched slate floor stripe draws under it; on "infinity." the margin bar moves to lines 8–9.
- s3: on "empty." a red tag *pile empty?* sets over the L and R strips and is struck through; on "both sentinels" the two ∞ cards pulse together; on "every real card" the eight value cells pulse amber once.
- s4: on "r minus p plus one" a teal readout writes: `r - p + 1 = 16 - 9 + 1 = 8` *steps*; the margin bar moves to lines 12–17.

**S8.2: Merge, running** [Figure 2.3]
- MERGE(A, 9, 12, 16) on ⟨2, 4, 5, 7, 1, 2, 3, 6⟩: L = ⟨2, 4, 5, 7, ∞⟩, R = ⟨1, 2, 3, 6, ∞⟩.
- Steps: 1 from R, 2 from L (ties go to L, since the test is L[i] ≤ R[j]), 2, 3 from R, 4, 5 from L, 6 from R, 7 from L. Eight steps; only the sentinels are left.

*Voiceover (F24):*
> Here's merge on positions nine to sixteen, holding two, four, five, seven, and one, two, three, six. {s1} L gets two, four, five, seven and infinity. R gets one, two, three, six and infinity. {s2} One is smaller than two, so one goes down, from R. {s3} Two against two: on a tie, L's card goes first. Then R's two. {s4} Three comes from R. Then four, then five, from L. Six from R, and now R shows infinity. {s5} And seven, from L. Eight steps for eight cards, and all that's left are the two sentinels.

*Animation, slide S8-2 · One arc per step*
- On "nine to sixteen," the strip A[9..16] sets across the top with its eight values, dimmed (*to be overwritten*), and the `k` marker under cell 9. On "one, two, three, six." the L and R strips set below, left and right, empty, with `i` and `j` markers under their first cells.
- s1: on "L gets" L fills `2 4 5 7 \infty`; on "R gets" R fills `1 2 3 6 \infty`.
- **Showpiece: `ArcBetweenPoints` flows.** Each basic step draws a lilac arc from the card's cell in L or R up to A[k] (`ArcBetweenPoints(start, end, angle=±PI/3)`, `Create` 0.3 s; arcs from L bow left, from R bow right), and the card rides it (`MoveAlongPath`, 0.5 s) into A[k], amber. The arc then stays as a faint lilac trace. The `k`, `i`, `j` markers step as their cards go.
  - s2: on "goes down," the 1 rides from R[1] to A[9].
  - s3: on "goes first." L's 2 rides to A[10], and a small teal tag sets beside L: `L[i] \le R[j]`. On "Then R's two." R's 2 rides to A[11].
  - s4: on "Three" R's 3 to A[12]; on "four," L's 4 to A[13]; on "five," L's 5 to A[14]; on "Six" R's 6 to A[15]; on "infinity." R's ∞ pulses, now its top card.
  - s5: on "seven," L's 7 to A[16]. On "Eight steps" the eight arc traces brighten together and a teal `8` sets over them; on "two sentinels." the two ∞ cards outline in slate, alone in their strips.

**S8.3: Why merge works, and how fast**
- Invariant: at the start of each iteration of lines 12–17, A[p .. k−1] holds the k − p smallest elements of L and R, sorted; L[i] and R[j] are the smallest of their arrays not yet copied back.
- Initialization: k = p, empty, i = j = 1. Maintenance: the smaller of L[i], R[j] is the smallest uncopied; copying it keeps the invariant. Termination: k = r + 1; A[p .. r] holds the r − p + 1 smallest of the r − p + 3; the two left over are the sentinels.
- Lines 1–3 and 8–11 constant; copies Θ(n₁ + n₂) = Θ(n); n iterations of constant work: MERGE is Θ(n).

*Voiceover (F25):*
> The same three-part argument proves merge correct. The invariant: at the start of each step, A of p through k minus one holds the k minus p smallest cards, in order, and L of i and R of j are the smallest cards not yet placed. {s1} Initialization: k equals p, so that part is empty. {s2} Maintenance: the smaller of L of i and R of j is the smallest card left, so placing it keeps the invariant. {s3} Termination: k is r plus one, so all r minus p plus one smallest cards are in place. Only the two sentinels are left. {s4} And each of the n steps takes constant time, after a linear copy, so merge runs in theta of n.

*Animation, slide S8-3 · Two spotlights over a filling shelf*
- On "three-part argument" the arrays set at their state before step 5 (Figure 2.3(e), k = 13): A[9..12] = `1 2 2 3` amber, the rest dim; L with `i` at L[2] = 4; R with `j` at R[4] = 6. On "The invariant:" a lilac card writes it in two lines at the top.
- **The device: a shelf that fills, and two spotlights on the smallest cards not yet placed.** On "k minus p smallest" a teal readout `k - p = 4` sets over the amber shelf; on "not yet placed." two teal spotlight cones fall on the 4 in L and the 6 in R.
- s1: on "Initialization:" the arrays rewind to k = 9: the shelf is empty, the readout `k - p = 0`, the spotlights on L[1] = 2 and R[1] = 1. On "empty." a green ✓.
- s2: on "Maintenance:" the arrays return to k = 13; on "smallest card left," the spotlight on the 4 brightens (`4 \le 6`); on "keeps the invariant." the 4 drops straight onto A[13], the readout steps to `5`, and the left spotlight slides on to the 5. Green ✓.
- s3: on "r plus one," the arrays jump to k = 17: the shelf full, `1 2 2 3 4 5 6 7`, readout `k - p = 8`; on "two sentinels" both spotlights rest on the ∞ cards, and a green ✓.
- s4: the invariant card fades and the MERGE listing sets small at the left. On "constant time," lines 12–17 get a teal tag `n \times \Theta(1)`; on "linear copy," lines 4–7 get `\Theta(n_1 + n_2) = \Theta(n)`; on "theta of n." `\Theta(n)` writes, boxed teal.

---

## S9. Merge sort (~1.8 min) *[§2.3.1]*

**S9.1: MERGE-SORT**
- MERGE-SORT(A, p, r): if p < r: q = ⌊(p + r)/2⌋; MERGE-SORT(A, p, q); MERGE-SORT(A, q+1, r); MERGE(A, p, q, r). If p ≥ r, at most one element: already sorted.
- A[p .. q] has ⌈n/2⌉ elements and A[q+1 .. r] ⌊n/2⌋. The whole array: MERGE-SORT(A, 1, A.length).

*Voiceover (F26):*
> Now merge sort itself. Merge sort of A, p and r sorts A of p through r. {s1} If p isn't less than r, there's at most one key: nothing to do. {s2} Otherwise, find the middle: q is p plus r over two, rounded down. {s3} Sort the left part, from p to q, sort the right part, from q plus one to r, then merge them. {s4} With an odd count, the halves differ by one: from one to five, q is three, with three keys on the left and two on the right.

*Animation, slide S9-1 · The strip folds at q*
- On "merge sort itself." the MERGE-SORT listing (recurring element 5, five lines) sets at the left.
- s1: on "at most one key:" a single slate cell sets at the right with a green ✓; a lilac margin bar marks line 1.
- **The device: the strip folds at q, like paper at a crease.** s2: on "the middle:" an eight-cell strip sets (indices 1–8, no values), `p` under cell 1 and `r` under cell 8; on "rounded down." `q = \lfloor (1+8)/2 \rfloor = 4` writes and a lilac crease line draws between cells 4 and 5. The margin bar marks line 2.
- s3: on "left part," cells 1–4 fold up over the crease (a vertical squash about the crease, 0.5 s) and come back down tinted amber; on "right part," cells 5–8 do the same; on "merge them." the crease line fades and the whole strip tints amber. The margin bar marks lines 3–5.
- s4: on "odd count," the strip re-sets with five cells, 1 to 5; on "q is three," the crease draws between cells 3 and 4, `q = \lfloor (1+5)/2 \rfloor = 3`; on "three keys on the left" `\lceil 5/2 \rceil = 3` under the left part; on "two on the right." `\lfloor 5/2 \rfloor = 2` under the right, and the first call for a whole array writes under the strip, on screen only: `\textsc{Merge-Sort}(A, 1, A.\mathit{length})`.

**S9.2: Bottom up** [Figure 2.4]
- Figure 2.4: merge sort on ⟨5, 2, 4, 7, 1, 3, 2, 6⟩. Pairs of 1-element runs merge into runs of 2, pairs of those into runs of 4, then the final run of 8.

*Voiceover (F27):*
> Here's the whole run, seen from the bottom up, on five, two, four, seven, one, three, two, six. {s1} First, single keys merge in pairs into sorted runs of two: two five, four seven, one three, two six. {s2} Then runs of two merge into runs of four: two four five seven, and one two three six. {s3} And the last merge, the one we just watched, makes one, two, two, three, four, five, six, seven. {s4} The runs double in length at each level, until one run holds everything.

*Animation, slide S9-2 · Runs weld together, level by level*
- On "bottom up," eight separate slate bricks set in a row along the bottom; on "five, two, four, seven, one, three, two, six." their blue values write in as they are said (`LaggedStart`).
- **The device: runs that rise and weld into longer runs.** s1: on each spoken pair, two neighbouring bricks rise one level, slide together, and fuse into one brick, sorted inside, with a lilac seam that flashes and fades: on "two five," `2 5`; on "four seven," `4 7`; on "one three," `1 3`; on "two six." `2 6`.
- s2: on "two four five seven," the left two runs rise and weld into `2 4 5 7`; on "one two three six." the right two into `1 2 3 6`.
- s3: on "the one we just watched," a dim tag *the merge from before* (callback to S8.2) sets beside the two runs; on "one, two, two, three," they rise and weld into one amber brick `1 2 2 3 4 5 6 7`, its values lighting in turn with the spoken numbers.
- s4: on "double" teal length tags set at the left of each level, bottom to top: `1`, `2`, `4`, `8`; on "everything." the top brick pulses.

**S9.3: Your turn: before the last merge** [Exercise 2.3-1]
- Merge sort on ⟨3, 41, 52, 26, 38, 57, 9, 49⟩: what are the two sorted halves just before the last merge?
- Runs of two: 3 41 | 26 52 | 38 57 | 9 49. Halves: ⟨3, 26, 41, 52⟩ and ⟨9, 38, 49, 57⟩. Result: ⟨3, 9, 26, 38, 41, 49, 52, 57⟩.

*Voiceover (F28):*
> Try one. Merge sort gets three, forty-one, fifty-two, twenty-six, thirty-eight, fifty-seven, nine, forty-nine. Just before the last merge, what are the two sorted halves? {s1} Your turn. <gap 4> {s2} The runs of two are three and forty-one, twenty-six and fifty-two, thirty-eight and fifty-seven, and nine and forty-nine. {s3} So the halves are three, twenty-six, forty-one, fifty-two, and nine, thirty-eight, forty-nine, fifty-seven. {s4} The last merge gives three, nine, twenty-six, thirty-eight, forty-one, forty-nine, fifty-two, fifty-seven.

*Animation, slide S9-3 · A split-flap board*
- On "Merge sort gets" eight blue cells set across the top, their values writing in as they are said; on "two sorted halves?" the question card sets bottom-left: *Just before the last merge, what are the two sorted halves?*
- **The device: a split-flap board.** Under the cells, three rows of blank slate flaps, captioned at the left *runs of 2*, *halves*, *sorted*, set with the question card.
- s1: on "turn." the countdown ring sets top-right. **Pause:** the ring empties over 4 s, a tick each second and a chime at the end. Nothing else moves.
- s2: the question card dims. The *runs of 2* row's flaps flip to their values pair by pair, each on its spoken pair: on "three and forty-one," `3 41`; on "twenty-six and fifty-two," `26 52`; on "thirty-eight and fifty-seven," `38 57`; on "nine and forty-nine." `9 49`.
- s3: the *halves* row flips: on "three, twenty-six, forty-one, fifty-two," the left four flaps, `3 26 41 52`; on "nine, thirty-eight, forty-nine, fifty-seven." the right four, `9 38 49 57`, both amber.
- s4: the *sorted* row flips flap by flap with the spoken numbers, `3 9 26 38 41 49 52 57`, amber; on "fifty-seven." a green ✓ at the row's end.

---

## S10. The recursion tree (~2.6 min) *[§2.3.2]*

**S10.1: A recurrence**
- A recursive algorithm's running time is described by a recurrence: T(n) in terms of T on smaller inputs.
- Divide and conquer: T(n) = Θ(1) if n ≤ c; aT(n/b) + D(n) + C(n) otherwise.
- Merge sort, n a power of 2: D(n) = Θ(1), conquer 2T(n/2), C(n) = Θ(n): T(n) = Θ(1) if n = 1; 2T(n/2) + Θ(n) if n > 1.

*Voiceover (F29):*
> When an algorithm calls itself, we describe its running time with a recurrence: the time on size n, in terms of the time on smaller sizes. {s1} For divide and conquer: a small enough problem takes constant time. Otherwise, splitting into a pieces of size n over b costs a times T of n over b, plus D of n to divide, plus C of n to combine. {s2} For merge sort, with n a power of two, dividing just finds the middle: constant time. {s3} Conquering solves two halves: two T of n over two. {s4} Combining is the merge: theta of n. {s5} So T of n is two T of n over two, plus theta of n.

*Animation, slide S10-1 · A form with blanks*
- On "calls itself," `T(n)` writes at the left; on "smaller sizes." `= \dots T(\text{smaller}) \dots` writes after it, dim.
- **The device: a fill-in form for divide and conquer.** s1: a slate form card sets at centre. On "constant time." its first line writes, `T(n) = \Theta(1)` *if* `n \le c`. Its second line writes with four empty boxes as the voice names them: on "a pieces" `\boxed{a}`; on "n over b" `T(n/\boxed{b})`; on "to divide," `+ \boxed{D(n)}`; on "to combine." `+ \boxed{C(n)}`.
- s2: on "power of two," a dim caption `n = 2^k`; on "constant time." a teal tile `\Theta(1)` drops into the `D(n)` box.
- s3: on "two halves:" two teal tiles `2` drop into the `a` and `b` boxes.
- s4: on "the merge:" a teal tile `\Theta(n)` drops into the `C(n)` box.
- s5: on "So" the filled form rewrites in place (`ReplacementTransform`) into the clean cases form: `T(n) = \Theta(1)` *if* `n = 1`; `2T(n/2) + \Theta(n)` *if* `n > 1`.

**S10.2: The recursion tree** [Figure 2.5]
- Write the constant as c: T(n) = c if n = 1, 2T(n/2) + cn if n > 1.
- The root costs cn and has two subtrees T(n/2); each costs cn/2 and has two T(n/4); … down to n leaves costing c.
- Each level sums to cn: cn; c(n/2) + c(n/2); 4 · c(n/4); …; n · c.

*Voiceover (F30):*
> Call that constant c. Then T of n is two T of n over two, plus c n. {s1} Draw it as a tree. The root costs c n, and has two children: the problems of size n over two. {s2} Expand each child: it costs c n over two, with two children of size n over four. {s3} Keep going until the problems have size one, each costing c. {s4} Now add across each level. The top is c n. The next is two times c n over two: c n again. Then four times c n over four: c n. {s5} Every level costs c n, all the way down to the n leaves.

*Animation, slide S10-2 · The tree that T(n) grows into*
- On "plus c n." the recurrence rewrites in place to `T(n) = 2T(n/2) + cn` (with `T(1) = c`), and moves to the top-left.
- **Showpiece: `Graph(vertices, edges, layout="tree", root_vertex=1)`**, fifteen vertices drawn for n = 8 (labelled symbolically), each vertex a `MathTex` label on a small slate pill (`vertex_mobjects`), slate edges. The graph is built once with its final layout and revealed level by level; labels change by `ReplacementTransform`.
  - s1: on "as a tree." the root sets as `T(n)`; on "costs c n," its label becomes `cn`; on "two children:" two vertices `T(n/2)` and their edges grow below it.
  - s2: on "Expand each child:" both `T(n/2)` labels become `cn/2`; on "n over four." four `T(n/4)` vertices and their edges grow below.
  - s3: on "Keep going" the four labels become `cn/4`; on "size one," eight leaves grow, each `c`, in teal.
  - s4: on "add across each level." a dotted teal line runs from each level to the right edge. One sum per spoken sum: on "The top is c n." `cn` at the top line's end; on "c n again." `2 \cdot \tfrac{cn}{2} = cn`; on "c n over four: c n." `4 \cdot \tfrac{cn}{4} = cn`.
  - s5: on "Every level" the leaf line's sum sets, `8 \cdot c = cn` (n = 8 here), and the four level sums pulse together; on "n leaves." a straight slate bracket draws under the leaves, labelled `n`.

**S10.3: lg n + 1 levels**
- With n leaves, the tree has lg n + 1 levels: 1 leaf, 1 level; doubling the leaves adds one level (an informal induction).
- Total: cn(lg n + 1) = cn lg n + cn; ignoring the low-order term and c, Θ(n lg n).
- (Exercise 2.3-3: T(2) = 2, T(n) = 2T(n/2) + n gives T(n) = n lg n exactly.)

*Voiceover (F31):*
> How many levels? One leaf makes one level. {s1} Each time n doubles, the tree gets one more level on top. So n leaves make log n plus one levels: eight leaves, four levels. {s2} Every level costs c n, so the total is c n times log n plus one: c n log n, plus c n. {s3} Drop the lower-order term and the constant: merge sort runs in theta of n log n. {s4} Start instead from T of two equals two, with T of n equals two T of n over two plus n, and the totals are exactly n log n: two, eight, twenty-four, sixty-four.

*Animation, slide S10-3 · Two trees grafted under a new root*
- On "One leaf" a single slate dot sets at the left, captioned *1 level*.
- **The device: two copies of a tree grafted under a new root.** s1: on "doubles," a copy of the dot slides beside it and a new root dot sets above them, joined by two straight lines (2 leaves, 2 levels); on "one more level" the two-leaf tree is copied beside itself and grafted under a new root (4 leaves, 3 levels); on "on top." once more (8 leaves, 4 levels). Each graft is 0.6 s. On "log n plus one levels:" `\lg n + 1` writes, with the one-time caption *lg = log base 2*; on "four levels." the levels of the 8-leaf tree are numbered 1 to 4 at its side.
- s2: on "costs c n," each level becomes a teal band the full width of the leaves; on "log n plus one:" the four bands stack into a rectangle `n` wide and `\lg n + 1` tall; on "c n log n, plus c n." `cn(\lg n + 1) = cn \lg n + cn` writes beside it, with `8c \times 4 = 32c` for n = 8.
- s3: on "Drop" the `+ cn` and the `c` dim and fall away; on "theta of n log n." `\Theta(n \lg n)` writes, boxed amber.
- s4: on "T of two equals two," three plain text columns set at the right, headed `n`, `T(n)`, `n \lg n`, with rows for n = 2, 4, 8, 16. The `T(n)` values land on their spoken words: on "two," `2`; on "eight," `8`; on "twenty-four," `24`; on "sixty-four." `64`. The `n \lg n` column fills alongside, `2 \cdot 1`, `4 \cdot 2`, `8 \cdot 3`, `16 \cdot 4`, and a green ✓ sets under the columns.

**S10.4: n lg n against n²**
- Insertion sort as a recursion (Exercise 2.3-4): sort A[1 .. n−1], then insert A[n]: T(n) = T(n−1) + Θ(n). Its tree is a chain of n levels costing n, n − 1, …: about n²/2.
- Merge sort's tree: lg n + 1 levels of cn. Because lg n grows more slowly than n, merge sort beats insertion sort in the worst case for large enough n. n = 1024: 11 levels against 1024.

*Voiceover (F32):*
> Insertion sort can be written recursively too: sort the first n minus one keys, then insert the last. That's T of n equals T of n minus one, plus theta of n. {s1} Its tree is a single chain, n levels deep, costing n, then n minus one, and so on: about n squared over two. {s2} Merge sort's tree is wide and short: log n plus one levels of n each. {s3} At a thousand and twenty-four keys, that's eleven levels against a thousand and twenty-four. Since log n grows more slowly than n, merge sort wins on large inputs.

*Animation, slide S10-4 · The chain against the bush*
- On "recursively too:" a short strip sets with its last cell split off: on "first n minus one keys," the first cells tint amber, *sort A[1..n−1]*; on "insert the last." the last cell drops into the run. On "T of n minus one," `T(n) = T(n-1) + \Theta(n)` writes at the top.
- **The device: the chain against the bush** (the bush is recalled in S13.1). s1: on "single chain," a vertical chain of slate links grows up from the bottom-left, one link per level; on "n levels deep," a teal height arrow along it, labelled `n`. The links get their costs as the voice says them: on "costing n," the bottom link `n`; on "n minus one," the next `n-1`; on "so on:" more links add, each a little narrower (cost shown by link width), and the chain runs off the top of the frame. On "n squared over two." a dim caption `\approx n^2/2`.
- s2: on "wide and short:" beside it, the recursion tree's outline sets as a short, wide bush of plain lines, four levels, each level a teal band labelled `n`; on "log n plus one levels" `\lg n + 1` at its side.
- s3: on "a thousand and twenty-four keys," two teal readouts set: under the bush `11` *levels*, under the chain `1{,}024` *levels*, the chain continuing as a dashed line off the top with the tag `\approx 93\times` *taller*. On "more slowly" the bush's readout gets an amber outline and a small green ✓.

---

## S11. Other sorts, other searches (~2.0 min) *[Exercises 2.2-2, 2.1-3, 2.2-3, 2.3-5, 2.3-6, Problem 2-2]*

**S11.1: Selection sort and bubble sort**
- Selection sort: find the smallest, swap with A[1]; the next smallest with A[2]; … for the first n − 1 positions. Invariant: A[1 .. i−1] holds the i − 1 smallest, sorted. The last element is then the largest.
- Bubble sort: repeatedly swap adjacent out-of-order elements; each inner pass carries the smallest remaining key to the front. Same outer invariant.
- Both make n(n−1)/2 comparisons on every input: Θ(n²) best and worst (insertion sort's best is Θ(n)). Correctness also needs: the output is a permutation of the input.

*Voiceover (F33):*
> The same tools work on other sorts. Selection sort finds the smallest key and swaps it to the front, then the next smallest, and so on. {s1} Bubble sort swaps out-of-order neighbours, sweeping from the right, so the smallest key bubbles to the front. {s2} Both keep one invariant: the first i minus one places hold the i minus one smallest keys, in order. {s3} But both make n times n minus one over two comparisons on every input, even a sorted one: theta of n squared every time. {s4} And proving a sort correct takes more than showing the output is in order. It must also be a reordering of the input.

*Animation, slide S11-1 · Bubbles in a column*
- **The device: the array stood on end as a column of water, position 1 at the surface.** On "Selection sort" a vertical column of six cells sets at the left of centre, `3 6 1 5 2 4` from top to bottom (*for example*), a thin slate surface line above cell 1. On "smallest key" a teal scanner bar sweeps down the column and stops on the 1; on "to the front," the 1 and the 3 swap (two straight slides). On "next smallest," the scanner sweeps from cell 2 down and stops on the 2, which swaps with the 6.
- s1: on "Bubble sort" the column resets to `3 6 1 5 2 4`. On "out-of-order neighbours," a teal compare bracket starts at the bottom pair; on "sweeping from the right," it climbs pair by pair, swapping `2` above `5`, then `1` above `6`, then `1` above `3` (the real first pass); on "bubbles" the 1 is ringed by a thin circle as it rises, and reaches the surface.
- s2: on "one invariant:" a slate waterline sets below cell i − 1, the cells above it amber, captioned *the i − 1 smallest, in order*; it steps down one cell per pass for two passes. On "in order." five small pass ticks set beside the column and the bottom cell lights alone with a green ✓, captioned on screen only *selection sort: n − 1 passes; the last key is the largest*.
- s3: on "n times n minus one over two" the tally pad (recurring element 6) fills its one row, captioned *comparisons*, with three bundles of five: `15`; on "sorted one:" the column re-sets sorted, `1 2 3 4 5 6`, and the tally fills to 15 again. On "every time." a small dim tag beside it: *insertion sort, sorted input: 5 tests*.
- s4: on "in order." a small strip `3 1 4 1` passes through a slate box marked *?* (*illustration*) and comes out `1 1 1 1`: in order, with a small ✓; on "reordering of the input." the ✓ turns into a red ✗, *not a permutation*.

**S11.2: Searching: linear and binary** [Exercises 2.1-3, 2.2-3, 2.3-5]
- Linear search: scan for v; invariant: no key checked so far is v. Worst case n checks; if v is present, equally likely anywhere, (n+1)/2 on average. Both Θ(n).
- Binary search on a sorted array: check the middle, discard half; repeat. Worst case Θ(lg n): 1000 keys, at most 10 checks.

*Voiceover (F34):*
> Searching tells the same story. Linear search scans from the start for a value. Its invariant: none of the keys checked so far is the value. {s1} In the worst case it checks all n keys, and n plus one over two on average, if the value is there: theta of n either way. {s2} But if the array is sorted, check the middle key first, and throw away the half that can't hold the value. {s3} Keep halving, and a thousand keys need at most ten checks. That's binary search: theta of log n.

*Animation, slide S11-2 · Tearing the strip in half*
- On "Linear search" a strip of twelve blue cells sets (*for example*) with a query card `v`; a teal caret walks in from the left, one cell per beat; on "checked so far" a slate caption *none of these is v* brackets the cells behind the caret.
- s1: on "all n keys," the caret reaches the end and every cell carries a small ✗; on "n plus one over two" `\tfrac{n+1}{2}` writes, with *n = 1000: 500.5*; on "theta of n" `\Theta(n)`.
- **The device: a sorted strip torn in half at each check.** s2: on "sorted," the twelve cells give way to a long thin strip of 1,000 teal ticks across the frame, captioned *1,000 sorted keys* (*illustration*); on "middle key first," a lilac probe drops at the middle; on "throw away the half" the strip tears at the probe (a ragged edge), and the discarded half drifts down and greys.
- s3: on "Keep halving," the tearing continues in one cascade (`LaggedStart`, 2.5 s, nine more tears, each half the last), a teal counter beside it counting checks, ending at `10`; on "ten checks." the counter pulses; on "theta of log n." `\Theta(\lg n)` writes beside it.

**S11.3: Your turn: binary search inside insertion sort** [Exercise 2.3-6]
- INSERTION-SORT's while loop finds the key's place with a linear scan backward. Use binary search instead: is the worst case now Θ(n lg n)?
- No. Comparisons drop to about lg j per key, but every larger key still moves one place right: n(n−1)/2 moves in reverse order. Still Θ(n²).

*Voiceover (F35):*
> Now put the two together. Insertion sort finds each key's place with a linear scan, backward through the sorted part. Use binary search there instead. Does the worst case become theta of n log n? {s1} Your turn. <gap 4> {s2} No. Binary search finds the place with only about log j comparisons. {s3} But the key still has to get there. Every bigger key in the sorted part moves one place right to make room. {s4} In reverse order, that's still n times n minus one, over two, moves. Fewer comparisons, but the same theta of n squared.

*Animation, slide S11-3 · A fast finger, a slow shelf*
- On "linear scan," a sorted run of eight amber cells sets, `2 4 5 7 9 11 12 15` (*for example*), with the key `3` hovering above its right end; a teal caret steps backward two cells. On "binary search" the caret is replaced by a lilac finger glyph. On "n log n?" the question card sets bottom-left: *Find each key's place by binary search: is insertion sort now Θ(n lg n)?*
- s1: on "turn." the countdown ring sets top-right. **Pause:** the ring empties over 4 s, a tick each second and a chime at the end. Nothing else moves.
- **The device: a fast finger, a slow shelf.** s2: the question card dims. On "No." a red ✗ by the question. On "Binary search finds" the finger hops straight to the middle (`7`), then to `4`, then to `2`: three hops, a teal counter `3` *comparisons*; on "log j comparisons." the gap between `2` and `4` lights.
- s3: on "has to get there." the key waits above the gap; on "one place right" the seven cells from `4` to `15` slide right one at a time, from the right end, each with a red tick, a red counter reaching `7` *moves*; on "make room." the key drops into place.
- s4: on "reverse order," a small strip `6 5 4 3 2 1` with its moves tallied: `\tfrac{n(n-1)}{2} = 15`; on "Fewer comparisons," the teal comparison counter shrinks; on "theta of n squared." `\Theta(n^2)` writes, boxed with a red edge, beside the unchanged move count.

---

## S12. Merge sort, tuned (~1.2 min) *[Problems 2-1, 2-4 d]*

**S12.1: Small leaves** [Problem 2-1]
- Insertion sort's small constants make it faster on small inputs, so coarsen merge sort's leaves: insertion-sort n/k sublists of length k (Θ(nk) worst case), then merge them (Θ(n lg(n/k))).
- Θ(nk + n lg(n/k)) equals merge sort's Θ(n lg n) as long as k = O(lg n); the largest such k is Θ(lg n). In practice, choose k by measuring.

*Voiceover (F36):*
> Insertion sort is quick on small inputs, so practical merge sorts stop recursing early. {s1} Cut the list into n over k pieces of length k, and insertion sort each one: theta of n k in all. {s2} Then merge them up the tree: about log of n over k levels, of n each. {s3} As long as k grows no faster than log n, the total is still theta of n log n. {s4} In practice, pick k by measuring where insertion sort stops winning.

*Animation, slide S12-1 · The tree's bottom sawn off into bundles*
- On "small inputs," a dim caption *on small inputs, insertion sort is quick*.
- **The device: the recursion tree's bottom levels sawn off and replaced by bundles.** s1: on "Cut the list" the outline of a merge-sort tree with 32 leaves sets (plain lines, *illustration*: n = 32, k = 4); a lilac cut line sweeps across it two levels above the leaves. On "length k," the cut-off parts fall away and become eight small slate bundles of four cards each. On "insertion sort each one:" each bundle's cards shuffle into order and tint amber (`LaggedStart`, 1.0 s). On "n k in all." a teal tag `k^2` sets on one bundle and `\tfrac{n}{k} \cdot k^2 = nk` writes at the side, then `\Theta(nk)`.
- s2: on "merge them up the tree:" the tree above the bundles lights level by level, amber; on "log of n over k levels," a straight teal double arrow at its side, `\lg(n/k) = 3` *merge rounds*; on "of n each." `\Theta(n \lg(n/k))`.
- s3: on "no faster than log n," the two terms join: `\Theta(nk + n\lg(n/k))`, then under it `k = O(\lg n) \;\Rightarrow\; \Theta(n \lg n)`.
- s4: on "measuring" a teal stopwatch glyph and, for k = 2 … 8, pairs of short bars (*illustration*, no values) for insertion sort and merge sort; on "stops winning." the largest k whose insertion bar is the shorter lights amber.

**S12.2: Counting inversions with merge sort** [Problem 2-4 d]
- In MERGE, when R[j] is placed while L still has cards, it is smaller than every card left in L: each of those is an inversion. Summing over every merge counts all inversions in Θ(n lg n).
- Figure 2.3's merge: 4 + 3 + 3 + 1 = 11 across; Figure 2.4's array: 2 + 1 + 11 = 14 inversions.

*Voiceover (F37):*
> One last trick: counting inversions without checking every pair. {s1} In a merge, when a card from R goes down ahead of cards still waiting in L, it jumps over every one of them, and each jump is an inversion. {s2} In the merge we watched, one jumps four cards, two jumps three, three jumps three, and six jumps one: eleven. {s3} Add the jumps from every merge in the tree, and you count all the inversions in theta of n log n time. {s4} For five, two, four, seven, one, three, two, six: two in the left half, one in the right, eleven across. Fourteen.

*Animation, slide S12-2 · Checker jumps*
- On "counting inversions" the strip `5 2 4 7 1 3 2 6` sets at the top; on "every pair." a dim caption `\tfrac{n(n-1)}{2} = 28` *pairs*, struck through.
- **The device: R's cards jump L's waiting cards like checkers, and each jumped card earns a tick.** s1: Figure 2.3's L (`2 4 5 7`) and R (`1 2 3 6`) set in two rows (callback to S8.2), with an output row above. On "goes down ahead" the 1 hops: straight up, straight across over the L row, straight down into the output (an angular path of three `Line` segments); on "jumps over every one" each of the four L cards it passed gets a small teal tick.
- s2: on "one jumps four cards," a teal `4` by the 1; then L's 2 steps down normally (no jump); on "two jumps three," R's 2 hops over `4 5 7`, which tick, `3`; on "three jumps three," `3`; on "six jumps one:" over the `7`, `1`; L's 7 then steps down. On "eleven." the tags sum: `4 + 3 + 3 + 1 = 11`.
- s3: on "every merge in the tree," a small merge tree of plain lines sets at the right, each merge node with its own jump count: the four pair merges `1`, `0`, `0`, `0`; the two four-merges `1` and `1`; the top merge `11`.
- s4: on "two in the left half," the left subtree's counts (`1 + 1`) circle teal; on "one in the right," the right's (`1`); on "eleven across." the top node's; on "Fourteen." `2 + 1 + 11 = 14` writes, with a green ✓ against a dim brute-force count of the 28 pairs.

---

## S13. Outro (~0.6 min)

**S13.1: Sorted so far**
- Insertion sort builds its answer one key at a time; the invariant "sorted so far" proves it correct; counting gives Θ(n²) in the worst case.
- Merge sort divides, conquers and combines; its recursion tree has lg n + 1 levels of cn: Θ(n lg n).
- Prove it correct, count its steps, compare how they grow.

*Voiceover (F38):*
> So: insertion sort builds its answer one card at a time, and a loop invariant, sorted so far, proves it right. {s1} Counting its steps line by line gives theta of n squared in the worst case. {s2} Merge sort divides, conquers and combines. Its recursion tree has log n plus one levels, each costing c n, so it runs in theta of n log n. {s3} Prove it correct. Count its steps. Compare how they grow. That's the method for every algorithm, and it starts with a hand of cards.

*Animation, slide S13-1 · The three spots, answered*
- On "one card at a time," the card fan (recurring element 3) sets at the top-left and three cards drop into it in turn; on "sorted so far," its numbers light amber left to right.
- s1: on "line by line" the dot triangle (callback to S5.3) sets small at the top-centre; on "n squared" `\Theta(n^2)` under it.
- s2: on "divides, conquers and combines." the bush (callback to S10.4) sets small at the top-right; on "theta of n log n." `\Theta(n \lg n)` under it.
- **The device: the three spots on the felt, answered** (callback to S0.2). s3: the three question cards from S0.2 set in a row across the felt. On "correct." the first card's *correct?* rewrites to *correct: loop invariant* with a green ✓; on "Count its steps." the second, *counted: Θ(n²) or Θ(n lg n)*, ✓; on "Compare how they grow." the third, *compared: merge sort wins*, ✓. On "hand of cards." the title *Sorted So Far* writes under the spots. Hold to the end of the audio.

---

## Appendix A: Facts and corrections

### A.1 Every figure, and where it comes from

All figures below are printed by `python3 check/check.py` (118 checks, all passing, run 2026-12-17). "Source" means the source states it; "computed" means the checker derives it; "illustration" means a made-up example, labelled on screen.

| Figure | Value | Kind |
|---|---|---|
| Figure 2.1's hand (PDF p. 38) | 2, 4, 5, 10 in hand, 7 inserted between 5 and 10 | source; the deal order 5, 2, 10, 4 is an illustration; fan states computed |
| Figure 2.2's array (PDF p. 39) | ⟨5, 2, 4, 6, 1, 3⟩ → ⟨1, 2, 3, 4, 5, 6⟩; states per pass as in the running examples | source; states computed by running the listing |
| Figure 2.2: while tests and moves | t_j = 2, 2, 1, 5, 4 (14); moves 1, 1, 0, 4, 3 (9) = 9 inversions | computed |
| Invariant check (S2.1) | at each j, A[1..j−1] is sorted and is a permutation of the original A[1..j−1] | computed |
| Loop counters (S3.1) | `2 to 5` ends at 6; `5 downto 2` ends at 1 | computed |
| Word size (S4.1) | lg 10⁶ ≈ 19.93; 20 bits index 10⁶ | computed |
| Bits of 1234 and 5678 (S4.2) | 10011010010 (11), 1011000101110 (13), 24 in all | illustration; computed |
| Same size, different cost (S4.2) | ⟨1, 2, 3, 5, 4, 6⟩: 1 move; ⟨6, …, 1⟩: 15 | illustration; computed |
| Cost table (PDF p. 47) | times n, n−1, n−1, n−1, Σt_j, Σ(t_j−1), Σ(t_j−1), n−1 | source; checked against instrumented runs |
| Best case (PDF p. 47) | T(n) = (c₁+c₂+c₄+c₅+c₈)n − (c₂+c₄+c₅+c₈) | source; checked symbolically at random costs |
| Worst-case sums (PDF p. 48) | Σ_{j=2}^n j = n(n+1)/2 − 1; Σ_{j=2}^n (j−1) = n(n−1)/2 | source; computed |
| Worst case (PDF p. 48) | (c₅/2+c₆/2+c₇/2)n² + (c₁+c₂+c₄+c₅/2−c₆/2−c₇/2+c₈)n − (c₂+c₄+c₅+c₈) | source; checked at random costs and many n |
| n = 6 | best 5 tests, 0 moves; worst 20 tests, 15 moves | computed |
| Every cost 1 | best 5n − 4 = 26; worst (3/2)n² + (7/2)n − 4 = 71 at n = 6, matching instrumented counts | computed |
| All orders of six (S5.4) | 720; moves 0 … 15 with counts 1, 5, 14, 29, 49, 71, 90, 101, 101, 90, 71, 49, 29, 14, 5, 1; mean 7.5 | computed |
| Expected while tests | E[t_j] = (j+1)/2 for distinct random keys | computed (A.2) |
| Pause 1 (Problem 2-4 a, PDF p. 62) | ⟨2, 3, 8, 6, 1⟩: (2,1), (3,1), (8,6), (8,1), (6,1); insertion sort makes 5 moves; crossings at 5 distinct points | source question; computed |
| Most inversions | n(n−1)/2, reverse order; 15 for n = 6 | computed |
| Leading term share | n = 10: 150/181 ≈ 82.9 %; 100: 15,000/15,346 ≈ 97.7 %; 1000: 1,500,000/1,503,496 ≈ 99.77 % | computed |
| 1000n² vs n³ | n = 10: 100,000 vs 1,000; n = 10,000: 10¹¹ vs 10¹² | illustration; computed |
| Exercise 2.2-1 (PDF p. 50) | n³/1000 − 100n² − 100n + 3 = Θ(n³); n = 1000: −99,099,997; n = 10⁶: cube term / rest ≈ 9.99999; positive from n = 100,001 on | source; computed |
| Two piles (S7.3) | ⟨2, 7, 10⟩ + ⟨4, 5⟩ → 2, 4, 5, then 7, 10; 5 steps | illustration; computed |
| Figure 2.3 (PDF pp. 53–54) | MERGE(A, 9, 12, 16); L = ⟨2, 4, 5, 7, ∞⟩, R = ⟨1, 2, 3, 6, ∞⟩; sources R L R R L L R L; r − p + 1 = 8; L, R hold r − p + 3 = 10 | source; computed by running MERGE |
| Figure 2.3(e) | k = 13: A[9..12] = 1 2 2 3, L[i] = 4, R[j] = 6 | source; computed |
| MERGE-SORT split | q = ⌊(p+r)/2⌋ gives ⌈n/2⌉ and ⌊n/2⌋ for every 1 ≤ p ≤ r ≤ 60; p = 1, r = 8: q = 4; p = 1, r = 5: q = 3 | source; computed |
| Figure 2.4 (PDF p. 56) | ⟨5, 2, 4, 7, 1, 3, 2, 6⟩ → 2 5 / 4 7 / 1 3 / 2 6 → 2 4 5 7 / 1 2 3 6 → 1 2 2 3 4 5 6 7 | source; computed |
| Pause 3 (Exercise 2.3-1, PDF p. 58) | ⟨3, 41, 52, 26, 38, 57, 9, 49⟩ → 3 41 / 26 52 / 38 57 / 9 49 → 3 26 41 52 / 9 38 49 57 → 3 9 26 38 41 49 52 57 | source question; computed |
| Figure 2.5 (PDF p. 59) | each level cn; lg n + 1 levels; total cn lg n + cn; n = 8: 15 nodes, 4 levels, 32c | source; computed |
| Exercise 2.3-3 (PDF p. 60) | T(2) = 2, T(n) = 2T(n/2) + n: T = 2, 8, 24, 64 = n lg n for n = 2, 4, 8, 16 (and up to 2²⁰) | source; computed |
| Recursive insertion sort (Exercise 2.3-4) | chain costs Σ k = n(n+1)/2 ≈ n²/2; n = 1024: 11 levels vs 1024, ratio ≈ 93 | computed |
| Selection and bubble (S11.1) | column ⟨3, 6, 1, 5, 2, 4⟩; bubble's first pass swaps (2,5), (1,6), (1,3); n(n−1)/2 = 15 comparisons on every input of six, sorted included | illustration; computed |
| Not a permutation (S11.1) | ⟨3, 1, 4, 1⟩ → ⟨1, 1, 1, 1⟩ is in order but not a permutation | illustration |
| Small leaves (S12.1) | n = 32, k = 4: 8 bundles, lg 8 = 3 merge rounds | illustration; computed |
| Search (S11.2) | linear: worst n, average (n+1)/2 = 500.5 for n = 1000; binary search ≤ ⌊lg n⌋ + 1 = 10 probes for n = 1000, and some key needs 10 | computed |
| Pause 2 (S11.3) | 3 into ⟨2, 4, 5, 7, 9, 11, 12, 15⟩: probes 7, 4, 2; 7 moves; binary insertion sort on six reversed keys: 15 moves | illustration; computed |
| Inversions by merge (S12.2) | jumps 4, 3, 3, 1 = 11; tree counts 1, 0, 0, 0, 1, 1, 11; total 14 = brute force; 28 pairs | computed |

### A.2 Corrections and sharpened claims

1. **Word size** [PDF p. 44]: "integers are represented by c lg n bits for some constant c ≥ 1. We require c ≥ 1 so that each word can hold the value of n." With c = 1 and n a power of two, lg n bits hold at most n − 1 (3 bits hold 7, not 8); holding n needs ⌊lg n⌋ + 1 bits. *Decision:* the voice says "about log n bits, times a constant: enough to index the input", which is true for any c slightly above 1, and makes no claim about c = 1. `check.py` confirms the off-by-one.
2. **Average case** [PDF p. 49]: "t_j is about j/2". For distinct keys in random order, the while test runs once per larger key to the left plus once more, so E[t_j] = (j + 1)/2, and the expected moves total n(n−1)/4. *Decision:* the voice says "about j over two", and the screen shows the exact average for six keys (7.5 moves = half of 15), which `check.py` computes over all 720 orders.
3. **Figure 2.4 is bottom-up** [PDF p. 56]: it shows the merges level by level, but MERGE-SORT recurses depth first (the left half is fully sorted before the right half starts). The merges are the same, the order isn't. *Decision:* the voice says "seen from the bottom up", and S9.2 never claims that the level order is the call order.
4. **"Interpretations similar to those in C, C++, Java, Python, and Pascal"** [PDF p. 41]: the source's own footnote says Python's for loops differ and it has no repeat-until. *Decision:* the voice says "read as they do in most languages" and names none.
5. **Two meanings of c** [PDF pp. 56–57]: c is the base-case threshold in "n ≤ c" and the per-element cost in (2.2). *Decision:* S10.1's form shows "n ≤ c" on screen only; the voice says "a small enough problem", and from S10.2 on, c means only the cost constant.
6. **The same c for leaves and per-element work** [footnote 9, PDF p. 57]: the source notes that one constant rarely fits both. *Decision:* the voice says "write that constant as c", following the source's simplification; the bound is unchanged.
7. **Forward pointers removed:** Chapter 3 (Θ defined), Chapter 4 (solving recurrences, the master theorem), Chapter 5 (randomized algorithms), Appendix A (summations), and "later chapters". None is said or shown. Θ is glossed once as *grows like*.
8. **Chapter notes** [PDF p. 63]: no people and no citations. The note that a mechanical collator merged two decks of punched cards in one pass in 1938 is kept in S7.3, without a name; the rest (the history of the word "algorithm", an early merge-sort program, the origin of loop invariants, Shell's sort) is dropped.

---

## Appendix B: Pronunciation and spoken forms

| Written | Spoken |
|---|---|
| A[i], A[j] | "A of i", "A of j" |
| A[1 .. j−1] | "A of one through j minus one" |
| a₁ … aₙ, a₀ | "a one through a n", "a zero" |
| c_i, t_j, a_i | "c sub i", "t sub j", "a sub i" (never "a i", which a voice may read as "A.I.") |
| x.f, A.length | "x dot f", "A dot length" |
| NIL | "nil" |
| i = j = e | "i equals j equals e" |
| // | "two slashes" |
| n/2, n/k | "n over two", "n over k" |
| ⌊(p+r)/2⌋ | "p plus r over two, rounded down" |
| ∞ | "infinity" |
| T(n), T(n/2) | "T of n", "T of n over two" |
| an + b; an² + bn + c | "a times n, plus b"; "a n squared, plus b n, plus c" |
| n(n+1)/2 − 1; n(n−1)/2 | "n times n plus one, over two, minus one"; "n times n minus one, over two" |
| Θ(n²), Θ(n lg n), Θ(n) | "theta of n squared", "theta of n log n", "theta of n" |
| lg n, lg(n/k) | "log n" (with the one-time caption *lg = log base 2* in S10.3), "log of n over k" |
| 2^k, 10¹¹ | "two to the k", "ten to the eleven" |
| r − p + 1 | "r minus p plus one" |
| MERGE-SORT(A, p, r) | "merge sort of A, p and r" |
| 1938 | "nineteen thirty-eight" |
| 7.5, 99.7 | "seven and a half", "ninety-nine point seven" |

- All numbers in the voiceover are written as words, so the TTS doesn't guess. The `{sN}` marks and `<gap 4>` are stripped from the spoken text by the TTS tool and kept as cue times.
- No audio tags. If a draft reads a line flat, add at most one tag to that scene, and reset with a neutral tag after it (tag bleed).
- Check by ear on the drafts: "t sub j", "c sub i", "a sub i", "downto" (should be "down-to", one word), "nil", "theta".

---

## Appendix C: Build plan for Manim CE

A Manim project in `products/sorted-so-far/manim/`, with new narration, laid out like the companion video's:

```
manim/
  kit.py             copied from products/the-slower-computer-wins/manim/kit.py and changed (below)
  narration/F01.txt … F38.txt   the voiceover above, with {sN} cues and <gap 4>
  audio/F01.mp3 + F01.js …      written by tools/tts.mjs
  timing.json        built from audio/FNN.js by tools/timing.mjs (estimate.py before voicing)
  sfx/               tick, chime, copied from the-slower-computer-wins/manim/sfx
  fonts/             Figtree, JetBrains Mono, Noto Sans, copied likewise
  scenes/f01.py … f38.py        one Scene class per slide: F01 … F38
  tools/render.sh, estimate.py, timing.mjs, words.py, stills.py, concat.py, meta.py, tts.mjs
  out/sorted-so-far.mp4, chapters.txt, .srt, thumbnail.png
```

1. **Environment:** `tools/manim/.venv` at the repo root (Manim CE 0.22.1); TinyTeX on PATH for `MathTex` (`export PATH="$PATH:$HOME/Library/TinyTeX/bin/universal-darwin"`). Run `stills.py`, `concat.py` and `meta.py` with `tools/manim/.venv/bin/python`.
2. **Copy unchanged:** `tools/render.sh`, `tools/words.py`, `tools/estimate.py`, `tools/tts.mjs`, `fonts/`, the two sfx.
3. **Copy and change:**
   - `tools/timing.mjs`: loop to 38.
   - `tools/stills.py`, `tools/concat.py`, `tools/meta.py`: `SLUG = "sorted-so-far"`, `FIDS` F01 … F38, and the 14 `SECTIONS`: `("Cold open", 2), ("Insertion sort", 3), ("Why it works", 4), ("Conventions", 1), ("The machine we count on", 2), ("Counting the steps", 5), ("Order of growth", 2), ("Divide and conquer", 3), ("Merge, line by line", 3), ("Merge sort", 3), ("The recursion tree", 4), ("Other sorts, other searches", 3), ("Merge sort, tuned", 2), ("Outro", 1)`; `meta.py`'s scene-count assert becomes 40.
   - `kit.py`: keep the palette, fonts, `T`/`N`/`X`/`note`/`mixed`, `check`/`cross`/`card`/`boxed`/`bg_rect`/`caption`, `dot`, `chrome`, the `Kit` mixin (`at`, `room`, `fit`, `sfx`, `ring`, `countdown`, `finish`) and `Base`. Replace `SECTIONS` and its assert (38). Drop `Cabinet`, `cabinets`, `InstanceStrip`, `Meter`, `RaceClock`, `BaseZoom`. Add:
     - `PlayingCard(value, face_up=True)` with `flip()` (a 0.3 s squash-and-stretch) and `Pile(values, face_up)` and `Fan(values)` (recurring element 3; `Fan.open_gap(i)` returns the slide animations);
     - `ArrayStrip(values, start=1, cell=0.72)` (recurring element 4): `cell(i)`, `value(i)`, `index(i)`, `set_key(i)` (ink fill), `tint_sorted(a, b)`, `slide(i, j)`, `j_marker`, `ghost_row(values)`, `bracket(a, b)` (three-`Line` bracket, not `Brace`);
     - `Listing(name, lines)` (recurring element 5): one `MathTex`/`Tex` row per line with bold keywords and italic variables, dim line numbers, `line(k)`, `lines(a, b)`, `margin_bar(a, b, label)`, `underline(k)`, and `price_tags(costs)` for S4.2;
     - `Tally(rows)` (recurring element 6): `add(row, k)` draws k strokes in bundles of five, never digits;
     - `Felt()`: the table rectangle.
4. **Narration and timing:** as the companion video: draft with `eleven_multilingual_v2`, voice the final with `eleven_v4` (`--final`), `node tools/timing.mjs`, then re-render. Every step uses `self.at("w:word")` or a cue. The quoted words in this outline are the keys; where a word repeats in a scene (S1.3's "five", "two"; S8.2's "two"; S9.3's numbers), key on the nth occurrence (`word_time(..., nth=…)`) or `after=` the previous key.
   - **Watch spots** (from the companion video's notes): S1.3 s1 has eight keyed moves in about seven seconds of speech (each 0.35 s, ≥ 0.6 s apart if the words allow; if not, merge "i drops to zero" into the move on "moves right"); S8.2 s4 has four arcs in about four seconds; S9.2 s1 and S9.3 s2 key one weld or flip per spoken pair. If the voiced words fall closer than 0.6 s, keep the order and shorten the move, never reorder.
   - `self.countdown()` plays the ring over `gaps[0]` in F17, F28 and F35.
5. **Showpieces, to test before building their scenes** (tiny `-ql` renders in the scratchpad, then a 1920×1080 still each):
   - **S1-3 (F05) the line highlight:** one `SurroundingRectangle`-style bar per listing row, moved with `.animate.move_to(row).stretch_to_fit_height(row.height + pad)`; the while band is the union of rows 5–7. The array moves must replay `check.py`'s trace of Figure 2.2 exactly; assert it in the scene.
   - **S2-1 (F06) the rewriting `Brace`:** `Brace(VGroup(*cells[:k]), DOWN)`; animate with `Transform(brace, Brace(new_span, DOWN))` and `Transform(label, new_label)` together, 0.5 s. Check the brace tip stays centred under the span through the morph (if it wobbles, use `brace.animate.become(...)`).
   - **S5-1 (F13) `MobjectTable`:** build with placeholder `VMobject()`s in the empty cells (fixed column widths, so filling a cell doesn't re-flow the table), then `ReplacementTransform` each placeholder into its `MathTex`. The first column's entries are copies of the listing's rows.
   - **S8-2 (F24) `ArcBetweenPoints`:** `ArcBetweenPoints(src, dst, angle=-PI/3)` for L (bowing left) and `angle=PI/3` for R; `MoveAlongPath(card, arc)`; keep each arc, set to stroke opacity 0.25 afterwards. Assert the order R L R R L L R L from MERGE run in the scene.
   - **S10-2 (F30) `Graph` tree:** `Graph(list(range(1, 16)), [(v, 2v), (v, 2v+1) for v in 1..7], layout="tree", root_vertex=1, vertex_mobjects={v: pill(label)})`. Check the tree layout puts the leaves in order left to right (heap numbering); if networkx's tree layout reorders them, pass an explicit position dict (still a `Graph`; no `change_layout` is used). Reveal by level with `FadeIn` of vertices and `Create` of `g.edges[(u, v)]`; labels change by `ReplacementTransform` on the vertex mobjects. Check `layout_scale` so the eight leaves fit with the level-sum column at the right.
6. **Order:** stills first, at every cue and every quoted word in this outline (low quality for layout; full size for the showpieces). Review them against this outline and the rules in §0: one moving idea; nothing moving in silence; only the ring moving in a gap; the top-right clear under the ring; the tally pad clear of the chrome; real subscripts; n/2, never ½; ⇒, never ⟹; no `Brace`, `Table`, arc path or `Graph` outside its showpiece slide. Then render all 38 (`tools/render.sh full F01 … F38`), then `concat.py`, then `meta.py`.
7. **Not part of this plan:** publishing, uploading and committing.

---

## Appendix D: Decisions

- **Title: *Sorted So Far*** (slug `sorted-so-far`). It is the loop invariant in three words: the part of the array left of j is sorted so far. It names the chapter's central idea (correctness by invariant), it is the hand of cards in plain words, and the outro lands on it. Alternatives: *One Card at a Time*; *Split, Sort, Merge*; *Count Every Line*.
- **Manim, in the style of the companion video.** The chapter is pseudocode, counting and recurrences, which is where a listing highlight, a table, a brace and a tree pay for themselves.
- **One video, ~23:03.** The chapter is 27 pages; at 38 scenes it fits one video, a little longer than the companion's. A split after S6 (insertion sort and its analysis, ≈ 11.3 min; merge sort and the extras, ≈ 11.6 min) is possible if wanted.
- **The showpieces** were picked from the five meanings that carry the chapter: running code (the line highlight), the invariant (the brace), counting (the table), merging in linear time (the arcs), and n lg n (the tree). Not used from the pool: `TracedPath`, `Transform` chains with `path_arc` swaps, `AnimatedBoundary`, `LaggedStart` cascades as a showpiece, and `always_redraw` with `UpdateFromAlphaFunc`. (`LaggedStart` still appears as plain motion, as in the companion video.)
- **The card table** is the source's own metaphor (the hand of cards for insertion sort, the two face-up piles for merging, the sentinel card), so it is the video's metaphor world.
- **Exercises and problems:** three became pause beats (Problem 2-4 a, Exercise 2.3-1, Exercise 2.3-6). Most of the others are folded into slides as worked material, because they extend the chapter's main ideas: 2.2-1 (S6.2), 2.2-4 (S5.4), 2.3-2 (S7.3), 2.3-3 (S10.3), 2.3-4 (S10.4), 2.2-2 and Problem 2-2 (S11.1), 2.1-3, 2.2-3 and 2.3-5 (S11.2), Problem 2-1 (S12.1), Problem 2-4 b–d (S5.5, S12.2). Dropped: 2.1-1 (it repeats Figure 2.2 on other numbers; S1.3 shows the method), 2.1-2 (a one-symbol change), 2.1-4 (binary addition: a new problem with no picture here), 2.3-7 (a design exercise whose answer is "sort, then search", which S11.2 already teaches), and Problem 2-3, Horner's rule (for length: it would be a third invariant proof in the same pattern, on a problem that isn't sorting).
- **Θ stays informal.** The source introduces Θ "informally in this chapter"; the video does the same, glosses it once as *grows like*, and draws no bounding curves or thresholds (Appendix F lists what is kept clear for the asymptotic-notation video).
- **Open choices for the user:**
  - The title.
  - Whether to keep S3 (conventions, one slide); it is the least connected part of the video.
  - Whether S11 and S12 (the problems as slides, ~5 min) should stay in this video or become a separate worked-problems video.

---

## Appendix E: Coverage

Every point in the chapter, where it is communicated, and how. "Spoken" means the voice says it; "on screen" means it is shown.

| Point | Page (PDF) | Slide(s) | How |
|---|---|---|---|
| Chapter introduction: framework; insertion sort; pseudocode; correctness; running time; divide and conquer; merge sort | 37 | S0.2 | both (as three questions) |
| Sorting problem restated; keys; input as an array | 37 | S1.1 | both |
| Pseudocode: clearest expression, English allowed; no software-engineering concerns | 37–38 | S1.2 | both |
| Insertion sort as sorting a hand of cards; compare right to left; hand always sorted; Figure 2.1 | 38 | S0.1 | both |
| INSERTION-SORT(A), A.length, sorting in place | 38–39 | S1.1, S1.2 | both |
| Figure 2.2 on ⟨5, 2, 4, 6, 1, 3⟩ | 39 | S1.3 | both |
| Loop invariant for insertion sort; hand and pile | 39 | S2.1 | both |
| Initialization, maintenance, termination; similarity to induction; stop at termination | 40 | S2.2 | both |
| Initialization and maintenance for insertion sort; while-loop invariant not formalised | 40 | S2.3 | both (the while-loop remark is left out: an aside) |
| Footnote 1: when a for loop's invariant is checked | 40 | S2.4 | implicit (j = 2 before the first test; j = n + 1 at the end) |
| Termination: j = n + 1; whole array sorted; correct | 41 | S2.4 | both |
| Conventions: indentation; loops and if-else; loop counter keeps its value; to, downto, by | 41–42 | S3.1 | both |
| Footnotes 2–4: else/elseif, one page per procedure, Python differences | 41 | — | dropped: typesetting details (A.2 item 4) |
| // comments; multiple assignment | 42 | S3.1 | both |
| Local variables; A[i]; A[1 .. j] | 42 | S3.1 | on screen only (A[i] and subarrays are used throughout) |
| Objects, attributes, A.length; pointers and aliasing; cascading x.f.g; NIL | 42 | S3.1 | objects, A.length, aliasing both; NIL on screen; cascading dropped (no use in the video) |
| Parameters by value; objects and arrays by pointer | 42–43 | S3.1 | both |
| return (multiple values); short-circuit and/or; error | 43 | S3.1 | short-circuit both; return and error on screen only |
| Exercise 2.1-1 (insertion sort on ⟨31, 41, 59, 26, 41, 58⟩) | 43 | — | dropped: repeats Figure 2.2's method (S1.3) |
| Exercise 2.1-2 (nonincreasing order) | 43 | — | dropped: a one-symbol change |
| Exercise 2.1-3 (linear search and its invariant) | 43 | S11.2 | both |
| Exercise 2.1-4 (adding n-bit integers) | 43–44 | — | dropped: a new problem with nothing to show here |
| Analysis predicts resources, mostly time | 44 | S4.1 | both |
| RAM model: one processor, sequential; instructions (arithmetic, data movement, control) constant time; no sort instruction | 44 | S4.1 | both |
| Data types integer and floating point; precision | 44 | — | dropped: not needed for the video's examples |
| Word size c lg n bits, c ≥ 1 | 44 | S4.1 | both (corrected framing, A.2 item 1) |
| Grey area: exponentiation; shift left gives 2^k in constant time for small k | 45 | — | dropped: an aside the video's analyses never need |
| No memory hierarchy; RAM analyses predict well | 45 | S4.1 | both |
| Analysis needs combinatorics, probability, algebra; simple formulas wanted | 45 | — | dropped: framing only |
| Running time depends on input size and on the input itself | 45 | S4.2 | both |
| Input size: items, bits, vertices and edges | 46 | S4.2 | both |
| Running time = primitive steps; line i costs c_i; footnote 5 (English steps, subroutine calls) | 46 | S4.2 | both (footnote 5 dropped) |
| Cost and times table; t_j; loop test one more than body; comments free | 47 | S5.1 | both |
| T(n) as a sum of cost × times; footnote 6 (memory is not like time) | 47 | S5.1 | both (footnote 6 dropped) |
| Best case: sorted, t_j = 1, an + b, linear | 47 | S5.2 | both |
| Worst case: reverse sorted, t_j = j, the two sums, an² + bn + c, quadratic | 47–48 | S5.3 | both |
| Running time fixed for a given input (randomized algorithms later) | 48 | — | dropped: forward pointer |
| Worst case: upper bound/guarantee; occurs often (absent search); average often as bad (t_j ≈ j/2) | 48–49 | S5.4 | both |
| Average case limits; equally likely inputs; randomized algorithms, expected time | 49 | S5.4 | partly: "in a random order" (randomized algorithms dropped: forward pointer) |
| Order of growth: drop lower-order terms and the leading coefficient; Θ(n²), informally | 49 | S6.1 | both |
| More efficient = lower order of growth; small inputs may differ; Θ(n²) beats Θ(n³) eventually | 49–50 | S6.2 | both |
| Exercise 2.2-1 (n³/1000 − 100n² − 100n + 3) | 50 | S6.2 | both |
| Exercise 2.2-2 (selection sort: pseudocode, invariant, n − 1, best and worst Θ) | 50 | S11.1 | both |
| Exercise 2.2-3 (linear search: average and worst case) | 50 | S11.2 | both |
| Exercise 2.2-4 (a good best case for almost any algorithm) | 50 | S5.4 | both |
| Incremental design | 50 | S7.1 | both |
| Divide and conquer: recursive; divide, conquer, combine | 51 | S7.1 | both |
| Merge sort: divide into n/2, sort recursively, merge; bottoms out at length 1 | 51 | S7.2 | both |
| MERGE(A, p, q, r) and its preconditions | 51 | S8.1 | both |
| Merging two face-up piles; basic step; one pile empties; constant time per step; Θ(n) | 51–52 | S7.3 | both |
| Sentinels (∞); stop after r − p + 1 steps | 52 | S8.1 | both |
| MERGE pseudocode, lines 1–17, and its line-by-line description | 52 | S8.1, S8.2 | both |
| Figure 2.3, MERGE(A, 9, 12, 16) | 53–54 | S8.2 | both |
| MERGE's loop invariant; initialization, maintenance, termination | 53–54 | S8.3 | both |
| MERGE runs in Θ(n) | 55 | S8.3 | both |
| MERGE-SORT(A, p, r); ⌈n/2⌉ and ⌊n/2⌋; initial call; footnote 8 | 55 | S9.1 | both (the initial call on screen only; footnote 8 answered by the 1-to-5 example) |
| Figure 2.4, bottom-up | 55–56 | S9.2 | both (A.2 item 3) |
| Recurrences | 55 | S10.1 | both |
| General divide-and-conquer recurrence aT(n/b) + D(n) + C(n) | 56 | S10.1 | both |
| Merge sort's recurrence (2.1), n a power of 2 | 56–57 | S10.1 | both |
| Master theorem gives Θ(n lg n); log grows slower than linear; merge sort beats insertion sort | 57 | S10.3, S10.4 | both (the master theorem is not named: forward pointer) |
| Recurrence (2.2) with c; footnote 9 | 57 | S10.2 | both (A.2 item 6) |
| Figure 2.5: recursion tree, level sums cn | 58–59 | S10.2 | both |
| lg n + 1 levels by induction; total cn lg n + cn; Θ(n lg n) | 58 | S10.3 | both |
| Exercise 2.3-1 (merge sort on ⟨3, 41, 52, 26, 38, 57, 9, 49⟩) | 58 | S9.3 | pause beat |
| Exercise 2.3-2 (MERGE without sentinels) | 58 | S7.3 | both (the card version, stopping when a pile runs out, is the sentinel-free MERGE) |
| Exercise 2.3-3 (T(n) = n lg n by induction) | 60 | S10.3 | both (by values, and the grafting picture as the induction) |
| Exercise 2.3-4 (recursive insertion sort's recurrence) | 60 | S10.4 | both |
| Exercise 2.3-5 (binary search, Θ(lg n)) | 60 | S11.2 | both |
| Exercise 2.3-6 (binary search inside insertion sort) | 60 | S11.3 | pause beat |
| Exercise 2.3-7 (two elements summing to x in Θ(n lg n)) | 60 | — | dropped: a design exercise whose answer reuses S11.2 |
| Problem 2-1 (insertion sort on small leaves; Θ(nk), Θ(n lg(n/k)), k = Θ(lg n), choose k in practice) | 60–61 | S12.1 | both |
| Problem 2-2 (bubblesort: permutation condition; inner and outer invariants; Θ(n²) vs insertion sort) | 61–62 | S11.1 | both (the two invariants shown as the one outer invariant; the inner one is "the smallest of A[i..n] rises to A[i]") |
| Problem 2-3 (Horner's rule: Θ(n); naive Θ(n²); invariant; correctness) | 62 | — | dropped for length: a third invariant proof in the same three-part pattern, on a problem that isn't sorting (Appendix D) |
| Problem 2-4 a (five inversions of ⟨2, 3, 8, 6, 1⟩) | 62 | S5.5 | pause beat |
| Problem 2-4 b (most inversions: reverse order, n(n−1)/2) | 63 | S5.5 | both |
| Problem 2-4 c (insertion sort's time and inversions) | 63 | S5.5 | both |
| Problem 2-4 d (counting inversions in Θ(n lg n) by modifying merge sort) | 63 | S12.2 | both |
| Chapter notes: 1938 collator merging punched cards | 63 | S7.3 | both (no names) |
| Chapter notes: other people, works, the word "algorithm", Shell's sort, proving programs correct | 63 | — | dropped: citations and names (A.2 item 8) |

---

## Appendix F: Device ledger

One line per slide: its main device, and its showpiece if any. The recurring elements (chrome, countdown ring, cards, array strip, listings, tally pad) are not counted as devices; callbacks are marked. Checked against the companion video's ledger (`products/the-slower-computer-wins/OUTLINE.md`, Appendix F): no device or showpiece is shared.

| Slide | Main device | Showpiece |
|---|---|---|
| S0-1 | a fan of cards that opens a gap for each new card | — |
| S0-2 | three marked spots on the felt, each taking a question card (first use) | — |
| S1-1 | one spare pocket beside an array that grows | — |
| S1-2 | a real program's scaffolding (types, braces, checks) falling away to leave pseudocode | — |
| S1-3 | the program counter walking the listing, with a register panel and the array beside it | hand-built listing + moving line highlight |
| S2-1 | the sorted part's brace stretching and relabelling as j advances, with a ghost row of the keys that started there | `Brace` that rewrites itself |
| S2-2 | a ladder that ends at a landing; induction's ghost ladder goes on forever | — |
| S2-3 | a gap that walks left as larger keys slide right | — |
| S2-4 | the invariant with n + 1 put in for j, read off as "the whole array" | — |
| S3-1 | begin and end evaporating to leave indentation rails (the counters, the two tags on one box and the gates are plain diagrams) | — |
| S4-1 | the sort instruction that won't fit the rack | — |
| S4-2 | a different ruler for each kind of input (items, bits, vertices and edges) | — |
| S5-1 | the cost and times table, rows sliding out into T(n) | `MobjectTable` |
| S5-2 | each key glancing left once, five glances and no moves | — |
| S5-3 | two triangles of dots making a rectangle (first use) | — |
| S5-4 | all 720 inputs of size six in one histogram, with the worst case as its edge | — |
| S5-5 | the crossing diagram: each crossing is an inversion; countdown ring (recurring) | — |
| S6-1 | a share bar that the leading term takes over | — |
| S6-2 | terms drawn at a size set by their values, swelling and shrinking with n | — |
| S7-1 | a frame that splits into smaller copies of itself, then joins back | — |
| S7-2 | a lilac cut card that splits the deck | — |
| S7-3 | two face-up piles feeding one face-down pile | — |
| S8-1 | an infinity card at the floor of each pile | — |
| S8-2 | one arc per merge step, eight arcs for eight cards (first use of Figure 2.3's merge) | `ArcBetweenPoints` flows |
| S8-3 | a shelf that fills, and two spotlights on the smallest cards not yet placed | — |
| S9-1 | the strip folding at q like paper at a crease | — |
| S9-2 | runs rising and welding into longer runs, level by level; the last weld is S8-2's merge (callback) | — |
| S9-3 | a split-flap board revealing each level; countdown ring (recurring) | — |
| S10-1 | a fill-in form for divide and conquer, its blanks filled by merge sort's tiles | — |
| S10-2 | T(n) growing into its recursion tree, level sums at the right | `Graph` with `layout="tree"` |
| S10-3 | two copies of a tree grafted under a new root (the induction for lg n + 1 levels) | — |
| S10-4 | the chain against the bush (first use of the bush) | — |
| S11-1 | the array stood on end as a water column; the smallest key bubbles to the surface | — |
| S11-2 | a sorted strip torn in half at each check | — |
| S11-3 | a fast finger and a slow shelf; countdown ring (recurring) | — |
| S12-1 | the recursion tree's bottom sawn off into insertion-sorted bundles | — |
| S12-2 | checker jumps: R's cards jump L's waiting cards, each jumped card ticked (Figure 2.3's merge, callback) | — |
| S13-1 | the three spots on the felt, answered (callback to S0-2); the dot triangle and the bush (callbacks to S5-3 and S10-4) | — |
