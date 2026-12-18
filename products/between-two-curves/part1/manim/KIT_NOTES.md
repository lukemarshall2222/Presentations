# Kit notes for F06–F21 (Between Two Curves, part 1)

`kit.py`'s section "this video's recurring elements" holds everything below. `from kit import *` brings it all in.
F01–F05 are written and preview-rendered; open them for worked examples (`scenes/f04.py` for the rails, the milestone and a
SetDef; `scenes/f05.py` for the plotted sandwich and the band). Only the kit's owner edits `kit.py`: if you need a change,
work around it in your scene and say so in your report.

## Recurring elements: signatures and one-line use

| Element | Signature | Use |
|---|---|---|
| comma grouping | `grouped(v)` | `N(grouped(1048576))` gives `1,048,576` |
| re-write in place | `rewrite(old, new, run_time=0.8)` | `new.move_to(old); self.play(rewrite(old, new))`: the old fades as the new writes. Use it whenever the outline says "re-writes in place". **No `TransformMatchingTex`**: the outline bans terms gliding between formulas. |
| lilac ∈ over an = | `member_in(eq_glyph, size=36)` | `m = member_in(eq[1]); self.play(FadeIn(m, shift=0.25*UP))`. Used in S1.2 and S3.1 only. |
| shared axes | `fn_axes(x_range, y_range, x_length, y_length, xt=(), yt=(), xl=None, yl=None, numbers=True, x_label="n", y_label=None, label_size=20, tips=True, over=0.05)` | `ax = fn_axes((0, 150), (0, 22500), 7.5, 4.6, xt=(50, 100, 150), yt=(5000, 10000, 15000, 20000))` |
| a plotted function | `fplot(ax, f, x_range=None, color=BLUE, width=None, dashed=False, dash=0.16)` | `line = fplot(ax, lambda n: 100*n)`; bounds: `fplot(ax, lambda n: n*n, color=TEAL)`; ghost: `dashed=True` (its solid source is `.solid`) |
| curve label | `tag_at(ax, x, y, tex, color=TEAL, direction=RIGHT, buff=0.12, size=30)` | `tag_at(ax, 150, 22500, r"n^2")`; for `\tfrac` labels pass `size=40` |
| **n₀ milestone** (recurring element 3) | `Milestone(ax, n, value=None, top=None, label=r"n_0", color=TEAL)`; `.plant(run_time=0.8)`, `.slide_to(n)`, `.relabel(value)`; parts `.stone`, `.line` | `ms = Milestone(ax, 100, value=100); self.play(ms.plant())` |
| guard rails (S1.2; S2.3 callback; S2.1 icon) | `Rails(ax, lower=None, upper=None, x_range=None, posts=11, labels=(r"c_1 g(n)", r"c_2 g(n)"), color=TEAL, label_size=30)`; `.draw(run_time=1.0)`; parts `.lower`, `.upper` (each with `.beam`, `.posts`, `.label`); `Rails.icon(w=1.3, lower=True, upper=True)` | `r = Rails(ax, upper=lambda x: 1.3*g(x), labels=(None, r"c\,g(n)")); self.play(r.draw())`; `Rails.icon(upper=True, lower=False)` is a ceiling icon |
| notation card (set definition) | `SetDef(kind="Theta", lead=True, cond=True, size=34, color=AMBER, cond_size=None)`, kind in `"Theta" "O" "Omega" "o" "omega"`; parts `.head`, `.lead`, `.tail`, `.cond` | `d = SetDef("O", lead=False).to_corner(UL, buff=0.7); self.play(Write(d.head)); ...; self.play(Write(d.cond))` |
| S0.1's bar (S6.1 callback) | `LeadBar(n=10, width=10.0, height=0.56)`; `.set_n(n)` (works under `.animate`), `.drop_slivers(run_time=1.0)`, `LeadBar.terms(n)`; parts `.segs` | `bar = LeadBar(n=10, width=3.2, height=0.3).to_corner(DL); self.play(bar.drop_slivers())` |
| S0.1's parabola | `growth_shape(start, w=1.1, h=1.5, color=AMBER)` | `growth_shape(bar.segs[0].get_right())` |
| S1.3's sandwich and band (S6.1 callback) | `Sandwich(x_length=7.0, y_length=4.7, numbers=True)`; `.band(x1=None, opacity=0.25)`, `.reveal(run_time=1.2, opacity=0.25)` returns `(band, animation)`; parts `.ax .f .upper .lower .ms`; `Sandwich.fn/lo/hi(n)` | see "Callbacks" below |
| S2.5's block of copies (S5.1 callback) | `CopyBlock(w=2.4, h=2.4, stripes=24, color=TEAL)`; `.set_tag(tex, size=28)`; parts `.bars`, `.tag` | `blk = CopyBlock(); blk.set_tag(r"1024 \text{ copies}")` |
| S3.1's envelope (S3.2 callback) | `Envelope(mob, pad=0.14, top=0.46, color=AMBER)`; `.open()`, `.close()`, `.seal()` (returns a 2-step Succession); parts `.body .flap .wax` | `env = Envelope(eq[1]); self.play(FadeIn(env)); self.play(env.open())` |
| S4.1's filled frame (S4.2 callback) | `FillFrame(title, value=0.0, vmax=2.0, w=1.2, h=4.0, marks=(0, 1, 2), title_size=34)`; `.fill_to(v, run_time=0.8)`, `.level(v)`; parts `.box .fill .scale .title` | `fr = FillFrame(r"\tfrac{2n}{n^2}", value=2); self.play(fr.fill_to(0.2))` |
| S4.3's five relation pairs (S6.1 callback) | `RELATIONS` (sym, rel, words); `relation_pair(i, size=40, color=AMBER)` (parts `.sym .arrow .rel`); `relation_rows(size=40, buff=0.28, color=AMBER)` | `rows = relation_rows(size=36).to_edge(RIGHT)` |
| S4.4's exponent strip (S5.2, S6.1 callbacks) | `ExponentStrip(n_max=60, w=10.0, h=2.4, dot_r=0.055, tag=True, labels=True)`; `.drop_dots(ns, run_time=1.5, color=BLUE)`, `.rescale(n_max, r=None, run_time=1.0)`, `.make_dot(n)`, `.point(n)`; parts `.frame .mid .ylabels .tag .dots .dot_of` | `st = ExponentStrip(); self.play(st.drop_dots(range(1, 61)))` |
| the countdown ring (recurring element 2) | `self.ring()`, `self.countdown()` (unchanged template) | F12 only |
| the camera scene (F16 only) | `class F16(BaseCam)`; `self.pin(mob)` keeps any extra mobject fixed on screen | see "The climb" below |
| the chrome (recurring element 1) | automatic | the section pill top-left, the progress bar at the bottom |

Colours added: `BLUE_DEEP` and `BLUE_PALE`, the bar's two outer tints. Nothing else new in the palette.

## Axes and plotting conventions
- **Every plot uses `fn_axes`**, so all axes look alike: AXIS-grey lines (width 2.4) with small tips, crossing at (0, 0);
  short ticks only where you list them; tick labels in JetBrains Mono, DIM, size 20, comma-grouped; an italic `n` just right
  of the n-axis tip (leave ~0.35 u to its right).
- The axes run 5 % past the data ranges (`over`), so the last tick isn't hidden under a tip. `x_length`/`y_length` are the
  drawn lengths; `.data_x`/`.data_y` keep the data ranges. Place axes by their origin:
  `ax.shift(np.array([x, y, 0]) - ax.c2p(0, 0))`.
- `xl` and `yl` choose which ticks get numbers. **Leave the n₀ value out of `xl`** (S2.1 is `xl=(50, 150)`): the milestone
  stone stands where its tick label would go and shows the value itself.
- Illustration plots (S1.2, S2.3, S2.4) use `numbers=False`, with `note("illustration")` under the right end of the n-axis
  (`.next_to(ax.c2p(x_max, 0), DOWN, buff=0.25)`, as in F04).
- **Curves:** f(n) blue at width 4.5 (`F_W`); bounds c·g(n) teal at 3.5 (`BOUNDS_W`); ghosts and *for example* curves are
  dashed teal (width 2.4 for the example pair in F05). `fplot` cuts every curve where it leaves the y data range, so nothing
  pokes out of the box.
- **z-order:** f at z 3, bounds at z 2, the band (get_area) at z 1, shading and overlays above or below as needed. Set
  z-indices rather than relying on add order: Manim draws a moving mobject over static ones during a `play`.
- **Shading a region:** a `Rectangle` between `ax.c2p(x0, y0)` and `ax.c2p(x1, y1)`, no stroke. F04 dims with BG at 0.62
  plus SLATE at 0.07 ("anything goes"); F05 tints with RED at 0.10 ("before n₀: not checked").
- **Milestone:** the stone hangs under the n-axis, its dome top 0.07 below the axis, about 0.6–0.85 u tall. Keep the axis at
  least ~1.0 u above the safe bottom (−3.25) wherever a milestone is planted. The dashed line rises to the top of the y data
  range unless you pass `top`.

## Layout conventions
- Content stays inside x ∈ [−6.66, 6.66], y ∈ [−3.25, 3.05]. The section pill takes the top-left corner above y ≈ 3.1.
- **Definitions** (`SetDef`) sit top-left, `to_edge(LEFT, buff=0.7)`, head at y ≈ 2.65, the condition about 0.22 u below
  it and indented 0.55 u. Sizes: 38/36 when the definition is the slide's subject (F04), 34 when it shares the slide. The
  full Θ head is ~11 u wide at 38, so it takes the whole top line. O, Ω, o and ω are shorter.
- **The plotted figure** takes the lower or right part of the frame, and a working column sits at the left (F05: x from
  −6.5 to −2.4, rows about 1 u apart at y 2.5, 1.55, 0.45, −0.75). The verdict or class goes top-right in amber
  (F05's `\Theta(n^2)\,?` at (4.2, 2.78)).
- **Verdicts:** a small `check()` or `cross()` 0.25–0.3 u right of the thing judged, never as the slide's main idea.
  Questions are amber tex with a trailing `\,?` piece, which fades when the answer arrives (F05's last step).
- **Sizes:** main formulas 38–46 (big single formulas up to 72); labels and notes at least 20; mono readouts 22–28.
  `\tfrac` renders small: use size ≥ 40 for `\tfrac` labels, or `\frac` in a standalone line (F05's `c_2 = \frac12`).
- **Captions and notes:** `note("illustration")` / `note("for example")` in DIM italic size 20, next to what they label.
  Never "the book", "chapter", "figure" or "exercise" on screen.
- **Method cards** (lilac `method_card`) name procedures: merge sort, insertion sort, and F03's tag. If a card sits on a
  line, give it an opaque backing: `card.add_to_back(card[0].copy().set_stroke(width=0).set_fill(BG, 1))`.
- **Opening:** bring the first object in on the first spoken word if the first outline step comes late (F01 brings a dim
  caption in on "algorithm", F03 an empty frame on "notation", F05 the axes on "sandwich").

## Callbacks: build them the same way
- **The sandwich (F21 recalls F05).** F05 builds `Sandwich(x_length=7.4, y_length=4.7)` with its origin at
  (−1.9, −2.14), labels `tag_at(ax, 20, 200, r"\tfrac12 n^2", size=40)` and `tag_at(ax, 20, Sandwich.lo(20), r"\tfrac1{14} n^2",
  size=40)`, and the band from `sw.reveal(run_time=1.1)`. To draw it smaller, **construct it smaller** (`Sandwich(x_length=5.6,
  y_length=3.6)`) and `move_to`/`shift` it; don't `.scale()` it. `Sandwich.shift` moves `.f .upper .lower .ms` along with
  the axes, but `scale` doesn't. Add the parts yourself: `self.add(sw.ax)`, then `sw.f`, `sw.upper`, `sw.lower`,
  `sw.ms` (planted with `sw.ms.plant()`), and the band.
- **The bar (F21 recalls F01):** `LeadBar(n=10, ...)`, so the two slivers are visible at a small size. Then `drop_slivers()`.
- **The rails (F08 icon, F10):** `Rails(...)`, same teal double beam and posts, as in F04. In F10 the ceiling panel is
  `Rails(ax, upper=...)` and the floor panel is `Rails(ax, lower=...)`.
- **The milestone** is always `Milestone`. In S2.3 the two milestones merge with `slide_to`. Don't draw your own n₀ marker.
- **The envelope (F13, F14), the filled frame (F15, F16), the strip (F18, F20, F21), the block (F12, F19), the relation
  pairs (F17, F21):** use the kit class each time, so the callback looks the same as its first use.

## The climb (F16, `BaseCam`)
- `class F16(BaseCam)`. The chrome rides with the camera frame (an updater), so it stays put on screen. Anything else that
  must stay on screen during the climb, such as a readout pinned to the screen, goes through `self.pin(mob)`. A readout that
  rides beside the flag needs no pin: it moves with the flag by its own updater.
- The pattern was tested: `self.camera.frame.save_state()`; then
  `self.play(self.camera.frame.animate.move_to(...), flag.animate.move_to(...), run_time=1.5, rate_func=smooth)`; then
  `self.play(Restore(self.camera.frame), run_time=0.8)`. Build the whole pole first, with the part above the frame off
  screen. Don't zoom (`frame.scale`): the outline's climb keeps the scale.
- Updaters make every `wait` render frame by frame, so F16 renders a little slower. That is expected.

## Things a later scene must match
- **The palette's meanings** (OUTLINE §0): f blue; classes, answers and relation symbols amber; procedures and relation
  arrows lilac; bounds, constants, n₀, rails, band, curtain and readouts teal; failure red; checked green; frames, roads
  and signs slate.
- **One device per slide.** F01's bar, F02's road and signs, F03's frosted glass and socket, F04's rails, and F05's band
  and ghost curves are taken. F02's slate road milestones are part of its road; the n₀ milestone is the teal stone only.
- **Every procedure on screen really runs:** compute it in the scene and `assert` it, as F01, F04 and F05 do at module level.
- **Fractions:** `\tfrac12`, `\frac12` or 1/2, never ½. Use ⇒ (`\Rightarrow`), never ⟹. Real subscripts (`c_1`, `n_0`).
- `rewrite()` for in-place changes; `ReplacementTransform` for curves becoming curves (a ghost to a solid bound) and for
  count labels. No line-to-curve morphs, no log axes, no trackers driving readouts. The ring's own tracker is the only one.
- Render with your own `MEDIA=media_<you>`. Review every contact sheet, plus frames between the cues.
