"""Shared kit for the Pause and Map (part 1) Manim scenes.

Adapted from the Arrows and Angles kit: palette, fonts, text helpers, the chrome
(section pill + progress bar), the countdown ring, cell rows, the Machine, and the
timing helpers that pin every step to the recorded voiceover (timing.json, built by
tools/timing.mjs from deck/audio/FNN.js). Added: the problem card and its strip, the
green answer box, the banner, the toolkit card and its corner chip, and BaseMC.
"""
import os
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

SANS = "Figtree"
MONO = "JetBrains Mono"
NOTO = "Noto Sans"

config.background_color = BG

# safe area: ~60 px (0.44 u) from every edge at 1920x1080
SAFE_X = 6.66
SAFE_TOP = 3.05      # below the section pill
SAFE_BOT = -3.25     # above the progress bar

SECTIONS = [
    ("Intro", 1),
    ("Toolkit · Linear functions and matrices", 1),
    ("Problem 1 of 12 · Seven functions as matrices", 3),
    ("Problem 2 of 12 · A plane as a level set", 2),
    ("Problem 3 of 12 · The output is a combination of columns", 2),
    ("Toolkit · Level sets", 1),
    ("Problem 4 of 12 · A function that switches off", 2),
    ("Problem 5 of 12 · Three rings of level sets", 2),
    ("Problem 6 of 12 · Spheres and planes", 3),
    ("Problem 7 of 12 · Two vector fields, measured", 2),
    ("Problem 8 of 12 · Lines through a missing point", 2),
    ("Toolkit · Maps and approximations", 1),
    ("Problem 9 of 12 · Running out along radii", 2),
    ("Problem 10 of 12 · Turn the sphere, move the plane", 3),
    ("Problem 11 of 12 · The error is the square of the step", 2),
    ("Problem 12 of 12 · Where the gravity approximations come from", 4),
    ("Outro", 1),
]
NFRAMES = sum(c for _, c in SECTIONS)
assert NFRAMES == 34

_NOTO_CHARS = set("ℝ⟂⇒⇔≠≤≥≈′·…−×→∅√±÷θ²³⁴⁵⁻¹₁₂₃ₙ‖∘")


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


def note(s, size=24, color=DIM):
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
            gl = list(m[0])
            hmax = max(g.height for g in gl)
            ref = next((g for g in gl if g.height >= 0.45 * hmax), gl[0])
            bases.append(ref.get_bottom()[1])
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
    label = mixed(*parts, size=22, color=INK) if "$" in name else T(name, size=22, color=INK)
    pill = RoundedRectangle(corner_radius=0.24, width=label.width + 0.5, height=0.48)
    pill.set_stroke(SLATE, 1.4, opacity=0.7).set_fill(SLATE, 0.16)
    label.move_to(pill)
    back = pill.copy().set_stroke(width=0).set_fill(BG, 1)   # opaque backing, so nothing shows through the pill
    pg = VGroup(back, pill, label)
    pg.move_to([-SAFE_X + pg.width / 2, 3.56 - 0.24, 0])
    # progress bar: 34 segments in 17 groups
    total = 2 * SAFE_X
    sg, gg = 0.035, 0.13
    ng = len(SECTIONS)
    w = (total - (ng - 1) * gg - (NFRAMES - ng) * sg) / NFRAMES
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


# ---------------------------------------------------------------- problem card and strip (recurring element 3)
CARD_L = -SAFE_X          # card's left edge
CARD_TOP = 2.82
STRIP_TOP = 2.98
STRIP_W = 2 * SAFE_X


class ProblemCard(VGroup):
    """The problem card: a slate card at the left that builds line by line.
    self.lines[i] are the question's lines (any mobjects), laid out top to bottom.
    to_strip(lit) shrinks it to a strip along the top, lit lines full, the rest dim."""

    def __init__(self, lines, width=6.4, top=CARD_TOP, left=CARD_L, buff=0.24, pad=0.3, indent=None, **kw):
        super().__init__(**kw)
        self.lines = VGroup(*lines)
        indent = indent or [0] * len(lines)
        self.lines.arrange(DOWN, buff=buff, aligned_edge=LEFT)
        for m, d in zip(self.lines, indent):
            m.shift(d * RIGHT)
        h = self.lines.height + 2 * pad
        self.box = RoundedRectangle(corner_radius=0.18, width=width, height=h)
        self.box.set_stroke(SLATE, 1.6).set_fill(GRID, 1)
        self.box.move_to([left + width / 2, top - h / 2, 0])
        self.lines.move_to(self.box.get_corner(UL) + np.array([pad, -pad, 0]), aligned_edge=UL)
        self.add(self.box, self.lines)

    def strip_layout(self, rows=None, scale=0.8, gap=0.55, row_gap=0.14, pad=0.16, keep=None):
        """Return a copy laid out as the strip. rows: list of lists of line indices (default: greedy wrap).
        keep: the line indices that stay in the strip (the others fade out)."""
        if not hasattr(self, "_orig"):
            self._orig = self.lines.copy()     # the full card's lines, before any strip
        t = self.copy()
        ls = t.lines
        keep = list(range(len(ls))) if keep is None else list(keep)
        for m, o in zip(ls, self._orig):
            m.become(o.copy())
            m.scale(scale)
        maxw = STRIP_W - 2 * pad
        if rows is None:
            rows, cur, w = [], [], 0
            for i, m in enumerate(ls):
                if i not in keep:
                    continue
                need = m.width + (gap if cur else 0)
                if cur and w + need > maxw:
                    rows.append(cur)
                    cur, w = [], 0
                    need = m.width
                cur.append(i)
                w += need
            rows.append(cur)
        y = STRIP_TOP - pad
        for r in rows:
            g = VGroup(*[ls[i] for i in r]).arrange(RIGHT, buff=gap, aligned_edge=DOWN)
            # keep baselines roughly level: align centres instead when mixed heights
            g.arrange(RIGHT, buff=gap)
            g.move_to([-SAFE_X + pad + g.width / 2, y - g.height / 2, 0])
            y -= g.height + row_gap
        h = STRIP_TOP - (y + row_gap) + pad
        t.box.become(RoundedRectangle(corner_radius=0.14, width=STRIP_W, height=h)
                     .set_stroke(SLATE, 1.4).set_fill(GRID, 1).move_to([0, STRIP_TOP - h / 2, 0]))
        t.strip_bottom = STRIP_TOP - h
        for i, m in enumerate(ls):
            if i not in keep:
                m.scale(0.2).move_to(t.box).set_opacity(0)
        t.keep = keep
        return t

    def light(self, lit, dim=0.32):
        keep = getattr(self, "keep", None)
        for i, m in enumerate(self.lines):
            if keep is not None and i not in keep:
                m.set_opacity(0)
                continue
            m.set_opacity(1.0 if (lit is None or i in lit) else dim)
        return self

    def to_strip(self, lit=None, rows=None, scale=0.8, run_time=0.6, **kw):
        tgt = self.strip_layout(rows=rows, scale=scale, **kw).light(lit)
        self.strip_bottom = tgt.strip_bottom
        self.keep = tgt.keep
        return Transform(self, tgt, run_time=run_time)

    def as_strip(self, lit=None, rows=None, scale=0.8, **kw):
        tgt = self.strip_layout(rows=rows, scale=scale, **kw).light(lit)
        self.become(tgt)
        self.strip_bottom = tgt.strip_bottom
        self.keep = tgt.keep
        return self

    def relight(self, lit, run_time=0.4):
        t = self.copy()
        t.keep = getattr(self, "keep", None)
        t.light(lit)
        return Transform(self, t, run_time=run_time)


def answer_box(mob, buff=0.18, color=GREEN):
    """The green answer box (recurring element 3)."""
    r = RoundedRectangle(corner_radius=0.12, width=mob.width + 2 * buff, height=mob.height + 2 * buff)
    return r.set_stroke(color, 3.5).set_fill(color, 0.08).move_to(mob)


CHIP_H = 0.56
CHIP_Y = -3.25 + CHIP_H / 2 + 0.02
BANNER_MAX_R = None  # set below, once the chip width is known


def banner(text, size=24, color=INK, right=None):
    """The takeaway banner along the bottom, stopping short of the toolkit chip."""
    right = (SAFE_X - CHIP_W - 0.3) if right is None else right
    maxw = right - (-SAFE_X) - 0.5
    t = T(text, size=size, color=color)
    if t.width > maxw:
        words = text.split()
        best = None
        for k in range(1, len(words)):
            a, b = " ".join(words[:k]), " ".join(words[k:])
            wa, wb = T(a, size=size).width, T(b, size=size).width
            sc = max(wa, wb)
            if best is None or sc < best[0]:
                best = (sc, a, b)
        t = VGroup(T(best[1], size=size, color=color), T(best[2], size=size, color=color)).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
    bx = RoundedRectangle(corner_radius=0.14, width=t.width + 0.5, height=max(CHIP_H, t.height + 0.26))
    bx.set_stroke(AMBER, 1.6, opacity=0.8).set_fill(GRID, 1)
    bar = Line(UP, DOWN).set_stroke(AMBER, 5)
    g = VGroup(bx, t)
    bx.move_to([-SAFE_X + bx.width / 2, -3.23 + bx.height / 2, 0])
    t.move_to(bx).shift(0.06 * RIGHT)
    bar.put_start_and_end_on(bx.get_corner(UL) + np.array([0.09, -0.1, 0]), bx.get_corner(DL) + np.array([0.09, 0.1, 0]))
    g.add(bar)
    return g


# ---------------------------------------------------------------- toolkit card and corner chip (recurring element 4)
TOOLKITS = {"A": "Linear functions and matrices", "B": "Level sets", "C": "Maps and approximations"}
CHIP_W = 0.2 + 0.75 + 0.2 + max(T(v, size=18).width for v in TOOLKITS.values()) + 0.22
BANNER_MAX_R = SAFE_X - CHIP_W - 0.3


def toolkit_chip(key, glow=None):
    """The toolkit's corner chip, bottom-right above the progress bar: four row dots and the title."""
    box = RoundedRectangle(corner_radius=0.14, width=CHIP_W, height=CHIP_H).set_stroke(SLATE, 1.4).set_fill(GRID, 1)
    box.move_to([SAFE_X - CHIP_W / 2, CHIP_Y, 0])
    dots = VGroup(*[Dot(radius=0.065, color=SLATE) for _ in range(4)]).arrange(RIGHT, buff=0.12)
    dots.move_to(box.get_left() + (0.22 + dots.width / 2) * RIGHT)
    lab = T(TOOLKITS[key], size=18, color=PAPER)
    lab.next_to(dots, RIGHT, buff=0.2)
    g = VGroup(box, dots, lab)
    g.box, g.dots, g.lab = box, dots, lab
    if glow is not None:
        dots[glow].set_color(AMBER).scale(1.35)
    return g


class Toolkit(VGroup):
    """The toolkit card: slate, titled, up to four rows, each a dot, a formula and a one-line instance.
    Rows are laid out in advance (all slots), so the scene can write them in as the voice reaches them."""

    def __init__(self, key, rows, insts, width=6.5, left=-SAFE_X, top=2.82, row_h=None, **kw):
        super().__init__(**kw)
        self.key = key
        head = T("Toolkit", size=22, color=DIM)
        title = T(TOOLKITS[key], size=30, color=INK, weight=BOLD)
        hg = VGroup(head, title).arrange(DOWN, buff=0.06, aligned_edge=LEFT)
        self.rows = VGroup()
        for i, (r, ins) in enumerate(zip(rows, insts)):
            d = Dot(radius=0.075, color=SLATE)
            g = VGroup(d, r)
            r.next_to(d, RIGHT, buff=0.22)
            if ins is not None:
                ins.next_to(r, DOWN, buff=0.12, aligned_edge=LEFT)
                g.add(ins)
            self.rows.add(g)
        body = VGroup(hg, *self.rows).arrange(DOWN, buff=0.34, aligned_edge=LEFT)
        h = body.height + 0.6
        self.box = RoundedRectangle(corner_radius=0.18, width=width, height=h).set_stroke(SLATE, 1.6).set_fill(GRID, 1)
        self.box.move_to([left + width / 2, top - h / 2, 0])
        body.move_to(self.box.get_corner(UL) + np.array([0.32, -0.3, 0]), aligned_edge=UL)
        self.head = VGroup(self.box, hg)
        self.add(self.box, hg, self.rows)

    def dot(self, i):
        return self.rows[i][0]

    def formula(self, i):
        return self.rows[i][1]

    def inst(self, i):
        return self.rows[i][2] if len(self.rows[i]) > 2 else VGroup()

    def to_chip(self, run_time=0.7):
        chip = toolkit_chip(self.key)
        src = VGroup(self.box, self.head[1], self.rows)
        return chip, AnimationGroup(ReplacementTransform(self.box, chip.box),
                                    ReplacementTransform(VGroup(*[r[0] for r in self.rows]), chip.dots),
                                    FadeTransform(self.head[1], chip.lab),
                                    FadeOut(VGroup(*[VGroup(*r[1:]) for r in self.rows]), scale=0.3,
                                            target_position=chip.box.get_center()),
                                    run_time=run_time)


def chip_key(n):
    if 3 <= n <= 10:
        return "A"
    if 11 <= n <= 22:
        return "B"
    if 23 <= n <= 34:
        return "C"
    return None


def glow_anim(chip, i, run_time=0.4):
    return chip.dots[i].animate(run_time=run_time).set_color(AMBER).scale(1.35)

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
        n = int(self.fid[1:])
        self.chip = None
        if chip_key(n):
            self.chip = toolkit_chip(chip_key(n))
            self.add_chrome(self.chip)
        self.add_sound(str(ROOT / "audio" / f"{self.fid}.mp3"))
        st = os.environ.get("PM_STILL")
        self._still = float(st) if st else None

    def add_chrome(self, m):
        self.add(m)

    def fix(self, *mobs):
        """Overlay mobjects (2-D scenes: nothing to do; 3-D: fixed in frame; moving camera: pinned)."""
        return mobs[0] if len(mobs) == 1 else VGroup(*mobs)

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
        if self._still is not None and t > self._still + 1e-6:
            # PM_STILL=t: stop the scene at time t, so `manim -s` writes that moment
            if self._still - self.now >= 0.5 / self.fps:
                self.wait(self._still - self.now)
            from manim.utils.exceptions import EndSceneEarlyException
            raise EndSceneEarlyException()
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
        c = np.array([SAFE_X - 0.5, 3.12, 0])
        self._ring_v = ValueTracker(1.0)
        track = Circle(radius=0.42).set_stroke(HAIR, 7).move_to(c)
        v = self._ring_v
        arc = always_redraw(lambda: Arc(radius=0.42, start_angle=PI / 2, angle=max(v.get_value(), 1e-4) * TAU,
                                        arc_center=c).set_stroke(AMBER, 7))

        # four prebuilt digits shown one at a time (no rebuilt submobjects, so it also works fixed in frame)
        digits = VGroup(*[N(str(k), size=26, color=AMBER).move_to(c) for k in (1, 2, 3, 4)])

        def show(m):
            k = math.ceil(4 * v.get_value() - 1e-6)
            for i, d in enumerate(m):
                d.set_opacity(1.0 if i + 1 == k else 0.0)
        digits.add_updater(show)
        show(digits)
        g = VGroup(track, arc, digits)
        self.fix(g)
        return g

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
        self.add_fixed_in_frame_mobjects(*mobs)
        self.remove(*mobs)
        return mobs[0] if len(mobs) == 1 else VGroup(*mobs)

    def world_at(self, xy):
        """The world point (at screen depth 0) that the fixed camera shows at screen point xy."""
        R = self.camera.generate_rotation_matrix()
        return R.T @ np.array([xy[0], xy[1], 0.0]) + np.array(self.camera.frame_center)

    def screen_of(self, p):
        """Where the fixed camera shows world point p (for fixed-in-frame labels)."""
        cam = self.camera
        R = cam.generate_rotation_matrix()
        q = R @ (np.array(p, dtype=float) - np.array(cam.frame_center))
        d = cam.get_focal_distance()
        k = d / (d - q[2]) if q[2] < d else 1.0
        return np.array([q[0] * k * cam.get_zoom(), q[1] * k * cam.get_zoom(), 0.0])


class BaseMC(Kit, MovingCameraScene):
    """Moving camera: chrome and overlays are pinned to the camera frame (size and place kept)."""

    def setup(self):
        self._W0 = config.frame_width
        self._C0 = ORIGIN.copy()
        super().setup()

    def add_chrome(self, m):
        self.pin(m)
        self.add(m)

    def pin(self, *mobs):
        f = self.camera.frame
        W0, C0 = self._W0, self._C0
        for m in mobs:
            ref = m.copy()
            ref.clear_updaters()

            def upd(mob, ref=ref):
                k = f.width / W0
                mob.become(ref.copy().scale(k, scale_stroke=True, about_point=C0).shift(f.get_center() - C0))
            m.add_updater(upd)
            m.update()
        return mobs[0] if len(mobs) == 1 else VGroup(*mobs)

    def fix(self, *mobs):
        return self.pin(*mobs)

    def keep_stroke(self, *mobs):
        """Hold on-screen stroke widths constant through a zoom."""
        f = self.camera.frame
        W0 = self._W0
        for m in mobs:
            ws = [(sm, sm.get_stroke_width()) for sm in m.family_members_with_points()]

            def upd(mob, ws=ws):
                k = f.width / W0
                for sm, w in ws:
                    sm.set_stroke(width=w * k)
            m.add_updater(upd)
