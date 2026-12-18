# Sorted So Far *(working title)*
### How to write an algorithm down, prove it correct, count its steps, and see what matters as the input grows

*An outline for part 1 of two standalone explainer videos of Cormen, Leiserson, Rivest & Stein, Introduction to Algorithms, 3rd ed. (MIT Press, 2009; `material/Intro-to-Algs.pdf`), Chapter 2, "Getting Started": §2.1 Insertion sort (with the pseudocode conventions) and §2.2 Analyzing algorithms, with Exercises 2.2-1 and 2.2-4, Problem 2-4 a–c and the chapter's opening paragraph. Book pp. 16–29 and 41–42, PDF pp. 37–50 and 62–63 (PDF page = book page + 21). It was cut on 2026-12-17 from the one-video outline `products/sorted-so-far/OUTLINE.md` (sections S0–S6, kept as written except where the cut forces a change; Appendix D lists each change). The other part, *Cut the Deck* (`products/sorted-so-far/part2/OUTLINE.md`), covers §2.3. Build from this outline. Bracketed tags such as [§2.1] name the source and are for the builder only. Every number on screen or in the voice is recomputed by `check/check.py` (148 checks, all passing; Appendix A).*

A rendered video (Manim Community Edition 0.22.1, 1920×1080, 30 fps) of 20 scenes, with a new ElevenLabs voiceover: Clyde, `eleven_multilingual_v2` for drafts and `eleven_v4` for the final.
- **It is standalone.** It assumes no other video and never mentions one, not even the part on merge sort. The screen and the voice never say "the book", "the chapter", "section", "figure", "exercise", "problem 2-4", "appendix", a chapter number, "part one", "last time", "next video" or "the authors". The source's forward pointers ("Chapter 3", "Chapter 4", "Appendix A", "Chapter 5") are dropped, and so is its promise of a faster sort: the third opening question asks how you would *know* another method is faster, and the video answers it with order of growth. Θ is used informally, as the source does here, and is glossed once as *grows like*; it is never defined with constants.
- **No people are named or drawn**, and no citations from the chapter notes.
- **Every number is exact** and recomputed by `check/check.py` (Appendix A). Numbers rounded for display carry ≈ or "about". Pictures that are not in the source (the real-language code card, the database, the five-vertex graph, the 720-order histogram) carry a small *for example* or *illustration* label.
- **It corrects or sharpens three things in the source** (Appendix A.2): the word-size claim (c lg n bits with c = 1 cannot hold n), the average-case t_j ("about j/2"; exactly (j+1)/2), and the loose comparison of pseudocode loops with Python's.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after the audio, then a 0.3 s hold; no end holds).
- **One pause beat,** S5.5, a `<gap 4>` in the voiceover with the 4-second countdown ring top-right, a tick each second and a chime when it empties. During the gap only the ring moves, and nothing else sits in the top-right corner while it is up. (The one-video outline's other two pause beats are about merge sort and binary search, so they fall in the other part.)
- **One animation per slide.** Each scene is one slide, and its animation is written directly under it (*Animation, slide S4-1 · …*). Steps are keyed to the voiceover's cues (*s2*) and to quoted words (*on "sentinel"*), **in the order the narration speaks them**; the recording's word timestamps fix the times. The rules for those animations:
  - Each one shows the idea the narration is on at that moment. None is decoration.
  - At most one moving idea at a time, and it moves only while the narration is on it. Nothing moves while nothing is said.
  - At least ~0.6 s between two keyed steps, and no multi-step move planned in under a second. Where the voice names several things quickly (the five spoken pairs in S5.5, the four keys in S1.3 s4), each step lands on its own word and lasts ≤ 0.5 s.
  - Every procedure shown runs for real: each array state, tally and count on screen is the one `check.py` computes (Appendix A).
  - **Plain diagram motion is the main language.** Where a slide uses a metaphor, it comes from **a card table**: a felt table, face-down piles, a fan of cards in the hand. Never a casino: no chips, no dealer, no shoe.
  - **No device is used twice** in this video, except the six recurring elements below and the callbacks named as callbacks: the three spots on the felt (S0.2, recalled in S7.1), the dot triangle (S5.3, recalled in S7.1) and the share bar (S6.1, recalled in S7.1).
  - **Nothing repeats an earlier video's signature device**, nor any device in the companion video's ledger (Appendix F of `products/the-slower-computer-wins/OUTLINE.md`): no race clock, no cabinets, no pigeonhole rack, no rolling-digit meter, no state ledger, no balance beam, no stacked chip columns, no tape measures, no `ZoomedScene`, no `DiGraph.change_layout`, no `ConvexHull`, no `ValueTracker` crossover, no log axis. Nor any device of the merge-sort part, *Cut the Deck* (its Appendix F): no fence post, no felt square, no cut card, no merge arcs, no recursion tree. And from the calculus outlines: no conveyor, no glow on outliers, no line-to-curve morph, no staircase outline, no stamp, no protractor, no card gallery as the outro, no camera tipping edge-on, no grid crushed onto a line, no terms gliding through `TransformMatchingTex`. Formulas change by `ReplacementTransform` of the changed part only. Verdicts are small ✓ and ✗ marks beside a number or a shape, never a slide's main idea.
  - **Kept clear for the asymptotic-notation video:** no shaded band between two bounding curves, and no threshold marker on a plotted axis. S6.2 shows growth by the sizes of numbers and terms, not by curves on axes.
- **Showpiece moves:** exactly three, each used once, for one meaning, on the slide where it means most. They are the one-video outline's three showpieces that fall in this half; the other two (the merge arcs and the tree `Graph`) belong to the other part. None is a Chapter 1 showpiece:
  - **A hand-built pseudocode listing with a moving line highlight** (S1-3): a lilac bar walks INSERTION-SORT line by line as it runs on ⟨5, 2, 4, 6, 1, 3⟩, with j, i and key in a register panel and the array changing beside it. *The program counter, made visible.*
  - **A `Brace` whose span and label rewrite themselves** (S2-1): the brace under A[1 .. j−1] stretches as j goes 2, 3, 4, 5, 6, and its label rewrites, `A[1..1]` → `A[1..5]`, while a ghost row above shows the keys that started there. *The loop invariant's region, growing and staying true.*
  - **A `MobjectTable`** (S5-1): the cost × times table, with the listing's own lines as its first column; each row's product slides out into T(n). *Running time as bookkeeping.*

  Everything else is plain Manim motion: `Create`, `Write`, `FadeIn`/`FadeOut`, `.animate`, `GrowArrow`, `GrowFromEdge`, `Rotate`, `MoveAlongPath` on straight paths, `ReplacementTransform`, `TransformFromCopy`, `LaggedStart`, `Indicate`, `Circumscribe`, `Wiggle`. Rules for the rest of the video:
  - No other slide moves a highlight through a listing. Elsewhere the listing is static; lines are pointed at by lilac margin bars or underlines.
  - No other slide uses `Brace` or `BraceLabel`. Other spans use straight slate brackets (three `Line`s).
  - No other slide uses a `Table` mobject.
  - No slide uses `ArcBetweenPoints`, `CurvedArrow` or any arc path, a `Graph` mobject or `TracedPath` (the other part's showpieces). Every card move is a straight slide.
  - No slide moves the camera, and there is no `ThreeDScene` in this video.
- **Labels:** anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A lists them.
- **Maths on screen:** `MathTex`, with real subscripts (`c_1`, `t_j`, `a_i`), `A[1\,..\,j-1]` for subarrays, `\lg n` with a one-time caption *lg = log base 2* (S4.1), `\Theta(n^2)`, `\Theta(n^3)`, `\sum_{j=2}^{n} t_j`. Fractions are `\tfrac{n}{2}` or n/2, never ½. Use ⇒ (`\Rightarrow`) where an arrow is needed, never ⟹.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | About **12 min**: 20 scenes in 8 sections (cold open, 6 sections, outro), one 4 s pause. 9,527 characters of voiceover at 13.5 per second is 11:46, plus 4 s of pause and ~0.6 s per scene (12 s), **≈ 12:02**. |
| **Assumed audience** | Someone who can program a little and knows what sorting is. It needs no proofs beyond "a base case and a step", and no logarithms beyond "how many bits it takes to write n". |
| **Thesis** | An algorithm can be written down precisely, proved correct with a loop invariant (true at the start, kept by each pass, useful at the end), and measured by counting how many times each line runs. Counting insertion sort's lines gives a linear best case and a quadratic worst case; keeping only the growth rate gives Θ(n²), and on large enough inputs a lower growth rate always wins. |
| **One-line answer** | Insertion sort keeps its left part "sorted so far", which proves it correct; counting its lines gives Θ(n²) in the worst case, and the growth rate is what you compare. |

**Terminology (each gets a plain-English caption the first time it is said):**
- **Insertion sort**, **key**, **array**, **subarray** `A[1..j]`, **in place**, **pseudocode**.
- **Loop invariant**, **initialization**, **maintenance**, **termination**, **induction** (base case, inductive step).
- **Block structure**, **loop counter**, **comment**, **object**, **attribute**, **pointer**, **NIL**, **pass by value**, **short-circuit**.
- **Random-access machine (RAM)**, **instruction**, **word**, **lg n** (log base 2), **input size**, **running time**, **primitive step**, **cost** `c_i`, **t_j**.
- **Best case**, **worst case**, **average case**, **linear**, **quadratic**, **inversion**, **order of growth**, **leading term**, **Θ** (informally: *grows like*).

### Notation on screen
- **The array** as Figure 2.2 draws it: cells with their index above, in dim mono; `A[i]`, `A[1\,..\,j-1]`.
- **The listing** as the source prints it: small-caps procedure name (INSERTION-SORT(A)), bold keywords (**for**, **to**, **while**, **and**, **downto**), italic variables, `=` for assignment, `//` for comments, dim line numbers.
- **Running times:** `T(n)`, `c_1 n + c_2(n-1) + \dots`, `\sum_{j=2}^{n} t_j`, `an + b`, `an^2 + bn + c`, `\Theta(n^2)`, `\Theta(n^3)`.
- **Never more than ~3 lines of formal definition** on screen at once. Lists build one item at a time.
- **Big numbers** in JetBrains Mono with comma grouping (`1{,}503{,}496`), powers of ten in `MathTex` (`10^{11}`).

### Visual language
- **Ground and type,** as in the companion kit: near-black ground `#16181d`, warm ink `#ebe7e0`, dim ink `#8b919c`, hairline `#343a46`, grid lines `#262b34` (also the felt of the card table). Prose in **Figtree**; numbers, indices, tallies and registers in **JetBrains Mono**; maths and pseudocode in **`MathTex`** (TinyTeX). Noto Sans covers any symbol Figtree lacks (⟨ ⟩, ≤, ∞, ⇒ in captions).
- **Colour code:**
  - **blue `#6aa9ff`:** inputs: unsorted keys, the pile on the table, the array before it is sorted;
  - **amber `#ffbf5e`:** outputs: the sorted part ("sorted so far"), final answers; and the countdown ring;
  - **lilac `#b39dff`:** algorithms and procedures: the listing, the moving line highlight, margin bars, the `j` marker;
  - **teal `#5fd3e0`:** measurement: costs `c_i`, `t_j`, tallies, comparisons, counts, the register panel;
  - **red `#ff6b6b`:** failure: a loop test that fails, a rejected instruction, negative totals;
  - **green `#5fd99a`:** checked: an invariant that holds, a correct result;
  - **paper `#c9ced6`** for plain numbers and **slate `#9aa3b5`** for frames, cells, face-down card backs and unlit things;
  - **the key cell** is ink-filled (`#ebe7e0`) with ground-coloured text, as Figure 2.2's black cell is.
- **Motion:** one new idea per beat; formulas change in place, never cut; every definition is followed at once by a worked instance with real numbers or a real picture.

### Recurring elements (not counted as devices)
1. **The chrome:** a section pill top-left and a segmented progress bar along the bottom, one segment per scene grouped by section, the current one lit (the companion kit's `chrome`).
2. **The countdown ring:** amber, 4 s, top-right, a tick per second and a chime when it empties. S5.5 only.
3. **The cards:** playing cards as Figure 2.1 draws them: a paper face with a large mono number and a small club pip, a slate rounded edge; a face-down card is slate with a fine diagonal hatch. A card turns face up by a quick horizontal squash and stretch (`stretch(0)` then back, 0.3 s), never by `Rotate`. They appear in S0.1 (the fan and the pile), S0.2 (the question cards), S4.2 (six cards in a row) and S7.1 (the fan and the question cards).
4. **The array strip:** Figure 2.2's row of square cells, index numbers above in dim mono, values in blue mono; the sorted part tints amber; the key cell is ink-filled; a lilac `j` marker under the current position. Debuts in S1.1; used in S1.3, S2.1–S2.4, S5.2, S5.3.
5. **The listing:** INSERTION-SORT (8 lines), on a slate card, typeset as in the source (Notation above). Static everywhere except S1.3's showpiece. Debuts in S1.2; also in S3.1, S4.2 and (as the table's first column) S5.1.
6. **The tally pad:** a small slate pad bottom-right with two rows, *tests* and *moves*, filled with teal tally marks in bundles of five (four strokes and a slash). Marks are drawn, never rolled like digits. S5.2, S5.3, S5.5.

### Running examples (all from the source unless labelled; every figure in Appendix A)
- **Figure 2.1's hand:** 2♣, 4♣, 5♣, 10♣ in the hand, 7♣ inserted between 5 and 10. Dealt as 5, 2, 10, 4, then 7 (the order is an illustration; the hand is the source's).
- **Figure 2.2's array:** `⟨5, 2, 4, 6, 1, 3⟩ → ⟨1, 2, 3, 4, 5, 6⟩`. States at the start of each pass: j = 2 `5 2 4 6 1 3`; j = 3 `2 5 4 6 1 3`; j = 4 `2 4 5 6 1 3`; j = 5 `2 4 5 6 1 3`; j = 6 `1 2 4 5 6 3`. While-tests t_j = 2, 2, 1, 5, 4 (sum 14); moves 1, 1, 0, 4, 3 (sum 9 = its inversions).
- **Best and worst for n = 6:** sorted `⟨1..6⟩`: 5 tests, 0 moves; reversed `⟨6..1⟩`: 20 tests, 15 moves. With every line costing 1: best 5n − 4 = **26**, worst (3/2)n² + (7/2)n − 4 = **71**.
- **All 720 orders of six keys:** moves per order are 0 … 15 with counts 1, 5, 14, 29, 49, 71, 90, 101, 101, 90, 71, 49, 29, 14, 5, 1; average **7.5**.
- **The pause (inversions):** `⟨2, 3, 8, 6, 1⟩` has five: (2,1), (3,1), (8,6), (8,1), (6,1); insertion sort makes 5 moves on it. Six keys at most 15.
- **The leading term (every cost 1):** n = 10: 150 of 181 (≈ 83 %); n = 100: 15,000 of 15,346 (≈ 98 %); n = 1000: 1,500,000 of 1,503,496 (> 99.7 %).
- **Order of growth (illustration):** 1000n² vs n³: n = 10: 100,000 vs 1,000; n = 10,000: 10¹¹ vs 10¹². The source's n³/1000 − 100n² − 100n + 3: at n = 1000 it is −99,099,997; at n = 10⁶ the cube term (10¹⁵) is ≈ 9.99999 times the other terms' total.
- **Machine model:** n = 1,000,000: lg n ≈ 19.93, about 20 bits. Input size of 1234 × 5678: 11 + 13 = 24 bits (illustration).

### Pause beat (4 s countdown ring)
1. **S5.5, Find the inversions.** List the five inversions of ⟨2, 3, 8, 6, 1⟩. *(Two and one, three and one, eight and six, eight and one, six and one. Insertion sort's moves equal the inversions; reverse order has the most, n(n−1)/2.)* [Problem 2-4 a–c]

### YouTube chapters (from the sections)
0:00 Cold open · Insertion sort · Why it works · Conventions · The machine we count on · Counting the steps · Order of growth · Outro. (`meta.py` fills in the times from the render.)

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
- Does it always work? How long does it take as the input grows? How would you know whether another method is faster?
- Proving, counting and comparing: the work of analysing algorithms.

*Voiceover (F02):*
> That method has a name: insertion sort. {s1} But does it work every time, for every hand? {s2} How long does it take, as the hand gets bigger? {s3} And if someone offers another way, how would you know it's faster? {s4} Those three questions are what analysing algorithms is about: proving, counting and comparing.

*Animation, slide S0-2 · Three spots on the felt*
- On "insertion sort." the fan from S0.1 shrinks to the felt's top-left corner, and a lilac label *insertion sort* sets under it.
- **The device: three marked spots on the felt, each waiting for its card** (recalled in S7.1). Three dashed slate card outlines set in a row across the felt as the first question begins.
- s1: on "every time," a card drops face up onto the first spot: *correct?*; on "every hand?" three small ghost fans of different sizes flicker round it.
- s2: on "How long" a card drops onto the second spot: *how long?*, with a small teal tally glyph; on "bigger?" a ghost fan beside it grows from 5 cards to 10.
- s3: on "another way," a dim slate `?` sets over the third spot; on "faster?" a card drops onto it: *faster?*, with a small teal glyph of two bars of different heights.
- s4: on "proving," a dim caption sets under spot 1, *loop invariant*; on "counting" one under spot 2, *count the steps*; on "comparing." one under spot 3, *order of growth*.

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
- s3: on "log n bits:" a register of slate bit cells sets below the rack, captioned `c \lg n` *bits*, with the one-time caption *lg = log base 2*; for n = 1,000,000 it shows 20 cells (`\lg 10^6 \approx 19.93`, *c = 1*). On "index the input," a teal pointer from the register reaches the last cell of a long dim memory row. On "no more." the register tries to stretch to hundreds of cells, and snaps back with a red edge.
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
- **The device: two triangles of dots make a rectangle** (recalled in S7.1). s2: on "n plus one, over two, minus one." `\sum_{j=2}^{n} j = \tfrac{n(n+1)}{2} - 1` writes at the right, with `= 20` for n = 6 beside the 20 marks. On "j minus one" the slate dots dim, leaving the 15 teal ones; on "n minus one, over two." a copy of the teal triangle turns 180° (`Rotate`) and slots against it, filling a 5 × 6 rectangle of 30 dots; `\sum_{j=2}^{n} (j-1) = \tfrac{n(n-1)}{2}` writes, `= 15`, and the copy fades.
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
- **The device: a share bar that one term takes over** (recalled in S7.1). s3: a full-width horizontal bar sets, split into an amber part (`\tfrac32 n^2`) and a slate part (the rest), with a teal readout of n at its left. On "ten keys," n = 10: the amber part takes 83 % of the bar, readout `150` *of* `181`; on "a hundred," n = 100: 98 %, `15{,}000` *of* `15{,}346`; on "a thousand," n = 1000: 99.8 %, `1{,}500{,}000` *of* `1{,}503{,}496`, and the slate part is a hairline. Each change is a 0.5 s `.animate` of the split point.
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

## S7. Outro (~0.6 min)

**S7.1: Sorted so far**
- Insertion sort builds its answer one key at a time; the invariant "sorted so far" proves it correct.
- Counting its lines gives an + b in the best case and an² + bn + c in the worst; keeping only the growth rate, Θ(n²).
- A lower order of growth wins on large enough inputs. Prove it correct, count its steps, compare how they grow.

*Voiceover (F20):*
> So: insertion sort builds its answer one card at a time, and a loop invariant, sorted so far, proves it right. {s1} Counting its steps line by line gives a linear best case and a quadratic worst case. {s2} Keep only how the count grows, and the worst case is theta of n squared. Any method that grows more slowly will beat it, once the input is large enough. {s3} Prove it correct. Count its steps. Compare how they grow. That's the method for every algorithm, and it starts with a hand of cards.

*Animation, slide S7-1 · The three spots, answered*
- On "one card at a time," the card fan (recurring element 3) sets at the top-left and three cards drop into it in turn; on "sorted so far," its numbers light amber left to right.
- s1: on "linear best case" a small `an + b` sets at the top-centre; on "quadratic worst case." the dot triangle (callback to S5.3) sets small beside it, with `an^2 + bn + c` under it.
- s2: on "how the count grows," the share bar (callback to S6.1) sets small at the top-right, its amber part at the n = 1000 split; on "theta of n squared." `\Theta(n^2)` writes under it, boxed amber; on "grows more slowly" a dim caption under the box, *lower order wins on large inputs*.
- **The device: the three spots on the felt, answered** (callback to S0.2). s3: the three question cards from S0.2 set in a row across the felt. On "correct." the first card's *correct?* rewrites to *correct: loop invariant* with a green ✓; on "Count its steps." the second, *counted: an + b to an² + bn + c*, ✓; on "Compare how they grow." the third, *compared: Θ(n²); lower order wins*, ✓. On "hand of cards." the title *Sorted So Far* writes under the spots. Hold to the end of the audio.

---

## Appendix A: Facts and corrections

### A.1 Every figure, and where it comes from

All figures below are printed by `python3 check/check.py`, run from `products/sorted-so-far` (148 checks for both parts, all passing, run 2026-12-17). "Source" means the source states it; "computed" means the checker derives it; "illustration" means a made-up example, labelled on screen. The new outro (S7.1) and the reworded S0.2 add no number: S7.1's `an + b`, `an^2 + bn + c`, `\Theta(n^2)` and the share bar's n = 1000 split are the figures of S5.2, S5.3 and S6.1 below.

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
| The pause (Problem 2-4 a, PDF p. 62) | ⟨2, 3, 8, 6, 1⟩: (2,1), (3,1), (8,6), (8,1), (6,1); insertion sort makes 5 moves; crossings at 5 distinct points | source question; computed |
| Most inversions | n(n−1)/2, reverse order; 15 for n = 6 | computed |
| Leading term share | n = 10: 150/181 ≈ 82.9 %; 100: 15,000/15,346 ≈ 97.7 %; 1000: 1,500,000/1,503,496 ≈ 99.77 % | computed |
| 1000n² vs n³ | n = 10: 100,000 vs 1,000; n = 10,000: 10¹¹ vs 10¹² | illustration; computed |
| Exercise 2.2-1 (PDF p. 50) | n³/1000 − 100n² − 100n + 3 = Θ(n³); n = 1000: −99,099,997; n = 10⁶: cube term / rest ≈ 9.99999; positive from n = 100,001 on | source; computed |
| This outline's runtime | 9,527 VO characters, 1 pause, 20 scenes → ≈ 12:02; every section's ~min | computed from this file |

### A.2 Corrections and sharpened claims

1. **Word size** [PDF p. 44]: "integers are represented by c lg n bits for some constant c ≥ 1. We require c ≥ 1 so that each word can hold the value of n." With c = 1 and n a power of two, lg n bits hold at most n − 1 (3 bits hold 7, not 8); holding n needs ⌊lg n⌋ + 1 bits. *Decision:* the voice says "about log n bits, times a constant: enough to index the input", which is true for any c slightly above 1, and makes no claim about c = 1. `check.py` confirms the off-by-one.
2. **Average case** [PDF p. 49]: "t_j is about j/2". For distinct keys in random order, the while test runs once per larger key to the left plus once more, so E[t_j] = (j + 1)/2, and the expected moves total n(n−1)/4. *Decision:* the voice says "about j over two", and the screen shows the exact average for six keys (7.5 moves = half of 15), which `check.py` computes over all 720 orders.
3. **"Interpretations similar to those in C, C++, Java, Python, and Pascal"** [PDF p. 41]: the source's own footnote says Python's for loops differ and it has no repeat-until. *Decision:* the video compares the conventions with no named language; S3.1 shows each convention on the listing itself.
4. **Forward pointers removed:** Chapter 3 (Θ defined), Chapter 4 (solving recurrences), Chapter 5 (randomized algorithms), Appendix A (summations), and "later chapters". None is said or shown. Θ is glossed once as *grows like*. The chapter's opening promise of a second sort, merge sort (PDF p. 37), is also not made: this video stops at order of growth (Appendix D).
5. **Chapter notes** [PDF p. 63]: nothing from them is used in this part (no people, no citations). The one note the series keeps, the 1938 card collator, belongs to the merge-sort part.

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
| j/2 | "j over two" |
| lg n | "log n" (with the one-time caption *lg = log base 2* in S4.1) |
| an + b; an² + bn + c | "a times n, plus b"; "a n squared, plus b n, plus c" |
| n(n+1)/2 − 1; n(n−1)/2 | "n times n plus one, over two, minus one"; "n times n minus one, over two" |
| Θ(n²), Θ(n³) | "theta of n squared", "theta of n cubed" |
| 10¹¹ | "ten to the eleven" |
| 7.5, 99.7 | "seven and a half", "ninety-nine point seven" |

- All numbers in the voiceover are written as words, so the TTS doesn't guess. The `{sN}` marks and `<gap 4>` are stripped from the spoken text by the TTS tool and kept as cue times.
- No audio tags. If a draft reads a line flat, add at most one tag to that scene, and reset with a neutral tag after it (tag bleed).
- Check by ear on the drafts: "t sub j", "c sub i", "a sub i", "downto" (should be "down-to", one word), "nil", "theta".

---

## Appendix C: Build plan for Manim CE

A Manim project in `products/sorted-so-far/part1/manim/`, with new narration, laid out like the companion video's:

```
manim/
  kit.py             copied from products/the-slower-computer-wins/manim/kit.py and changed (below)
  narration/F01.txt … F20.txt   the voiceover above, with {sN} cues and <gap 4>
  audio/F01.mp3 + F01.js …      written by tools/tts.mjs
  timing.json        built from audio/FNN.js by tools/timing.mjs (estimate.py before voicing)
  sfx/               tick, chime, copied from the-slower-computer-wins/manim/sfx
  fonts/             Figtree, JetBrains Mono, Noto Sans, copied likewise
  scenes/f01.py … f20.py        one Scene class per slide: F01 … F20
  tools/render.sh, estimate.py, timing.mjs, words.py, stills.py, concat.py, meta.py, tts.mjs
  out/sorted-so-far.mp4, chapters.txt, .srt, thumbnail.png
```

1. **Environment:** `tools/manim/.venv` at the repo root (Manim CE 0.22.1); TinyTeX on PATH for `MathTex` (`export PATH="$PATH:$HOME/Library/TinyTeX/bin/universal-darwin"`). Run `stills.py`, `concat.py` and `meta.py` with `tools/manim/.venv/bin/python`.
2. **Copy unchanged:** `tools/render.sh`, `tools/words.py`, `tools/estimate.py`, `tools/tts.mjs`, `fonts/`, the two sfx.
3. **Copy and change:**
   - `tools/timing.mjs`: loop to 20.
   - `tools/stills.py`, `tools/concat.py`, `tools/meta.py`: `SLUG = "sorted-so-far"`, `FIDS` F01 … F20, and the 8 `SECTIONS`: `("Cold open", 2), ("Insertion sort", 3), ("Why it works", 4), ("Conventions", 1), ("The machine we count on", 2), ("Counting the steps", 5), ("Order of growth", 2), ("Outro", 1)`; `meta.py`'s scene-count assert becomes 20.
   - `kit.py`: keep the palette, fonts, `T`/`N`/`X`/`note`/`mixed`, `check`/`cross`/`card`/`boxed`/`bg_rect`/`caption`, `dot`, `chrome`, the `Kit` mixin (`at`, `room`, `fit`, `sfx`, `ring`, `countdown`, `finish`) and `Base`. Replace `SECTIONS` and its assert (20). Drop `Cabinet`, `cabinets`, `InstanceStrip`, `Meter`, `RaceClock`, `BaseZoom`. Add:
     - `PlayingCard(value, face_up=True)` with `flip()` (a 0.3 s squash-and-stretch) and `Pile(values, face_up)` and `Fan(values)` (recurring element 3; `Fan.open_gap(i)` returns the slide animations);
     - `ArrayStrip(values, start=1, cell=0.72)` (recurring element 4): `cell(i)`, `value(i)`, `index(i)`, `set_key(i)` (ink fill), `tint_sorted(a, b)`, `slide(i, j)`, `j_marker`, `ghost_row(values)`, `bracket(a, b)` (three-`Line` bracket, not `Brace`);
     - `Listing(name, lines)` (recurring element 5): one `MathTex`/`Tex` row per line with bold keywords and italic variables, dim line numbers, `line(k)`, `lines(a, b)`, `margin_bar(a, b, label)`, `underline(k)`, and `price_tags(costs)` for S4.2;
     - `Tally(rows)` (recurring element 6): `add(row, k)` draws k strokes in bundles of five, never digits;
     - `Felt()`: the table rectangle.

     The merge-sort part needs the same cards, strip, listing, tally and felt; write them once here and copy the kit there.
4. **Narration and timing:** as the companion video: draft with `eleven_multilingual_v2`, voice the final with `eleven_v4` (`--final`), `node tools/timing.mjs`, then re-render. Every step uses `self.at("w:word")` or a cue. The quoted words in this outline are the keys; where a word repeats in a scene (S1.3's "five", "two"; S2.1's "two"), key on the nth occurrence (`word_time(..., nth=…)`) or `after=` the previous key.
   - **Watch spots** (from the companion video's notes): S1.3 s1 has eight keyed moves in about seven seconds of speech (each 0.35 s, ≥ 0.6 s apart if the words allow; if not, merge "i drops to zero" into the move on "moves right"); S1.3 s4 pulses the while band on four quick words ("six," "five," "four" and "two"); S2.1 s5 rewrites the brace on five spoken values of j; S5.5 s3 lands one crossing on each of five spoken pairs. If the voiced words fall closer than 0.6 s, keep the order and shorten the move, never reorder.
   - `self.countdown()` plays the ring over `gaps[0]` in F17.
5. **Showpieces, to test before building their scenes** (tiny `-ql` renders in the scratchpad, then a 1920×1080 still each):
   - **S1-3 (F05) the line highlight:** one `SurroundingRectangle`-style bar per listing row, moved with `.animate.move_to(row).stretch_to_fit_height(row.height + pad)`; the while band is the union of rows 5–7. The array moves must replay `check.py`'s trace of Figure 2.2 exactly; assert it in the scene.
   - **S2-1 (F06) the rewriting `Brace`:** `Brace(VGroup(*cells[:k]), DOWN)`; animate with `Transform(brace, Brace(new_span, DOWN))` and `Transform(label, new_label)` together, 0.5 s. Check the brace tip stays centred under the span through the morph (if it wobbles, use `brace.animate.become(...)`).
   - **S5-1 (F13) `MobjectTable`:** build with placeholder `VMobject()`s in the empty cells (fixed column widths, so filling a cell doesn't re-flow the table), then `ReplacementTransform` each placeholder into its `MathTex`. The first column's entries are copies of the listing's rows.
6. **Order:** stills first, at every cue and every quoted word in this outline (low quality for layout; full size for the showpieces). Review them against this outline and the rules in §0: one moving idea; nothing moving in silence; only the ring moving in the gap; the top-right clear under the ring; the tally pad clear of the chrome; real subscripts; n/2, never ½; ⇒, never ⟹; no `Brace` or `Table` outside its showpiece slide; no arc path, `Graph` or `TracedPath` anywhere. Then render all 20 (`tools/render.sh full F01 … F20`), then `concat.py`, then `meta.py`.
7. **Not part of this plan:** publishing, uploading and committing.

---

## Appendix D: Decisions

- **The split.** The one-video outline (`../OUTLINE.md`, ≈ 23:03, 38 scenes) was split on 2026-12-17 into two standalone videos, at the cut its own Appendix D proposed: after S6.
  - **Part 1, *Sorted So Far*** (`part1/`, this outline): insertion sort, pseudocode, the loop invariant, the conventions, the RAM model, counting the steps and order of growth: 20 slides in 8 sections, ≈ 12:02.
  - **Part 2, *Cut the Deck*** (`part2/`): divide and conquer, merge sort, MERGE and its invariant, the recurrence and recursion tree, other sorts and searches, and merge sort tuned: 21 slides in 8 sections, ≈ 12:51.
  - **Why this cut:** it falls on the source's own boundary (§2.2 ends and §2.3 begins on PDF p. 50); it gives two halves of nearly equal length; and each half has one algorithm, one correctness proof and one analysis. Cutting after S5 would send order of growth (S6), which this half's analysis needs to finish, to the merge-sort half; cutting after S7 would split divide and conquer from the merge that makes it work. Neither is better.
- **Titles.**
  - **Part 1: *Sorted So Far*** (kept from the one-video outline). It is the loop invariant in three words, and the invariant is this half's central idea: the part of the array left of j is sorted so far. It is the hand of cards in plain words, and the outro lands on it.
  - **Part 2: *Cut the Deck*.** Cutting the deck is the card table's word for *divide*, the one move that turns a square of work into a strip: n² into n lg n. Its S1.2 starts merge sort with a lilac cut card, its cold open ends on "it starts by cutting the deck in two", and its outro ends on the title.
  - Alternatives considered: for part 1, *One Card at a Time*, *Count Every Line*; for part 2, *Split, Sort, Merge*, *Wide and Short*, *The Merge Does the Work*.
- **Changes forced by the cut** (everything else in S0–S6 is as the one-video outline wrote it):
  1. **S0.2, the third question.** "And is there a faster way?" and "Along the way, we'll build a second sort, merge sort, that wins on large inputs" promised the other half. The question becomes "And if someone offers another way, how would you know it's faster?", which S6 answers (a lower order of growth wins on large inputs). The fourth beat becomes "…what analysing algorithms is about: proving, counting and comparing." The animation changes with it: in s3 a `?` on "another way," and the third card's glyph is two bars of different heights, not a cut deck; in s4 the captions are *loop invariant*, *count the steps* and *order of growth*, keyed to "proving", "counting" and "comparing"; the *merge sort* line and the `n →` are gone. The slide's bullets changed to match.
  2. **S4.1, the lg caption.** The one-time caption *lg = log base 2* was in S10.3, which is now in the other part. S4.1 is this half's only `lg`, so the caption moves there.
  3. **Callback marks.** S0.2's spots and S5.3's dot triangle now say "recalled in S7.1" (was S13.1); S6.1's share bar is newly marked as recalled in S7.1.
  4. **S7, a new outro (F20).** It replaces S13.1, which recapped merge sort. It closes this half's own story: the three spots answered (*correct: loop invariant*, *counted: an + b to an² + bn + c*, *compared: Θ(n²); lower order wins*), with the dot triangle and the share bar as callbacks and no bush. Its voice keeps S13.1's first and last sentences.
  5. **§0 and the appendices** are cut to this half: one pause beat, three showpieces, the recurring elements and running examples this half uses, and this half's build plan, coverage and ledger. The pacing note in §0 names S1.3's four keys in place of the one-video outline's S9.2 runs. Appendix C's scene-count assert is 20 (the one-video outline's "becomes 40" should have read 38).
- **A.2 item 3 reworded.** The one-video outline's decision said the voice says "read as they do in most languages"; S3.1's voiceover never says it. The decision now says what the slide does: it names no language.
- **Pause beats: one, kept as written.** S5.5 (the inversions of ⟨2, 3, 8, 6, 1⟩) is the only pause in this half; the other two are in the merge-sort half. None was added: the brief keeps the slides as written. If a second pause is wanted, Exercise 2.1-1 (insertion sort on ⟨31, 41, 59, 26, 41, 58⟩) would make one inside S1.3's pattern.
- **Showpieces: the three in this half,** unchanged: running code (the line highlight), the invariant (the brace) and counting (the table). The merge arcs and the tree `Graph` stay with merge sort; this part uses no arc path, no `Graph` and no `TracedPath`, so the other part's three showpieces stay its own.
- **The card table** is the source's own metaphor (the hand of cards), so it is the video's metaphor world.
- **Exercises and problems in this half:** Problem 2-4 a is the pause; 2-4 b–c are folded into S5.5, 2.2-1 into S6.2 and 2.2-4 into S5.4. Exercises 2.1-3, 2.2-2 and 2.2-3 (linear search, selection sort) sit on these pages but are taught in the other part's "Other sorts, other searches", next to binary search and bubble sort. Dropped: 2.1-1 (it repeats Figure 2.2 on other numbers), 2.1-2 (a one-symbol change), 2.1-4 (binary addition: a new problem with no picture here).
- **Θ stays informal.** The source introduces Θ "informally in this chapter"; the video does the same, glosses it once as *grows like*, and draws no bounding curves or thresholds.
- **Open choices for the user:**
  - The titles.
  - Whether to keep S3 (conventions, one slide); it is the least connected part of this video.
  - Whether to add a second pause beat (Exercise 2.1-1), at about +0.5 min.

---

## Appendix E: Coverage

Every point in the chapter, where it is communicated, and how. "Spoken" means the voice says it; "on screen" means it is shown. Rows marked *Cut the Deck* are covered in the other part (`../part2/OUTLINE.md`, slide numbers as renumbered there); its Appendix E says how.

| Point | Page (PDF) | Slide(s) | How |
|---|---|---|---|
| Chapter introduction: framework; insertion sort; pseudocode; correctness; running time; divide and conquer; merge sort | 37 | S0.2; *Cut the Deck*, S0.2, S1.1–S1.2 | both (as three questions: correct, how long, how to tell a faster method); divide and conquer and merge sort are in the other part |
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
| Footnotes 2–4: else/elseif, one page per procedure, Python differences | 41 | — | dropped: typesetting details (A.2 item 3) |
| // comments; multiple assignment | 42 | S3.1 | both |
| Local variables; A[i]; A[1 .. j] | 42 | S3.1 | on screen only (A[i] and subarrays are used throughout) |
| Objects, attributes, A.length; pointers and aliasing; cascading x.f.g; NIL | 42 | S3.1 | objects, A.length, aliasing both; NIL on screen; cascading dropped (no use in the video) |
| Parameters by value; objects and arrays by pointer | 42–43 | S3.1 | both |
| return (multiple values); short-circuit and/or; error | 43 | S3.1 | short-circuit both; return and error on screen only |
| Exercise 2.1-1 (insertion sort on ⟨31, 41, 59, 26, 41, 58⟩) | 43 | — | dropped: repeats Figure 2.2's method (S1.3) |
| Exercise 2.1-2 (nonincreasing order) | 43 | — | dropped: a one-symbol change |
| Exercise 2.1-3 (linear search and its invariant) | 43 | *Cut the Deck*, S5.2 | in the other part |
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
| Exercise 2.2-2 (selection sort: pseudocode, invariant, n − 1, best and worst Θ) | 50 | *Cut the Deck*, S5.1 | in the other part |
| Exercise 2.2-3 (linear search: average and worst case) | 50 | *Cut the Deck*, S5.2 | in the other part |
| Exercise 2.2-4 (a good best case for almost any algorithm) | 50 | S5.4 | both |
| Incremental design | 50 | *Cut the Deck*, S1.1 | in the other part |
| Divide and conquer: recursive; divide, conquer, combine | 51 | *Cut the Deck*, S1.1 | in the other part |
| Merge sort: divide into n/2, sort recursively, merge; bottoms out at length 1 | 51 | *Cut the Deck*, S1.2 | in the other part |
| MERGE(A, p, q, r) and its preconditions | 51 | *Cut the Deck*, S2.1 | in the other part |
| Merging two face-up piles; basic step; one pile empties; constant time per step; Θ(n) | 51–52 | *Cut the Deck*, S1.3 | in the other part |
| Sentinels (∞); stop after r − p + 1 steps | 52 | *Cut the Deck*, S2.1 | in the other part |
| MERGE pseudocode, lines 1–17, and its line-by-line description | 52 | *Cut the Deck*, S2.1, S2.2 | in the other part |
| Figure 2.3, MERGE(A, 9, 12, 16) | 53–54 | *Cut the Deck*, S2.2 | in the other part |
| MERGE's loop invariant; initialization, maintenance, termination | 53–54 | *Cut the Deck*, S2.3 | in the other part |
| MERGE runs in Θ(n) | 55 | *Cut the Deck*, S2.3 | in the other part |
| MERGE-SORT(A, p, r); ⌈n/2⌉ and ⌊n/2⌋; initial call; footnote 8 | 55 | *Cut the Deck*, S3.1 | in the other part |
| Figure 2.4, bottom-up | 55–56 | *Cut the Deck*, S3.2 | in the other part |
| Recurrences | 55 | *Cut the Deck*, S4.1 | in the other part |
| General divide-and-conquer recurrence aT(n/b) + D(n) + C(n) | 56 | *Cut the Deck*, S4.1 | in the other part |
| Merge sort's recurrence (2.1), n a power of 2 | 56–57 | *Cut the Deck*, S4.1 | in the other part |
| Master theorem gives Θ(n lg n); log grows slower than linear; merge sort beats insertion sort | 57 | *Cut the Deck*, S4.3, S4.4 | in the other part |
| Recurrence (2.2) with c; footnote 9 | 57 | *Cut the Deck*, S4.2 | in the other part |
| Figure 2.5: recursion tree, level sums cn | 58–59 | *Cut the Deck*, S4.2 | in the other part |
| lg n + 1 levels by induction; total cn lg n + cn; Θ(n lg n) | 58 | *Cut the Deck*, S4.3 | in the other part |
| Exercise 2.3-1 (merge sort on ⟨3, 41, 52, 26, 38, 57, 9, 49⟩) | 58 | *Cut the Deck*, S3.3 | in the other part |
| Exercise 2.3-2 (MERGE without sentinels) | 58 | *Cut the Deck*, S1.3 | in the other part |
| Exercise 2.3-3 (T(n) = n lg n by induction) | 60 | *Cut the Deck*, S4.3 | in the other part |
| Exercise 2.3-4 (recursive insertion sort's recurrence) | 60 | *Cut the Deck*, S4.4 | in the other part |
| Exercise 2.3-5 (binary search, Θ(lg n)) | 60 | *Cut the Deck*, S5.2 | in the other part |
| Exercise 2.3-6 (binary search inside insertion sort) | 60 | *Cut the Deck*, S5.3 | in the other part |
| Exercise 2.3-7 (two elements summing to x in Θ(n lg n)) | 60 | — | dropped (the other part's share): a design exercise whose answer reuses its binary search (*Cut the Deck*, S5.2) |
| Problem 2-1 (insertion sort on small leaves; Θ(nk), Θ(n lg(n/k)), k = Θ(lg n), choose k in practice) | 60–61 | *Cut the Deck*, S6.1 | in the other part |
| Problem 2-2 (bubblesort: permutation condition; inner and outer invariants; Θ(n²) vs insertion sort) | 61–62 | *Cut the Deck*, S5.1 | in the other part |
| Problem 2-3 (Horner's rule: Θ(n); naive Θ(n²); invariant; correctness) | 62 | — | dropped (the other part's share): a third invariant proof in the same three-part pattern, on a problem that isn't sorting (the other part's Appendix D) |
| Problem 2-4 a (five inversions of ⟨2, 3, 8, 6, 1⟩) | 62 | S5.5 | pause beat |
| Problem 2-4 b (most inversions: reverse order, n(n−1)/2) | 63 | S5.5 | both |
| Problem 2-4 c (insertion sort's time and inversions) | 63 | S5.5 | both |
| Problem 2-4 d (counting inversions in Θ(n lg n) by modifying merge sort) | 63 | *Cut the Deck*, S6.2 | in the other part |
| Chapter notes: 1938 collator merging punched cards | 63 | *Cut the Deck*, S1.3 | in the other part |
| Chapter notes: other people, works, the word "algorithm", Shell's sort, proving programs correct | 63 | — | dropped (the other part's share): citations and names (its A.2 item 5) |
---

## Appendix F: Device ledger

One line per slide: its main device, and its showpiece if any. The recurring elements (chrome, countdown ring, cards, array strip, listing, tally pad) are not counted as devices; callbacks are marked. Checked against the companion video's ledger (`products/the-slower-computer-wins/OUTLINE.md`, Appendix F) and against the other part's (`../part2/OUTLINE.md`, Appendix F): no device or showpiece is shared.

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
| S6-1 | a share bar that the leading term takes over (first use) | — |
| S6-2 | terms drawn at a size set by their values, swelling and shrinking with n | — |
| S7-1 | the three spots on the felt, answered (callback to S0-2); the dot triangle and the share bar (callbacks to S5-3 and S6-1) | — |
