# Cut the Deck *(working title)*
### How dividing the work turns a sort that grows like n squared into one that grows like n log n

*An outline for part 2 of two standalone explainer videos of Cormen, Leiserson, Rivest & Stein, Introduction to Algorithms, 3rd ed. (MIT Press, 2009; `material/Intro-to-Algs.pdf`), Chapter 2, "Getting Started": §2.3 Designing algorithms (§2.3.1 the divide-and-conquer approach, §2.3.2 analyzing divide-and-conquer algorithms), with Exercises 2.1-3, 2.2-2, 2.2-3 and 2.3-1 to 2.3-6, Problems 2-1, 2-2 and 2-4 d, and the chapter notes. Book pp. 29–42 (and p. 22 for Exercise 2.1-3), PDF pp. 50–63 and 43 (PDF page = book page + 21). Its new cold open restates in two slides what the rest relies on from §2.1–2.2 (PDF pp. 37–50): insertion sort, its loop invariant, its worst case and inversions. It was cut on 2026-12-17 from the one-video outline `products/sorted-so-far/OUTLINE.md` (sections S7–S13, renumbered S1–S7 here, kept as written except where the cut forces a change; Appendix D lists each change). The other part, *Sorted So Far* (`products/sorted-so-far/part1/OUTLINE.md`), covers §2.1–2.2. Build from this outline. Bracketed tags such as [§2.3.1] name the source and are for the builder only. Every number on screen or in the voice is recomputed by `check/check.py` (148 checks, all passing; Appendix A).*

A rendered video (Manim Community Edition 0.22.1, 1920×1080, 30 fps) of 21 scenes, with a new ElevenLabs voiceover: Clyde, `eleven_multilingual_v2` for drafts and `eleven_v4` for the final.
- **It is standalone.** It assumes no other video and never mentions one, not even the part on insertion sort. The screen and the voice never say "the book", "the chapter", "section", "figure", "exercise", "problem 2-4", "appendix", a chapter number, "part two", "last time", "as we saw", "next video" or "the authors". Its **new cold open** (S0.1–S0.2) shows, in a few plain sentences and two pictures, everything later slides rely on: how insertion sort works; its loop invariant, "sorted so far", with initialization, maintenance and termination named once each; its worst case of n(n−1)/2 moves; what an inversion is; and Θ(n²), glossed once as *grows like*. The slides that later compare with insertion sort (S1.1, S4.4, S5.1, S5.3, S6.1) rest on those sentences, never on a reference back. The source's forward pointers ("Chapter 4", "the master theorem", "Chapter 5") are dropped. Θ is used informally, as the source does here; it is never defined with constants.
- **No people are named or drawn**, and no citations from the chapter notes.
- **Every number is exact** and recomputed by `check/check.py` (Appendix A). Numbers rounded for display carry ≈ or "about". Pictures that are not in the source (the reversed six keys and the felt square of the cold open, the two card piles in S1.3, the 32-leaf tree, the 1,000-key search, the square and the strip in the outro) carry a small *for example* or *illustration* label.
- **It corrects or sharpens one thing in the source** (Appendix A.2): the bottom-up picture of merge sort (true merges, not the true call order). It also keeps the source's two uses of c apart.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after the audio, then a 0.3 s hold; no end holds).
- **Two pause beats,** S3.3 and S5.3, each a `<gap 4>` in the voiceover with the 4-second countdown ring top-right, a tick each second and a chime when it empties. During the gap only the ring moves, and nothing else sits in the top-right corner while it is up. (The one-video outline's third pause, on inversions, falls in the other part.)
- **One animation per slide.** Each scene is one slide, and its animation is written directly under it (*Animation, slide S4-1 · …*). Steps are keyed to the voiceover's cues (*s2*) and to quoted words (*on "sentinel"*), **in the order the narration speaks them**; the recording's word timestamps fix the times. The rules for those animations:
  - Each one shows the idea the narration is on at that moment. None is decoration.
  - At most one moving idea at a time, and it moves only while the narration is on it. Nothing moves while nothing is said.
  - At least ~0.6 s between two keyed steps, and no multi-step move planned in under a second. Where the voice names several things quickly (the runs in S3.2, the flaps in S3.3), each step lands on its own word and lasts ≤ 0.5 s.
  - Every procedure shown runs for real: each array state, merge order, probe, tally and count on screen is the one `check.py` computes (Appendix A).
  - **Plain diagram motion is the main language.** Where a slide uses a metaphor, it comes from **a card table**: a felt table, face-down piles, a fan of cards, a cut card, the floor of a pile. Never a casino: no chips, no dealer, no shoe.
  - **No device is used twice** in this video, except the six recurring elements below and the callbacks named as callbacks: the fence post (S0.1, recalled in S7.1), the felt square (S0.2, recalled in S7.1), the merge of Figure 2.3 (S2.2, recalled in S3.2 and S6.2), the band rectangle (S4.3, recalled in S7.1) and the bush (S4.4, recalled in S7.1).
  - **Nothing repeats an earlier video's signature device**, nor any device in the companion video's ledger (Appendix F of `products/the-slower-computer-wins/OUTLINE.md`): no race clock, no cabinets, no pigeonhole rack, no rolling-digit meter, no state ledger, no balance beam, no stacked chip columns, no tape measures, no `ZoomedScene`, no `DiGraph.change_layout`, no `ConvexHull`, no `ValueTracker` crossover, no log axis. Nor any device of the insertion-sort part, *Sorted So Far* (its Appendix F): the cold open restates insertion sort with new devices, never with the fan that opens a gap, the spare pocket, the moving line highlight, the brace, the ladder, the gap that walks left, the dot triangle, the crossing diagram or the share bar. And from the calculus outlines: no conveyor, no glow on outliers, no line-to-curve morph, no staircase outline, no stamp, no protractor, no card gallery as the outro, no camera tipping edge-on, no grid crushed onto a line, no terms gliding through `TransformMatchingTex`. Formulas change by `ReplacementTransform` of the changed part only. Verdicts are small ✓ and ✗ marks beside a number or a shape, never a slide's main idea.
  - **Kept clear for the asymptotic-notation video:** no shaded band between two bounding curves, and no threshold marker on a plotted axis. The cold open and the outro show growth by areas of felt, not by curves on axes.
- **Showpiece moves:** exactly three, each used once, for one meaning, on the slide where it means most. Two are the one-video outline's showpieces that fall in this half; the third, `TracedPath`, comes from that outline's unused pool (Appendix D). None is a Chapter 1 showpiece, and none is used by the other part:
  - **`ArcBetweenPoints` flows** (S2-2): each of MERGE's eight basic steps draws an arc from L[i] or R[j] up to A[k], and the card rides it; the eight arcs stay as traces. *One arc per step: n steps for n cards, so merging is linear.*
  - **A `Graph` with `layout="tree"`** (S4-2): T(n) expands into the recursion tree for 2T(n/2) + cn, level by level, with each level's sum, cn, set at its right. *Where the n lg n comes from.*
  - **`TracedPath`** (S5-2, added for this part): binary search's probe leaves a lilac trail as it hops to the middle of each half it keeps, one row higher each time, so the trail climbs in a zig-zag whose sideways runs halve: ten checks find one key among a thousand. *A search that halves, drawn as the path it takes.*

  Everything else is plain Manim motion: `Create`, `Write`, `FadeIn`/`FadeOut`, `.animate`, `GrowArrow`, `GrowFromEdge`, `Rotate`, `MoveAlongPath` on straight or angular paths, `ReplacementTransform`, `TransformFromCopy`, `LaggedStart`, `Indicate`, `Circumscribe`, `Wiggle`. Rules for the rest of the video:
  - No other slide uses `ArcBetweenPoints`, `CurvedArrow` or any arc path. Every other card move is a straight slide or an angular hop (S6.2).
  - No other slide uses a `Graph` mobject. The trees in S1.1, S4.3, S4.4, S6.1, S6.2 and S7.1 are plain `Line`s and `Dot`s.
  - No other slide uses `TracedPath`; nothing else leaves a trail.
  - No slide moves a highlight through a listing. The listings are static; lines are pointed at by lilac margin bars.
  - No slide uses `Brace` or `BraceLabel`. Spans use straight brackets (three `Line`s).
  - No slide uses a `Table` mobject. The short columns in S4.3 are plain text.
  - No slide moves the camera, and there is no `ThreeDScene` in this video.
- **Labels:** anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A lists them.
- **Maths on screen:** `MathTex`, with `A[1\,..\,j-1]` and `A[p\,..\,q]` for subarrays, `\tfrac{n(n-1)}{2}`, `\lg n` with a one-time caption *lg = log base 2* (S4.3), `\Theta(n^2)`, `\Theta(n \lg n)`, `\lfloor (p+r)/2 \rfloor`, `\infty`. Fractions are `\tfrac{n}{2}` or n/2, never ½. Use ⇒ (`\Rightarrow`) where an arrow is needed, never ⟹.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | About **13 min**: 21 scenes in 8 sections (cold open, 6 sections, outro), two 4 s pauses. 10,129 characters of voiceover at 13.5 per second is 12:30, plus 8 s of pauses and ~0.6 s per scene (13 s), **≈ 12:51**. |
| **Assumed audience** | Someone who can program a little and knows what sorting is. Nothing else: the cold open shows insertion sort, a loop invariant and Θ in two slides. It needs no proofs beyond "true at the start, kept by every step", and no logarithms beyond "how many times you can halve n". |
| **Thesis** | Insertion sort is proved correct by a loop invariant, but in the worst case its work grows like n². Dividing the work instead (split, sort each half, merge) gives merge sort. Its merge places one card per step, so it is linear, and the same three-part invariant argument proves it correct. Its recursion tree has lg n + 1 levels each costing cn, so it runs in Θ(n lg n) and wins on large inputs. The same tools judge other sorts and searches, and tune merge sort itself. |
| **One-line answer** | Cut the deck: merge sort's recursion tree is lg n + 1 levels of cn, so Θ(n lg n), against insertion sort's Θ(n²). |

**Terminology (each gets a plain-English caption the first time it is said):**
- **Insertion sort**, **key**, **array**, **loop invariant** (initialization, maintenance, termination), **worst case**, **inversion**, **Θ** (informally: *grows like*): all in the cold open.
- **Incremental**, **recursive**, **divide and conquer** (divide, conquer, combine), **merge**, **merge sort**, **sentinel**, **bottoms out**.
- **Recurrence**, **recursion tree**, **level**, **leaf**, **lg n** (log base 2).
- **Selection sort**, **bubble sort**, **linear search**, **binary search**.

### Notation on screen
- **The array** as the source draws it: cells with their index above, in dim mono; `A[i]`, `A[1\,..\,j-1]`, `A[p\,..\,q]`.
- **The listings** as the source prints them: small-caps procedure names (MERGE(A, p, q, r), MERGE-SORT(A, p, r)), bold keywords (**for**, **to**, **if**, **else**, **let**), italic variables, `=` for assignment, `//` for comments, dim line numbers.
- **Running times:** `\tfrac{n(n-1)}{2}`, `\Theta(n^2)`, `\Theta(n)`, `\Theta(n \lg n)`, `T(n)`.
- **The recurrence:** `T(n) = \begin{cases} c & n = 1 \\ 2T(n/2) + cn & n > 1 \end{cases}`.
- **Never more than ~3 lines of formal definition** on screen at once. Lists build one item at a time.
- **Big numbers** in JetBrains Mono with comma grouping (`1{,}999{,}000`).

### Visual language
- **Ground and type,** as in the companion kit: near-black ground `#16181d`, warm ink `#ebe7e0`, dim ink `#8b919c`, hairline `#343a46`, grid lines `#262b34` (also the felt of the card table). Prose in **Figtree**; numbers, indices, tallies and registers in **JetBrains Mono**; maths and pseudocode in **`MathTex`** (TinyTeX). Noto Sans covers any symbol Figtree lacks (⟨ ⟩, ≤, ∞, ⇒ in captions).
- **Colour code:**
  - **blue `#6aa9ff`:** inputs: unsorted keys, the deck, the array before it is sorted;
  - **amber `#ffbf5e`:** outputs: the sorted part ("sorted so far"), merged runs, final answers; and the countdown ring;
  - **lilac `#b39dff`:** algorithms and procedures: listings, margin bars, the fence post, the cut card, the merge arcs, the `j` marker, the binary-search probe and its trail;
  - **teal `#5fd3e0`:** measurement: tallies, comparisons, level sums, counts, readouts;
  - **red `#ff6b6b`:** failure: a sort that isn't a permutation, a move that can't be avoided, a pile that's empty;
  - **green `#5fd99a`:** checked: an invariant that holds, a correct result;
  - **paper `#c9ced6`** for plain numbers and **slate `#9aa3b5`** for frames, cells, face-down card backs, trees and unlit things;
  - **the key cell** is ink-filled (`#ebe7e0`) with ground-coloured text.
- **Motion:** one new idea per beat; formulas change in place, never cut; every definition is followed at once by a worked instance with real numbers or a real picture.

### Recurring elements (not counted as devices)
1. **The chrome:** a section pill top-left and a segmented progress bar along the bottom, one segment per scene grouped by section, the current one lit (the companion kit's `chrome`).
2. **The countdown ring:** amber, 4 s, top-right, a tick per second and a chime when it empties. S3.3 and S5.3 only.
3. **The cards:** playing cards with a paper face, a large mono number and a small club pip, a slate rounded edge; a face-down card is slate with a fine diagonal hatch. A card turns face up by a quick horizontal squash and stretch (`stretch(0)` then back, 0.3 s), never by `Rotate`. They appear in S0.1 (six face-down cards), S0.2 (card backs along the felt square's edge), S1.2 (the deck), S1.3 (two piles), S2.1 (the ∞ cards) and S6.1 (bundles of four).
4. **The array strip:** a row of square cells, index numbers above in dim mono, values in blue mono; the sorted part tints amber; the key cell is ink-filled; a lilac `j` marker under the current position. Debuts in S0.1; used in S0.2, S2.1–S2.3, S3.1, S5.2, S5.3 and S6.2.
5. **The listings:** MERGE (17 lines) and MERGE-SORT (5 lines), on a slate card, typeset as in the source (Notation above). Static everywhere. MERGE debuts in S2.1 (and returns small in S2.3); MERGE-SORT in S3.1.
6. **The tally pad:** a small slate pad bottom-right, its rows filled with teal tally marks in bundles of five (four strokes and a slash). Marks are drawn, never rolled like digits. S0.2 (its debut: one row, *moves*) and S5.1 (one row, *comparisons*).

### Running examples (all from the source unless labelled; every figure in Appendix A)
- **The cold open's keys (illustration):** insertion sort on `⟨6, 5, 4, 3, 2, 1⟩`. At the start of passes j = 2 … 6: `6 5 4 3 2 1`, `5 6 4 3 2 1`, `4 5 6 3 2 1`, `3 4 5 6 2 1`, `2 3 4 5 6 1`; then `1 2 3 4 5 6`. Moves 1, 2, 3, 4, 5: 15 = 6 · 5/2 = its 15 inversions (every pair). n(n−1)/2 moves: **499,500** at n = 1000, **1,999,000** at n = 2000 (≈ 4.002 times as many).
- **Two card piles (illustration):** `⟨2, 7, 10⟩` and `⟨4, 5⟩` merge as 2, 4, 5, then the right pile is empty and 7, 10 follow: 5 basic steps.
- **Figure 2.3's merge:** MERGE(A, 9, 12, 16) on `A[9..16] = ⟨2, 4, 5, 7, 1, 2, 3, 6⟩`: L = ⟨2, 4, 5, 7, ∞⟩, R = ⟨1, 2, 3, 6, ∞⟩; the eight steps take 1 (R), 2 (L), 2 (R), 3 (R), 4 (L), 5 (L), 6 (R), 7 (L); r − p + 1 = 8. State (e), k = 13: A[9..12] = 1 2 2 3, L[i] = 4, R[j] = 6.
- **MERGE-SORT's split:** p = 1, r = 8: q = 4; p = 1, r = 5: q = 3, so ⌈5/2⌉ = 3 keys left, ⌊5/2⌋ = 2 right.
- **Figure 2.4:** `⟨5, 2, 4, 7, 1, 3, 2, 6⟩` → runs `2 5 | 4 7 | 1 3 | 2 6` → `2 4 5 7 | 1 2 3 6` → `1 2 2 3 4 5 6 7`.
- **Pause 1:** `⟨3, 41, 52, 26, 38, 57, 9, 49⟩` → `3 41 | 26 52 | 38 57 | 9 49` → `3 26 41 52 | 9 38 49 57` → `3 9 26 38 41 49 52 57`.
- **Figure 2.5 drawn for n = 8:** 15 nodes, 4 levels, each level 8c, total 32c = 8c·3 + 8c. n = 1024: 11 levels.
- **T(2) = 2, T(n) = 2T(n/2) + n:** T(2, 4, 8, 16) = 2, 8, 24, 64 = n lg n.
- **Selection and bubble (illustration):** column `⟨3, 6, 1, 5, 2, 4⟩`; n = 6 always 15 comparisons. Not-a-permutation "sort": `⟨3, 1, 4, 1⟩ → ⟨1, 1, 1, 1⟩`.
- **Search (illustration):** linear search on n = 1000: worst 1000 checks, average 500.5; binary search at most 10 checks. For v = 332 among the keys 1 … 1000 the probes are 500, 250, 375, 312, 343, 327, 335, 331, 333, 332: ten checks, left and right in turn, sideways runs 250, 125, 63, 31, 16, 8, 4, 2, 1.
- **Pause 2 (illustration):** inserting 3 into `⟨2, 4, 5, 7, 9, 11, 12, 15⟩` by binary search: 3 probes, then 7 moves. Reversed six keys: still 15 moves.
- **Small leaves (illustration):** n = 32, k = 4: 8 bundles, 3 rounds of merging.
- **Counting inversions:** Figure 2.3's merge jumps 4 + 3 + 3 + 1 = 11; Figure 2.4's array has 2 (left half) + 1 (right half) + 11 (across) = **14**.
- **The outro's square and strip (illustration):** n = 8: n² = 64 against n(lg n + 1) = 32; n = 16: 256 against 80.

### Pause beats (4 s countdown ring each)
1. **S3.3, Before the last merge.** Merge sort on ⟨3, 41, 52, 26, 38, 57, 9, 49⟩: the two sorted halves just before the last merge. *(⟨3, 26, 41, 52⟩ and ⟨9, 38, 49, 57⟩, from runs 3 41, 26 52, 38 57, 9 49; then ⟨3, 9, 26, 38, 41, 49, 52, 57⟩.)* [Exercise 2.3-1]
2. **S5.3, Binary search inside insertion sort.** Does finding each key's place by binary search make insertion sort Θ(n lg n)? *(No: the comparisons drop to about lg j per key, but every bigger key still moves one place right, so reverse order still costs n(n−1)/2 moves: Θ(n²).)* [Exercise 2.3-6]

### YouTube chapters (from the sections)
0:00 Cold open · Divide and conquer · Merge, line by line · Merge sort · The recursion tree · Other sorts, other searches · Merge sort, tuned · Outro. (`meta.py` fills in the times from the render.)

---

## S0. Cold open (~1.2 min)

**S0.1: Sorted so far** [§2.1, restated]
- Insertion sort: for j = 2 to n, take the key A[j], slide each bigger key of A[1 .. j−1] one place right, and drop the key into the gap.
- Loop invariant: at the start of each pass, A[1 .. j−1] holds the keys that started there, in sorted order. Initialization, maintenance and termination prove the sort correct.

*Voiceover (F01):*
> Insertion sort works the way most people sort a hand of cards: one card at a time. {s1} With the keys in an array, A, it takes each key A of j in turn, slides the bigger keys on its left one place right, and drops the key into the gap. {s2} At the start of every pass, A of one through j minus one holds the keys that started there, sorted so far. That's a loop invariant. {s3} It's true before the first pass: initialization. Each pass keeps it true: maintenance. {s4} And when the loop ends, the whole array is sorted: termination. So the sort is correct.

*Animation, slide S0-1 · The fence that steps right*
- On "hand of cards" a felt table (a wide rounded rectangle in `#262b34`, hairline edge) sets across the lower two-thirds of the frame; on "one card at a time." six face-down cards (recurring element 3, its debut) set in a row on it.
- s1: on "array, A," the cards turn face up left to right (squash-flip, `LaggedStart`, 0.8 s), showing `6 5 4 3 2 1` (*for example*), and each card's face settles into a cell of the array strip (recurring element 4, its debut): six cells, indices 1–6 above in dim mono, values in blue. On "A of j in turn," the lilac `j` marker sets under cell 2, the cell turns ink-filled (the key cell) and its 5 lifts straight up above the strip; on "one place right," the 6 slides straight right into cell 2; on "into the gap." the 5 drops into cell 1. The strip reads `5 6 4 3 2 1`.
- **The device: a lilac fence post that steps right, one cell per pass** (recalled in S7.1). s2: on "A of one through j minus one" the `j` marker steps to cell 3, and a short vertical lilac post sets in the seam between cells 2 and 3; the cells left of it tint amber. On "sorted so far." a slate tag *sorted so far* hangs from the post. On "loop invariant." a lilac tag *loop invariant* sets above it.
- s3: on "before the first pass:" the strip rewinds to `6 5 4 3 2 1`, the post between cells 1 and 2, only cell 1 amber; on "initialization." a small green ✓ by the post. On "Each pass" the pass for j = 2 runs as one move (the key lifts, the bigger key slides right, the key drops; 0.6 s): `5 6 | 4 3 2 1`, and the post steps one seam right. On "maintenance." the pass for j = 3 runs, `4 5 6 | 3 2 1`, the post steps again, and a second green ✓ sets.
- s4: on "loop ends," the passes for j = 4, 5 and 6 run in one cascade (1.2 s), the post stepping with each: `3 4 5 6 | 2 1`, `2 3 4 5 6 | 1`, `1 2 3 4 5 6`; the post stands past cell 6, and the `j` marker sits under a dashed cell 7. On "whole array is sorted:" the tag *sorted so far* rewrites to *sorted*, and the six amber cells pulse once; on "termination." a third green ✓. On "correct." a green ✓ and the word *correct* set beside the strip.

**S0.2: Four times the work** [§2.2, Problem 2-4 b–c, restated]
- Worst case: reverse order. Every pair of keys is an inversion (the bigger key first); each move insertion sort makes fixes exactly one, so it makes n(n−1)/2 moves: 15 for six keys.
- That grows like n²: Θ(n²). Double the keys and the work goes up about four times (499,500 moves at n = 1000; 1,999,000 at n = 2000).
- Is there a faster way?

*Voiceover (F02):*
> How long does it take? The worst case is keys in reverse order. {s1} Then every pair is an inversion: the bigger key comes first. Each move insertion sort makes fixes exactly one. {s2} Six keys make fifteen pairs, so fifteen moves; n keys make n times n minus one, over two. {s3} That grows like n squared: theta of n squared. Double the keys, and the work goes up about four times. {s4} Is there a faster way? There is, and it starts by cutting the deck in two.

*Animation, slide S0-2 · A felt square that quadruples*
- On "How long" the strip re-sets at `6 5 4 3 2 1`, blue, the post gone; on "reverse order." a dim caption *worst case*.
- s1: on "every pair" a straight teal bracket (three `Line`s) sets under cells 1–2, joining the 6 and the 5; on "bigger key comes first." the caption *inversion: the bigger key first* hangs from it. On "fixes exactly one." the 5 and the 6 trade places (two straight slides, 0.5 s), the bracket turns green and fades, and the tally pad (recurring element 6, its debut) sets bottom-right with one mark in its *moves* row.
- s2: on "fifteen pairs," a teal `\tfrac{6 \cdot 5}{2} = 15` writes above the strip; on "fifteen moves;" the rest of the sort runs on the strip (the passes for j = 3 … 6, `LaggedStart`, 1.2 s) as the *moves* row fills to fifteen marks, three bundles of five; the strip ends `1 2 3 4 5 6`. On "n times n minus one, over two." the readout rewrites in place to `\tfrac{n(n-1)}{2}` (`ReplacementTransform` of the 6 and the 5 only).
- **The device: a square of felt that quadruples when its edge doubles** (recalled in S7.1). s3: on "n squared:" the strip and the pad shrink to the top; a square patch of felt sets at the centre-left, six small card backs along its top edge, the edge labelled `n` and the patch `n^2`. On "theta of n squared." `\Theta(n^2)` writes beside it, with the dim caption *Θ, used informally: grows like*. On "Double the keys," the row of card backs doubles to twelve and the square grows to twice its side (0.6 s), its edge now `2n`; on "four times." the old square's outline copies into each of the four quarters (`TransformFromCopy`, `LaggedStart`, 0.8 s), and a teal readout sets beside it: `n = 1000`: `499{,}500` *moves*; `n = 2000`: `1{,}999{,}000` *moves*, `\approx 4\times`.
- s4: on "faster way?" the square dims and a teal `?` sets beside it; on "cutting the deck in two." a lilac caption *divide and conquer* writes under the `?`.

---

## S1. Divide and conquer (~1.5 min) *[§2.3, §2.3.1]*

**S1.1: Incremental, or divide and conquer**
- Insertion sort is incremental: with A[1 .. j−1] sorted, insert A[j] to get A[1 .. j] sorted.
- Divide and conquer: recursive. Divide into smaller instances of the same problem; conquer them recursively (directly if small); combine their solutions.

*Voiceover (F03):*
> Insertion sort is incremental: with A of one through j minus one sorted, it inserts one more key. {s1} Here's another design. Many algorithms are recursive: they call themselves on smaller pieces of the problem. {s2} Divide the problem into smaller instances of the same problem. {s3} Conquer them recursively, or directly, if they're small enough. {s4} Then combine their answers into an answer for the whole. That's divide and conquer.

*Animation, slide S1-1 · Frames inside frames*
- On "incremental:" a short amber strip at the top grows by one cell; on "one more key." another, with a dim caption *incremental: one more each step*.
- **The device: a frame that splits into smaller copies of itself.** s1: on "recursive:" a slate frame sets at centre, its title tab reading *sort · size 8*; on "smaller pieces" two faint, smaller copies of the same frame show inside it.
- s2: on "Divide" the frame splits along a lilac seam into two frames, each with the same title tab at the smaller size, *sort · size 4*; on "same problem." each splits again, *sort · size 2*: four small frames.
- s3: on "Conquer" the four frames each split into two *size 1* frames; on "small enough." those eight tick green, *solve directly*.
- s4: on "combine" the frames join back up pairwise, each join flashing amber along its seam (size 2, then 4, then 8, 1.2 s in all); on "divide and conquer." three tags set down the right side: *divide · conquer · combine*.

**S1.2: Merge sort in three steps**
- Divide the n-element sequence into two of n/2; conquer: sort both recursively with merge sort; combine: merge the two sorted halves.
- The recursion bottoms out at length 1: already sorted.

*Voiceover (F04):*
> Merge sort follows that pattern exactly. {s1} Divide: split the n keys into two halves of n over two. {s2} Conquer: sort each half, recursively, with merge sort. {s3} Combine: merge the two sorted halves into one sorted answer. {s4} The recursion bottoms out at a single key, which is already sorted, so there's nothing to do.

*Animation, slide S1-2 · The cut card*
- On "pattern" a face-down deck of eight cards (recurring element 3) sets on the felt.
- **The device: a lilac cut card that splits the deck.** s1: on "Divide:" a lilac cut card slides into the middle of the deck, and the deck parts at it into two piles of four, each labelled `n/2`.
- s2: on "Conquer:" each pile is wrapped by a small dashed lilac frame labelled *merge sort* (a recursive call), and on "recursively," a tiny cut card inside each frame flicks in and out. On "merge sort." each pile turns face up as a sorted fan, amber.
- s3: on "Combine:" the two sorted fans slide together, and a lilac label *merge* sets between them; on "sorted answer." they become one amber fan of eight.
- s4: on "single key," one card alone sets at the right, face up, with a green ✓ and the caption *length 1: already sorted*.

**S1.3: Merging two piles**
- Two sorted piles face up, smallest on top. Take the smaller top card, place it face down on the output pile; repeat until one pile is empty, then place the rest of the other.
- Each basic step takes constant time; at most n steps, so merging takes Θ(n) time.

*Voiceover (F05):*
> The real work is the merge. Picture two piles of cards, face up, each sorted with its smallest on top. {s1} Compare the two top cards, take the smaller, and put it face down on an output pile. {s2} Repeat: four, then five. When one pile runs out, put the rest of the other on the output. {s3} Each step compares just two cards, so it takes constant time, and there are at most n steps: merging is theta of n. {s4} Machines that merged two decks of punched cards in one pass were built as early as nineteen thirty-eight.

*Animation, slide S1-3 · Two piles feed one*
- On "two piles of cards," two face-up piles (recurring element 3) set on the felt, spread slightly so every card shows: left `2 7 10`, right `4 5`, smallest on top (*for example*); an output spot outlined below them.
- **The device: two face-up piles feeding one face-down pile.** s1: on "two top cards," a teal tick-line joins the 2 and the 4; on "smaller," the 2 lights; on "face down" the 2 slides straight down onto the output spot and turns face down, and the left pile's 7 is now on top.
- s2: on "four," the tick-line joins 7 and 4, and the 4 slides down and turns over; on "five." the 5 does the same. On "runs out," the right pile's spot is empty, outlined in dashed red; on "rest" the 7 and 10 slide down together onto the output.
- s3: on "two cards," the tick-line glyph flashes once; on "constant time," five small teal `1` marks set beside the output pile, one per card placed (three compared steps, then the two cards of the leftover pile); on "n steps:" `\le n`, with `n = 5`; on "theta of n." `\Theta(n)`.
- s4: on "punched cards" a slate glyph of a collator (two input hoppers feeding one tray) sets small at the right, with the tag *1938*.

---

## S2. Merge, line by line (~1.9 min) *[§2.3.1]*

**S2.1: Sentinels**
- MERGE(A, p, q, r), p ≤ q < r, A[p .. q] and A[q+1 .. r] sorted. n₁ = q − p + 1, n₂ = r − q; copy into L[1 .. n₁+1], R[1 .. n₂+1].
- L[n₁+1] = R[n₂+1] = ∞, a sentinel: never the smaller card unless both are showing, and by then every real card is placed. So the loop just runs exactly r − p + 1 steps.

*Voiceover (F06):*
> In code, merge takes an array and three positions, p, q and r, where A of p through q and A of q plus one through r are each sorted. {s1} It copies the two runs into new arrays, L and R, each with one extra slot. {s2} In that slot goes a sentinel: a card marked infinity. {s3} Now the code never asks whether a pile is empty. Infinity can't be the smaller card until both sentinels show, and by then every real card is placed. {s4} So the loop just runs r minus p plus one steps.

*Animation, slide S2-1 · An infinity card at the floor of each pile*
- On "three positions," the MERGE listing (recurring element 5) sets at the left, lines 1–17 small; the array strip sets at the right with indices 9 to 16 and values `2 4 5 7 1 2 3 6`, and markers `p`, `q`, `r` under cells 9, 12 and 16. On "p through q" cells 9–12 tint amber; on "q plus one through r" cells 13–16 tint amber.
- s1: on "copies" the two runs copy down (`TransformFromCopy`) into two short strips, `L` with indices 1–5 and `R` with indices 1–5, each with an empty fifth cell; on "extra slot." the two fifth cells outline in lilac. A lilac margin bar marks lines 1–7.
- **The device: an infinity card at the floor of each pile.** s2: on "sentinel:" a slate card marked `\infty` slides into each fifth cell, and a hatched slate floor stripe draws under it; on "infinity." the margin bar moves to lines 8–9.
- s3: on "empty." a red tag *pile empty?* sets over the L and R strips and is struck through; on "both sentinels" the two ∞ cards pulse together; on "every real card" the eight value cells pulse amber once.
- s4: on "r minus p plus one" a teal readout writes: `r - p + 1 = 16 - 9 + 1 = 8` *steps*; the margin bar moves to lines 12–17.

**S2.2: Merge, running** [Figure 2.3]
- MERGE(A, 9, 12, 16) on ⟨2, 4, 5, 7, 1, 2, 3, 6⟩: L = ⟨2, 4, 5, 7, ∞⟩, R = ⟨1, 2, 3, 6, ∞⟩.
- Steps: 1 from R, 2 from L (ties go to L, since the test is L[i] ≤ R[j]), 2, 3 from R, 4, 5 from L, 6 from R, 7 from L. Eight steps; only the sentinels are left.

*Voiceover (F07):*
> Here's merge on positions nine to sixteen, holding two, four, five, seven, and one, two, three, six. {s1} L gets two, four, five, seven and infinity. R gets one, two, three, six and infinity. {s2} One is smaller than two, so one goes down, from R. {s3} Two against two: on a tie, L's card goes first. Then R's two. {s4} Three comes from R. Then four, then five, from L. Six from R, and now R shows infinity. {s5} And seven, from L. Eight steps for eight cards, and all that's left are the two sentinels.

*Animation, slide S2-2 · One arc per step*
- On "nine to sixteen," the strip A[9..16] sets across the top with its eight values, dimmed (*to be overwritten*), and the `k` marker under cell 9. On "one, two, three, six." the L and R strips set below, left and right, empty, with `i` and `j` markers under their first cells.
- s1: on "L gets" L fills `2 4 5 7 \infty`; on "R gets" R fills `1 2 3 6 \infty`.
- **Showpiece: `ArcBetweenPoints` flows.** Each basic step draws a lilac arc from the card's cell in L or R up to A[k] (`ArcBetweenPoints(start, end, angle=±PI/3)`, `Create` 0.3 s; arcs from L bow left, from R bow right), and the card rides it (`MoveAlongPath`, 0.5 s) into A[k], amber. The arc then stays as a faint lilac trace. The `k`, `i`, `j` markers step as their cards go.
  - s2: on "goes down," the 1 rides from R[1] to A[9].
  - s3: on "goes first." L's 2 rides to A[10], and a small teal tag sets beside L: `L[i] \le R[j]`. On "Then R's two." R's 2 rides to A[11].
  - s4: on "Three" R's 3 to A[12]; on "four," L's 4 to A[13]; on "five," L's 5 to A[14]; on "Six" R's 6 to A[15]; on "infinity." R's ∞ pulses, now its top card.
  - s5: on "seven," L's 7 to A[16]. On "Eight steps" the eight arc traces brighten together and a teal `8` sets over them; on "two sentinels." the two ∞ cards outline in slate, alone in their strips.

**S2.3: Why merge works, and how fast**
- Invariant: at the start of each iteration of lines 12–17, A[p .. k−1] holds the k − p smallest elements of L and R, sorted; L[i] and R[j] are the smallest of their arrays not yet copied back.
- Initialization: k = p, empty, i = j = 1. Maintenance: the smaller of L[i], R[j] is the smallest uncopied; copying it keeps the invariant. Termination: k = r + 1; A[p .. r] holds the r − p + 1 smallest of the r − p + 3; the two left over are the sentinels.
- Lines 1–3 and 8–11 constant; copies Θ(n₁ + n₂) = Θ(n); n iterations of constant work: MERGE is Θ(n).

*Voiceover (F08):*
> The same three-part argument proves merge correct. The invariant: at the start of each step, A of p through k minus one holds the k minus p smallest cards, in order, and L of i and R of j are the smallest cards not yet placed. {s1} Initialization: k equals p, so that part is empty. {s2} Maintenance: the smaller of L of i and R of j is the smallest card left, so placing it keeps the invariant. {s3} Termination: k is r plus one, so all r minus p plus one smallest cards are in place. Only the two sentinels are left. {s4} And each of the n steps takes constant time, after a linear copy, so merge runs in theta of n.

*Animation, slide S2-3 · Two spotlights over a filling shelf*
- On "three-part argument" the arrays set at their state before step 5 (Figure 2.3(e), k = 13): A[9..12] = `1 2 2 3` amber, the rest dim; L with `i` at L[2] = 4; R with `j` at R[4] = 6. On "The invariant:" a lilac card writes it in two lines at the top.
- **The device: a shelf that fills, and two spotlights on the smallest cards not yet placed.** On "k minus p smallest" a teal readout `k - p = 4` sets over the amber shelf; on "not yet placed." two teal spotlight cones fall on the 4 in L and the 6 in R.
- s1: on "Initialization:" the arrays rewind to k = 9: the shelf is empty, the readout `k - p = 0`, the spotlights on L[1] = 2 and R[1] = 1. On "empty." a green ✓.
- s2: on "Maintenance:" the arrays return to k = 13; on "smallest card left," the spotlight on the 4 brightens (`4 \le 6`); on "keeps the invariant." the 4 drops straight onto A[13], the readout steps to `5`, and the left spotlight slides on to the 5. Green ✓.
- s3: on "r plus one," the arrays jump to k = 17: the shelf full, `1 2 2 3 4 5 6 7`, readout `k - p = 8`; on "two sentinels" both spotlights rest on the ∞ cards, and a green ✓.
- s4: the invariant card fades and the MERGE listing sets small at the left. On "constant time," lines 12–17 get a teal tag `n \times \Theta(1)`; on "linear copy," lines 4–7 get `\Theta(n_1 + n_2) = \Theta(n)`; on "theta of n." `\Theta(n)` writes, boxed teal.

---

## S3. Merge sort (~1.8 min) *[§2.3.1]*

**S3.1: MERGE-SORT**
- MERGE-SORT(A, p, r): if p < r: q = ⌊(p + r)/2⌋; MERGE-SORT(A, p, q); MERGE-SORT(A, q+1, r); MERGE(A, p, q, r). If p ≥ r, at most one element: already sorted.
- A[p .. q] has ⌈n/2⌉ elements and A[q+1 .. r] ⌊n/2⌋. The whole array: MERGE-SORT(A, 1, A.length).

*Voiceover (F09):*
> Now merge sort itself. Merge sort of A, p and r sorts A of p through r. {s1} If p isn't less than r, there's at most one key: nothing to do. {s2} Otherwise, find the middle: q is p plus r over two, rounded down. {s3} Sort the left part, from p to q, sort the right part, from q plus one to r, then merge them. {s4} With an odd count, the halves differ by one: from one to five, q is three, with three keys on the left and two on the right.

*Animation, slide S3-1 · The strip folds at q*
- On "merge sort itself." the MERGE-SORT listing (recurring element 5, five lines) sets at the left.
- s1: on "at most one key:" a single slate cell sets at the right with a green ✓; a lilac margin bar marks line 1.
- **The device: the strip folds at q, like paper at a crease.** s2: on "the middle:" an eight-cell strip sets (indices 1–8, no values), `p` under cell 1 and `r` under cell 8; on "rounded down." `q = \lfloor (1+8)/2 \rfloor = 4` writes and a lilac crease line draws between cells 4 and 5. The margin bar marks line 2.
- s3: on "left part," cells 1–4 fold up over the crease (a vertical squash about the crease, 0.5 s) and come back down tinted amber; on "right part," cells 5–8 do the same; on "merge them." the crease line fades and the whole strip tints amber. The margin bar marks lines 3–5.
- s4: on "odd count," the strip re-sets with five cells, 1 to 5; on "q is three," the crease draws between cells 3 and 4, `q = \lfloor (1+5)/2 \rfloor = 3`; on "three keys on the left" `\lceil 5/2 \rceil = 3` under the left part; on "two on the right." `\lfloor 5/2 \rfloor = 2` under the right, and the first call for a whole array writes under the strip, on screen only: `\textsc{Merge-Sort}(A, 1, A.\mathit{length})`.

**S3.2: Bottom up** [Figure 2.4]
- Figure 2.4: merge sort on ⟨5, 2, 4, 7, 1, 3, 2, 6⟩. Pairs of 1-element runs merge into runs of 2, pairs of those into runs of 4, then the final run of 8.

*Voiceover (F10):*
> Here's the whole run, seen from the bottom up, on five, two, four, seven, one, three, two, six. {s1} First, single keys merge in pairs into sorted runs of two: two five, four seven, one three, two six. {s2} Then runs of two merge into runs of four: two four five seven, and one two three six. {s3} And the last merge, the one we just watched, makes one, two, two, three, four, five, six, seven. {s4} The runs double in length at each level, until one run holds everything.

*Animation, slide S3-2 · Runs weld together, level by level*
- On "bottom up," eight separate slate bricks set in a row along the bottom; on "five, two, four, seven, one, three, two, six." their blue values write in as they are said (`LaggedStart`).
- **The device: runs that rise and weld into longer runs.** s1: on each spoken pair, two neighbouring bricks rise one level, slide together, and fuse into one brick, sorted inside, with a lilac seam that flashes and fades: on "two five," `2 5`; on "four seven," `4 7`; on "one three," `1 3`; on "two six." `2 6`.
- s2: on "two four five seven," the left two runs rise and weld into `2 4 5 7`; on "one two three six." the right two into `1 2 3 6`.
- s3: on "the one we just watched," a dim tag *the merge from before* (callback to S2.2) sets beside the two runs; on "one, two, two, three," they rise and weld into one amber brick `1 2 2 3 4 5 6 7`, its values lighting in turn with the spoken numbers.
- s4: on "double" teal length tags set at the left of each level, bottom to top: `1`, `2`, `4`, `8`; on "everything." the top brick pulses.

**S3.3: Your turn: before the last merge** [Exercise 2.3-1]
- Merge sort on ⟨3, 41, 52, 26, 38, 57, 9, 49⟩: what are the two sorted halves just before the last merge?
- Runs of two: 3 41 | 26 52 | 38 57 | 9 49. Halves: ⟨3, 26, 41, 52⟩ and ⟨9, 38, 49, 57⟩. Result: ⟨3, 9, 26, 38, 41, 49, 52, 57⟩.

*Voiceover (F11):*
> Try one. Merge sort gets three, forty-one, fifty-two, twenty-six, thirty-eight, fifty-seven, nine, forty-nine. Just before the last merge, what are the two sorted halves? {s1} Your turn. <gap 4> {s2} The runs of two are three and forty-one, twenty-six and fifty-two, thirty-eight and fifty-seven, and nine and forty-nine. {s3} So the halves are three, twenty-six, forty-one, fifty-two, and nine, thirty-eight, forty-nine, fifty-seven. {s4} The last merge gives three, nine, twenty-six, thirty-eight, forty-one, forty-nine, fifty-two, fifty-seven.

*Animation, slide S3-3 · A split-flap board*
- On "Merge sort gets" eight blue cells set across the top, their values writing in as they are said; on "two sorted halves?" the question card sets bottom-left: *Just before the last merge, what are the two sorted halves?*
- **The device: a split-flap board.** Under the cells, three rows of blank slate flaps, captioned at the left *runs of 2*, *halves*, *sorted*, set with the question card.
- s1: on "turn." the countdown ring sets top-right. **Pause:** the ring empties over 4 s, a tick each second and a chime at the end. Nothing else moves.
- s2: the question card dims. The *runs of 2* row's flaps flip to their values pair by pair, each on its spoken pair: on "three and forty-one," `3 41`; on "twenty-six and fifty-two," `26 52`; on "thirty-eight and fifty-seven," `38 57`; on "nine and forty-nine." `9 49`.
- s3: the *halves* row flips: on "three, twenty-six, forty-one, fifty-two," the left four flaps, `3 26 41 52`; on "nine, thirty-eight, forty-nine, fifty-seven." the right four, `9 38 49 57`, both amber.
- s4: the *sorted* row flips flap by flap with the spoken numbers, `3 9 26 38 41 49 52 57`, amber; on "fifty-seven." a green ✓ at the row's end.

---

## S4. The recursion tree (~2.6 min) *[§2.3.2]*

**S4.1: A recurrence**
- A recursive algorithm's running time is described by a recurrence: T(n) in terms of T on smaller inputs.
- Divide and conquer: T(n) = Θ(1) if n ≤ c; aT(n/b) + D(n) + C(n) otherwise.
- Merge sort, n a power of 2: D(n) = Θ(1), conquer 2T(n/2), C(n) = Θ(n): T(n) = Θ(1) if n = 1; 2T(n/2) + Θ(n) if n > 1.

*Voiceover (F12):*
> When an algorithm calls itself, we describe its running time with a recurrence: the time on size n, in terms of the time on smaller sizes. {s1} For divide and conquer: a small enough problem takes constant time. Otherwise, splitting into a pieces of size n over b costs a times T of n over b, plus D of n to divide, plus C of n to combine. {s2} For merge sort, with n a power of two, dividing just finds the middle: constant time. {s3} Conquering solves two halves: two T of n over two. {s4} Combining is the merge: theta of n. {s5} So T of n is two T of n over two, plus theta of n.

*Animation, slide S4-1 · A form with blanks*
- On "calls itself," `T(n)` writes at the left; on "smaller sizes." `= \dots T(\text{smaller}) \dots` writes after it, dim.
- **The device: a fill-in form for divide and conquer.** s1: a slate form card sets at centre. On "constant time." its first line writes, `T(n) = \Theta(1)` *if* `n \le c`. Its second line writes with four empty boxes as the voice names them: on "a pieces" `\boxed{a}`; on "n over b" `T(n/\boxed{b})`; on "to divide," `+ \boxed{D(n)}`; on "to combine." `+ \boxed{C(n)}`.
- s2: on "power of two," a dim caption `n = 2^k`; on "constant time." a teal tile `\Theta(1)` drops into the `D(n)` box.
- s3: on "two halves:" two teal tiles `2` drop into the `a` and `b` boxes.
- s4: on "the merge:" a teal tile `\Theta(n)` drops into the `C(n)` box.
- s5: on "So" the filled form rewrites in place (`ReplacementTransform`) into the clean cases form: `T(n) = \Theta(1)` *if* `n = 1`; `2T(n/2) + \Theta(n)` *if* `n > 1`.

**S4.2: The recursion tree** [Figure 2.5]
- Write the constant as c: T(n) = c if n = 1, 2T(n/2) + cn if n > 1.
- The root costs cn and has two subtrees T(n/2); each costs cn/2 and has two T(n/4); … down to n leaves costing c.
- Each level sums to cn: cn; c(n/2) + c(n/2); 4 · c(n/4); …; n · c.

*Voiceover (F13):*
> Call that constant c. Then T of n is two T of n over two, plus c n. {s1} Draw it as a tree. The root costs c n, and has two children: the problems of size n over two. {s2} Expand each child: it costs c n over two, with two children of size n over four. {s3} Keep going until the problems have size one, each costing c. {s4} Now add across each level. The top is c n. The next is two times c n over two: c n again. Then four times c n over four: c n. {s5} Every level costs c n, all the way down to the n leaves.

*Animation, slide S4-2 · The tree that T(n) grows into*
- On "plus c n." the recurrence rewrites in place to `T(n) = 2T(n/2) + cn` (with `T(1) = c`), and moves to the top-left.
- **Showpiece: `Graph(vertices, edges, layout="tree", root_vertex=1)`**, fifteen vertices drawn for n = 8 (labelled symbolically), each vertex a `MathTex` label on a small slate pill (`vertex_mobjects`), slate edges. The graph is built once with its final layout and revealed level by level; labels change by `ReplacementTransform`.
  - s1: on "as a tree." the root sets as `T(n)`; on "costs c n," its label becomes `cn`; on "two children:" two vertices `T(n/2)` and their edges grow below it.
  - s2: on "Expand each child:" both `T(n/2)` labels become `cn/2`; on "n over four." four `T(n/4)` vertices and their edges grow below.
  - s3: on "Keep going" the four labels become `cn/4`; on "size one," eight leaves grow, each `c`, in teal.
  - s4: on "add across each level." a dotted teal line runs from each level to the right edge. One sum per spoken sum: on "The top is c n." `cn` at the top line's end; on "c n again." `2 \cdot \tfrac{cn}{2} = cn`; on "c n over four: c n." `4 \cdot \tfrac{cn}{4} = cn`.
  - s5: on "Every level" the leaf line's sum sets, `8 \cdot c = cn` (n = 8 here), and the four level sums pulse together; on "n leaves." a straight slate bracket draws under the leaves, labelled `n`.

**S4.3: lg n + 1 levels**
- With n leaves, the tree has lg n + 1 levels: 1 leaf, 1 level; doubling the leaves adds one level (an informal induction).
- Total: cn(lg n + 1) = cn lg n + cn; ignoring the low-order term and c, Θ(n lg n).
- (Exercise 2.3-3: T(2) = 2, T(n) = 2T(n/2) + n gives T(n) = n lg n exactly.)

*Voiceover (F14):*
> How many levels? One leaf makes one level. {s1} Each time n doubles, the tree gets one more level on top. So n leaves make log n plus one levels: eight leaves, four levels. {s2} Every level costs c n, so the total is c n times log n plus one: c n log n, plus c n. {s3} Drop the lower-order term and the constant: merge sort runs in theta of n log n. {s4} Start instead from T of two equals two, with T of n equals two T of n over two plus n, and the totals are exactly n log n: two, eight, twenty-four, sixty-four.

*Animation, slide S4-3 · Two trees grafted under a new root*
- On "One leaf" a single slate dot sets at the left, captioned *1 level*.
- **The device: two copies of a tree grafted under a new root.** s1: on "doubles," a copy of the dot slides beside it and a new root dot sets above them, joined by two straight lines (2 leaves, 2 levels); on "one more level" the two-leaf tree is copied beside itself and grafted under a new root (4 leaves, 3 levels); on "on top." once more (8 leaves, 4 levels). Each graft is 0.6 s. On "log n plus one levels:" `\lg n + 1` writes, with the one-time caption *lg = log base 2*; on "four levels." the levels of the 8-leaf tree are numbered 1 to 4 at its side.
- s2: on "costs c n," each level becomes a teal band the full width of the leaves; on "log n plus one:" the four bands stack into a rectangle `n` wide and `\lg n + 1` tall (the band rectangle, recalled in S7.1); on "c n log n, plus c n." `cn(\lg n + 1) = cn \lg n + cn` writes beside it, with `8c \times 4 = 32c` for n = 8.
- s3: on "Drop" the `+ cn` and the `c` dim and fall away; on "theta of n log n." `\Theta(n \lg n)` writes, boxed amber.
- s4: on "T of two equals two," three plain text columns set at the right, headed `n`, `T(n)`, `n \lg n`, with rows for n = 2, 4, 8, 16. The `T(n)` values land on their spoken words: on "two," `2`; on "eight," `8`; on "twenty-four," `24`; on "sixty-four." `64`. The `n \lg n` column fills alongside, `2 \cdot 1`, `4 \cdot 2`, `8 \cdot 3`, `16 \cdot 4`, and a green ✓ sets under the columns.

**S4.4: n lg n against n²**
- Insertion sort as a recursion (Exercise 2.3-4): sort A[1 .. n−1], then insert A[n]: T(n) = T(n−1) + Θ(n). Its tree is a chain of n levels costing n, n − 1, …: about n²/2.
- Merge sort's tree: lg n + 1 levels of cn. Because lg n grows more slowly than n, merge sort beats insertion sort in the worst case for large enough n. n = 1024: 11 levels against 1024.

*Voiceover (F15):*
> Insertion sort can be written recursively too: sort the first n minus one keys, then insert the last. That's T of n equals T of n minus one, plus theta of n. {s1} Its tree is a single chain, n levels deep, costing n, then n minus one, and so on: about n squared over two. {s2} Merge sort's tree is wide and short: log n plus one levels of n each. {s3} At a thousand and twenty-four keys, that's eleven levels against a thousand and twenty-four. Since log n grows more slowly than n, merge sort wins on large inputs.

*Animation, slide S4-4 · The chain against the bush*
- On "recursively too:" a short strip sets with its last cell split off: on "first n minus one keys," the first cells tint amber, *sort A[1..n−1]*; on "insert the last." the last cell drops into the run. On "T of n minus one," `T(n) = T(n-1) + \Theta(n)` writes at the top.
- **The device: the chain against the bush** (the bush is recalled in S7.1). s1: on "single chain," a vertical chain of slate links grows up from the bottom-left, one link per level; on "n levels deep," a teal height arrow along it, labelled `n`. The links get their costs as the voice says them: on "costing n," the bottom link `n`; on "n minus one," the next `n-1`; on "so on:" more links add, each a little narrower (cost shown by link width), and the chain runs off the top of the frame. On "n squared over two." a dim caption `\approx n^2/2`.
- s2: on "wide and short:" beside it, the recursion tree's outline sets as a short, wide bush of plain lines, four levels, each level a teal band labelled `n`; on "log n plus one levels" `\lg n + 1` at its side.
- s3: on "a thousand and twenty-four keys," two teal readouts set: under the bush `11` *levels*, under the chain `1{,}024` *levels*, the chain continuing as a dashed line off the top with the tag `\approx 93\times` *taller*. On "more slowly" the bush's readout gets an amber outline and a small green ✓.

---

## S5. Other sorts, other searches (~2.0 min) *[Exercises 2.2-2, 2.1-3, 2.2-3, 2.3-5, 2.3-6, Problem 2-2]*

**S5.1: Selection sort and bubble sort**
- Selection sort: find the smallest, swap with A[1]; the next smallest with A[2]; … for the first n − 1 positions. Invariant: A[1 .. i−1] holds the i − 1 smallest, sorted. The last element is then the largest.
- Bubble sort: repeatedly swap adjacent out-of-order elements; each inner pass carries the smallest remaining key to the front. Same outer invariant.
- Both make n(n−1)/2 comparisons on every input: Θ(n²) best and worst (insertion sort's best is Θ(n)). Correctness also needs: the output is a permutation of the input.

*Voiceover (F16):*
> The same tools work on other sorts. Selection sort finds the smallest key and swaps it to the front, then the next smallest, and so on. {s1} Bubble sort swaps out-of-order neighbours, sweeping from the right, so the smallest key bubbles to the front. {s2} Both keep one invariant: the first i minus one places hold the i minus one smallest keys, in order. {s3} But both make n times n minus one over two comparisons on every input, even a sorted one: theta of n squared every time. {s4} And proving a sort correct takes more than showing the output is in order. It must also be a reordering of the input.

*Animation, slide S5-1 · Bubbles in a column*
- **The device: the array stood on end as a column of water, position 1 at the surface.** On "Selection sort" a vertical column of six cells sets at the left of centre, `3 6 1 5 2 4` from top to bottom (*for example*), a thin slate surface line above cell 1. On "smallest key" a teal scanner bar sweeps down the column and stops on the 1; on "to the front," the 1 and the 3 swap (two straight slides). On "next smallest," the scanner sweeps from cell 2 down and stops on the 2, which swaps with the 6.
- s1: on "Bubble sort" the column resets to `3 6 1 5 2 4`. On "out-of-order neighbours," a teal compare bracket starts at the bottom pair; on "sweeping from the right," it climbs pair by pair, swapping `2` above `5`, then `1` above `6`, then `1` above `3` (the real first pass); on "bubbles" the 1 is ringed by a thin circle as it rises, and reaches the surface.
- s2: on "one invariant:" a slate waterline sets below cell i − 1, the cells above it amber, captioned *the i − 1 smallest, in order*; it steps down one cell per pass for two passes. On "in order." five small pass ticks set beside the column and the bottom cell lights alone with a green ✓, captioned on screen only *selection sort: n − 1 passes; the last key is the largest*.
- s3: on "n times n minus one over two" the tally pad (recurring element 6) fills its one row, captioned *comparisons*, with three bundles of five: `15`; on "sorted one:" the column re-sets sorted, `1 2 3 4 5 6`, and the tally fills to 15 again. On "every time." a small dim tag beside it: *insertion sort, sorted input: 5 tests*.
- s4: on "in order." a small strip `3 1 4 1` passes through a slate box marked *?* (*illustration*) and comes out `1 1 1 1`: in order, with a small ✓; on "reordering of the input." the ✓ turns into a red ✗, *not a permutation*.

**S5.2: Searching: linear and binary** [Exercises 2.1-3, 2.2-3, 2.3-5]
- Linear search: scan for v; invariant: no key checked so far is v. Worst case n checks; if v is present, equally likely anywhere, (n+1)/2 on average. Both Θ(n).
- Binary search on a sorted array: check the middle, discard half; repeat. Worst case Θ(lg n): 1000 keys, at most 10 checks.

*Voiceover (F17):*
> Searching tells the same story. Linear search scans from the start for a value. Its invariant: none of the keys checked so far is the value. {s1} In the worst case it checks all n keys, and n plus one over two on average, if the value is there: theta of n either way. {s2} But if the array is sorted, check the middle key first, and throw away the half that can't hold the value. {s3} Keep halving, and a thousand keys need at most ten checks. That's binary search: theta of log n.

*Animation, slide S5-2 · Tearing the strip in half, and the probe's trail*
- On "Linear search" a strip of twelve blue cells sets (*for example*) with a query card `v`; a teal caret walks in from the left, one cell per beat; on "checked so far" a slate caption *none of these is v* brackets the cells behind the caret.
- s1: on "all n keys," the caret reaches the end and every cell carries a small ✗; on "n plus one over two" `\tfrac{n+1}{2}` writes, with *n = 1000: 500.5*; on "theta of n" `\Theta(n)`.
- **The device: a sorted strip torn in half at each check.** s2: on "sorted," the twelve cells give way to a long thin strip of 1,000 teal ticks low across the frame, the keys 1 to 1,000, captioned *1,000 sorted keys* (*illustration*), and the query card now reads `v = 332`; on "middle key first," a small lilac probe dot drops onto key 500; on "throw away the half" the strip tears at the probe (a ragged edge), and the discarded half (501 to 1,000) drifts down and greys.
- **Showpiece: `TracedPath`** (added for this part). The probe dot carries a `TracedPath` (lilac, stroke width 3, no dissipation), so wherever it goes it leaves a line. Each check moves it in one straight hop to the middle of the part that is kept and one row (0.3 units) higher, so its trail climbs above the strip in a zig-zag whose sideways runs halve. For v = 332 the probes are 500, 250, 375, 312, 343, 327, 335, 331, 333, 332: left and right in turn, runs of 250, 125, 63, 31, 16, 8, 4, 2 and 1 keys (`check.py`). *A search that halves, drawn as the path it takes.*
  - s3: on "Keep halving," the probe makes its nine more hops in one cascade (2.5 s, planned as one move), the strip tearing under each landing and each discarded part drifting down and greying; a teal counter beside the trail counts the checks, reaching `10` as the probe lands on 332. On "ten checks." the counter pulses and the whole trail brightens once; on "theta of log n." `\Theta(\lg n)` writes beside it.

**S5.3: Your turn: binary search inside insertion sort** [Exercise 2.3-6]
- INSERTION-SORT's while loop finds the key's place with a linear scan backward. Use binary search instead: is the worst case now Θ(n lg n)?
- No. Comparisons drop to about lg j per key, but every larger key still moves one place right: n(n−1)/2 moves in reverse order. Still Θ(n²).

*Voiceover (F18):*
> Now put the two together. Insertion sort finds each key's place with a linear scan, backward through the sorted part. Use binary search there instead. Does the worst case become theta of n log n? {s1} Your turn. <gap 4> {s2} No. Binary search finds the place with only about log j comparisons. {s3} But the key still has to get there. Every bigger key in the sorted part moves one place right to make room. {s4} In reverse order, that's still n times n minus one, over two, moves. Fewer comparisons, but the same theta of n squared.

*Animation, slide S5-3 · A fast finger, a slow shelf*
- On "linear scan," a sorted run of eight amber cells sets, `2 4 5 7 9 11 12 15` (*for example*), with the key `3` hovering above its right end; a teal caret steps backward two cells. On "binary search" the caret is replaced by a lilac finger glyph. On "n log n?" the question card sets bottom-left: *Find each key's place by binary search: is insertion sort now Θ(n lg n)?*
- s1: on "turn." the countdown ring sets top-right. **Pause:** the ring empties over 4 s, a tick each second and a chime at the end. Nothing else moves.
- **The device: a fast finger, a slow shelf.** s2: the question card dims. On "No." a red ✗ by the question. On "Binary search finds" the finger hops straight to the middle (`7`), then to `4`, then to `2`: three hops, a teal counter `3` *comparisons*; on "log j comparisons." the gap between `2` and `4` lights.
- s3: on "has to get there." the key waits above the gap; on "one place right" the seven cells from `4` to `15` slide right one at a time, from the right end, each with a red tick, a red counter reaching `7` *moves*; on "make room." the key drops into place.
- s4: on "reverse order," a small strip `6 5 4 3 2 1` with its moves tallied: `\tfrac{n(n-1)}{2} = 15`; on "Fewer comparisons," the teal comparison counter shrinks; on "theta of n squared." `\Theta(n^2)` writes, boxed with a red edge, beside the unchanged move count.

---

## S6. Merge sort, tuned (~1.2 min) *[Problems 2-1, 2-4 d]*

**S6.1: Small leaves** [Problem 2-1]
- Insertion sort's small constants make it faster on small inputs, so coarsen merge sort's leaves: insertion-sort n/k sublists of length k (Θ(nk) worst case), then merge them (Θ(n lg(n/k))).
- Θ(nk + n lg(n/k)) equals merge sort's Θ(n lg n) as long as k = O(lg n); the largest such k is Θ(lg n). In practice, choose k by measuring.

*Voiceover (F19):*
> Insertion sort is quick on small inputs, so practical merge sorts stop recursing early. {s1} Cut the list into n over k pieces of length k, and insertion sort each one: theta of n k in all. {s2} Then merge them up the tree: about log of n over k levels, of n each. {s3} As long as k grows no faster than log n, the total is still theta of n log n. {s4} In practice, pick k by measuring where insertion sort stops winning.

*Animation, slide S6-1 · The tree's bottom sawn off into bundles*
- On "small inputs," a dim caption *on small inputs, insertion sort is quick*.
- **The device: the recursion tree's bottom levels sawn off and replaced by bundles.** s1: on "Cut the list" the outline of a merge-sort tree with 32 leaves sets (plain lines, *illustration*: n = 32, k = 4); a lilac cut line sweeps across it two levels above the leaves. On "length k," the cut-off parts fall away and become eight small slate bundles of four cards each. On "insertion sort each one:" each bundle's cards shuffle into order and tint amber (`LaggedStart`, 1.0 s). On "n k in all." a teal tag `k^2` sets on one bundle and `\tfrac{n}{k} \cdot k^2 = nk` writes at the side, then `\Theta(nk)`.
- s2: on "merge them up the tree:" the tree above the bundles lights level by level, amber; on "log of n over k levels," a straight teal double arrow at its side, `\lg(n/k) = 3` *merge rounds*; on "of n each." `\Theta(n \lg(n/k))`.
- s3: on "no faster than log n," the two terms join: `\Theta(nk + n\lg(n/k))`, then under it `k = O(\lg n) \;\Rightarrow\; \Theta(n \lg n)`.
- s4: on "measuring" a teal stopwatch glyph and, for k = 2 … 8, pairs of short bars (*illustration*, no values) for insertion sort and merge sort; on "stops winning." the largest k whose insertion bar is the shorter lights amber.

**S6.2: Counting inversions with merge sort** [Problem 2-4 d]
- In MERGE, when R[j] is placed while L still has cards, it is smaller than every card left in L: each of those is an inversion. Summing over every merge counts all inversions in Θ(n lg n).
- Figure 2.3's merge: 4 + 3 + 3 + 1 = 11 across; Figure 2.4's array: 2 + 1 + 11 = 14 inversions.

*Voiceover (F20):*
> One last trick: counting inversions without checking every pair. {s1} In a merge, when a card from R goes down ahead of cards still waiting in L, it jumps over every one of them, and each jump is an inversion. {s2} In the merge we watched, one jumps four cards, two jumps three, three jumps three, and six jumps one: eleven. {s3} Add the jumps from every merge in the tree, and you count all the inversions in theta of n log n time. {s4} For five, two, four, seven, one, three, two, six: two in the left half, one in the right, eleven across. Fourteen.

*Animation, slide S6-2 · Checker jumps*
- On "counting inversions" the strip `5 2 4 7 1 3 2 6` sets at the top; on "every pair." a dim caption `\tfrac{n(n-1)}{2} = 28` *pairs*, struck through.
- **The device: R's cards jump L's waiting cards like checkers, and each jumped card earns a tick.** s1: Figure 2.3's L (`2 4 5 7`) and R (`1 2 3 6`) set in two rows (callback to S2.2), with an output row above. On "goes down ahead" the 1 hops: straight up, straight across over the L row, straight down into the output (an angular path of three `Line` segments); on "jumps over every one" each of the four L cards it passed gets a small teal tick.
- s2: on "one jumps four cards," a teal `4` by the 1; then L's 2 steps down normally (no jump); on "two jumps three," R's 2 hops over `4 5 7`, which tick, `3`; on "three jumps three," `3`; on "six jumps one:" over the `7`, `1`; L's 7 then steps down. On "eleven." the tags sum: `4 + 3 + 3 + 1 = 11`.
- s3: on "every merge in the tree," a small merge tree of plain lines sets at the right, each merge node with its own jump count: the four pair merges `1`, `0`, `0`, `0`; the two four-merges `1` and `1`; the top merge `11`.
- s4: on "two in the left half," the left subtree's counts (`1 + 1`) circle teal; on "one in the right," the right's (`1`); on "eleven across." the top node's; on "Fourteen." `2 + 1 + 11 = 14` writes, with a green ✓ against a dim brute-force count of the 28 pairs.

---

## S7. Outro (~0.6 min)

**S7.1: Cut the deck**
- Insertion sort builds its answer one key at a time and is correct by its invariant, but its worst case grows like n².
- Merge sort divides, conquers and combines; its merge places one card per step; its recursion tree has lg n + 1 levels of cn: Θ(n lg n).
- Prove it correct, count its steps, compare how they grow.

*Voiceover (F21):*
> So: insertion sort builds its answer one card at a time, and a loop invariant, sorted so far, proves it right. But in the worst case, its work grows like n squared. {s1} Merge sort cuts the deck instead. It divides, conquers and combines, and its merge places one card per step. {s2} Its recursion tree has log n plus one levels, each costing c n, so it runs in theta of n log n. {s3} Prove it correct. Count its steps. Compare how they grow. Cut the deck, and a square of work becomes a strip.

*Animation, slide S7-1 · The square beside the strip*
- On "one card at a time," the six-cell strip with its lilac fence post (callback to S0.1) sets small at the top-left, and the post steps right once as one more cell lights amber; on "sorted so far," the tag *sorted so far* hangs from the post. On "n squared." the felt square (callback to S0.2) sets small beside it, with `\Theta(n^2)`.
- s1: on "cuts the deck" the bush (callback to S4.4) sets small at the top-right, four levels of plain lines; on "one card per step." a teal `\Theta(n)` *per level* writes under it.
- **The device: the square beside the strip.** s2: on "log n plus one levels," the felt square moves to the centre-left, redrawn for n = 8: an 8 × 8 patch labelled `n^2 = 64` (*illustration*); the bush's four level bands slide down beside it and stack into the band rectangle (callback to S4.3), 8 wide and 4 bands tall, `n(\lg n + 1) = 32`. On "theta of n log n." `\Theta(n \lg n)` writes under the strip.
- s3: on "Compare how they grow." both redraw for n = 16 (0.8 s): the square to 16 × 16, `256`; the strip to 16 wide and 5 bands tall, `80`. On "becomes a strip." the square fades to a dashed outline behind the strip, and the title *Cut the Deck* writes under them. Hold to the end of the audio.

---

## Appendix A: Facts and corrections

### A.1 Every figure, and where it comes from

All figures below are printed by `python3 check/check.py`, run from `products/sorted-so-far` (148 checks for both parts, all passing, run 2026-12-17). "Source" means the source states it; "computed" means the checker derives it; "illustration" means a made-up example, labelled on screen. The rows marked *new* are the numbers of this part's new cold open, outro and search trail.

| Figure | Value | Kind |
|---|---|---|
| Cold open: insertion sort on ⟨6, 5, 4, 3, 2, 1⟩ (S0.1) *new* | pass states `6 5 4 3 2 1`, `5 6 4 3 2 1`, `4 5 6 3 2 1`, `3 4 5 6 2 1`, `2 3 4 5 6 1` → `1 2 3 4 5 6`; the invariant holds at every pass; the j = 2 pass moves the 6 right and drops the 5 into cell 1 | illustration; computed by running the listing |
| Cold open: reverse order (S0.2) *new* | moves 1, 2, 3, 4, 5 = 15 = 6 · 5/2 = its 15 inversions; every pair is an inversion; each move removes exactly one inversion (all 720 orders of six) | computed |
| Cold open: doubling (S0.2) *new* | n(n−1)/2 = 499,500 at n = 1000 and 1,999,000 at n = 2000; ratio ≈ 4.002 | computed |
| Two piles (S1.3) | ⟨2, 7, 10⟩ + ⟨4, 5⟩ → 2, 4, 5, then 7, 10; 5 steps | illustration; computed |
| Figure 2.3 (PDF pp. 53–54) | MERGE(A, 9, 12, 16); L = ⟨2, 4, 5, 7, ∞⟩, R = ⟨1, 2, 3, 6, ∞⟩; sources R L R R L L R L; r − p + 1 = 8; L, R hold r − p + 3 = 10 | source; computed by running MERGE |
| Figure 2.3(e) | k = 13: A[9..12] = 1 2 2 3, L[i] = 4, R[j] = 6 | source; computed |
| MERGE-SORT split | q = ⌊(p+r)/2⌋ gives ⌈n/2⌉ and ⌊n/2⌋ for every 1 ≤ p ≤ r ≤ 60; p = 1, r = 8: q = 4; p = 1, r = 5: q = 3 | source; computed |
| Figure 2.4 (PDF p. 56) | ⟨5, 2, 4, 7, 1, 3, 2, 6⟩ → 2 5 / 4 7 / 1 3 / 2 6 → 2 4 5 7 / 1 2 3 6 → 1 2 2 3 4 5 6 7 | source; computed |
| Pause 1 (Exercise 2.3-1, PDF p. 58) | ⟨3, 41, 52, 26, 38, 57, 9, 49⟩ → 3 41 / 26 52 / 38 57 / 9 49 → 3 26 41 52 / 9 38 49 57 → 3 9 26 38 41 49 52 57 | source question; computed |
| Figure 2.5 (PDF p. 59) | each level cn; lg n + 1 levels; total cn lg n + cn; n = 8: 15 nodes, 4 levels, 32c | source; computed |
| Exercise 2.3-3 (PDF p. 60) | T(2) = 2, T(n) = 2T(n/2) + n: T = 2, 8, 24, 64 = n lg n for n = 2, 4, 8, 16 (and up to 2²⁰) | source; computed |
| Recursive insertion sort (Exercise 2.3-4) | chain costs Σ k = n(n+1)/2 ≈ n²/2; n = 1024: 11 levels vs 1024, ratio ≈ 93 | computed |
| Selection and bubble (S5.1) | column ⟨3, 6, 1, 5, 2, 4⟩; bubble's first pass swaps (2,5), (1,6), (1,3); n(n−1)/2 = 15 comparisons on every input of six, sorted included; insertion sort on sorted input: 5 tests | illustration; computed |
| Not a permutation (S5.1) | ⟨3, 1, 4, 1⟩ → ⟨1, 1, 1, 1⟩ is in order but not a permutation | illustration |
| Search (S5.2) | linear: worst n, average (n+1)/2 = 500.5 for n = 1000; binary search ≤ ⌊lg n⌋ + 1 = 10 probes for n = 1000, and some key needs 10 | computed |
| Search trail (S5.2) *new* | v = 332 among 1 … 1000: probes 500, 250, 375, 312, 343, 327, 335, 331, 333, 332 (10, found on the last); directions alternate; sideways runs 250, 125, 63, 31, 16, 8, 4, 2, 1 | illustration; computed |
| Pause 2 (S5.3) | 3 into ⟨2, 4, 5, 7, 9, 11, 12, 15⟩: probes 7, 4, 2; 7 moves; binary insertion sort on six reversed keys: 15 moves | illustration; computed |
| Small leaves (S6.1) | n = 32, k = 4: 8 bundles, lg 8 = 3 merge rounds | illustration; computed |
| Inversions by merge (S6.2) | jumps 4, 3, 3, 1 = 11; tree counts 1, 0, 0, 0, 1, 1, 11; total 14 = brute force; 28 pairs | computed |
| Outro: square and strip (S7.1) *new* | n = 8: n² = 64, n(lg n + 1) = 32; n = 16: 256 and 80 (4 and 5 bands) | illustration; computed |
| This outline's runtime | 10,129 VO characters, 2 pauses, 21 scenes → ≈ 12:51; every section's ~min | computed from this file |

### A.2 Corrections and sharpened claims

1. **Figure 2.4 is bottom-up** [PDF p. 56]: it shows the merges level by level, but MERGE-SORT recurses depth first (the left half is fully sorted before the right half starts). The merges are the same, the order isn't. *Decision:* the voice says "seen from the bottom up", and S3.2 never claims that the level order is the call order.
2. **Two meanings of c** [PDF pp. 56–57]: c is the base-case threshold in "n ≤ c" and the per-element cost in (2.2). *Decision:* S4.1's form shows "n ≤ c" on screen only; the voice says "a small enough problem", and from S4.2 on, c means only the cost constant.
3. **The same c for leaves and per-element work** [footnote 9, PDF p. 57]: the source notes that one constant rarely fits both. *Decision:* the voice says "write that constant as c", following the source's simplification; the bound is unchanged.
4. **The cold open counts moves, not every step** [PDF pp. 47–48, Problem 2-4 c]: the source's worst case is the full cost an² + bn + c. The cold open counts only the moves (line 6), n(n−1)/2. The lines it leaves out run n(n+1)/2 − 1 times (the while test), n(n−1)/2 times (the index step) or n − 1 or n times, so no term grows faster than n² and the growth is the same: Θ(n²). *Decision:* the voice says "moves" for n(n−1)/2 and "work" only for the growth; the readout says *moves*. `check.py` confirms the line counts on reversed input.
5. **Forward pointers removed:** Chapter 4 (solving recurrences, the master theorem), Chapter 5 (randomized algorithms) and "later chapters". None is said or shown. Θ is glossed once as *grows like* (S0.2).
6. **Chapter notes** [PDF p. 63]: no people and no citations. The note that a mechanical collator merged two decks of punched cards in one pass in 1938 is kept in S1.3, without a name; the rest (the history of the word "algorithm", an early merge-sort program, the origin of loop invariants, Shell's sort) is dropped.

---

## Appendix B: Pronunciation and spoken forms

| Written | Spoken |
|---|---|
| A[j], A[1 .. j−1] | "A of j", "A of one through j minus one" |
| A[p .. q], A[q+1 .. r] | "A of p through q", "A of q plus one through r" |
| L[i], R[j] | "L of i", "R of j" |
| n/2, n/k, n/b | "n over two", "n over k", "n over b" |
| n(n−1)/2 | "n times n minus one, over two" |
| ⌊(p+r)/2⌋ | "p plus r over two, rounded down" |
| ∞ | "infinity" |
| T(n), T(n/2) | "T of n", "T of n over two" |
| aT(n/b) + D(n) + C(n) | "a times T of n over b, plus D of n, plus C of n" |
| Θ(n²), Θ(n lg n), Θ(n) | "theta of n squared", "theta of n log n", "theta of n" |
| lg n, lg(n/k), lg j | "log n" (with the one-time caption *lg = log base 2* in S4.3), "log of n over k", "log j" |
| 2^k | "two to the k" |
| r − p + 1 | "r minus p plus one" |
| MERGE-SORT(A, p, r) | "merge sort of A, p and r" |
| 1938 | "nineteen thirty-eight" |

- All numbers in the voiceover are written as words, so the TTS doesn't guess. The `{sN}` marks and `<gap 4>` are stripped from the spoken text by the TTS tool and kept as cue times.
- No audio tags. If a draft reads a line flat, add at most one tag to that scene, and reset with a neutral tag after it (tag bleed).
- Check by ear on the drafts: "theta", "infinity", "log n", "rounded down", "merge sort of A, p and r", and "n times n minus one, over two" (the pause after "one" matters).

---

## Appendix C: Build plan for Manim CE

A Manim project in `products/sorted-so-far/part2/manim/`, with new narration, laid out like the companion video's:

```
manim/
  kit.py             copied from ../part1/manim/kit.py if part 1 is built first (else built as part 1's Appendix C says), then extended (below)
  narration/F01.txt … F21.txt   the voiceover above, with {sN} cues and <gap 4>
  audio/F01.mp3 + F01.js …      written by tools/tts.mjs
  timing.json        built from audio/FNN.js by tools/timing.mjs (estimate.py before voicing)
  sfx/               tick, chime, copied from the-slower-computer-wins/manim/sfx
  fonts/             Figtree, JetBrains Mono, Noto Sans, copied likewise
  scenes/f01.py … f21.py        one Scene class per slide: F01 … F21
  tools/render.sh, estimate.py, timing.mjs, words.py, stills.py, concat.py, meta.py, tts.mjs
  out/cut-the-deck.mp4, chapters.txt, .srt, thumbnail.png
```

1. **Environment:** `tools/manim/.venv` at the repo root (Manim CE 0.22.1); TinyTeX on PATH for `MathTex` (`export PATH="$PATH:$HOME/Library/TinyTeX/bin/universal-darwin"`). Run `stills.py`, `concat.py` and `meta.py` with `tools/manim/.venv/bin/python`.
2. **Copy unchanged:** `tools/render.sh`, `tools/words.py`, `tools/estimate.py`, `tools/tts.mjs`, `fonts/`, the two sfx.
3. **Copy and change:**
   - `tools/timing.mjs`: loop to 21.
   - `tools/stills.py`, `tools/concat.py`, `tools/meta.py`: `SLUG = "cut-the-deck"`, `FIDS` F01 … F21, and the 8 `SECTIONS`: `("Cold open", 2), ("Divide and conquer", 3), ("Merge, line by line", 3), ("Merge sort", 3), ("The recursion tree", 4), ("Other sorts, other searches", 3), ("Merge sort, tuned", 2), ("Outro", 1)`; `meta.py`'s scene-count assert becomes 21.
   - `kit.py`: the companion kit's palette, fonts, helpers, `chrome`, the `Kit` mixin and `Base`, with `SECTIONS` and its assert (21) replaced, and the card-table pieces part 1 adds: `PlayingCard`/`Pile`/`Fan` (recurring element 3), `ArrayStrip` (4), `Listing` (5; here MERGE and MERGE-SORT, no price tags), `Tally` (6) and `Felt`. Add:
     - `FencePost(strip)`: a short lilac post in the seam after cell k, with `step()` and a tag slot (S0.1, S7.1);
     - `FeltSquare(n, cell)`: a felt patch with card backs along its top edge, `double()` and `quarters()` (S0.2, S7.1);
     - `BandStrip(n, levels)`: the teal level bands stacked as one rectangle (S4.3, S7.1).
4. **Narration and timing:** as the companion video: draft with `eleven_multilingual_v2`, voice the final with `eleven_v4` (`--final`), `node tools/timing.mjs`, then re-render. Every step uses `self.at("w:word")` or a cue. The quoted words in this outline are the keys; where a word repeats in a scene (S0.1's "pass"; S2.2's "two"; S3.3's numbers), key on the nth occurrence (`word_time(..., nth=…)`) or `after=` the previous key.
   - **Watch spots** (from the companion video's notes): S0.1 s3 runs the j = 2 pass on "Each pass" and the j = 3 pass on "maintenance." (if they fall closer than 0.6 s, run j = 3 with the ✓ after it); S2.2 s4 has four arcs in about four seconds; S3.2 s1 and S3.3 s2 key one weld or flip per spoken pair; S5.2 s3's nine-hop cascade must land on 332 before "ten checks." If the voiced words fall closer than 0.6 s, keep the order and shorten the move, never reorder.
   - `self.countdown()` plays the ring over `gaps[0]` in F11 and F18.
5. **Showpieces, to test before building their scenes** (tiny `-ql` renders in the scratchpad, then a 1920×1080 still each):
   - **S2-2 (F07) `ArcBetweenPoints`:** `ArcBetweenPoints(src, dst, angle=-PI/3)` for L (bowing left) and `angle=PI/3` for R; `MoveAlongPath(card, arc)`; keep each arc, set to stroke opacity 0.25 afterwards. Assert the order R L R R L L R L from MERGE run in the scene.
   - **S4-2 (F13) `Graph` tree:** `Graph(list(range(1, 16)), [(v, 2v), (v, 2v+1) for v in 1..7], layout="tree", root_vertex=1, vertex_mobjects={v: pill(label)})`. Check the tree layout puts the leaves in order left to right (heap numbering); if networkx's tree layout reorders them, pass an explicit position dict (still a `Graph`; no `change_layout` is used). Reveal by level with `FadeIn` of vertices and `Create` of `g.edges[(u, v)]`; labels change by `ReplacementTransform` on the vertex mobjects. Check `layout_scale` so the eight leaves fit with the level-sum column at the right.
   - **S5-2 (F17) `TracedPath`:** `trail = TracedPath(probe.get_center, stroke_color=LILAC, stroke_width=3)` (no `dissipating_time`), added to the scene before the first hop and kept after the last. The hops are a `Succession` of nine straight `probe.animate.move_to(...)` moves, 2.5 s in all, played as one move; each target is (x of the next probe's key, one row higher). Compute the probes in the scene with the same binary search as `check.py` (keys 1 … 1000, v = 332, mid = ⌊(lo + hi)/2⌋) and assert the list. At full size, check that the last runs (2 and 1 keys, a few hundredths of a unit) still read as a narrowing zig-zag; if they look vertical, leave them: the narrowing is the point. Keep the trail clear of the discarded halves, which drift down below the strip.
6. **Order:** stills first, at every cue and every quoted word in this outline (low quality for layout; full size for the showpieces). Review them against this outline and the rules in §0: one moving idea; nothing moving in silence; only the ring moving in a gap; the top-right clear under the ring; the tally pad clear of the chrome; n/2, never ½; ⇒, never ⟹; no arc path outside S2.2, no `Graph` outside S4.2, no `TracedPath` outside S5.2; no `Brace`, no `Table`, no moving line highlight anywhere. Then render all 21 (`tools/render.sh full F01 … F21`), then `concat.py`, then `meta.py`.
7. **Not part of this plan:** publishing, uploading and committing.

---

## Appendix D: Decisions

- **The split.** The one-video outline (`../OUTLINE.md`, ≈ 23:03, 38 scenes) was split on 2026-12-17 into two standalone videos, at the cut its own Appendix D proposed: after S6.
  - **Part 1, *Sorted So Far*** (`part1/`): insertion sort, pseudocode, the loop invariant, the conventions, the RAM model, counting the steps and order of growth: 20 slides in 8 sections, ≈ 12:02.
  - **Part 2, *Cut the Deck*** (`part2/`, this outline): divide and conquer, merge sort, MERGE and its invariant, the recurrence and recursion tree, other sorts and searches, and merge sort tuned: 21 slides in 8 sections, ≈ 12:51.
  - **Why this cut:** it falls on the source's own boundary (§2.2 ends and §2.3 begins on PDF p. 50); it gives two halves of nearly equal length; and each half has one algorithm, one correctness proof and one analysis. Cutting after S5 would send order of growth (S6), which the insertion-sort half needs to finish its analysis, to this half; cutting after S7 would split divide and conquer from the merge that makes it work. Neither is better.
- **Titles.**
  - **Part 2: *Cut the Deck*** (this outline). Cutting the deck is the card table's word for *divide*, the one move that turns a square of work into a strip: n² into n lg n. S1.2 starts merge sort with a lilac cut card, the cold open ends on "it starts by cutting the deck in two", and the outro ends on the title.
  - **Part 1: *Sorted So Far*** (kept from the one-video outline): the loop invariant in three words, the insertion-sort half's central idea.
  - Alternatives considered: for this part, *Split, Sort, Merge*, *Wide and Short*, *The Merge Does the Work*; for part 1, *One Card at a Time*, *Count Every Line*.
- **The new cold open (S0.1–S0.2, F01–F02, ≈ 1.2 min).** The one-video outline's S7–S13 lean on its S0–S6 in six places: "insertion sort is incremental" (S1.1), "the same three-part argument" (S2.3), its n² against merge sort's n lg n (S4.4), its sorted-input tests (S5.1), its backward scan (S5.3) and "counting inversions" (S6.2). The cold open shows each of those in plain sentences, never as a reference back:
  - S0.1 runs insertion sort on six reversed keys (an illustration, so that the worst case of S0.2 is the same strip) and names its invariant, "sorted so far", and the three parts of its proof. S2.3's "the same three-part argument" now points at S0.1, inside this video, and stays as written.
  - S0.2 counts the worst case as n(n−1)/2 moves, defines an inversion (S6.2 needs it), states Θ(n²) with its one-time gloss *grows like* (S1.3, S4.4, S5.1 and S5.3 need it), and asks "Is there a faster way?". The brief's requirement, that the comparison with insertion sort's n² be stated in a sentence, is "That grows like n squared: theta of n squared."
  - Its two devices, a fence post that steps right and a felt square that quadruples, are new: neither is in the other part or in Chapter 1's ledger.
- **Changes forced by the cut** (everything else in S1–S6 is the one-video outline's S7–S12 as written):
  1. **S0, new** (above).
  2. **Renumbering:** sections S7–S13 → S1–S7, slides F20–F38 → F03–F21, and every internal reference with them (*callback to S2.2*, *recalled in S7.1*, …).
  3. **S5.2, the added showpiece.** The probe of binary search now carries a `TracedPath` and searches for a concrete value, `v = 332`, so the trail is a real probe sequence; the probe drops onto key 500 rather than "the middle"; the cascade in s3 is the probe's nine hops, with the tears at each landing. The tear device, the voiceover and the slide's bullets are unchanged; the animation's title gains "and the probe's trail".
  4. **S4.3:** the stack of level bands is named *the band rectangle* and marked as recalled in S7.1.
  5. **S7, a new outro (F21).** It replaces S13.1, whose device (the three spots on the felt) and callbacks (the dot triangle) belong to the other part, and whose "counting its steps line by line" this part never does. Its voice keeps S13.1's opening and merge-sort sentences, recaps insertion sort as the cold open showed it, and ends on the title. Its device is the square beside the strip (callbacks to S0.1, S0.2, S4.3 and S4.4).
  6. **§0 and the appendices** are cut to this half: two pause beats, three showpieces, the recurring elements and running examples this half uses (with the tally pad's debut moved to S0.2 and the array strip's to S0.1), and this half's build plan, coverage and ledger. Pause labels follow this part: Pause 1 is S3.3, Pause 2 is S5.3. Appendix C's scene-count assert is 21 (the one-video outline's "becomes 40" should have read 38).
- **Why `TracedPath`, and why on S5.2.** This half held two of the five showpieces (the arcs and the tree), so a third came from the one-video outline's unused pool. The others there don't fit: `Transform` chains with `path_arc` swaps would break the rule that keeps arc paths for S2.2's merge; `AnimatedBoundary` would mean "a region kept true", too near the other part's brace; `always_redraw` with `UpdateFromAlphaFunc` sits next to Chapter 1's tracker showpiece; and a `LaggedStart` cascade is this video's plain motion. A traced path means one thing well, *the route a procedure takes*, and binary search's route is the clearest in the chapter: each hop half the last, ten hops for a thousand keys. The tear stays the slide's device; the trail is the probe's record of it.
- **Pause beats: two, kept as written** (Exercises 2.3-1 and 2.3-6). The third pause of the one-video outline (inversions) is in the other part. None was added.
- **The card table** is the source's own metaphor (the hand of cards, the two face-up piles for merging, the sentinel card), so it is the video's metaphor world; the cold open's felt square and the outro's square and strip stay on the felt.
- **Exercises and problems in this half:** two pause beats (2.3-1, 2.3-6); folded into slides: 2.3-2 (S1.3), 2.3-3 (S4.3), 2.3-4 (S4.4), 2.2-2 and Problem 2-2 (S5.1), 2.1-3, 2.2-3 and 2.3-5 (S5.2), Problem 2-1 (S6.1), Problem 2-4 d (S6.2); Problem 2-4 b–c are restated in S0.2. Dropped: 2.3-7 (a design exercise whose answer is "sort, then search", which S5.2 already teaches) and Problem 2-3, Horner's rule (for length: a third invariant proof in the same pattern, on a problem that isn't sorting).
- **Θ stays informal.** The source introduces Θ "informally in this chapter"; the video does the same, glosses it once as *grows like* (S0.2), and draws no bounding curves or thresholds.
- **Open choices for the user:**
  - The titles.
  - Whether S5 and S6 (the problems as slides, ≈ 3.2 min) should stay in this video or become a separate worked-problems video.
  - Whether the cold open (≈ 1.2 min) should shrink to one slide; S0.2's inversion sentence would then move to S6.2.

---

## Appendix E: Coverage

Every point in the chapter, where it is communicated, and how. "Spoken" means the voice says it; "on screen" means it is shown. Rows marked *Sorted So Far* are taught in the other part (`../part1/OUTLINE.md`); its Appendix E says how. "(summary)" marks the points this part's cold open restates so that it stands alone.

| Point | Page (PDF) | Slide(s) | How |
|---|---|---|---|
| Chapter introduction: framework; insertion sort; pseudocode; correctness; running time; divide and conquer; merge sort | 37 | S0.2 (s4), S1.1–S1.2; *Sorted So Far*, S0.2 | divide and conquer and merge sort both; the framework's three questions are in the other part |
| Sorting problem restated; keys; input as an array | 37 | *Sorted So Far*, S1.1 | in the other part |
| Pseudocode: clearest expression, English allowed; no software-engineering concerns | 37–38 | *Sorted So Far*, S1.2 | in the other part |
| Insertion sort as sorting a hand of cards; compare right to left; hand always sorted; Figure 2.1 | 38 | S0.1 (summary); *Sorted So Far*, S0.1 | spoken in summary ("one card at a time"); Figure 2.1's hand is in the other part |
| INSERTION-SORT(A), A.length, sorting in place | 38–39 | S0.1 (summary); *Sorted So Far*, S1.1, S1.2 | its steps spoken in one sentence; the listing and "in place" are in the other part |
| Figure 2.2 on ⟨5, 2, 4, 6, 1, 3⟩ | 39 | *Sorted So Far*, S1.3 | in the other part |
| Loop invariant for insertion sort; hand and pile | 39 | S0.1 (summary); *Sorted So Far*, S2.1 | both, on the reversed example ("sorted so far"); in full in the other part |
| Initialization, maintenance, termination; similarity to induction; stop at termination | 40 | S0.1 (summary), S2.3; *Sorted So Far*, S2.2 | the three parts named once each in S0.1 and used for MERGE in S2.3; induction is in the other part |
| Initialization and maintenance for insertion sort; while-loop invariant not formalised | 40 | *Sorted So Far*, S2.3 | in the other part |
| Footnote 1: when a for loop's invariant is checked | 40 | *Sorted So Far*, S2.4 | in the other part |
| Termination: j = n + 1; whole array sorted; correct | 41 | S0.1 (summary); *Sorted So Far*, S2.4 | "when the loop ends, the whole array is sorted" spoken; j = n + 1 on screen only (the dashed cell 7) |
| Conventions: indentation; loops and if-else; loop counter keeps its value; to, downto, by | 41–42 | *Sorted So Far*, S3.1 | in the other part |
| Footnotes 2–4: else/elseif, one page per procedure, Python differences | 41 | — | dropped (the other part's share): typesetting details (its A.2 item 3) |
| // comments; multiple assignment | 42 | *Sorted So Far*, S3.1 | in the other part |
| Local variables; A[i]; A[1 .. j] | 42 | *Sorted So Far*, S3.1 | in the other part |
| Objects, attributes, A.length; pointers and aliasing; cascading x.f.g; NIL | 42 | *Sorted So Far*, S3.1 | in the other part |
| Parameters by value; objects and arrays by pointer | 42–43 | *Sorted So Far*, S3.1 | in the other part |
| return (multiple values); short-circuit and/or; error | 43 | *Sorted So Far*, S3.1 | in the other part |
| Exercise 2.1-1 (insertion sort on ⟨31, 41, 59, 26, 41, 58⟩) | 43 | — | dropped (the other part's share): repeats Figure 2.2's method (its S1.3) |
| Exercise 2.1-2 (nonincreasing order) | 43 | — | dropped (the other part's share): a one-symbol change |
| Exercise 2.1-3 (linear search and its invariant) | 43 | S5.2 | both |
| Exercise 2.1-4 (adding n-bit integers) | 43–44 | — | dropped (the other part's share): a new problem with nothing to show here |
| Analysis predicts resources, mostly time | 44 | *Sorted So Far*, S4.1 | in the other part |
| RAM model: one processor, sequential; instructions (arithmetic, data movement, control) constant time; no sort instruction | 44 | *Sorted So Far*, S4.1 | in the other part |
| Data types integer and floating point; precision | 44 | — | dropped (the other part's share): not needed for the video's examples |
| Word size c lg n bits, c ≥ 1 | 44 | *Sorted So Far*, S4.1 | in the other part |
| Grey area: exponentiation; shift left gives 2^k in constant time for small k | 45 | — | dropped (the other part's share): an aside the video's analyses never need |
| No memory hierarchy; RAM analyses predict well | 45 | *Sorted So Far*, S4.1 | in the other part |
| Analysis needs combinatorics, probability, algebra; simple formulas wanted | 45 | — | dropped (the other part's share): framing only |
| Running time depends on input size and on the input itself | 45 | *Sorted So Far*, S4.2 | in the other part |
| Input size: items, bits, vertices and edges | 46 | *Sorted So Far*, S4.2 | in the other part |
| Running time = primitive steps; line i costs c_i; footnote 5 (English steps, subroutine calls) | 46 | *Sorted So Far*, S4.2 | in the other part |
| Cost and times table; t_j; loop test one more than body; comments free | 47 | *Sorted So Far*, S5.1 | in the other part |
| T(n) as a sum of cost × times; footnote 6 (memory is not like time) | 47 | *Sorted So Far*, S5.1 | in the other part |
| Best case: sorted, t_j = 1, an + b, linear | 47 | *Sorted So Far*, S5.2 | in the other part |
| Worst case: reverse sorted, t_j = j, the two sums, an² + bn + c, quadratic | 47–48 | S0.2 (summary); *Sorted So Far*, S5.3 | reverse order and n(n−1)/2 moves spoken; t_j, the sums and an² + bn + c are in the other part |
| Running time fixed for a given input (randomized algorithms later) | 48 | — | dropped (the other part's share): forward pointer |
| Worst case: upper bound/guarantee; occurs often (absent search); average often as bad (t_j ≈ j/2) | 48–49 | *Sorted So Far*, S5.4 | in the other part |
| Average case limits; equally likely inputs; randomized algorithms, expected time | 49 | *Sorted So Far*, S5.4 | in the other part |
| Order of growth: drop lower-order terms and the leading coefficient; Θ(n²), informally | 49 | S0.2 (summary); *Sorted So Far*, S6.1 | Θ(n²) spoken and glossed once as *grows like*; the leading-term argument is in the other part |
| More efficient = lower order of growth; small inputs may differ; Θ(n²) beats Θ(n³) eventually | 49–50 | *Sorted So Far*, S6.2 | in the other part |
| Exercise 2.2-1 (n³/1000 − 100n² − 100n + 3) | 50 | *Sorted So Far*, S6.2 | in the other part |
| Exercise 2.2-2 (selection sort: pseudocode, invariant, n − 1, best and worst Θ) | 50 | S5.1 | both |
| Exercise 2.2-3 (linear search: average and worst case) | 50 | S5.2 | both |
| Exercise 2.2-4 (a good best case for almost any algorithm) | 50 | *Sorted So Far*, S5.4 | in the other part |
| Incremental design | 50 | S1.1 | both |
| Divide and conquer: recursive; divide, conquer, combine | 51 | S1.1 | both |
| Merge sort: divide into n/2, sort recursively, merge; bottoms out at length 1 | 51 | S1.2 | both |
| MERGE(A, p, q, r) and its preconditions | 51 | S2.1 | both |
| Merging two face-up piles; basic step; one pile empties; constant time per step; Θ(n) | 51–52 | S1.3 | both |
| Sentinels (∞); stop after r − p + 1 steps | 52 | S2.1 | both |
| MERGE pseudocode, lines 1–17, and its line-by-line description | 52 | S2.1, S2.2 | both |
| Figure 2.3, MERGE(A, 9, 12, 16) | 53–54 | S2.2 | both |
| MERGE's loop invariant; initialization, maintenance, termination | 53–54 | S2.3 | both |
| MERGE runs in Θ(n) | 55 | S2.3 | both |
| MERGE-SORT(A, p, r); ⌈n/2⌉ and ⌊n/2⌋; initial call; footnote 8 | 55 | S3.1 | both (the initial call on screen only; footnote 8 answered by the 1-to-5 example) |
| Figure 2.4, bottom-up | 55–56 | S3.2 | both (A.2 item 1) |
| Recurrences | 55 | S4.1 | both |
| General divide-and-conquer recurrence aT(n/b) + D(n) + C(n) | 56 | S4.1 | both |
| Merge sort's recurrence (2.1), n a power of 2 | 56–57 | S4.1 | both |
| Master theorem gives Θ(n lg n); log grows slower than linear; merge sort beats insertion sort | 57 | S4.3, S4.4 | both (the master theorem is not named: forward pointer) |
| Recurrence (2.2) with c; footnote 9 | 57 | S4.2 | both (A.2 item 3) |
| Figure 2.5: recursion tree, level sums cn | 58–59 | S4.2 | both |
| lg n + 1 levels by induction; total cn lg n + cn; Θ(n lg n) | 58 | S4.3 | both |
| Exercise 2.3-1 (merge sort on ⟨3, 41, 52, 26, 38, 57, 9, 49⟩) | 58 | S3.3 | pause beat |
| Exercise 2.3-2 (MERGE without sentinels) | 58 | S1.3 | both (the card version, stopping when a pile runs out, is the sentinel-free MERGE) |
| Exercise 2.3-3 (T(n) = n lg n by induction) | 60 | S4.3 | both (by values, and the grafting picture as the induction) |
| Exercise 2.3-4 (recursive insertion sort's recurrence) | 60 | S4.4 | both |
| Exercise 2.3-5 (binary search, Θ(lg n)) | 60 | S5.2 | both |
| Exercise 2.3-6 (binary search inside insertion sort) | 60 | S5.3 | pause beat |
| Exercise 2.3-7 (two elements summing to x in Θ(n lg n)) | 60 | — | dropped: a design exercise whose answer reuses S5.2 |
| Problem 2-1 (insertion sort on small leaves; Θ(nk), Θ(n lg(n/k)), k = Θ(lg n), choose k in practice) | 60–61 | S6.1 | both |
| Problem 2-2 (bubblesort: permutation condition; inner and outer invariants; Θ(n²) vs insertion sort) | 61–62 | S5.1 | both (the two invariants shown as the one outer invariant; the inner one is "the smallest of A[i..n] rises to A[i]") |
| Problem 2-3 (Horner's rule: Θ(n); naive Θ(n²); invariant; correctness) | 62 | — | dropped for length: a third invariant proof in the same three-part pattern, on a problem that isn't sorting (Appendix D) |
| Problem 2-4 a (five inversions of ⟨2, 3, 8, 6, 1⟩) | 62 | *Sorted So Far*, S5.5 | in the other part |
| Problem 2-4 b (most inversions: reverse order, n(n−1)/2) | 63 | S0.2 (summary); *Sorted So Far*, S5.5 | both: in reverse order every pair is an inversion, n(n−1)/2 |
| Problem 2-4 c (insertion sort's time and inversions) | 63 | S0.2 (summary); *Sorted So Far*, S5.5 | "each move fixes exactly one" spoken; Θ(n + inversions) is in the other part |
| Problem 2-4 d (counting inversions in Θ(n lg n) by modifying merge sort) | 63 | S6.2 | both |
| Chapter notes: 1938 collator merging punched cards | 63 | S1.3 | both (no names) |
| Chapter notes: other people, works, the word "algorithm", Shell's sort, proving programs correct | 63 | — | dropped: citations and names (A.2 item 5) |
---

## Appendix F: Device ledger

One line per slide: its main device, and its showpiece if any. The recurring elements (chrome, countdown ring, cards, array strip, listings, tally pad) are not counted as devices; callbacks are marked. Checked against the companion video's ledger (`products/the-slower-computer-wins/OUTLINE.md`, Appendix F) and against the other part's (`../part1/OUTLINE.md`, Appendix F): no device or showpiece is shared.

| Slide | Main device | Showpiece |
|---|---|---|
| S0-1 | a lilac fence post that steps right one cell per pass, the sorted part behind it (first use) | — |
| S0-2 | a square of felt that quadruples when its edge doubles (first use) | — |
| S1-1 | a frame that splits into smaller copies of itself, then joins back | — |
| S1-2 | a lilac cut card that splits the deck | — |
| S1-3 | two face-up piles feeding one face-down pile | — |
| S2-1 | an infinity card at the floor of each pile | — |
| S2-2 | one arc per merge step, eight arcs for eight cards (first use of Figure 2.3's merge) | `ArcBetweenPoints` flows |
| S2-3 | a shelf that fills, and two spotlights on the smallest cards not yet placed | — |
| S3-1 | the strip folding at q like paper at a crease | — |
| S3-2 | runs rising and welding into longer runs, level by level; the last weld is S2-2's merge (callback) | — |
| S3-3 | a split-flap board revealing each level; countdown ring (recurring) | — |
| S4-1 | a fill-in form for divide and conquer, its blanks filled by merge sort's tiles | — |
| S4-2 | T(n) growing into its recursion tree, level sums at the right | `Graph` with `layout="tree"` |
| S4-3 | two copies of a tree grafted under a new root (the induction for lg n + 1 levels); the band rectangle (first use) | — |
| S4-4 | the chain against the bush (first use of the bush) | — |
| S5-1 | the array stood on end as a water column; the smallest key bubbles to the surface | — |
| S5-2 | a sorted strip torn in half at each check; the probe's trail climbing in a halving zig-zag | `TracedPath` |
| S5-3 | a fast finger and a slow shelf; countdown ring (recurring) | — |
| S6-1 | the recursion tree's bottom sawn off into insertion-sorted bundles | — |
| S6-2 | checker jumps: R's cards jump L's waiting cards, each jumped card ticked (Figure 2.3's merge, callback) | — |
| S7-1 | the square beside the strip: the felt square against the band rectangle as n doubles (callbacks to S0-1, S0-2, S4-3 and S4-4) | — |
