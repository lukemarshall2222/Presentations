"""Shared Manim kit for one video (template: tools/manim/template/kit.py, from The Slower Computer Wins).

Palette, fonts, text helpers, the chrome (section pill + progress bar), the countdown ring, and the timing helpers that
pin every step to the narration (timing.json: estimated by tools/estimate.py until the voiceover is recorded,
then built by tools/timing.mjs from audio/FNN.js).

Timing keys, for self.at(key), self.room(key) and self.fit(rt, key):
  's2'              a narration cue
  'w:factorial'     the next spoken word (or phrase) after the clock, matched without case or punctuation
  'w:one#2'         the 2nd occurrence of a word in the scene, wherever the clock is
  'w:ten million'   a phrase: the time of its first word
  4.5               an absolute time in seconds
Scenes key steps to words, never to timestamps, so they survive the switch from estimated to recorded timing.
"""
import json
import math
import re
from pathlib import Path

import manimpango
import numpy as np
from manim import *

ROOT = Path(__file__).resolve().parent
for _f in ("Figtree", "JetBrainsMono", "NotoSans"):
    manimpango.register_font(str(ROOT / "fonts" / f"{_f}.ttf"))
TIMING = json.loads((ROOT / "timing.json").read_text())

# ---------------------------------------------------------------- palette
BG = "#16181d"
INK = "#ebe7e0"
DIM = "#8b919c"
HAIR = "#343a46"
GRID = "#262b34"
AXIS = "#4a505c"
PAPER = "#c9ced6"
SLATE = "#9aa3b5"
BLUE = "#6aa9ff"
AMBER = "#ffbf5e"
TEAL = "#5fd3e0"
LILAC = "#b39dff"
RED = "#ff6b6b"
GREEN = "#5fd99a"
KRAFT = "#b08a5a"     # shipping labels and parcels (the depot)

SANS = "Figtree"
MONO = "JetBrains Mono"
NOTO = "Noto Sans"

config.background_color = BG

# safe area: ~60 px (0.44 u) from every edge at 1920x1080
SAFE_X = 6.66
SAFE_TOP = 3.05      # below the section pill
SAFE_BOT = -3.25     # above the progress bar

VIDEO = json.loads((ROOT / "video.json").read_text())   # title, slug, sections
SECTIONS = [tuple(x) for x in VIDEO["sections"]]
NFRAMES = sum(c for _, c in SECTIONS)

_NOTO_CHARS = set("⟨⟩≤≥≈⇒≠·…−×→∞√µ²³⁰¹⁴⁵⁶⁷⁸⁹ⁿ₁₂%")


# ---------------------------------------------------------------- text
def T(s, size=26, color=INK, weight=NORMAL, slant=NORMAL, font=SANS):
    """Prose in Figtree. Symbols Figtree lacks fall to Noto Sans."""
    t2f = {ch: NOTO for ch in set(s) if ch in _NOTO_CHARS}
    return Text(s, font=font, font_size=size, color=color, weight=weight, slant=slant, t2f=t2f)


def N(s, size=26, color=PAPER, weight=NORMAL):
    """Numbers and readouts in JetBrains Mono (ASCII minus becomes U+2212)."""
    s = str(s).replace("-", "−")
    return Text(s, font=MONO, font_size=size, color=color, weight=weight)


def X(*tex, color=INK, size=40, **kw):
    """Maths in MathTex, with an explicit colour."""
    m = MathTex(*tex, font_size=size, **kw)
    m.set_color(color)
    return m


def note(s, size=20, color=DIM):
    """Dim italic tag: *for example*, *illustration*."""
    return T(s, size=size, color=color, slant=ITALIC)


_FLAT = set("acemnorsuvwxzABCDEFHIKLMNORSTUVWXZ0123456789")


def _baseline_text(t, s):
    chars = [c for c in s if not c.isspace()]
    for i, c in enumerate(chars):
        if c in _FLAT and i < len(t):
            return t[i].get_bottom()[1]
    return t.get_bottom()[1]


def mixed(*parts, size=26, color=INK, tex_size=None, slant=NORMAL, buff=0.07):
    """A caption mixing prose and maths: parts in $...$ are MathTex, the rest Figtree, on one baseline."""
    tex_size = tex_size or size * 1.45
    mobs, bases = [], []
    for p in parts:
        if p.startswith("$") and p.endswith("$"):
            m = MathTex(p[1:-1], font_size=tex_size).set_color(color)
            mobs.append(m)
            bases.append(m[0][0].get_bottom()[1])
        else:
            lead, trail = p.startswith(" "), p.endswith(" ")
            t = T(p.strip(), size=size, color=color, slant=slant)
            t.lead, t.trail = lead, trail
            mobs.append(t)
            bases.append(_baseline_text(t, p.strip()))
    g = VGroup()
    x = 0
    space = size * 0.0065
    for i, (m, b) in enumerate(zip(mobs, bases)):
        m.shift(-b * UP)
        if i == 0:
            m.shift((x - m.get_left()[0]) * RIGHT)
        else:
            prev = mobs[i - 1]
            gap = space if (getattr(m, "lead", False) or getattr(prev, "trail", False)) else buff
            m.shift((prev.get_right()[0] + gap - m.get_left()[0]) * RIGHT)
        g.add(m)
    return g.move_to(ORIGIN)


# ---------------------------------------------------------------- marks and boxes
def check(color=GREEN, s=0.32):
    m = VMobject(stroke_color=color, stroke_width=5)
    m.set_points_as_corners([[-0.5, 0.05, 0], [-0.15, -0.35, 0], [0.5, 0.4, 0]])
    return m.scale(s / 0.9)


def cross(color=RED, s=0.28):
    return VGroup(Line([-1, -1, 0], [1, 1, 0]), Line([-1, 1, 0], [1, -1, 0])).set_stroke(color, 5).scale(s / 2)


def card(mob, pad=0.3, color=SLATE, fill=GRID, opacity=1.0, r=0.16, stroke=1.6):
    box = RoundedRectangle(corner_radius=r, width=mob.width + 2 * pad, height=mob.height + 2 * pad)
    box.set_stroke(color, stroke).set_fill(fill, opacity).move_to(mob)
    return VGroup(box, mob)


def method_card(text, w=2.6, h=0.62, size=24, color=LILAC):
    """A lilac method card: an algorithm's name on a slotted card."""
    box = RoundedRectangle(corner_radius=0.1, width=w, height=h).set_stroke(color, 2.4).set_fill(color, 0.14)
    return VGroup(box, T(text, size=size, color=color).move_to(box))


def label_tag(text, size=20, color=KRAFT):
    """A shipping label (the depot's tag): a kraft-coloured tag with a punched hole."""
    t = T(text, size=size, color=INK)
    box = RoundedRectangle(corner_radius=0.06, width=t.width + 0.5, height=t.height + 0.26)
    box.set_stroke(color, 2).set_fill(color, 0.35)
    hole = Circle(radius=0.045).set_stroke(color, 1.6).set_fill(BG, 1).move_to(box.get_left() + 0.13 * RIGHT)
    t.move_to(box).shift(0.08 * RIGHT)
    return VGroup(box, hole, t)


def boxed(mob, color=TEAL, buff=0.16, stroke=3):
    return SurroundingRectangle(mob, color=color, buff=buff, corner_radius=0.1, stroke_width=stroke)


def bg_rect(mob, buff=0.12, opacity=0.92):
    return BackgroundRectangle(mob, color=BG, fill_opacity=opacity, buff=buff, corner_radius=0.08)


def dot(pt, color=BLUE, r=0.08):
    return Dot(pt, radius=r, color=color)


def caption(s, y=-2.85, size=24, color=DIM):
    """A one-line caption above the progress bar."""
    return T(s, size=size, color=color).move_to([0, y, 0])


# ---------------------------------------------------------------- chrome
def section_of(fid):
    n = int(fid[1:])
    k = 0
    for i, (name, cnt) in enumerate(SECTIONS):
        if n <= k + cnt:
            return i, name, n - 1
        k += cnt
    raise ValueError(fid)


def chrome(fid):
    si, name, idx = section_of(fid)
    label = T(name, size=19, color=INK)
    pill = RoundedRectangle(corner_radius=0.22, width=label.width + 0.5, height=0.44)
    pill.set_stroke(SLATE, 1.4, opacity=0.7).set_fill(SLATE, 0.16)
    label.move_to(pill)
    back = pill.copy().set_stroke(width=0).set_fill(BG, 1)
    pg = VGroup(back, pill, label)
    pg.move_to([-SAFE_X + pg.width / 2, 3.56 - 0.22, 0])
    total = 2 * SAFE_X
    sg, gg = 0.035, 0.13
    ng = len(SECTIONS)
    w = (total - (ng - 1) * gg - (NFRAMES - ng) * sg) / NFRAMES
    bar = VGroup()
    x = -SAFE_X
    k = 0
    for gi, (_, cnt) in enumerate(SECTIONS):
        for j in range(cnt):
            col, op = (SLATE, 0.55) if k < idx else (BLUE, 1.0) if k == idx else (HAIR, 1.0)
            r = Rectangle(width=w, height=0.055).set_stroke(width=0).set_fill(col, op)
            r.move_to([x + w / 2, -3.56, 0])
            bar.add(r)
            x += w + (sg if j < cnt - 1 else gg)
            k += 1
    return VGroup(pg, bar)


# ---------------------------------------------------------------- this video's recurring elements
# One class or function each, used by every scene that shows them. KIT_NOTES.md has a usage line for each.
BLUE_DEEP = "#3b7be0"    # S0.1's bar: the leading term 2n²
BLUE_PALE = "#b8d6ff"    # S0.1's bar: the constant term 1
CONSTS = {"c", "c_1", "c_2", "n_0", "c'"}     # pieces drawn teal in a SetDef
BOUNDS_W, F_W = 3.5, 4.5                      # stroke widths: bounds c·g(n) (teal) and the function f(n) (blue)


def grouped(v):
    """An integer with comma grouping, for JetBrains Mono readouts: 1048576 -> '1,048,576'."""
    return f"{v:,}"


def rewrite(old, new, run_time=0.8):
    """A formula re-written in place: the old one fades as the new one writes. (No matching transform: the outline
    bans terms gliding between formulas.) Put `new` where `old` is before calling."""
    return AnimationGroup(FadeOut(old, run_time=0.45 * run_time), Write(new, run_time=run_time))


def member_in(eq_glyph, size=36):
    """The small lilac ∈ floated over an equals sign (S1.2, S3.1). Returns the mark, already placed; play it with
    FadeIn(mark, shift=0.25 * UP)."""
    return X(r"\in", color=LILAC, size=size).next_to(eq_glyph, UP, buff=0.2)


# ---- axes and plotted functions
def fn_axes(x_range, y_range, x_length, y_length, xt=(), yt=(), xl=None, yl=None, numbers=True,
            x_label="n", y_label=None, label_size=20, tips=True, over=0.05):
    """The shared axes for every plotted function: AXIS-grey lines (2.4) with small tips, crossing at (0, 0); short
    ticks at the values in xt and yt; tick labels in JetBrains Mono (comma-grouped, DIM, size 20) at the values in
    xl and yl (default: all ticks); an italic n just right of the n-axis tip (leave ~0.35 u there).
    The axes run `over` (5 %) past the data ranges, so the last tick is not under the tip: x_length and y_length
    are the drawn lengths. .data_x and .data_y keep the data ranges (fplot clips to them).
    numbers=False draws the plain, unnumbered frame of the *illustration* plots (S1.2, S2.3, S2.4).
    Extra parts: .ticks .xlabels .ylabels .nlabel (.ylabel if y_label)."""
    cfg = dict(stroke_color=AXIS, stroke_width=2.4, include_ticks=False, include_tip=tips,
               tip_width=0.15, tip_height=0.15)
    x0, x1 = x_range
    y0, y1 = y_range
    X1, Y1 = x1 + over * (x1 - x0), y1 + over * (y1 - y0)
    ax = Axes(x_range=[x0, X1, X1 - x0], y_range=[y0, Y1, Y1 - y0],
              x_length=x_length, y_length=y_length, axis_config=cfg)
    ax.data_x, ax.data_y = (x0, x1), (y0, y1)
    ax.ticks, ax.xlabels, ax.ylabels = VGroup(), VGroup(), VGroup()
    xl = xt if xl is None else xl
    yl = yt if yl is None else yl
    for v in xt:
        p = ax.c2p(v, 0)
        ax.ticks.add(Line(p + 0.07 * DOWN, p + 0.07 * UP).set_stroke(AXIS, 2.2))
    for v in yt:
        p = ax.c2p(0, v)
        ax.ticks.add(Line(p + 0.07 * LEFT, p + 0.07 * RIGHT).set_stroke(AXIS, 2.2))
    if numbers:
        for v in xl:
            ax.xlabels.add(N(grouped(v), size=label_size, color=DIM).next_to(ax.c2p(v, 0), DOWN, buff=0.14))
        for v in yl:
            ax.ylabels.add(N(grouped(v), size=label_size, color=DIM).next_to(ax.c2p(0, v), LEFT, buff=0.14))
    ax.nlabel = X(x_label, color=DIM, size=32).next_to(ax.x_axis.get_end(), RIGHT, buff=0.1)
    ax.add(ax.ticks, ax.xlabels, ax.ylabels, ax.nlabel)
    if y_label:
        ax.ylabel = X(y_label, color=DIM, size=28).next_to(ax.y_axis.get_end(), RIGHT, buff=0.14)
        ax.add(ax.ylabel)
    return ax


def _span(f, a, b, lo, hi, samples=800):
    """The x-interval inside [a, b] where lo <= f(x) <= hi (functions here leave the box at most once at each end)."""
    xs = np.linspace(a, b, samples + 1)
    ok = [lo - 1e-9 <= f(x) <= hi + 1e-9 for x in xs]
    if True not in ok:
        raise ValueError("the function never enters the axes' y-range")
    i, j = ok.index(True), len(ok) - 1 - ok[::-1].index(True)

    def edge(u, v):          # u outside, v inside
        for _ in range(50):
            m = (u + v) / 2
            if lo - 1e-9 <= f(m) <= hi + 1e-9:
                v = m
            else:
                u = m
        return v
    return (edge(xs[i - 1], xs[i]) if i > 0 else a), (edge(xs[j + 1], xs[j]) if j < samples else b)


def fplot(ax, f, x_range=None, color=BLUE, width=None, dashed=False, dash=0.16):
    """A function on fn_axes, cut where it leaves the axes' y-range so it never pokes out of the box. Blue f(n) at
    width 4.5, teal bounds at 3.5 (pass width to override). dashed=True gives a 'ghost' curve (a DashedVMobject;
    its solid source is .solid, so get_area can still use it)."""
    a, b = x_range if x_range is not None else ax.data_x
    a, b = _span(f, a, b, *ax.data_y)
    width = width if width is not None else (F_W if color == BLUE else BOUNDS_W)
    g = ax.plot(f, x_range=[a, b, (b - a) / 200], color=color, stroke_width=width)
    if not dashed:
        return g
    pts = g.get_anchors()
    length = float(np.sum(np.linalg.norm(np.diff(pts, axis=0), axis=1)))
    d = DashedVMobject(g, num_dashes=max(6, int(length / dash)), dashed_ratio=0.55)
    d.solid = g
    return d


def tag_at(ax, x, y, tex, color=TEAL, direction=RIGHT, buff=0.12, size=30):
    """A MathTex label beside the data point (x, y): names a curve at its end, e.g. tag_at(ax, 20, 200, r'c_2 n^2')."""
    return X(tex, color=color, size=size).next_to(ax.c2p(x, y), direction, buff=buff)


# ---- recurring element 3: the n0 milestone
def _dome(w, h):
    """A stone outline: a w-wide box h tall with a half-round top, bottom edge at y = 0."""
    r = w / 2
    m = VMobject()
    m.start_new_path(np.array([-r, 0, 0]))
    m.add_line_to(np.array([-r, h - r, 0]))
    m.append_points(Arc(radius=r, start_angle=PI, angle=-PI, arc_center=[0, h - r, 0]).points)
    m.add_line_to(np.array([r, 0, 0]))
    m.add_line_to(np.array([-r, 0, 0]))
    return m


class Milestone(VGroup):
    """Recurring element 3, the n₀ milestone: a rounded teal stone with n_0 cut in it (and its value once known),
    standing just under the n-axis at n in place of a tick label, with a dashed teal line rising from the axis
    to `top` (default: the top of the y-range). Parts: .stone (shape + text), .line.

        ms = Milestone(ax, 7, value=7)
        self.play(ms.plant())                  # the stone drops in, then the line rises (0.8 s)
        self.play(ms.slide_to(100))            # slide along the axis (S2.3: two milestones merge)
        self.play(ms.relabel(100))             # cut a new value into the stone
    """

    def __init__(self, ax, n, value=None, top=None, label=r"n_0", color=TEAL):
        super().__init__()
        self.ax, self.n, self.color, self.label = ax, n, color, label
        self.top = ax.data_y[1] if top is None else top
        self.stone = self._stone(value)
        self.line = DashedLine(ax.c2p(n, 0), ax.c2p(n, self.top), dash_length=0.09, dashed_ratio=0.55)
        self.line.set_stroke(color, 2.4, opacity=0.85)
        self.add(self.line, self.stone)

    def _stone(self, value):
        txt = VGroup(X(self.label, color=self.color, size=28))
        if value is not None:
            txt.add(N(grouped(value) if isinstance(value, int) else str(value), size=20, color=self.color))
        txt.arrange(DOWN, buff=0.07)
        w = max(0.6, txt.width + 0.26)
        h = txt.height + 0.22 + 0.32 * w
        shape = _dome(w, h).set_stroke(self.color, 2.4).set_fill(self.color, 0.13)
        txt.move_to([0, (h - 0.3 * w) / 2 + 0.02, 0])
        g = VGroup(shape, txt)
        g.next_to(self.ax.c2p(self.n, 0), DOWN, buff=0.07)
        return g

    def plant(self, run_time=0.8):
        return Succession(FadeIn(self.stone, shift=0.3 * DOWN, run_time=0.45 * run_time),
                          Create(self.line, run_time=0.55 * run_time))

    def slide_to(self, n):
        d = self.ax.c2p(n, 0) - self.ax.c2p(self.n, 0)
        self.n = n
        return self.animate.shift(d)

    def relabel(self, value):
        new = self._stone(value)
        old = self.stone
        self.remove(old)
        self.stone = new
        self.add(new)
        return ReplacementTransform(old, new)


# ---- the guard rails (S1.2; recalled in S2.3; icon in S2.1)
class Rails(VGroup):
    """Two teal guard rails along lower(n) and upper(n) on fn_axes: each a double beam with short posts on its
    outer side, labelled at its right end. Either function may be None (a lone floor or ceiling).
    Parts: .lower .upper (each VGroup(beam, beam2, posts, label) with .beam, .label).

        rails = Rails(ax, lambda n: 0.6 * g(n), lambda n: 1.5 * g(n))
        self.play(rails.draw())                 # the rails draw left to right (1 s)
        Rails.icon()                            # S2.1's small guard-rail icon; Rails.icon(lower=False) is a ceiling
    """

    def __init__(self, ax, lower=None, upper=None, x_range=None, posts=11, labels=(r"c_1 g(n)", r"c_2 g(n)"),
                 color=TEAL, label_size=30):
        super().__init__()
        self.ax = ax
        a, b = x_range if x_range is not None else ax.data_x
        self.lower = self.upper = None
        for f, out, lab, name in ((lower, DOWN, labels[0], "lower"), (upper, UP, labels[1], "upper")):
            if f is None:
                continue
            beam = fplot(ax, f, (a, b), color=color, width=4.5)
            beam2 = fplot(ax, f, (a, b), color=color, width=1.6).shift(0.08 * out)
            x0, x1 = beam.t_min, beam.t_max
            ps = VGroup(*[Line(ax.c2p(x, f(x)), ax.c2p(x, f(x)) + 0.19 * out).set_stroke(color, 2.4)
                          for x in np.linspace(x0, x1, posts)])
            lb = X(lab, color=color, size=label_size).next_to(beam.get_end(), RIGHT, buff=0.14) if lab else VGroup()
            rail = VGroup(beam, beam2, ps, lb)
            rail.beam, rail.label, rail.posts = beam, lb, ps
            setattr(self, name, rail)
            self.add(rail)

    def draw(self, run_time=1.0):
        anims = []
        for r in (self.lower, self.upper):
            if r is not None:
                anims.append(Succession(AnimationGroup(Create(r.beam), Create(r[1]), Create(r.posts, lag_ratio=1),
                                                       run_time=0.8 * run_time),
                                        FadeIn(r.label, run_time=0.2 * run_time)))
        return AnimationGroup(*anims)

    @staticmethod
    def icon(w=1.3, lower=True, upper=True, color=TEAL):
        """A small picture of the rails: straight rails with posts, and a blue wavy f between them."""
        g = VGroup()
        for y, out, on in ((-0.32, DOWN, lower), (0.32, UP, upper)):
            if not on:
                continue
            g.add(Line([-w / 2, y, 0], [w / 2, y, 0]).set_stroke(color, 3.5))
            g.add(Line([-w / 2, y, 0], [w / 2, y, 0]).set_stroke(color, 1.2).shift(0.06 * out))
            g.add(*[Line([x, y, 0], [x, y, 0] + 0.12 * out).set_stroke(color, 2) for x in np.linspace(-w / 2, w / 2, 5)])
        wave = FunctionGraph(lambda x: 0.1 * math.sin(7 * x / w), x_range=[-w / 2, w / 2]).set_stroke(BLUE, 3)
        return VGroup(g, wave)


# ---- notation cards: the five set definitions
_DEFS = {
    "Theta": (r"\Theta", [r"\text{there exist positive }", "c_1", r",\, ", "c_2", r",\, ", "n_0"],
              [r"0 \le ", "c_1", r" g(n) \le ", "f(n)", r" \le ", "c_2", r" g(n) \text{ for all } n \ge ", "n_0"]),
    "O": (r"O", [r"\text{there exist positive }", "c", r",\, ", "n_0"],
          [r"0 \le ", "f(n)", r" \le ", "c", r"\, g(n) \text{ for all } n \ge ", "n_0"]),
    "Omega": (r"\Omega", [r"\text{there exist positive }", "c", r",\, ", "n_0"],
              [r"0 \le ", "c", r"\, g(n) \le ", "f(n)", r" \text{ for all } n \ge ", "n_0"]),
    "o": (r"o", [r"\text{for every }", "c", r" > 0 \text{ there is }", "n_0"],
          [r"0 \le ", "f(n)", r" < ", "c", r"\, g(n) \text{ for all } n \ge ", "n_0"]),
    "omega": (r"\omega", [r"\text{for every }", "c", r" > 0 \text{ there is }", "n_0"],
              [r"0 \le ", "c", r"\, g(n) < ", "f(n)", r" \text{ for all } n \ge ", "n_0"]),
}


def _paint(m, pieces, base):
    for sm, p in zip(m, pieces):
        sm.set_color(TEAL if p.strip() in CONSTS else BLUE if p.strip() == "f(n)" else base)
    return m


class SetDef(VGroup):
    """A notation card: one of the five set definitions, split over two lines as the source writes them.
      head: name(g(n)) = { f(n) : <lead> such that … }   amber, f(n) blue, constants teal
      cond: the condition the … stands for, left-aligned under the head; ink, same colours
    kind is "Theta", "O", "Omega", "o" or "omega". lead=False gives the short head  name(g(n)) = { f(n) : … }.
    Parts: .head (MathTex; pieces [name(g(n)) = \\{\\,] [f(n)] [\\,:\\,] [lead…] [such that … \\}]), .lead (VGroup of
    the lead pieces, by index: Theta's are 'there exist positive', c_1, ',', c_2, ',', n_0), .tail (the last
    piece), .cond (MathTex pieces). Build one, place it, then Write(d.head) and Write(d.cond) in separate steps.

        d = SetDef("O", lead=False).to_corner(UL)      # O(g(n)) = { f(n) : … }   with its condition under it
    """

    def __init__(self, kind="Theta", lead=True, cond=True, size=34, color=AMBER, cond_size=None):
        super().__init__()
        name, lead_p, cond_p = _DEFS[kind]
        lead_p = lead_p if lead else []
        tail = r"\text{ such that } \dots\,\}" if lead else r"\dots\,\}"
        pieces = [name + r"(g(n)) = \{\,", "f(n)", r"\,:\,"] + lead_p + [tail]
        self.head = _paint(MathTex(*pieces, font_size=size), pieces, color)
        self.lead = VGroup(*self.head[3:3 + len(lead_p)])
        self.tail = self.head[-1]
        self.add(self.head)
        self.cond = None
        if cond:
            self.cond = _paint(MathTex(*cond_p, font_size=cond_size or size), cond_p, INK)
            self.cond.next_to(self.head, DOWN, buff=0.22, aligned_edge=LEFT).shift(0.55 * RIGHT)
            self.add(self.cond)


# ---- S0.1's bar (recalled in S6.1)
class LeadBar(VGroup):
    """One bar, `width` wide, split among the terms 2n², 3n and 1 of 2n² + 3n + 1 in proportion to their values
    at n, in three blue tints (deep, mid, pale). A segment is never drawn narrower than 0.02.
    Parts: .segs (three Rectangles, left to right). LeadBar.terms(n) -> (2n², 3n, 1).

        bar = LeadBar(n=10, width=10)
        self.play(bar.animate.set_n(100), run_time=1)     # re-proportion in place (keeps its width)
        self.play(bar.drop_slivers())                     # 3n and 1 tint red and fall off the right end
    """
    TINTS = (BLUE_DEEP, BLUE, BLUE_PALE)

    def __init__(self, n=10, width=10.0, height=0.56):
        super().__init__()
        self.segs = VGroup(*[Rectangle(width=width / 3, height=height).set_stroke(width=0).set_fill(c, 1)
                             for c in self.TINTS]).arrange(RIGHT, buff=0)
        self.add(self.segs)
        self.set_n(n)

    @staticmethod
    def terms(n):
        return (2 * n * n, 3 * n, 1)

    def widths(self, n, total):
        t = self.terms(n)
        s = sum(t)
        w = [max(0.02, total * v / s) for v in t]
        w[0] = total - w[1] - w[2]
        return w

    def set_n(self, n):
        left, y = self.segs.get_left()[0], self.segs.get_center()[1]
        total = sum(s.width for s in self.segs)
        x = left
        for seg, w in zip(self.segs, self.widths(n, total)):
            seg.stretch_to_fit_width(w)
            seg.move_to([x + w / 2, y, 0])
            x += w
        return self

    def drop_slivers(self, run_time=1.0):
        return AnimationGroup(*[Succession(s.animate(run_time=0.35 * run_time).set_fill(RED),
                                           FadeOut(s, shift=0.5 * RIGHT + 0.8 * DOWN, run_time=0.65 * run_time))
                                for s in self.segs[1:]], lag_ratio=0.12)


def growth_shape(start, w=1.1, h=1.5, color=AMBER):
    """The small amber parabola that rises from the bar's right end at the end of S0.1 (and opens S0.2):
    the shape that is left. `start` is its lowest point."""
    return FunctionGraph(lambda x: h * (x / w) ** 2, x_range=[0, w]).set_stroke(color, 4.5).shift(np.array(start))


# ---- S1.3's sandwich and band (recalled in S6.1)
class Sandwich(VGroup):
    """S1.3's figure: f(n) = ½n² − 3n on fn_axes (n 0–20, ticks every 5; y −10–200, ticks every 50), its bounds
    n²/14 and n²/2 (teal), the n₀ milestone at 7, and the band between the bounds from n₀ on (get_area).
    Parts: .ax .f (blue, z 3) .upper .lower (teal, z 2) .ms (Milestone, value 7). Nothing is added to the group
    but .ax: scenes bring the parts in themselves.

        sw = Sandwich(x_length=7.0, y_length=4.7).shift(...)
        band, grow = sw.reveal(run_time=1.2)     # the band, and the animation that fills it from 7 rightward
        self.play(grow)
    """
    N0, X1 = 7, 20

    @staticmethod
    def fn(n):
        return 0.5 * n * n - 3 * n

    @staticmethod
    def lo(n):
        return n * n / 14

    @staticmethod
    def hi(n):
        return n * n / 2

    def __init__(self, x_length=7.0, y_length=4.7, numbers=True):
        super().__init__()
        self.ax = fn_axes((0, 20), (-10, 200), x_length, y_length, xt=(5, 10, 15, 20), yt=(50, 100, 150, 200),
                          numbers=numbers)
        self.add(self.ax)
        self._build()

    def _build(self):
        ax = self.ax
        self.f = fplot(ax, self.fn, color=BLUE).set_z_index(3)
        self.upper = fplot(ax, self.hi, color=TEAL).set_z_index(2)
        self.lower = fplot(ax, self.lo, color=TEAL).set_z_index(2)
        self.ms = Milestone(ax, self.N0, value=self.N0)

    def shift(self, *v):
        super().shift(*v)
        if hasattr(self, "f"):
            for m in (self.f, self.upper, self.lower, self.ms):
                m.shift(*v)
        return self

    def band(self, x1=None, opacity=0.25):
        x1 = self.X1 if x1 is None else x1
        return self.ax.get_area(self.upper, x_range=[self.N0, x1], bounded_graph=self.lower, color=TEAL,
                                opacity=opacity, stroke_width=0).set_z_index(1)

    def reveal(self, run_time=1.2, opacity=0.25):
        band = self.band(self.N0 + 0.05, opacity)

        def grow(m, a):
            m.become(self.band(self.N0 + (self.X1 - self.N0) * max(a, 0.004), opacity))
        return band, UpdateFromAlphaFunc(band, grow, run_time=run_time, rate_func=smooth)


# ---- S2.5's block of copies (recalled in S5.1)
class CopyBlock(VGroup):
    """Copies of the teal 2ⁿ bar stacked into a block: `stripes` thin bars stand for the 2ⁿ copies (S2.5's
    2^{2n} = 2ⁿ·2ⁿ; a thumbnail in S5.1). Parts: .bars, .tag (empty until set_tag).

        blk = CopyBlock(w=2.4, h=2.4)
        blk.set_tag(r"1024 \\text{ copies}")      # tex under the block
    """

    def __init__(self, w=2.4, h=2.4, stripes=24, color=TEAL):
        super().__init__()
        gap = 0.25 * h / stripes
        bh = (h - gap * (stripes - 1)) / stripes
        self.bars = VGroup(*[Rectangle(width=w, height=bh).set_stroke(width=0).set_fill(color, 0.75)
                             for _ in range(stripes)]).arrange(DOWN, buff=gap)
        self.add(self.bars)
        self.tag = VGroup()

    def set_tag(self, tex, size=28, color=TEAL):
        self.remove(self.tag)
        self.tag = X(tex, color=color, size=size).next_to(self.bars, DOWN, buff=0.18)
        self.add(self.tag)
        return self.tag


# ---- S3.1's envelope (recalled in S3.2)
class Envelope(VGroup):
    """An amber envelope standing for an unnamed function: it wraps a tex part (say the \\Theta(n) of an
    equation), with a V-shaped flap above the text. It sits behind the text (z −1). Parts: .body .flap .wax.

        env = Envelope(eq[2])
        self.play(FadeIn(env))
        self.play(env.open())          # the flap flips up
        self.play(env.seal())          # the flap closes and a wax dot presses on (env.close(): no dot)
    """

    def __init__(self, mob, pad=0.14, top=0.46, color=AMBER):
        super().__init__()
        x0, x1 = mob.get_left()[0] - pad, mob.get_right()[0] + pad
        y0, y1 = mob.get_bottom()[1] - pad, mob.get_top()[1] + top
        xm = (x0 + x1) / 2
        self.body = Polygon([x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0])
        self.body.set_stroke(color, 2.4).set_fill(color, 0.13)
        self._shut = [[x0, y1, 0], [xm, y1 - 0.78 * top, 0], [x1, y1, 0]]
        self._open = [[x0, y1, 0], [xm, y1 + 0.78 * top, 0], [x1, y1, 0]]
        self.flap = Polygon(*self._shut).set_stroke(color, 2.4).set_fill(color, 0.22)
        self.wax = Dot([xm, y1 - 0.78 * top, 0], radius=0.075, color=color)
        self.add(self.body, self.flap)
        self.set_z_index(-1)

    def _flap_to(self, pts):
        return Transform(self.flap, Polygon(*pts).match_style(self.flap).set_z_index(-1))

    def open(self):
        return self._flap_to(self._open)

    def close(self):
        return self._flap_to(self._shut)

    def seal(self):
        self.wax.move_to(self._shut[1])
        self.add(self.wax)
        return Succession(self._flap_to(self._shut), FadeIn(self.wax, scale=1.6))


# ---- S4.1's filled frame (recalled in S4.2)
class FillFrame(VGroup):
    """A tall slate frame standing for g(n), filled from the bottom (blue) by f's share of it; a scale on its left
    side (0 to vmax, labelled at `marks`) and the ratio's tex over it. Parts: .box .fill .scale .title.

        fr = FillFrame(r"\\tfrac{2n}{n^2}", value=2)
        self.play(fr.fill_to(0.2))         # the fill drops; at 0 it is a hairline
        fr.level(1)                        # the screen y of the value 1 on its scale
    """

    def __init__(self, title, value=0.0, vmax=2.0, w=1.2, h=4.0, marks=(0, 1, 2), title_size=34):
        super().__init__()
        self.vmax, self.h = vmax, h
        self.box = Rectangle(width=w, height=h).set_stroke(SLATE, 2.4).set_fill(GRID, 0.6)
        self.fill = Rectangle(width=w - 0.08, height=self._fh(value)).set_stroke(width=0).set_fill(BLUE, 0.7)
        self.fill.align_to(self.box, DOWN).shift(0.04 * UP)
        self.scale = VGroup()
        for v in marks:
            y = self.level(v)
            self.scale.add(Line([self.box.get_left()[0] - 0.12, y, 0], [self.box.get_left()[0], y, 0]).set_stroke(SLATE, 2))
            self.scale.add(N(str(v), size=20, color=DIM).next_to([self.box.get_left()[0] - 0.12, y, 0], LEFT, buff=0.08))
        self.title = X(title, color=BLUE, size=title_size).next_to(self.box, UP, buff=0.2)
        self.add(self.box, self.fill, self.scale, self.title)

    def _fh(self, v):
        return max(0.02, (self.h - 0.08) * min(v, self.vmax) / self.vmax)

    def level(self, v):
        return self.box.get_bottom()[1] + 0.04 + (self.h - 0.08) * v / self.vmax

    def fill_to(self, v, run_time=0.8):
        bottom = self.box.get_bottom()[1] + 0.04
        return self.fill.animate(run_time=run_time).stretch_to_fit_height(self._fh(v)).move_to(
            [self.fill.get_center()[0], bottom + self._fh(v) / 2, 0])


# ---- S4.3's five relation pairs (recalled in S6.1)
RELATIONS = [(r"O", r"\le", "at most"), (r"\Omega", r"\ge", "at least"), (r"\Theta", r"=", "equal"),
             (r"o", r"<", "strictly less"), (r"\omega", r">", "strictly more")]


def relation_pair(i, size=40, color=AMBER):
    """One of the five relation pairs, O → ≤, Ω → ≥, Θ → =, o → <, ω → >: amber notation, lilac arrow, amber
    relation. Parts: .sym .arrow .rel. relation_rows() stacks all five, one pair per line."""
    sym, rel, _ = RELATIONS[i]
    a = X(sym, color=color, size=size)
    r = X(rel, color=color, size=size)
    arr = Arrow(LEFT * 0.38, RIGHT * 0.38, buff=0, color=LILAC, stroke_width=4, tip_length=0.16,
                max_tip_length_to_length_ratio=0.5)
    g = VGroup(a, arr, r)
    a.next_to(arr, LEFT, buff=0.16)
    r.next_to(arr, RIGHT, buff=0.16)
    g.sym, g.arrow, g.rel = a, arr, r
    return g


def relation_rows(size=40, buff=0.28, color=AMBER):
    """All five relation pairs, one per line, their arrows lined up."""
    rows = VGroup(*[relation_pair(i, size, color) for i in range(5)])
    for k, r in enumerate(rows):
        r.shift(r.arrow.get_center() * -1 + DOWN * k * (size / 40) * (0.55 + buff))
    return rows.move_to(ORIGIN)


# ---- S4.4's exponent strip (recalled in S5.2 and S6.1)
class ExponentStrip(VGroup):
    """A horizontal strip for the exponent 1 + sin n: 0 at the bottom, 2 at the top, a dashed teal line at 1 (the
    exponent of n itself), and one blue dot per n at height 1 + sin n, n = 1 … n_max spread across the width.
    The tag sits outside the right end (~1.3 u): leave room, or pass tag=False.
    Parts: .frame .mid .ylabels .tag .dots (VGroup) and .dot_of {n: Dot}.

        st = ExponentStrip(n_max=60, w=10, h=2.4)
        self.play(st.drop_dots(range(1, 61)))            # LaggedStart, 1.5 s
        self.play(st.rescale(200))                       # compress the dots to the left for n up to 200
        self.play(st.drop_dots(range(61, 201)))
    """

    def __init__(self, n_max=60, w=10.0, h=2.4, dot_r=0.055, tag=True, labels=True):
        super().__init__()
        self.n_max, self.w, self.h, self.r = n_max, w, h, dot_r
        self.frame = Rectangle(width=w, height=h).set_stroke(SLATE, 1.8).set_fill(GRID, 0.55)
        self.mid = DashedLine(self.frame.get_left(), self.frame.get_right(), dash_length=0.12).set_stroke(TEAL, 2.4)
        self.ylabels = VGroup()
        if labels:
            for v, y in ((0, -h / 2), (1, 0), (2, h / 2)):
                self.ylabels.add(N(str(v), size=20, color=DIM).next_to([-w / 2, y, 0], LEFT, buff=0.14))
        self.tag = T("exponent\nof n itself", size=20, color=TEAL).next_to(self.frame.get_right(), RIGHT, buff=0.15) \
            if tag else VGroup()
        self.dots = VGroup()
        self.dot_of = {}
        self.add(self.frame, self.mid, self.ylabels, self.tag, self.dots)

    def point(self, n, n_max=None):
        n_max = n_max or self.n_max
        c = self.frame.get_center()
        pad = 0.18 * self.w / 10
        x = c[0] - self.w / 2 + pad + (self.w - 2 * pad) * (n - 1) / max(n_max - 1, 1)
        y = c[1] - self.h / 2 + 0.06 + (self.h - 0.12) * (1 + math.sin(n)) / 2
        return np.array([x, y, 0])

    def make_dot(self, n, color=BLUE):
        d = Dot(self.point(n), radius=self.r, color=color)
        self.dot_of[n] = d
        self.dots.add(d)
        return d

    def drop_dots(self, ns, run_time=1.5, color=BLUE):
        ds = [self.make_dot(n, color) for n in ns]
        return LaggedStart(*[FadeIn(d, shift=0.25 * DOWN) for d in ds], lag_ratio=0.12, run_time=run_time)

    def rescale(self, n_max, r=None, run_time=1.0):
        self.n_max = n_max
        k = (r / self.r) if r else 1.0
        if r:
            self.r = r
        return AnimationGroup(*[d.animate.move_to(self.point(n)).scale(k) for n, d in self.dot_of.items()],
                              run_time=run_time)


# ---------------------------------------------------------------- the scene base
def _norm(w):
    return re.sub(r"[^\w']", "", w.lower().replace("’", "'"))


LATE_OK = 0.3   # at() may start up to this late (with a warning); later is an error


class Kit:
    """Mixin: ground, chrome, audio at t = 0 (when recorded), cue/word timing, ring, end check."""

    def setup(self):
        super().setup()
        self.fid = type(self).__name__[:3]
        self.tm = TIMING[self.fid]
        self.fps = config.frame_rate
        self.camera.background_color = BG
        self._last_move = 0.0
        self.chrome = chrome(self.fid)
        self.add_chrome(self.chrome)
        mp3 = ROOT / "audio" / f"{self.fid}.mp3"
        if mp3.exists() and not self.tm.get("estimated"):
            self.add_sound(str(mp3))

    def add_chrome(self, m):
        self.add(m)

    # ---- timing
    def word_time(self, phrase, nth=None, after=None):
        """Start time of a spoken word or phrase. nth: the nth occurrence (1-based) in the scene;
        otherwise the first occurrence starting at or after `after` (default: the clock less LATE_OK)."""
        target = [_norm(p) for p in phrase.split()]
        words = [_norm(w["w"]) for w in self.tm["words"]]
        hits = [i for i in range(len(words) - len(target) + 1) if words[i:i + len(target)] == target]
        if not hits:
            raise RuntimeError(f"{self.fid}: no spoken word {phrase!r}")
        if nth is not None:
            if nth > len(hits):
                raise RuntimeError(f"{self.fid}: {phrase!r} is spoken only {len(hits)} times")
            return float(self.tm["words"][hits[nth - 1]]["s"])
        # a word spoken up to LATE_OK ago still counts (at() then starts slightly late, with a warning)
        t0 = (self.now - LATE_OK if after is None else after) - 2.0 / self.fps
        for i in hits:
            if self.tm["words"][i]["s"] >= t0:
                return float(self.tm["words"][i]["s"])
        raise RuntimeError(f"{self.fid}: {phrase!r} is not spoken after {t0:.2f} s")

    def key_time(self, key):
        if isinstance(key, (int, float)):
            return float(key)
        if key in self.tm["cues"]:
            return float(self.tm["cues"][key])
        if isinstance(key, str) and key.startswith("w:"):
            phrase = key[2:]
            nth = None
            if "#" in phrase:
                phrase, n = phrase.rsplit("#", 1)
                nth = int(n)
            return self.word_time(phrase, nth)
        raise RuntimeError(f"{self.fid}: bad key {key!r}")

    @property
    def now(self):
        return self.renderer.time

    def at(self, key):
        """Wait until a cue or a spoken word, so the next play starts on it."""
        t = self.key_time(key)
        late = self.now - t
        if late > LATE_OK:
            raise RuntimeError(f"{self.fid}: at({key!r}) = {t:.2f} s, but the clock is already at {self.now:.2f} s")
        if late > 1.0 / self.fps + 1e-6:
            print(f"warning {self.fid}: at({key!r}) is {late:.2f} s late")
        if t - self.now >= 0.5 / self.fps:
            self.wait(max(t - self.now, 1.0 / self.fps))
        return t

    def room(self, key, margin=0.04):
        return self.key_time(key) - self.now - margin

    def fit(self, rt, key, margin=0.04):
        """A run_time of rt, cut down so it ends before key."""
        r = self.room(key, margin)
        if r < 0.2:
            print(f"warning {self.fid}: only {r:.2f} s before {key!r}; running 0.2 s")
            return 0.2
        return min(rt, r)

    def play(self, *args, **kw):
        super().play(*args, **kw)
        if not all(isinstance(a, Wait) for a in args):
            self._last_move = self.now

    def sfx(self, name, offset=0.0, gain=-10):
        if not self.tm.get("estimated"):
            self.add_sound(str(ROOT / "sfx" / f"{name}.mp3"), time_offset=offset, gain=gain)

    # ---- countdown ring (recurring element 2)
    def ring(self):
        c = np.array([SAFE_X - 0.5, 3.12, 0])
        self._ring_v = ValueTracker(1.0)
        track = Circle(radius=0.42).set_stroke(HAIR, 7).move_to(c)
        v = self._ring_v
        arc = always_redraw(lambda: Arc(radius=0.42, start_angle=PI / 2, angle=max(v.get_value(), 1e-4) * TAU,
                                        arc_center=c).set_stroke(AMBER, 7))

        def digit():
            k = math.ceil(4 * v.get_value() - 1e-6)
            return N(str(k) if k > 0 else "", size=26, color=AMBER).move_to(c)
        num = always_redraw(digit)
        return VGroup(track, arc, num)

    def countdown(self):
        """The pause beat: the ring empties over the gap, a tick a second, a chime at the end."""
        gap = self.tm["gaps"][0]
        self.at(gap["at"])
        d = gap["d"]
        for k in range(4):
            if k < d:
                self.sfx("tick", k, gain=-8)
        self.sfx("chime", d - 0.05, gain=-8)
        self.play(self._ring_v.animate.set_value(0), run_time=d, rate_func=linear)

    # ---- end
    def finish(self):
        end = self.tm["duration"] + 0.3
        tol = 1.0 / self.fps + 1e-6
        # motion may run into the 0.3 s tail, but not past it
        if self._last_move > end + tol:
            raise RuntimeError(f"{self.fid}: motion ran to {self._last_move:.2f} s, past the end {end:.2f} s")
        if self.now > end + tol:
            raise RuntimeError(f"{self.fid}: clock {self.now:.2f} s past end {end:.2f} s")
        if end - self.now >= 0.5 / self.fps:
            self.wait(max(end - self.now, 1.0 / self.fps))


class Base(Kit, Scene):
    pass


W0 = config.frame_width


class BaseCam(Kit, MovingCameraScene):
    """For S4.2's climb only (F16): the camera frame moves, and the chrome rides with it so it stays put on screen.
    The climb keeps the scale (no zoom), so the chrome only translates.

        self.camera.frame.save_state()
        self.play(self.camera.frame.animate.move_to(...), run_time=1.5, rate_func=smooth)
        self.play(Restore(self.camera.frame), run_time=0.8)
    Anything else that must stay on screen during a move needs the same treatment: self.pin(mob)."""

    def add_chrome(self, m):
        self.pin(m)
        self.add(m)

    def pin(self, m, z=50):
        """Keep m where it is on screen while the camera frame moves (an updater relative to the frame)."""
        frame = self.camera.frame
        m.set_z_index(z)
        orig = m.copy().clear_updaters()
        c0 = frame.get_center().copy()

        def ride(mm):
            k = frame.width / W0
            mm.become(orig.copy().scale(k, about_point=c0).shift(frame.get_center() - c0))
        m.add_updater(ride)
        return m
