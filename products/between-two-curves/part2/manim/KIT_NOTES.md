# Kit notes for F06–F21

These notes are for whoever writes scenes F06–F21 of *A Rung for Every Function*. Only the F01–F05 lead edits `kit.py`. If something below doesn't fit your scene, build your own object in the scene file. Don't restyle or monkey-patch the kit's objects.

Every scene starts like `scenes/f05.py`: `sys.path` insert, `from kit import *`, `class F06(Base)`, the outline's numbers asserted at the top, and `self.finish()` at the end. Look at `scenes/f01.py` to `f05.py` for working patterns.

## Recurring elements

All of these are in `kit.py`, in the section "this video's recurring elements".

| Element | Signature | One-line use |
|---|---|---|
| plotted axes | `plot_axes(x_range, y_range, x_length, y_length, center=ORIGIN, origin=None, x_nums=None, y_nums=None, x_label="n", y_label=None, num_size=20, grid=False, zero_line=False, tips=True, over=0.05, x_at=None)` | `ax = plot_axes((0, 80, 20), (-30, 30, 10), 6.0, 4.4, origin=(0, -30), center=[-5.4, -2.4, 0], x_at=-30, y_label="lg of the ratio")` |
| a plotted function | `curve(ax, f, x_range, color=BLUE, width=None, dashed=False, dash=0.16)` | `c = curve(ax, lambda n: 10 * math.log2(n) - n, (1, 80))` |
| small slate tag | `slate_tag(content, size=24, color=SLATE, text_color=None, pad=(0.18, 0.09))` | `slate_tag("$\\lg^* n$", size=32)` or `slate_tag("small n: ignored")` |
| pause question card | `question_card(s, size=26)` | `self.play(FadeIn(question_card("Which of O, o, Ω, ω, Θ hold?")))` (F10, F16) |
| n₀ milestone | `Milestone(value=None, scale=1.0, label="n_0", color=TEAL)`; `.plant(ax, n, top=None, run_time=0.8)`; `.plant_at(top_center, line_to=None, run_time=0.8)` | `m = Milestone(59); self.play(m.plant(ax, 59))` |
| rail chip | `Chip(tex, color=AMBER, size=34, w=None)`; `.set_state("lit" \| "dim" \| colour)` | `self.play(rail.chip("n^2").animate.set_state("lit"))` |
| growth rail | `GrowthRail(fid=None, have=None, on=False, state="lit")`; `.slide_in(run_time=0.6)`, `.slide_out(run_time=0.6)`, `.click(*texs, run_time=None, lag=0.45)`, `.slot(tex)`, `.chip(tex)` | `rail = GrowthRail("F06"); self.add(rail); self.play(rail.slide_in(0.5)); self.play(rail.click("2^n"))` |
| the clamp | `Clamp(ax=None, lower=None, upper=None, x=None, top=None, bottom=None, color=TEAL)`; `.ride(x1, run_time=1.2)`, `.drop("lower" \| "upper", run_time=0.7)`, `.seat(which, run_time=0.6)`, `.close_on(mob, open_by=0.6, run_time=0.7)`, `.seat_points(p_up, p_lo)` | `cl = Clamp(top=p, bottom=q); self.add(cl); self.play(cl.close_on(chip))` (F21) |
| tower of twos | `Tower(k, s=None, color=BLUE)`; `.knock(run_time=0.3, hammer=True)`; `tower_tex(k)`, `tower_value(k)` | `t = Tower(5).move_to(p); self.play(Succession(*[t.knock(0.2) for _ in range(5)]))` |
| the thirty functions | `THIRTY` (source order), `RUNGS` (24 rungs, fastest first), `thirty_scatter(size=30, color=SLATE, seed=3)` | `fs = thirty_scatter(); self.play(LaggedStart(*[FadeIn(m) for m in fs], lag_ratio=0.03))` |
| number formatting | `fmt(v, places=None)` | `N(fmt(65536))` gives `65,536` |
| countdown ring | `self.ring()`, `self.countdown()` (template, unchanged) | `r = self.ring(); self.play(FadeIn(r)); self.countdown()` |

### Details that matter

- **plot_axes** matches part 1's `fn_axes` look: AXIS-grey lines (2.4) with small tips, ticks at every step, dim mono tick numbers (size 20, comma-grouped), and an italic *n* at the tip. There's no grid unless you pass `grid=True`. The axes cross at 0 when 0 is in range, otherwise at the range minimum. `x_at=` lays the n-axis at another y. F06 needs `x_at=-30`. With y from −30 to 30 the n-axis would otherwise run through sea level, and the 59 milestone would sit on the falling curve (tested). Everything is a submobject of the returned Axes, so `FadeIn(ax)` and `ax.c2p` work. Extras: `ax.xnums` / `ax.ynums` (dicts mapping value to label, so you can dim or remove a label), `ax.ticks`, `ax.xlab`, `ax.ylab`, `ax.zero`, `ax.cx`, `ax.cy`, `ax.data_x`, `ax.data_y`.
- **curve:** f(n) is blue at width 4.5, and bounds or comparisons are teal at 3.5. `dashed=True` gives a dashed bound. Keep `x_range` where f stays inside the y range. Nothing clips.
- **Milestone:** the stone stands just under the n-axis at n. `plant` fades any tick number the stone would touch, and returns one animation (the stone drops in over 45 % of the time, then the line rises). The parts are `m.stone` and `m.line`. To tag it (F06's `2^n > n^{10}`), put the tag beside the stone or at the top of the line yourself. Not every dashed line is a milestone: F06's sea level is a separate `DashedLine` you draw.
- **Chip:** it is 1.24 × 0.5. Amber means lit (on the rail), slate/HAIR means dim (F21's start), and blue is a newcomer (F21's `3n^2 + 5n`, use `w=1.9`).

## The growth rail, scene by scene

The rail stands at x = 5.92 when it is in. It waits off-screen 2.7 units to the right. Its body runs from y = −3.12 to about 3.2. It has ten slots, 0.6 apart, given by `RAIL_ORDER`, slowest at the bottom:

| slot | tex | slot y |
|---|---|---|
| 0 | `\lg^* n` | −2.76 |
| 1 | `\lg n` | −2.16 |
| 2 | `\lg^2 n` | −1.56 |
| 3 | `\sqrt n` | −0.96 |
| 4 | `n` | −0.36 |
| 5 | `n^2` | 0.24 |
| 6 | `n^3` | 0.84 |
| 7 | `F_n` | 1.44 |
| 8 | `2^n` | 2.04 |
| 9 | `n!` | 2.64 |

When the rail is in, the chips span x from 5.30 to 6.54. Keep everything else left of x = 5.1.

`GrowthRail("F09")` holds every chip placed before F09 (taken from `RAIL_PLACED`), all lit and off-screen. This is how the rail "keeps" its chips between scenes:

| scene | on the rail at the start | this scene clicks on (cue from the outline) |
|---|---|---|
| F05 (done) | nothing | `n`, `n^2`, `n^3` (debut; on "some constant k.") |
| F06 | `n`, `n^2`, `n^3` | `2^n` (on "for good.", about 36.2 s of 37.3 s) |
| F07, F08 | + `2^n` | none (no rail) |
| F09 | `n`, `n^2`, `n^3`, `2^n` | `\lg n`, `\lg^2 n`, then `\sqrt n` (on "stays ahead.", about 35.8 s of 37.4 s) |
| F10, F11 | + `\lg n`, `\lg^2 n`, `\sqrt n` (7) | none. F10 has the ring, so the rail stays out |
| F12 | 7 chips | `n!` (on "about n log n.", about 30.1 s of 31.8 s) |
| F13 | 8 chips | none |
| F14 | 8 chips | `\lg^* n` at the very bottom (on "at most five.", about 36.6 s of 38.0 s) |
| F15–F17 | 9 chips | none. F16 has the ring, so the rail stays out |
| F18 | 9 chips | `F_n`, tagged `\approx \phi^n / \sqrt5` (on "exponentially,", about 31.8 s of 35.1 s) |
| F19, F20 | all 10 | none |
| F21 | `GrowthRail("all", state="dim")`, slid in on "has a rung." | chips light by name, then the newcomer joins `n^2` |

The usual pattern, from F05:

```python
rail = GrowthRail("F06")
self.add(rail)                       # off-screen; add it early, e.g. at the scene start
self.at("w:for good")
self.play(rail.slide_in(0.5))
self.play(rail.click("2^n"), run_time=self.fit(0.7, self.tm["duration"] + 0.25))
self.finish()
```

- **Build `rail.click(...)` after `slide_in` has played.** `click` and `slot` read the rail's position at the moment you call them. Before the slide, that position is off-screen.
- **Timing:** one click takes about 0.62 s. With n chips and the default lag, the clicks take about 0.62 + 0.28·(n−1) s. Pass `run_time=` to squeeze them. In F09 and F14 the cue comes about 1.5 s before the end. Slide the rail in on an earlier word (F09: just after the "pulls ahead" row has set; F14: "is at most") so the clicks land on the cue word, or squeeze the clicks with `run_time=`.
- **Sliding out:** the outline says the rail slides out again. Every rail scene places its chips in its last 1–2 s, though, and F05 doesn't slide out (no room). Slide out only if at least 0.8 s remain after the clicks. Otherwise leave the rail in. The next scene opens without it.
- **F18's tag:** after the click, `X(r"\approx \phi^n/\sqrt5", color=AMBER, size=30).next_to(rail.chip("F_n"), LEFT, buff=0.15)`. Its right edge must stay left of 5.1. Check that it clears `2^n` at y 2.04 and `n^3` at y 0.84.
- **F21:** `rail = GrowthRail("all", state="dim")` gives all ten chips dim and off-screen. Slide it in, then light each chip with `rail.chip(tex).animate.set_state("lit")`. The green brackets go just left of the chips (x ≈ 5.15). For the newcomer, see the clamp section below. "The title writes under the rail" can't be meant literally, because the rail is full height. Put the title left of the rail, low down, for example left-aligned at x ≈ 0.5, y ≈ −2.8.

## The clamp (F21 callback)

F01 used the clamp on axes. F21 uses it free. `Clamp(top=p, bottom=q)` puts the jaw faces at scene points p and q. The spine is on the left, at `face_x - clamp.w`. `close_on(chip)` sets `w = max(0.62, chip.width/2 + 0.22)` so the spine clears the chip, starts the jaws 0.6 wider on each side, and closes them onto the chip's top and bottom at its centre x. The jaws are `clamp.upper` and `clamp.lower`. Each is a VGroup of `(arm, face)`.

To carry the clamp and chip together to the rail, use one `UpdateFromAlphaFunc` that re-seats the clamp at each step. Don't use `.animate.shift`, because `_p_up` / `_p_lo` would then be stale for any later re-seat:

```python
p_up, p_lo = cl._p_up.copy(), cl._p_lo.copy()
c0 = chip.get_center()
d = target_center - c0                     # next to rail.chip("n^2"), at y 0.24
def carry(m, a):
    m.seat_points(p_up + a * d, p_lo + a * d)
self.play(UpdateFromAlphaFunc(cl, carry), chip.animate.move_to(c0 + d), run_time=0.9)
```

`target_center` for the blue chip (w 1.9): x = `rail.chip("n^2").get_left()[0] - 0.2 - 0.95` (about 4.15), y = 0.24. Its right edge then sits at 5.1, and the clamp's spine near x ≈ 4.15 − w (w = 1.17 for this chip), clear of everything else.

Labels: put `4n^2` above the upper jaw and `3n^2` below the lower jaw (`next_to(cl.upper, UP, buff=0.1)`), in teal at size 26–28. For the small milestone, use `Milestone(5, scale=0.8).plant_at(top_center, line_to=None)`. It is a stone with no axes. Put it left of the spine or under the lower label, with *from n = 5 on* as a `note`.

## The tower (F14, recalled in F16)

`Tower(k)` stacks k storeys bottom-up: 0.5 squares with gap 0.06, blue rims, and a mono "2" in each. Its height is k·0.56 − 0.06. `move_to` it where you like. The bottom storey stays at the bottom after knocks, because the rest drop down.

`knock()` makes the bottom storey flash lilac and slide out 0.7 to the right while it fades. The rest drop one storey. A lone storey flashes and its 2 becomes 1. Knocks move by increments, so you can chain them in `Succession` or `LaggedStart`, or play them one per cue word (F14 s2: "sixteen", "four", "two", "one"). `t.storeys` lists the standing storeys. Knocked storeys stay in the group at opacity 0, which is harmless.

`tower_tex(k)` gives `2^{2^{...}}` for labels above the tower. `tower_value(k)` gives `2`, `4`, `16`, `65{,}536`, `2^{65{,}536}` for k = 1..5.

F16's callback uses the same five-storey tower: `Tower(5)`, the same look. Scale it down if you need to with `Tower(5, s=0.38)`, not with `.scale()`, so the digit stays at least size 20 (size = 56·s, so s ≥ 0.36).

Tested: five chained knocks take Tower(5) down to a single "1".

## The thirty functions (F19, recalled in F20)

`thirty_scatter()` lays the thirty functions out on a jittered 6 × 5 grid in slate at size 30. The layout is the same on every call (seed 3), and the group is in `THIRTY` order with `m.tex` on each member. F19 opens on it. F20 must start from the same picture: build `thirty_scatter()` again, and if F19 moves its five disguised functions forward, F19 should send them back by its end if time allows. `RUNGS` lists the 24 rungs fastest first. A rung with two members is a class of two, shown side by side with an amber `=`. Kit asserts check that `RUNGS` holds the same thirty functions as `THIRTY`.

## Layout conventions in F01–F05

- **Chrome:** the section pill is top-left and the progress bar sits at y −3.56, both from `Base`. Keep content within x ∈ [−6.66, 6.66] and y ∈ [−3.25, 3.05].
- **Formulas and rules:** top-left, left-aligned at x ≈ −6.3 (`move_to([-6.3, y, 0], aligned_edge=LEFT)`). Main rules are size 40–48. Stacked results are size 34–38, about 0.75 apart, going down.
- **Colours** (OUTLINE §0): f(n) and the function under study are blue. Answers, classes and Θ/O/Ω lines are amber. Bounds, constants (c, n₀), readouts and measurements are teal. Operations (the lever, knocks, machines) are lilac. Plain numbers are paper (`N`). Frames, rails, rungs and unlit things are slate. Checks use `check()` (green ✓) placed right of the line they confirm.
- **Readouts:** use teal mono `N(...)` for numbers, or teal `X(...)` for fractions such as `\frac{p(100)}{100^4} \approx 0.04`. Use ≈ when rounded.
- **Labels:** put *for example* / *illustration* on every invented picture, with `note("for example")` beside or under it (F01's curve, F05's polynomial).
- **Sizes:** everything is size 20 or more, and that includes things you shrink. In F02 the panels shrink to 0.6, so their tick numbers and notes are faded out in the target.
- **Plots:** axes usually sit bottom-left or across the lower two-thirds, with labels at the right ends of the curves (buff about 0.3). F01's axes are 6.3 × 3.9 with the origin at (−5.1, −2.45).
- **The ring** (F10, F16) sits top-right at (6.16, 3.12) with radius 0.42. While it's up, nothing else may be in x > 5.4, y > 2.4. The rail must be out.
- **Typography:** don't use `½` in mono (write `1/2` or `\tfrac12`). Use `\Rightarrow` (⇒), never `\Longrightarrow`. Never put "the book" or "chapter" on screen.

## Gotchas met in F01–F05

- **`.animate`** builds its target when you access it. Don't `.animate` the rail, clamp or tower; use their methods, which move by increments. `chip.animate.set_state(...)` is fine.
- **`set_opacity`** on a group that holds unfilled curves fills them. Use `.fade(x)` on a copy as a Transform target, or set opacity on members one by one. `Indicate(group)` overrides any opacity change you run on its members at the same time.
- **`FadeOut` / `FadeIn`** default to 1 s each. Inside an `AnimationGroup` the group lasts as long as its longest member, so give each one a `run_time`, or the next `at()` will be late.
- **`at()` lateness:** `at()` warns when it starts late and errors past 0.3 s. Use `self.fit(rt, next_key)` for run times that must end before the next cue. To end on the last frame, use `self.fit(rt, self.tm["duration"] + 0.25)` (numeric keys work). Never hard-code seconds.
- **Word keys:** `"w:ceiling#3"` is the third time "ceiling" is spoken. A phrase is timed to its first word. Use `tools/words.py F06` to list the words.
- **FadeOut** resets a mobject after removing it. The clamp's `seat()` rebuilds the jaw geometry before fading it back in, so call `seat()` rather than `FadeIn(cl.lower)`.
- **Renders:** render with `MEDIA=media_<you> tools/render.sh preview F06`. Make stills with `MEDIA=media_<you> $PY tools/stills.py extract F06` and a contact sheet with `$PY tools/stills.py sheet <out.jpg> F06`. Never run two renders in one media dir at the same time.
