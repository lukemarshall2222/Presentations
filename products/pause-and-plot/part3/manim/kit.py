"""Shared kit for the Pause and Plot: Volumes and Matrices Manim scenes.

Adapted from the Arrows and Angles kit. Palette, fonts, text helpers, the chrome
(section pill + progress bar), the countdown ring, the recurring elements
(question card, strip, answer box, takeaway banner, toolkit cards, Signed Box,
Linear Machine, Inversion Arcs) and the timing helpers that pin every step to
the recorded voiceover (timing.json, built by tools/timing.mjs from audio/FNN.js).
"""
import json
import math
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
GOLD = "#e8c35a"
GOLD2 = "#f3dc9a"
BLUE2 = "#a9cdff"

SANS = "Figtree"
MONO = "JetBrains Mono"
NOTO = "Noto Sans"

config.background_color = BG

# safe area: ~60 px (0.44 u) from every edge at 1920x1080
SAFE_X = 6.66
SAFE_TOP = 3.05      # below the section pill
SAFE_BOT = -3.25     # above the progress bar

SECTIONS = [("Intro", 1), ("Toolkit: the determinant", 1)] + \
    [(f"Problem {k} of 20", n) for k, n in zip(range(1, 6), (2, 2, 3, 2, 2))] + \
    [("Toolkit: signed volume", 1)] + [(f"Problem {k} of 20", n) for k, n in zip(range(6, 9), (3, 2, 2))] + \
    [("Toolkit: matrices", 1)] + [(f"Problem {k} of 20", n) for k, n in zip(range(9, 14), (2, 2, 2, 2, 3))] + \
    [("Toolkit: lines, planes and the cross product", 1)] + \
    [(f"Problem {k} of 20", n) for k, n in zip(range(14, 21), (2, 2, 2, 2, 2, 2, 3))] + [("Outro", 1)]
assert len(SECTIONS) == 26 and sum(n for _, n in SECTIONS) == 50

_NOTO_CHARS = set("ℝ⟂⇒⇔≠≤≥≈′·…−×→✓✗∏θ‖")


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
    """A caption mixing prose and maths: parts in $...$ are MathTex, the rest Figtree.
    Parts are set on a common baseline."""
    tex_size = tex_size or size * 1.45
    mobs, bases = [], []
    for p in parts:
        if p.startswith("$") and p.endswith("$"):
            m = MathTex(p[1:-1], font_size=tex_size).set_color(color)
            mobs.append(m)
            bases.append(m[0][0].get_bottom()[1])
        else:
            lead = p.startswith(" ")
            trail = p.endswith(" ")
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
            gap = buff
            if getattr(m, "lead", False) or getattr(prev, "trail", False):
                gap = space
            m.shift((prev.get_right()[0] + gap - m.get_left()[0]) * RIGHT)
        g.add(m)
    return g.move_to(ORIGIN)


# ---------------------------------------------------------------- marks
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


def boxed(mob, color=TEAL, buff=0.16, stroke=3):
    return SurroundingRectangle(mob, color=color, buff=buff, corner_radius=0.1, stroke_width=stroke)


def bg_rect(mob, buff=0.12, opacity=0.92):
    return BackgroundRectangle(mob, color=BG, fill_opacity=opacity, buff=buff, corner_radius=0.08)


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
    parts = [p for p in name.replace("$n$", "|$n$|").split("|") if p]
    label = mixed(*parts, size=19, color=INK) if "$" in name else T(name, size=19, color=INK)
    pill = RoundedRectangle(corner_radius=0.22, width=label.width + 0.5, height=0.44)
    pill.set_stroke(SLATE, 1.4, opacity=0.7).set_fill(SLATE, 0.16)
    label.move_to(pill)
    back = pill.copy().set_stroke(width=0).set_fill(BG, 1)   # opaque backing, so nothing shows through the pill
    pg = VGroup(back, pill, label)
    pg.move_to([-SAFE_X + pg.width / 2, 3.56 - 0.22, 0])
    # progress bar: 50 segments in 26 groups
    total = 2 * SAFE_X
    sg, gg = 0.03, 0.09
    nseg = sum(n for _, n in SECTIONS)
    w = (total - (len(SECTIONS) - 1) * gg - (nseg - len(SECTIONS)) * sg) / nseg
    bar = VGroup()
    x = -SAFE_X
    k = 0
    for gi, (_, cnt) in enumerate(SECTIONS):
        for j in range(cnt):
            if k < idx:
                col, op = SLATE, 0.55
            elif k == idx:
                col, op = BLUE, 1.0
            else:
                col, op = HAIR, 1.0
            r = Rectangle(width=w, height=0.055).set_stroke(width=0).set_fill(col, op)
            r.move_to([x + w / 2, -3.56, 0])
            bar.add(r)
            x += w + (sg if j < cnt - 1 else gg)
            k += 1
    return VGroup(pg, bar)


# ---------------------------------------------------------------- planes, arrows
def plane(x_range=(-4, 4), y_range=(-3, 3), unit=0.6, center=ORIGIN, lines=True):
    xr = [x_range[0], x_range[1], 1]
    yr = [y_range[0], y_range[1], 1]
    p = NumberPlane(
        x_range=xr, y_range=yr,
        x_length=unit * (x_range[1] - x_range[0]), y_length=unit * (y_range[1] - y_range[0]),
        background_line_style={"stroke_color": GRID, "stroke_width": 1.6 if lines else 0, "stroke_opacity": 1},
        axis_config={"stroke_color": AXIS, "stroke_width": 2.2, "include_ticks": False, "include_tip": False},
        faded_line_ratio=1,
    )
    p.shift(np.array(center) - p.c2p(0, 0))
    return p


def vec(a, b, color=BLUE, width=6, tip=0.24):
    """Arrow from scene point a to scene point b."""
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    L = np.linalg.norm(b - a)
    return Arrow(a, b, buff=0, color=color, stroke_width=width, tip_length=min(tip, 0.45 * L),
                 max_tip_length_to_length_ratio=0.45, max_stroke_width_to_length_ratio=40)


def pvec(p, xy, start=(0, 0), **kw):
    return vec(p.c2p(*start), p.c2p(*xy), **kw)


def dot(pt, color=BLUE, r=0.08):
    return Dot(pt, radius=r, color=color)


# ---------------------------------------------------------------- cell rows
class Cells(VGroup):
    """A vector as a row of rounded number cells in JetBrains Mono (recurring element 3).
    self[i] = VGroup(box, value)."""

    def __init__(self, values, size=26, color=PAPER, w=None, h=0.6, gap=0.1, stroke=SLATE, fill=GRID, **kw):
        super().__init__(**kw)
        self.size, self.color_ = size, color
        texts = [self._txt(v, size, color) for v in values]
        w = w or max(0.62, max(t.width for t in texts) + 0.32)
        self.cw, self.ch = w, h
        for t in texts:
            box = RoundedRectangle(corner_radius=0.1, width=w, height=h).set_stroke(stroke, 1.6).set_fill(fill, 1)
            t.move_to(box)
            self.add(VGroup(box, t))
        self.arrange(RIGHT, buff=gap)

    @staticmethod
    def _txt(v, size, color):
        if isinstance(v, Mobject):
            return v
        s = str(v)
        if s.startswith("$"):
            return X(s.strip("$"), color=color, size=size * 1.4)
        return N(s, size=size, color=color)

    def val(self, i):
        return self[i][1]

    def new_val(self, i, v, color=None):
        t = self._txt(v, self.size, color or self.color_)
        return t.move_to(self[i][0])

    def set_to(self, i, v, color=None, drop=True):
        """Animation: the cell's value changes (old drops out, new drops in)."""
        old = self[i][1]
        new = self.new_val(i, v, color)
        if not drop:
            return Transform(old, new)   # old stays in the cell and takes the new value's shape
        self[i].remove(old)
        self[i].add(new)
        return AnimationGroup(FadeOut(old, shift=0.35 * DOWN), FadeIn(new, shift=0.35 * DOWN))

    def brackets(self, color=SLATE):
        l = MathTex("(", font_size=self.ch * 95).set_color(color).next_to(self, LEFT, buff=0.08)
        r = MathTex(")", font_size=self.ch * 95).set_color(color).next_to(self, RIGHT, buff=0.08)
        return VGroup(l, r)


def named(name, cells, color=BLUE, size=40):
    """'U =' in front of a cell row."""
    lab = X(name, "=", size=size)
    lab[0].set_color(color)
    lab[1].set_color(DIM)
    lab.next_to(cells, LEFT, buff=0.2)
    return lab


# ---------------------------------------------------------------- Linear Machine
class Machine(VGroup):
    """The Linear Machine (recurring element 4): a lilac box, input slot(s) at the left,
    output chute at the right; what it does to the unit vectors is written on its side."""

    def __init__(self, label=r"\ell", slots=1, w=3.4, h=2.0, **kw):
        super().__init__(**kw)
        self.body = RoundedRectangle(corner_radius=0.28, width=w, height=h).set_stroke(LILAC, 3).set_fill(LILAC, 0.1)
        ys = [0] if slots == 1 else [h * 0.22, -h * 0.22]
        self.slots = VGroup(*[
            RoundedRectangle(corner_radius=0.05, width=0.22, height=0.5).set_stroke(LILAC, 2.5).set_fill(BG, 1)
            .move_to([-w / 2, y, 0]) for y in ys])
        chute = Polygon([w / 2, 0.28, 0], [w / 2 + 0.42, 0.18, 0], [w / 2 + 0.42, -0.18, 0], [w / 2, -0.28, 0])
        self.chute = chute.set_stroke(LILAC, 2.5).set_fill(LILAC, 0.25)
        self.label = X(label, color=LILAC, size=44).move_to([-w / 2 + 0.42, h / 2 - 0.36, 0])
        self.add(self.body, self.slots, self.chute, self.label)

    def side(self):
        return self.body.get_center() + 0.12 * RIGHT + 0.1 * DOWN

    def slot_pt(self, i=0):
        return self.slots[i].get_center()

    def out_pt(self):
        return self.chute.get_right()


# ---------------------------------------------------------------- countdown ring (recurring element 2)
RING_C = np.array([SAFE_X - 0.5, 3.12, 0])


def ring_mob(v, c=RING_C, r=0.42, w=7, digits=True):
    """Amber ring driven by tracker v (1 = full, 0 = empty) with a 4-3-2-1 digit."""
    c = np.array(c, dtype=float)
    track = Circle(radius=r).set_stroke(HAIR, w).move_to(c)
    arc = Arc(radius=r, start_angle=PI / 2, angle=TAU, arc_center=c).set_stroke(AMBER, w)
    arc.add_updater(lambda m: m.become(Arc(radius=r, start_angle=PI / 2, angle=max(v.get_value(), 1e-4) * TAU,
                                           arc_center=c).set_stroke(AMBER, w)))
    g = VGroup(track, arc)
    if digits:
        for k in (4, 3, 2, 1):
            d = N(str(k), size=int(26 * r / 0.42), color=AMBER).move_to(c)
            d.add_updater(lambda m, k=k: m.set_opacity(1.0 if math.ceil(4 * v.get_value() - 1e-6) == k else 0.0))
            g.add(d)
    return g


# ---------------------------------------------------------------- the frame template (recurring element 3)
CARD_TOP, CARD_BOT = 2.45, -3.18


def qcard(title):
    """The slate question card: title top-left; its own picture is drawn on it by the scene."""
    box = RoundedRectangle(corner_radius=0.2, width=2 * SAFE_X - 0.1, height=CARD_TOP - CARD_BOT)
    box.set_stroke(SLATE, 1.8).set_fill(GRID, 1).move_to([0, (CARD_TOP + CARD_BOT) / 2, 0])
    t = title if isinstance(title, Mobject) else T(title, size=32, color=INK, weight=BOLD)
    t.move_to(box.get_corner(UL) + np.array([0.38 + t.width / 2, -0.42, 0]))
    g = VGroup(box, t)
    g.box, g.title = box, t
    return g


def slide_in(card):
    return FadeIn(card, shift=1.2 * RIGHT)


def strip(*parts, size=24):
    """The one-line question strip along the top of a work frame."""
    if len(parts) == 1 and "$" not in parts[0]:
        t = T(parts[0], size=size, color=PAPER)
    else:
        t = mixed(*parts, size=size, color=PAPER)
    box = RoundedRectangle(corner_radius=0.14, width=t.width + 0.44, height=max(0.5, t.height + 0.22))
    box.set_stroke(SLATE, 1.4, opacity=0.8).set_fill(GRID, 1)
    t.move_to(box)
    g = VGroup(box, t)
    g.move_to([-SAFE_X + g.width / 2, 2.72, 0])
    return g


def answer(mob, label=None, buff=0.14, color=GREEN):
    """The green answer box round a final answer, optionally labelled (a), (b), ..."""
    box = SurroundingRectangle(mob, color=color, buff=buff, corner_radius=0.1, stroke_width=3)
    g = VGroup(box)
    if label:
        lab = T(label, size=24, color=color).next_to(box, LEFT, buff=0.12)
        g.add(lab)
    return g


def banner(*parts, size=26):
    """The takeaway banner along the bottom, above the progress bar."""
    if len(parts) == 1 and "$" not in parts[0]:
        t = T(parts[0], size=size, color=INK)
    else:
        t = mixed(*parts, size=size, color=INK)
    if t.width > 12.6:
        t.scale_to_fit_width(12.6)
    box = RoundedRectangle(corner_radius=0.12, width=t.width + 0.7, height=0.62).set_stroke(HAIR, 1.2).set_fill(GRID, 1)
    edge = Line(box.get_corner(UL) + 0.1 * DOWN, box.get_corner(DL) + 0.1 * UP).set_stroke(GREEN, 6)
    edge.shift(0.03 * RIGHT)
    t.move_to(box).shift(0.08 * RIGHT)
    g = VGroup(box, edge, t)
    g.move_to([0, -2.98, 0])
    return g


BANNER_TOP = -2.62   # working stays above this once the banner is up


# ---------------------------------------------------------------- toolkit cards (recurring element 4)
class Toolkit(VGroup):
    """A slate card titled by topic; rows built one by one; shrinks into the top-right corner."""
    CORNER_W = 3.0

    def __init__(self, title, rows, row_gap=0.2, pad=0.34, corner_w=3.0, key=None, **kw):
        super().__init__(**kw)
        self.key = key
        self.CORNER_W = corner_w
        self.ttl = T(title, size=30, color=INK, weight=BOLD)
        body = VGroup(self.ttl, *rows).arrange(DOWN, aligned_edge=LEFT, buff=row_gap)
        self.ttl.shift(0.05 * UP)
        self.rows = VGroup()
        for r in rows:
            back = SurroundingRectangle(r, buff=0.05, corner_radius=0.06).set_stroke(width=0).set_fill(AMBER, 0)
            self.rows.add(VGroup(back, r))
        self.box = RoundedRectangle(corner_radius=0.18, width=body.width + 2 * pad, height=body.height + 2 * pad)
        self.box.set_stroke(SLATE, 1.8).set_fill(GRID, 1).move_to(body)
        self.add(self.box, self.ttl, self.rows)
        self.lit = None

    def build_row(self, i, rt=0.8):
        return FadeIn(self.rows[i][1], shift=0.15 * RIGHT, run_time=rt)

    def to_corner(self, rt=1.0):
        """The big card shrinks toward the corner and fades as the compact Dock fades in there."""
        self.dock = Dock(self.key)
        s_ = self.dock.width / self.width
        return AnimationGroup(self.animate(run_time=rt).scale(s_).move_to(self.dock.get_center()).set_opacity(0),
                              FadeIn(self.dock, run_time=rt))

    def mini(self):
        """Work frames: the compact corner Dock for this card (bold Toolkit title, keyword rows)."""
        return Dock(self.key)

    def glow(self, i, rt=0.4):
        """Row i's backing turns amber (35 %); any previous glow goes out."""
        anims = [self.rows[i][0].animate.set_fill(AMBER, 0.35)]
        if self.lit is not None and self.lit != i:
            anims.append(self.rows[self.lit][0].animate.set_fill(AMBER, 0))
        self.lit = i
        return AnimationGroup(*anims, run_time=rt)

    def bottom(self):
        return self.box.get_bottom()[1]


def _row(*parts, size=24, color=INK):
    if len(parts) == 1 and parts[0].startswith("$") and parts[0].endswith("$"):
        return X(parts[0][1:-1], color=color, size=size * 1.45)
    if len(parts) == 1:
        return T(parts[0], size=size, color=color)
    return mixed(*parts, size=size, color=color)


def tk_det():
    rows = [
        _row("Three rules", color=SLATE),
        _row("(i) ", "linear in each column"),
        _row("(ii) ", "two equal columns give 0"),
        _row("(iii) ", r"$\det(E_1, \dots, E_n) = 1$"),
        _row("a swap flips the sign"),
        _row("dependent columns give 0"),
        _row(r"$\det[U\ V] = u_1v_2 - u_2v_1$"),
        _row(r"$\prod\nolimits_{i<j}(x_{p_i} - x_{p_j}) = s(p)\prod\nolimits_{i<j}(x_i - x_j)$"),
        _row(r"$\det(E_{p_1}, \dots, E_{p_n}) = s(p)$"),
        _row("the sign of det is the orientation"),
    ]
    return Toolkit("The determinant", rows, row_gap=0.1, pad=0.28, corner_w=2.6, key="det")


TK_DET = dict(rules=0, i=1, ii=2, iii=3, swap=4, dep=5, two=6, sig=7, perm=8, orient=9)


def tk_vol():
    rows = [
        _row(r"$\text{signed area} = \det[U\ V]$"),
        _row("triangle ", r"$0, U, V$", ": half of it"),
        _row(r"$\text{signed volume} = \det(V_1, \dots, V_n)$"),
        _row("sign = orientation"),
        _row("height: along a perpendicular"),
    ]
    return Toolkit("Signed volume", rows, key="vol")


TK_VOL = dict(area=0, tri=1, vol=2, sign=3, height=4)


def tk_mat():
    rows = [
        _row(r"$F(V) = v_1M_1 + \dots + v_nM_n,\quad M_j = F(E_j)$"),
        _row(r"$F(V) = MV$", ": entry i = row i of M · V"),
        _row(r"$(NM)_{ij} = \text{row } i \text{ of } N \cdot \text{column } j \text{ of } M$"),
        _row(r"$MV = 0 \text{ only for } V = 0 \;\Leftrightarrow\; \text{every } W \text{ is some } MU$", color=AMBER),
        _row(r"$\det M \ne 0 \;\Leftrightarrow\; \text{columns independent}$", color=GOLD),
    ]
    return Toolkit("Matrices", rows, key="mat")


TK_MAT = dict(cols=0, mv=1, prod=2, fact=3, det=4)


def tk_geo():
    rows = [
        _row(r"$N\cdot(X - U) = 0 \qquad X = U + sV_1 + tV_2$"),
        _row(r"$\det[U\ V\ W] = U\cdot(V\times W)$", " for every U"),
        _row(r"$V\times W = (v_2w_3 - v_3w_2,\ v_3w_1 - v_1w_3,\ v_1w_2 - v_2w_1)$"),
        _row(r"$W\times V = -V\times W$"),
        _row(r"$\det[U\ V\ W] = u_1(v_2w_3 - v_3w_2) - u_2(v_1w_3 - v_3w_1)$", color=GOLD),
        _row(r"$\qquad\qquad\quad + u_3(v_1w_2 - v_2w_1)$", color=GOLD),
        _row(r"$\text{flux} = U\cdot(V\times W)$", color=BLUE),
    ]
    return Toolkit("Lines, planes and the cross product", rows, row_gap=0.14, corner_w=2.9, key="geo")


TK_GEO = dict(plane=0, cross_def=1, cross=2, swap=3, expand=4, expand2=5, flux=6)


# ---------------------------------------------------------------- the Signed Box (recurring element 5)
def signed_box(o, u, v, sign=1, opacity=0.32, color=None, stroke=2.5):
    """Parallelogram on screen vectors u, v from screen point o: gold when positive, red when negative."""
    o, u, v = (np.array(x, dtype=float) for x in (o, u, v))
    col = color or (GOLD if sign > 0 else RED)
    return Polygon(o, o + u, o + u + v, o + v).set_stroke(col, stroke).set_fill(col, opacity)


def obl(p, s=1.0, k=0.5, ang=35 * DEGREES):
    """Oblique projection of a 3-D point (x right, y into the page, z up) to screen."""
    x, y, z = p
    return s * np.array([x + k * y * math.cos(ang), z + k * y * math.sin(ang), 0.0])


def oblique_box(o, a, b, c, sign=1, s=1.0, color=None, opacity=0.13, stroke=2.2):
    """A flat oblique sketch of the box on 3-D vectors a, b, c (translucent faces, all edges)."""
    o = np.array(o, dtype=float)
    a, b, c = (np.array(x, dtype=float) for x in (a, b, c))
    col = color or (GOLD if sign > 0 else RED)
    P = lambda q: o + obl(q, s)
    z = np.zeros(3)
    faces = VGroup()
    for (p, q, r) in ((a, b, c), (b, c, a), (c, a, b)):
        for base in (z, r):
            faces.add(Polygon(P(base), P(base + p), P(base + p + q), P(base + q)).set_stroke(col, stroke).set_fill(col, opacity))
    return faces


# ---------------------------------------------------------------- Inversion Arcs and the S4.2 graph
class ArcEdge(ArcBetweenPoints):
    """A Graph edge drawn as an arc that always bulges upward, from the left vertex to the right one.
    Graph's edge updater calls set_points_by_ends(start, end, buff=..., path_arc=...), which a plain
    ArcBetweenPoints does not accept."""

    def __init__(self, start, end, angle=-0.75 * PI, **kw):
        self._ang = -abs(angle)
        a, b = self._order(start, end)
        super().__init__(a, b, angle=self._ang, **kw)

    @staticmethod
    def _order(p, q):
        p, q = np.array(p, dtype=float), np.array(q, dtype=float)
        return (p, q) if p[0] <= q[0] else (q, p)

    def set_points_by_ends(self, start, end, buff=0, path_arc=0):
        a, b = self._order(start, end)
        if np.linalg.norm(b - a) < 1e-3:
            b = a + 1e-3 * RIGHT
        self.set_points(ArcBetweenPoints(a, b, angle=self._ang).points)
        return self


def disc(d, r=0.3, color=SLATE, size=28, fill=GRID):
    c = Circle(radius=r).set_stroke(color, 2).set_fill(fill, 1)
    return VGroup(c, N(str(d), size=size, color=INK).move_to(c))


def disc_row(digits, gap=0.82, **kw):
    g = VGroup(*[disc(d, **kw) for d in digits])
    for i, m in enumerate(g):
        m.move_to([i * gap, 0, 0])
    return g.move_to(ORIGIN)


def inv_arc(row, i, j, color=RED, angle=-0.7 * PI, width=3):
    """An Inversion Arc over discs i < j of a disc row."""
    a = row[i].get_top() + 0.03 * UP
    b = row[j].get_top() + 0.03 * UP
    return ArcBetweenPoints(a, b, angle=-abs(angle)).set_stroke(color, width)


def tick_mark(pt, color=GREEN, s=0.3):
    return check(color, s).move_to(pt)



# ---------------------------------------------------------------- the scene base
class Kit:
    """Mixin: ground, chrome, audio at t = 0, cue/word timing, ring, end check."""
    SECTION_BG = None

    def setup(self):
        super().setup()
        self.fid = type(self).__name__[:3]
        self.tm = TIMING[self.fid]
        self.fps = config.frame_rate
        self.camera.background_color = BG
        self._last_move = 0.0
        self.chrome = chrome(self.fid)
        self.add_chrome(self.chrome)
        self.add_sound(str(ROOT / "audio" / f"{self.fid}.mp3"))

    def add_chrome(self, m):
        self.add(m)

    def fix(self, *mobs):
        """Mark mobjects as screen-fixed (only matters in Base3D)."""
        return mobs

    def add_fixed(self, *mobs):
        self.fix(*mobs)
        self.add(*mobs)

    # ---- timing
    def key_time(self, key):
        if isinstance(key, (int, float)):
            return float(key)
        if key in self.tm["cues"]:
            return float(self.tm["cues"][key])
        if isinstance(key, str) and key.endswith("s"):
            t = float(key[:-1])
            best = min(self.tm["words"], key=lambda w: abs(w["s"] - t))
            if abs(best["s"] - t) > 0.35:
                raise RuntimeError(f"{self.fid}: no recorded word starts near {t} s")
            return float(best["s"])
        raise RuntimeError(f"{self.fid}: bad key {key!r}")

    @property
    def now(self):
        return self.renderer.time

    def at(self, key):
        """Wait until a cue ('s2') or a recorded word ('12.4s') so the next play starts on time."""
        t = self.key_time(key)
        if self.now > t + 1.0 / self.fps + 1e-6:
            raise RuntimeError(f"{self.fid}: at({key!r}) = {t:.2f} s, but the clock is already at {self.now:.2f} s")
        if t - self.now >= 0.5 / self.fps:
            self.wait(max(t - self.now, 1.0 / self.fps))
        return t

    def room(self, key, margin=0.04):
        """Seconds from now until key (minus a margin)."""
        return self.key_time(key) - self.now - margin

    def fit(self, rt, key, margin=0.04):
        """A run_time of rt, cut down so it ends before key."""
        r = self.room(key, margin)
        if r < 0.15:
            raise RuntimeError(f"{self.fid}: no room before {key!r} ({r:.2f} s)")
        return min(rt, r)

    def play(self, *args, **kw):
        super().play(*args, **kw)
        if not all(isinstance(a, Wait) for a in args):
            self._last_move = self.now

    def sfx(self, name, offset=0.0, gain=-10):
        self.add_sound(str(ROOT / "sfx" / f"{name}.mp3"), time_offset=offset, gain=gain)

    # ---- countdown ring (recurring element 2)
    def ring(self):
        """The countdown ring (recurring element 2), top-right. Digits are four fixed Text mobjects whose
        opacity follows the tracker, so the ring also works fixed-in-frame in a ThreeDScene."""
        self._ring_v = v = ValueTracker(1.0)
        g = ring_mob(v)
        self.fix(g)
        return g

    def pause_beat(self, cue="s1", rt=0.4):
        """Set the ring on the pause cue, then empty it over the recorded gap."""
        g = self.ring()
        self.at(cue)
        self.play(FadeIn(g, scale=0.8), run_time=rt)
        self.countdown()

    def countdown(self):
        """The pause beat: the ring empties over the recorded gap, a tick a second, a chime at the end."""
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
        if self._last_move > self.tm["duration"] + tol:
            raise RuntimeError(f"{self.fid}: motion ran to {self._last_move:.2f} s, past the recorded end {self.tm['duration']:.2f} s")
        if self.now > end + tol:
            raise RuntimeError(f"{self.fid}: clock {self.now:.2f} s past end {end:.2f} s")
        if end - self.now >= 0.5 / self.fps:
            self.wait(max(end - self.now, 1.0 / self.fps))


class Base(Kit, Scene):
    pass


class Base3D(Kit, ThreeDScene):
    def add_chrome(self, m):
        self.add_fixed_in_frame_mobjects(m)

    def fix(self, *mobs):
        """Fixed-in-frame, but not yet on screen (introduce with an animation)."""
        self.add_fixed_in_frame_mobjects(*mobs)
        self.remove(*mobs)
        return mobs

    def anchor(self, sx, sy, phi, theta):
        """Turn the camera about a vertical axis through the screen point (sx, sy).
        frame_center goes to the world point (-sx, -sy, 0). Manim subtracts frame_center once in the 3-D projection
        and again when mapping to pixels, so that point lands at (sx, sy); fixed-in-frame mobjects would shift by
        (sx, sy) too, so the camera adds frame_center back to their points first. Returns the world point: put the
        object that should turn in place there."""
        C = np.array([-sx, -sy, 0.0])
        self.set_camera_orientation(phi=phi, theta=theta, frame_center=C)
        cam = self.camera
        orig = cam.transform_points_pre_display

        def tpd(mobject, points):
            if mobject in cam.fixed_in_frame_mobjects:
                return points + cam.frame_center
            return orig(mobject, points)

        cam.transform_points_pre_display = tpd
        return C

    def screen_vec(self, sx, sy):
        """The world vector that the (fixed) camera shows as the screen shift (sx, sy)."""
        R = self.camera.generate_rotation_matrix()
        return R.T @ np.array([sx, sy, 0.0])

    def axes3(self, xr, yr, zr, u=0.5):
        ax = ThreeDAxes(x_range=[*xr, 1], y_range=[*yr, 1], z_range=[*zr, 1],
                        x_length=(xr[1] - xr[0]) * u, y_length=(yr[1] - yr[0]) * u, z_length=(zr[1] - zr[0]) * u,
                        axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False, "include_tip": False})
        ax.shift(-ax.c2p(0, 0, 0))
        return ax

    def arrow3(self, a, b, color, thick=0.022):
        return Arrow3D(a, b, color=color, thickness=thick, height=0.24, base_radius=0.08)

    def flabel(self, m):
        """A label that faces the camera but sits at a 3-D point; added hidden."""
        self.add_fixed_orientation_mobjects(m)
        self.remove(m)
        return m


# ---------------------------------------------------------------- matrices
def mat(rows, size=36, color=INK, h_buff=0.85, v_buff=0.6, bracket_color=None):
    """A bracketed Matrix of MathTex entries with explicit colours."""
    m = Matrix([[str(e) for e in r] for r in rows], element_to_mobject=lambda s: MathTex(s, font_size=size),
               h_buff=h_buff * size / 36, v_buff=v_buff * size / 36,
               bracket_h_buff=0.12 * size / 36)
    m.get_entries().set_color(color)
    m.get_brackets().set_color(bracket_color or color)
    return m


def det_bars(m, color=GOLD, width=3):
    """Two vertical determinant bars where m's brackets are."""
    br = m.get_brackets()
    return VGroup(*[Line(b.get_top(), b.get_bottom()).set_stroke(color, width).move_to(b) for b in br])


# ---------------------------------------------------------------- tripod of unit vectors (oblique sketch)
def tripod(o, s=1.6, colors=(BLUE, BLUE, BLUE)):
    """E1 (right), E2 (into the page), E3 (up), drawn obliquely from screen point o."""
    o = np.array(o, dtype=float)
    ends = [o + obl(e, s) for e in ((1, 0, 0), (0, 1, 0), (0, 0, 1))]
    arrows = VGroup(*[vec(o, e, color=c, width=5, tip=0.2) for e, c in zip(ends, colors)])
    labs = VGroup(X("E_1", size=34, color=BLUE).next_to(ends[0], DOWN, buff=0.12),
                  X("E_2", size=34, color=BLUE).next_to(ends[1], RIGHT, buff=0.1),
                  X("E_3", size=34, color=BLUE).next_to(ends[2], LEFT, buff=0.12))
    g = VGroup(arrows, labs)
    g.ends = ends
    return g


def tag(s, color=AMBER, size=24):
    t = T(s, size=size, color=color)
    b = RoundedRectangle(corner_radius=0.1, width=t.width + 0.24, height=t.height + 0.18).set_stroke(color, 1.6).set_fill(BG, 1)
    return VGroup(b, t.move_to(b))


# ---------------------------------------------------------------- the plane-equation template (S18)
def template(size=40, bw=0.62, bh=0.56, color=PAPER):
    """box x + box y + box z = box, with four dashed blanks; .blanks holds them."""
    def blank():
        return DashedVMobject(RoundedRectangle(corner_radius=0.08, width=bw, height=bh), num_dashes=16).set_stroke(SLATE, 2)
    bl = [blank() for _ in range(4)]
    parts = [bl[0], X("x\ +", size=size, color=color), bl[1], X("y\ +", size=size, color=color), bl[2],
             X("z\ =", size=size, color=color), bl[3]]
    g = VGroup(*parts).arrange(RIGHT, buff=0.12)
    g.blanks = VGroup(*bl)
    return g


# ---------------------------------------------------------------- the compact corner Dock (toolkit, work frames)
# Each toolkit card's rows map onto 3-6 keywords; the keyword for the row in use glows amber.
DOCK = {
    "det": (["rules", "swap", "$2\\times2$", "signature", "orientation"],
            {0: 0, 1: 0, 2: 0, 3: 0, 4: 1, 5: 0, 6: 2, 7: 3, 8: 3, 9: 4}),
    "vol": (["area", "triangle", "volume", "sign", "height"], {0: 0, 1: 1, 2: 2, 3: 3, 4: 4}),
    "mat": (["columns", "$MV$", "$NM$", "square fact", "$\\det M\\ne0$"], {0: 0, 1: 1, 2: 2, 3: 3, 4: 4}),
    "geo": (["plane", "$V\\times W$", "swap", "expand", "flux"], {0: 0, 1: 1, 2: 1, 3: 2, 4: 3, 5: 3, 6: 4}),
}
DOCK_TOP = 3.52


class Dock(VGroup):
    """Top-right corner card: bold *Toolkit* title over keyword rows in two columns (prose 24, maths 34)."""

    def __init__(self, key, **kw):
        super().__init__(**kw)
        words, self.map = DOCK[key]
        labs = [X(w.strip("$"), size=34, color=PAPER) if w.startswith("$") else T(w, size=24, color=PAPER) for w in words]
        per = (len(labs) + 1) // 2
        rows_h = 0.34
        cols = []
        for c in (labs[:per], labs[per:]):
            g = VGroup(*c)
            for k, m in enumerate(c):
                m.move_to([m.width / 2, -k * rows_h, 0])
            cols.append(g)
        cols[1].shift((cols[0].get_right()[0] + 0.3 - cols[1].get_left()[0]) * RIGHT)
        body = VGroup(*cols)
        title = T("Toolkit", size=24, color=SLATE, weight=BOLD)
        title.next_to(body, UP, buff=0.1).align_to(body, LEFT)
        inner = VGroup(title, body)
        box = RoundedRectangle(corner_radius=0.14, width=inner.width + 0.36, height=inner.height + 0.26)
        box.set_stroke(SLATE, 1.6).set_fill(GRID, 1).move_to(inner)
        self.box, self.labs, self.lit = box, labs, None
        self.backs = VGroup(*[SurroundingRectangle(m, buff=0.05, corner_radius=0.06).set_stroke(AMBER, 1.5, opacity=0)
                               .set_fill(AMBER, 0) for m in labs])
        self.add(box, self.backs, inner)
        self.move_to([SAFE_X - self.width / 2, DOCK_TOP - self.height / 2, 0])

    def _on(self, k, on):
        m, b = self.labs[k], self.backs[k]
        return [m.animate.set_color(AMBER if on else PAPER),
                b.animate.set_fill(AMBER, 0.16 if on else 0).set_stroke(AMBER, 1.5, opacity=1 if on else 0)]

    def glow(self, i, rt=0.4):
        """Light the keyword for toolkit row i (same indices as the big card); the previous one goes out."""
        k = self.map[i]
        anims = self._on(k, True)
        if self.lit is not None and self.lit != k:
            anims += self._on(self.lit, False)
        self.lit = k
        return AnimationGroup(*anims, run_time=rt)

    def light(self, i):
        """Set row i's keyword lit at once (a frame that opens with it already lit)."""
        k = self.map[i]
        self.labs[k].set_color(AMBER)
        self.backs[k].set_fill(AMBER, 0.16).set_stroke(AMBER, 1.5, opacity=1)
        self.lit = k
        return self
