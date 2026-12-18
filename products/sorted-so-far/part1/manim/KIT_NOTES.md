# Kit notes for F06–F20

`kit.py`'s generic part (palette, `T`/`N`/`X`/`note`/`mixed`, `card`/`boxed`/`check`/`cross`/`caption`, `chrome`, the
`Kit` mixin and `Base`) is unchanged. Everything below is in its section "this video's recurring elements". Only the
lead edits `kit.py`: if you need something it lacks, build it in your scene and say so in your report.

Every scene starts the same way (see `scenes/f05.py`):

```python
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

class F06(Base):
    def construct(self):
        ...                       # assert the data you show first (passes(), insertion_trace())
        self.at("w:pass")         # every step keyed to a spoken word or a cue
        self.play(..., run_time=self.fit(0.6, "w:left"))
        self.finish()
```

## Things that bit F01–F05 (read these)

- **`LaggedStart`/`AnimationGroup` on parts of a bigger mobject** (strip cells, strip values, listing lines, cards in a
  fan): Manim wraps the targets in a Group and re-adds it on top, which can draw a box over its own value. Use
  `self.play(*stagger([...], lag=0.3))` instead. `LaggedStart` is fine for whole, separate mobjects and for
  `Tally.mark` (which returns one).
- **Two `.animate`s on one mobject in one `play` fight** (the last wins). In the strip: call `tint(...)` before
  `put(...)`, and pass `skip=(i,)` to `tint` for a cell whose value `put` or `slide` is moving in that play.
- **Close repeats of a word**: `at("w:five")` matches a "five" spoken up to 0.3 s *before* the clock, so the second of
  two close "five"s needs `"w:five#2"` (the nth in the scene). Warnings about "only 0.1 s before" mean merge that step
  into the previous play.
- **`MathTex` `{{ }}` splitting does not work in CE 0.22**: pass separate args (`X("A[1\\,..\\,", "j", "-1", "]")`).
- **Code in JetBrains Mono** merges `//`, `==`, `&&`, `>=` into ligatures (and `disable_ligatures` does not stop it):
  use `MarkupText('<span font_features="calt=0, liga=0">…</span>', font=MONO)` with `&`, `<`, `>` escaped (F04).
- Strip values sit at z-index 1 above their boxes; anything that must cover a value needs z > 1 (`strip.hatch` is 2).
- Cards move only with `CardMove` (never `Rotate`); flips are `CardMove(card, flip=True)`.
- `Tally.mark(row, k)`, not `add` (that is VGroup's).
- No `Brace` except F06's showpiece, no `Table`/`MobjectTable` except F13's; spans elsewhere are `strip.bracket` /
  `span_bracket` (three Lines). No arc paths, `Graph` or `TracedPath` anywhere.

## Data and the trace

| Name | What | Example |
|---|---|---|
| `FIG22` | `[5, 2, 4, 6, 1, 3]` (Figure 2.2) | `ArrayStrip(FIG22)` |
| `HAND_DEAL` | `[5, 2, 10, 4, 7]`, the order F01 deals | |
| `insertion_trace(values)` | `(result, events)`, each event a tuple keyed by listing line: `(1,j)`, `(1,j,'exit')`, `(2,j,key)`, `(4,i)`, `(5,i,passes)`, `(6,i)` (cell i's value moves to i+1), `(7,i)` (new i), `(8,cell)` (key drops in) | `res, ev = insertion_trace([6,5,4,3,2,1]); assert sum(e[0]==6 for e in ev) == 15` |
| `passes(values)` | `{j: dict(key, state, moved, tests, lands)}`; `state` = array at the start of pass j, `tests` = t_j | `P = passes(FIG22); strip.set_values(P[4]["state"])` |
| `stagger(anims, lag=0.3)` | a list of anims with squished rate funcs: the safe LaggedStart | `self.play(*stagger(strip.tint_sorted(1, 5)), run_time=0.8)` |

## Recurring elements

### The felt (S0.1, S0.2, S7.1)
- `felt(w=12.9, h=5.1, center=(0,-0.5,0))`: GRID rounded table, y from −3.05 to 2.05. `self.play(FadeIn(felt()))`
- Constants `FELT_CENTER`, `FELT_W`, `FELT_H`.

### Cards (recurring element 3)
- `PlayingCard(value, face_up=True, size=40)`, 1.15 × 1.6 (`CARD_W`, `CARD_H`). Parts `base, hatch, num, pip`; attrs
  `value, face_up, angle, face_color`. `card.light(AMBER)` → animation tinting the face (sorted = amber face; safe in
  `LaggedStart`). `self.play(*[c.light() for c in fan.cards()])`
- `CardMove(card, to=None, angle=None, flip=False, run_time=0.5)`: the only way a card moves (straight slide, turn,
  squash-flip). `self.play(CardMove(c, to=[1, 0, 0], flip=True))`
- `Pile(values, face_up=False)`: `pile.top()`, `pile.pop()`. `c = pile.pop(); self.play(CardMove(c, to=p))`
- `Fan(n=5, center, spacing=0.9, spread=12)`: dashed outlines (`fan.outlines`), `fan.slots` (cards left to right),
  `fan.pose(k)` → (centre, angle), `fan.place(card, k, flip=False)` → CardMove, `fan.open_gap(i)` → CardMoves sliding
  slots i.. right, `fan.cards()`, `fan.group()`. `self.play(*fan.open_gap(1), fan.place(c, 1))`
- `hand_fan(values=(2,4,5,7,10), center, lit=None)`: a dealt fan, cards already in place (`lit=AMBER` for the sorted
  hand). `h = hand_fan(center=(-4.85, 1.2, 0)); self.play(FadeIn(h.group()))`
- `club(h, color)`: the drawn ♣ pip (the fonts have none). `CARD_BACK`: the face-down colour.

### Three spots and question cards (S0.2, recalled in S7.1)
- `three_spots()`: dashed slate outlines (2.9 × 1.8) at `SPOT_CENTERS` = x −4.25 / 0 / 4.25, y −1.0.
- `QuestionCard(text, size=30)`: paper card with ♣ and bold dark Figtree; parts `base, pip, text`. Long text breaks
  onto two lines (after a colon, else at the middle, or your own `\n`), then shrinks to fit. `new = q.retext(s,
  size=None)` builds the replacement: `self.play(ReplacementTransform(q.text, new)); q.text = new`.
  **S7.1:** give all three answers the same `size=22` so they match (the answers are F02's texts "correct?",
  "how long?", "faster?" rewritten; F02 placed them at the spots and put a ✓/glyph above each card's top-right).

### Array strip (recurring element 4)
`ArrayStrip(values, start=1, cell=0.72, buff=0.08, size=30, color=BLUE, index=True)`: pitch 0.80, ~4.72 wide for 6
cells; index numbers dim mono 20 above, values blue mono 30 (z 1). Parts `boxes, idx, vals`. Place it by its boxes:
`s.shift([x - s.boxes.get_center()[0], y - s.boxes.get_center()[1], 0])`.
- Geometry: `cell(i)`, `index(i)`, `value(i)` (or None), `values()` (list, None = empty), `pos(i)` (also 0 and n+1).
- Colour (all return animation lists): `set_key(i)` (ink fill, dark value), `unset_key(i, with_value=True)`,
  `tint(a, b, color, skip=())`, `tint_sorted(a, b, skip=())` (amber), `untint(a, b)`.
- Moving values: `slide(i, j)` → anims (cell i left empty, j's old value fades); `m, an = lift(i, point)`;
  `put(mob, i, color=None)` → anims; `num(v)` → a new value in strip style; `set_values(values)` (instant).
  `m, an = s.lift(6, pocket[0].get_center()); self.play(an)` then `self.play(*s.slide(5, 6))` (the gap walks left).
- Marks: `j_marker(i)` (lilac ▲ + italic j), `caret(i)` (teal outline ▲ + italic i), `marker_to(m, i)` → anim (any
  i, including n+1), `ghost_row(values, a=1)` (dim values above the index row), `bracket(a, b)` (three-line slate
  bracket under cells), `dashed_cell(i)` (e.g. cell 7), `hatch(a, b)` (card-back overlays, z 2: S2.1's "pile on the
  table"), `outline()` (dashed box round cells + indices).
  `jm = s.j_marker(2); self.add(jm); self.play(s.marker_to(jm, 3))`
- `key_pocket(cell=0.72, label="key")` → VGroup(box, label left). F03 put it 1.45 above the strip's centre line.
- `span_bracket(x0, x1, y, depth=0.16, color=SLATE, up=False)`: any straight bracket.

### Register panel (S1.3)
`Register(names=("j","i","key"))`: teal boxes, names above. `set(name, v)` → anims, `take(name, mob)` → anims,
`clear(name)` → anims, `release(name)` → the mobject (no anim), `box(name)`, `value(name)`.
`self.play(*reg.set("j", 3))`

### Listing (recurring element 5)
`Listing(lines=INSERTION_SORT, size=26)`: box about 7.47 × 4.69, pitch 0.46; parts `box` (z −2), `header`, `nums`,
`code`, `struts`. Place it by its box: `lst.shift([x - lst.box.get_left()[0], y - lst.box.get_center()[1], 0])`.
All methods take listing line numbers 1–8.
- `line(k)` (a Tex whose parts are the source's pieces: `line(1)[2]` is **to**, `line(5)[2]` is "and", `line(3)[0]`
  is `//`), `lines(a, b)`, `number(k)`, `row(k)` = VGroup(number, code) (F13: copy rows into the table).
- `band(a, b)` → (centre, w, h); `highlight(a, b)` (lilac bar, fill 0.18, z −1: F05's showpiece only);
  `bar_to(bar, a, b)` → anim; `margin_bar(a, b, label, side=RIGHT)` (F04: "take the key", "make room", "drop it in");
  `underline(k)`; `price_tags(costs)` → 8 teal tags right of the card, e.g.
  `lst.price_tags(["c_1", "c_2", "0", "c_4", "c_5", "c_6", "c_7", "c_8"])` (S4.2).
- F04 placed the listing centred at (−0.9, −0.05) with margin bars right; F05 put its left edge at x −6.62, centre
  y −0.2, with the strip and register to the right. If F10 needs begin/end words or rails, build them in the scene
  from `lst.band()` / `lst.struts`.

### Tally pad (recurring element 6)
`Tally(rows=("tests","moves"), capacity=20, corner=True)`: slate pad, bottom right (right edge 6.55, bottom −3.12),
about 4.1 × 1.2 (top edge y −1.93, left edge x 2.48). `mark(row, k=1, lag=0.5)` → a LaggedStart drawing k teal strokes (bundles of five);
`marks[row]`, `count[row]`, `bundle(row, b)` (0-based), `slot(row)` (where a `0` goes).
`t = Tally(); self.play(FadeIn(t)); self.play(t.mark("tests", 5), run_time=0.8)`.
For S4.2's two small tallies: `Tally(rows=("moves",), corner=False).scale(0.8).next_to(strip, DOWN)`.
Debut is F14 (S5.2); F15 fills 20 / 15; F17 adds 5 moves.

### Dot triangle (S5.3, recalled in S7.1)
`DotTriangle(n=6, step=0.36, r=0.09)`: row j (j = 2..n, `rows[j-2]`) has j−1 teal move dots then one slate test dot.
`tri.moves`, `tri.tests`, `tri.grid_point(r, c)`. The 180° copy of the teal triangle fills row r's columns r+1..n−1
of the (n−1) × n grid: rotate `tri.moves.copy()` about the centre of `VGroup(tri.grid_point(0,0),
tri.grid_point(n-2,n-1))`. 15 move dots + 5 test dots = 20 for n = 6.

### Share bar (S6.1, recalled in S7.1)
`ShareBar(width=10, height=0.46, share=0.5)`: `lead` (amber), `rest` (slate), `frame`; `set_share(f)` → anims.
`self.play(*bar.set_share(150 / 181), run_time=0.5)`. S7.1 shows it small at the n = 1000 split (≈ 0.998).

### Formulas and the invariant
- `invariant_card(size=26)`: the lilac card. `.spans` = the two `A[1..j−1]` (each split `[A[1\,..\,`, `j`, `-1`,
  `]]`: `spans[0][1]` is the j, `spans[0][2]` the −1), `.sorted_words` ("in sorted order."), `.lines`, `.box`.
  About 8.9 × 1.5 at size 26. F06 writes it; F09 recalls it and replaces `spans[0][1]` (and `[2]`) for n + 1, then
  rewrites the whole span to `A[1\,..\,n]`.
- `span_tex(upper="j-1")` → the same split MathTex; any other upper bound is one part: `span_tex("n")`.
- `tn_sum(size=32)`: `T(n) = c_1 n + … + c_8(n-1)`, ~13 wide at 32; `.lhs`, `.terms` (seven, listing order lines
  1, 2, 4, 5, 6, 7, 8), `.tj` (the three `t_j` parts). The Σ has no limits (the table rows carry them).
  F13 builds it; F14/F15 shrink it to the top and `ReplacementTransform` `.tj` into `1` or `j`.
- `mixed_parts(*parts, size=26)`: prose strings and ready MathTex on one baseline (`mixed` for plain strings).

## Layout conventions

- Safe area x ∈ [−6.66, 6.66], y ∈ [−3.25, 3.05]; the section pill is top-left; keep the top-right clear in F17
  (the countdown ring).
- Captions: `caption(s)` (y −2.85, size 24, dim) for one-line captions; F02 put its three method captions at y −2.42
  under the spot cards. Text ≥ 20 everywhere.
- Colours by meaning, as F01–F05 use them: sorted part = amber (cards' faces, strip cells); the key = ink-filled cell;
  comparisons and counts = teal (`5 > 2`, `≤` flashes, tally, register); j marker and the listing's highlight,
  margin bars and invariant = lilac; spans/brackets/outlines = slate; dim = ghosts and notes; red only for a failed
  test or a rejected thing; green ✓ for "holds".
- Strip on its own: centre it, y around −0.5 to −1.5, leaving room above for ghosts/labels and below for markers
  (markers hang 0.1 below the boxes and take ~0.7). With the listing: F05's layout (listing left, strip centre x
  4.02 y −0.75, register y 1.2).
- `note("illustration")` / `note("for example")` next to anything invented.
- Comparison label sits *between* rows (F05 put `5 > 2` between the strip's index row and the register), never in
  the index row, where it reads as indices.
