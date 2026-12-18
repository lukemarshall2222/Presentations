# Kit notes: Cut the Deck (part 2)

For whoever writes F06–F21. `kit.py` is the lead builder's file: don't edit it. If you need something it lacks,
build it in your scene file (a small local function) and say so in your report.

Every scene: `from kit import *`, `class FNN(Base)`, steps keyed with `self.at("w:word")` or a cue (`"s2"`),
run times trimmed with `self.fit(rt, key)`, `self.finish()` last. Compute every procedure in the scene and `assert`
the outline's numbers (helpers at the end of this file).

Preview: `MEDIA=media_<you> tools/render.sh preview F07` (one render at a time per media dir), then
`MEDIA=media_<you> $PY tools/stills.py extract F07` and `$PY tools/stills.py sheet <scratch>.jpg F07`.
The stills land at each cue + 0.5 s, so make each cue's first move short or quick enough that the still is clean.

## The rules that cost me the most time

1. **Never FadeIn / FadeOut / Create a part of a kit group that is on screen** (a strip's token, a pile's card, a
   tally mark). Manim pulls the part out of the group in the scene, and it reappears or draws in the wrong order
   later. Use `Appear(part)` and `Vanish(part, parent=group)`. Standalone pieces (markers, brackets, post tags,
   listing bars, captions) are separate mobjects: FadeIn/FadeOut them freely.
2. **Build kit animations right before `self.play`.** `lift`, `shift_right`, `drop`, `insertion_pass`, `reset`,
   `take`, `put`, `step`, `Tally.mark`, `FeltSquare.double` update the bookkeeping the moment they are called.
   Compute anything that reads the old state (e.g. a line joining two top cards) before calling them.
3. **`Slide` and `Restyle` compose** on the same mobject (position only / style only). `.animate` doesn't compose
   with them. `Slide` paths are straight segments through absolute waypoints: no arcs outside F07 (S2.2).
4. **`Flip` a card only when it is at rest.** For a card that moves and turns:
   `Succession(Slide(card, dst, run_time=0.4), Flip(card, run_time=0.3))`.
5. **Don't use `.animate.set_opacity(1)`** on a shape whose fill is meant to stay empty (rims, outlines, dashed
   spots): it fills them. Fade such things in with `FadeIn` / `FadeIn(shift=...)` instead.
6. **Caption swaps:** `FadeOut(old), FadeIn(new)` in one quick play (0.25–0.3 s). `FadeTransform` /
   `ReplacementTransform` between two different sentences looks garbled halfway.
7. `Base` already has `SafeGroups`: composite animations don't reorder kit groups, and dimmed things no longer
   flicker brighter during waits. You don't need to do anything for this; just don't work around it.
8. Text: captions and labels ≥ 20 pt. Never "the book" or "chapter". `n/2`, never the ½ glyph (in mono or
   anywhere). `⇒`, not `⟹`. No `Brace` (use `bracket`), no `Table`, no moving line highlight on a listing (use the
   margin bar). No `Graph` outside F13, no `TracedPath` outside F17, no arc path outside F07.

## Layout conventions (match F01–F05)

- **Method card** (the algorithm's name), top centre: `method_card("merge sort", w=2.8, h=0.66, size=26)
  .move_to([0, 2.55, 0])`, an optional DIM subtitle `T(..., size=22, color=DIM).next_to(title, DOWN, buff=0.16)`.
- **Felt** (the card table): `Felt(12.8, 4.3–4.8).move_to([0, -0.8 to -1.0, 0])`, lower two-thirds of the frame.
  Use it whenever cards are on the table (F01, F04, F05). Scenes without cards (F02, F03) go on the bare ground.
- **Bottom caption** naming the current step: `caption(text, y=-2.8, size=22)` (dim). On the felt it sits inside
  the felt's bottom edge; F03 (no felt) uses -2.85.
- **"for example"** note (`note("for example")`, dim italic 20): bottom-left of the felt at x = -6.0, or under a
  side label. Put it on any example the outline marks *for example*.
- **Hero strips** (the array the scene is about): `cell=0.9`, name `"A"`. Smaller strips: 0.62–0.72.
  A token lifted by `lift`/`insertion_pass` rides about 0.44 cells above the index row: leave that room clear.
- **Tally pad**: bottom-right, where `Tally()` puts itself. **Question card**: bottom-left. **Top-right** stays
  clear in F11 and F18 (the countdown ring sits at (SAFE_X - 0.5, 3.12)).
- **Fence-post tags** hang *below* the strip, left of the post (slot 0 just under the cells, slot 1 below it), so
  lifted keys never hit them.
- **Cards**: 0.8 × 1.12 (`CARD_W, CARD_H`). Piles spread 0.55–0.6; a face-down deck as `Fan(..., step=0.36,
  tilt=0, face_up=False)`; a readable hand `Fan(values)` (step 0.58, tilt 3).
- **Colour roles** (§0): blue inputs; amber the sorted part / merged runs / answers (cells tint amber, cards
  `tone(AMBER)`); lilac algorithms (listings, margin bars, the post, the cut card, markers); teal measurement
  (tallies, readouts, comparisons, `Θ(...)` boxed with `boxed(...)`); red failure (an empty pile); green checked
  (`check()`); slate frames and unlit things; the key cell ink-filled.

## The elements

### Motion and style (use these for kit parts)

| Element | Signature | Example |
|---|---|---|
| `Slide` | `Slide(mob, *points, run_time=0.5, rate_func=smooth)` | `self.play(Slide(tok, a.above(3), a.pos(1)))` |
| `Restyle` | `Restyle(mob, fn, run_time=0.4)` (fn styles a copy; no add/remove) | `self.play(Restyle(cell, lambda c: c.set_stroke(GREEN)))` |
| `Appear` | `Appear(mob, shift=None, run_time=0.4)` (hides mob when built) | `t = a.put(4, 7); self.play(Appear(t, shift=0.2 * DOWN))` |
| `Vanish` | `Vanish(mob, parent=None, run_time=0.4)` (fades, then removes from parent) | `self.play(Vanish(t, parent=a))` |
| `blend` | `blend(a, b, t)` → hex colour | `blend(BG, AMBER, 0.16)` (= `SORTED_FILL`) |

Constants: `CELL_FILL` (=BG), `SORTED_FILL`, `BACK_FILL`, `CARD_W`, `CARD_H`.

### The card table (recurring element 3)

| Element | Signature | Example |
|---|---|---|
| `Felt` | `Felt(width=12.8, height=4.3, r=0.36)` (z_index -5) | `felt = Felt(12.8, 4.4).move_to([0, -0.95, 0])` |
| `PlayingCard` | `PlayingCard(value, face_up=True, w=CARD_W, h=CARD_H, size=None)`; value int/str or `"inf"`; `.value`, `.face_up`, `.front`, `.back`, `.num` | `c = PlayingCard(5, face_up=False)` |
| `.flip()` / `Flip` | `card.flip(run_time=0.3)` = `Flip(card)`: squash-and-stretch turn | `self.play(LaggedStart(*[c.flip() for c in cards], lag_ratio=0.22))` |
| `.tone()` | `card.tone(color, mix=0.3, run_time=0.3)` → Restyle; face-up only | `self.play(c.tone(AMBER))` |
| `.tone_now()` | `card.tone_now(color, mix=0.3)` instant, face up or down (shows when flipped) | `c.tone_now(AMBER); self.play(c.flip())` |
| `card_back` | `card_back(w=CARD_W, h=CARD_H)` a loose card back (VGroup) | `card_back(0.3, 0.42)` |
| `club` | `club(r=0.055, color=BG)` the pip | |
| `Pile` | `Pile(values=(), face_up=True, spread=0.6)`; `cards[0]` is the top (lowest, in front); `top()`, `take()`, `slot(lift=0.035)`, `put(card)`, `.base` | `left = Pile([2, 7, 10], spread=0.55); left.shift(LB - left.cards[0].get_center())` |
| moving a card between piles | take, slot, put, then play | `c = left.take(); d = out.slot(); out.put(c); self.play(Succession(Slide(c, d), Flip(c)))` |
| an empty output pile | `out = Pile([]); out.base = OUT.copy()` | see F05 |
| `Fan` | `Fan(values, step=0.58, tilt=3.0, face_up=True)`; `cards[k]` left to right; `tone_now`, `tone` | `fan = Fan([2, 4, 5, 7]).move_to(LEFT * 2.6).tone_now(AMBER)` |
| `sentinel_card` | `sentinel_card(w=0.62, h=0.72, size=40)` slate card marked ∞ (S2.1–S2.3) | `inf = sentinel_card().next_to(pile, DOWN)` |

A playing card with value `"inf"` (`PlayingCard("inf")`) is the paper-faced ∞ card if you want one in a pile.

### The array strip (recurring element 4)

`ArrayStrip(values, start=1, cell=0.72, name=None, size=None, index=True, index_size=20, kind="plain")`.
`values` may hold `None` (empty cell) and `"inf"` (a sentinel token). `start=9` numbers the cells 9..16 (F06–F08).
`kind="sorted"` builds it already amber.

| Method | What | Example |
|---|---|---|
| `.at(point)` | centre the cells at point (label and indices come along) | `a = ArrayStrip([2,4,5,7,1,2,3,6], start=9, cell=0.7).at([2.4, 0.6, 0])` |
| `cw()`, `pos(i)`, `cell(i)`, `tok(i)`, `index(i)`, `values()` | geometry/bookkeeping (positions are 1-based from `start`; `pos` extrapolates past the ends) | `a.pos(17)` |
| `above(i)`, `seam_x(k)`, `span(a, b)` | lift height over cell i; x of the seam after cell k; cells a..b as a VGroup | `SurroundingRectangle(a.span(9, 12))` |
| `token(v, kind)`, `put(i, v, kind)` | a new token; put it in cell i (then `Appear` it) | `self.play(Appear(a.put(9, 1), shift=0.3 * DOWN))` |
| `restyle(a, b=None, kind="sorted", cells=True, toks=True)` | look of cells/tokens: `"sorted"`, `"plain"`, `"dim"`, `"key"` (tokens only), `"paper"` (tokens) | `self.play(a.restyle(9, 12))` |
| `key(i)`, `lift(i)`, `shift_right(a, b)`, `drop(i, kind)` | insertion-sort moves, one at a time | `self.play(a.key(2)); self.play(a.lift(2))` |
| `insertion_pass(j, kind="sorted", run_time=0.6)` → `(anim, moves)` | one whole pass | `anim, m = a.insertion_pass(3); self.play(anim)` |
| `reset(values, kind)` | re-deal in place (cross-fade); kind one look or a list | `self.play(a.reset([1,2,3,4,5,6], "plain"))` |
| `pulse(a=None, b=None)` | cells' edges thicken and back | `self.play(a.pulse())` |
| `marker(name, i, color=LILAC)`, `move_marker(name, i)` | italic marker under cell i (stored in `a.markers`) | `p = a.marker("p", 9); self.play(FadeIn(p))` |
| `bracket(a, b, color=TEAL, side=DOWN)` | three-Line bracket under (or over) cells a..b | `self.play(Create(a.bracket(9, 12)))` |
| `ghost(i)` | dashed outline where cell i would be | `a.ghost(7)` |

Several markers under one cell (p and q at the same i) overlap: shift one sideways yourself.

### The listings (recurring element 5)

`Listing(spec, size=24, pitch=None, indent=0.42, num_size=None)` with `spec` = `MERGE` (17 lines) or
`MERGE_SORT` (5 lines). Measured: `Listing(MERGE, size=20)` is 5.77 wide × 5.95 tall (it fits between the pill
and the progress bar only when centred near y = 0; pass `pitch=0.27` to save about 0.4); `size=22` is 6.24 × 6.49
(too tall for the whole listing). `Listing(MERGE_SORT, size=24)` is 4.44 × 2.77. The default pitch is
`size * 0.0148`. `line(k)`, `num(k)`, `lines(a, b)` (1-based), `.box`, `.title`.
Point at lines with the margin bar only: `bar = lst.bar(1, 3); self.play(FadeIn(bar)); self.play(lst.bar_to(bar, 4, 7))`.
Example: `lst = Listing(MERGE, size=20).to_edge(LEFT, buff=0.5).shift(DOWN * 0.3)`.

### The tally pad (recurring element 6)

`Tally(rows=("moves",), bundles=4, label_size=20, mark_h=0.32)` places itself bottom-right. `mark(row, k=1,
run_time=None, lag=1.0)` → animation (marks are drawn one after another); `clear(row)`; `counts[row]`.
`pad = Tally(["comparisons"]); self.play(FadeIn(pad)); self.play(pad.mark("comparisons", 15), run_time=1.2)`.
Four bundles fit 20 marks; pass `bundles=` for more.

### The callbacks (S7.1 recalls these; build them the same way)

| Element | Signature | Example |
|---|---|---|
| `FencePost` (S0.1) | `FencePost(strip, k, color=LILAC)`; `hang(text, slot=1, color=SLATE, size=20)` → tag (FadeIn it); `retag(tag, text)` → FadeTransform; `step(k, run_time=0.4)` slides post + tags; `slot_y(slot)` | `post = FencePost(a, 2); self.play(GrowFromEdge(post, DOWN)); tag = post.hang("sorted so far"); self.play(FadeIn(tag))` |
| `post_tag` | `post_tag(text, color=SLATE, size=20)` a small tag (slate: ink text; lilac: lilac text) | `post_tag("loop invariant", LILAC)` |
| `FeltSquare` (S0.2) | `FeltSquare(n=6, cell=0.3, edge_label="n", area_label="n^2", grid=False, label_size=34)`; `.patch`, `.backs`, `.edge`, `.area`; `double(edge_label="2n")` → anim (about the bottom-left corner); `quarters()` → `(anim, copies)` | `sq = FeltSquare(6, 0.34); sq.shift([-5.4, -3.0, 0] - sq.patch.get_corner(DL))` |
| `BandStrip` (S4.3) | `BandStrip(n=8, levels=4, unit=0.3, band_h=0.3, gap=0.0, ticks=True, color=TEAL)`; `bands[k]` is level k+1 from the top; labels are yours | `r = BandStrip(8, 4).move_to(RIGHT * 2.5)` |
| `PlainTree` (trees outside F13; the bush) | `PlainTree(levels=4, width=4.0, height=2.4, dot_r=0.06, color=SLATE, stroke=2.4)`; `nodes[l][i]`, `edges[l][i]`, `level(l)`, `level_y(l)` | `t = PlainTree(4); self.play(Create(t.level(0))); self.play(Create(t.level(1)))` |
| `pill` (F13's vertices) | `pill(tex, color=SLATE, size=30, text_color=INK)` | `pill(r"cn/2")` |
| `question_card` (pause beats) | `question_card(*lines, size=24, width=None)` bottom-left | `q = question_card("Just before the last merge,", "what are the two sorted halves?")` |
| `bracket` | `bracket(p0, p1, color=TEAL, depth=0.14, side=DOWN, stroke=3)` | `bracket(L, R, side=UP)` |
| `Marker` | `Marker(name, color=LILAC, size=30)` caret + italic name | `Marker("k")` |

### The procedures (run them in the scene and assert)

- `insertion_passes(a)` → `([(j, state at start of pass j, moves)], final)`, j = 2..n.
- `merge_trace(L, R)` → `[("L"|"R", value)]` for every step, with sentinels, ties to L.
  Figure 2.3: `merge_trace([2,4,5,7], [1,2,3,6])` gives sources R L R R L L R L.
- `merge_sort_runs(a)` → runs at each level, bottom up (length a power of two).
- `binary_probes(lo, hi, v)` → keys probed, mid = ⌊(lo + hi)/2⌋.

## What later scenes must match

- The card look (paper face, dark mono number, club pip; slate hatched back), the flip (squash-and-stretch), and
  amber for cards that are sorted or merged (`tone_now(AMBER)` / `tone(AMBER)`).
- The strip look: slate cells, dim mono indices, blue values, amber sorted part, ink-filled key tile, lilac
  italic markers beneath. Tokens move in straight lines; keys lift *above* the index row.
- Method cards top centre for the algorithm on stage; DIM step captions at the bottom.
- F05's compare glyph (a teal line with a tick across its middle joining two top cards) and its pile layout
  (left pile, right pile, a dashed output spot below) are F05's device: don't reuse them as a device elsewhere.
- F03's frames (rounded slate rectangles with "sort · size N" tabs) and F04's lilac cut card are those scenes'
  devices; don't reuse them.
