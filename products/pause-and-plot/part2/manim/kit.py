"""Shared kit for the Pause and Plot: Any Number of Dimensions Manim scenes (part 2 of 3).

Palette, fonts, text helpers, the chrome (section pill + progress bar), the
countdown ring, the recurring elements (cell row, Linear Machine with its clamp,
question card and strip, answer box, takeaway banner, Toolkit cards, tiles) and the timing helpers that pin every step to the recorded
voiceover (timing.json, built by tools/timing.mjs from audio/FNN.js).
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
    ("Toolkit · Functions of two vectors", 1),
    ("Problem 1 of 18 · Linear in one slot", 2),
    ("Problem 2 of 18 · Sort four variables into two vectors", 2),
    (r"Toolkit · Vectors in $\mathbb{R}^n$", 1),
    ("Problem 3 of 18 · The rules, $n$ times over", 2),
    ("Problem 4 of 18 · A staircase reaches everything", 2),
    (r"Problem 5 of 18 · A staircase in $\mathbb{R}^4$", 2),
    ("Problem 6 of 18 · Five equations, two unknowns", 2),
    (r"Problem 7 of 18 · Linear functions on $\mathbb{R}^n$", 2),
    ("Problem 8 of 18 · Spot the dependence", 2),
    ("Problem 9 of 18 · Bilinear? Symmetric?", 2),
    ("Problem 10 of 18 · Which are symmetric?", 2),
    (r"Toolkit · Length and angle in $\mathbb{R}^n$", 1),
    (r"Problem 11 of 18 · The dot product in $\mathbb{R}^n$", 2),
    ("Problem 12 of 18 · Perpendicular to three vectors", 2),
    ("Problem 13 of 18 · Orthogonal or not", 2),
    ("Problem 14 of 18 · One identity, $n$ times", 2),
    ("Problem 15 of 18 · The far corner of a cube", 2),
    ("Problem 16 of 18 · Two perpendicular directions", 2),
    ("Problem 17 of 18 · An icosahedron in a cube", 3),
    ("Problem 18 of 18 · The reverse triangle inequality", 2),
    ("Outro", 1),
]
NFRAMES = sum(c for _, c in SECTIONS)
assert NFRAMES == 42

_NOTO_CHARS = set("ℝ⟂⊥⇒≠≤≥≈′·…−×→ⁿ⁴⁵³²₁₂₃₄ₙⱼₖ√✓✗–")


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


def note(s, size=22, color=DIM):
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
    parts = [p for p in re.split(r"(\$[^$]+\$)", name) if p]
    label = mixed(*parts, size=20, color=INK) if "$" in name else T(name, size=20, color=INK)
    pill = RoundedRectangle(corner_radius=0.22, width=label.width + 0.5, height=0.44)
    pill.set_stroke(SLATE, 1.4, opacity=0.7).set_fill(SLATE, 0.16)
    label.move_to(pill)
    back = pill.copy().set_stroke(width=0).set_fill(BG, 1)   # opaque backing, so nothing shows through the pill
    pg = VGroup(back, pill, label)
    pg.move_to([-SAFE_X + pg.width / 2, 3.56 - 0.22, 0])
    # progress bar: 42 segments in 23 groups
    total = 2 * SAFE_X
    sg, gg = 0.035, 0.11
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


# ---------------------------------------------------------------- arrows
def vec(a, b, color=BLUE, width=6, tip=0.24):
    """Arrow from scene point a to scene point b."""
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    L = np.linalg.norm(b - a)
    return Arrow(a, b, buff=0, color=color, stroke_width=width, tip_length=min(tip, 0.45 * L),
                 max_tip_length_to_length_ratio=0.45, max_stroke_width_to_length_ratio=40)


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
        self.slot_labels = VGroup()
        if slots == 2:
            for s, nm in zip(self.slots, ("U", "V")):
                self.slot_labels.add(X(nm, color=BLUE, size=36).next_to(s, LEFT, buff=0.16))
            self.add(self.slot_labels)

    def side(self):
        return self.body.get_center() + 0.12 * RIGHT + 0.1 * DOWN

    def slot_pt(self, i=0):
        return self.slots[i].get_center()

    def out_pt(self):
        return self.chute.get_right()


def clamp(h=0.62, color=AMBER, opened=False):
    """The amber clamp (S1.1, recalled S2.1/S2.2): a bracket open to the right that closes on a slot."""
    k = 1.7 if opened else 1.0
    top = Line([0, h * k / 2, 0], [0.34, h * k / 2, 0])
    bot = Line([0, -h * k / 2, 0], [0.34, -h * k / 2, 0])
    back = Line([0, h * k / 2, 0], [0, -h * k / 2, 0])
    screw = Line([-0.26, 0, 0], [0, 0, 0])
    knob = RoundedRectangle(corner_radius=0.04, width=0.1, height=0.3).move_to([-0.3, 0, 0])
    g = VGroup(top, bot, back, screw, knob).set_stroke(color, 5)
    knob.set_fill(color, 1)
    return g


def put_clamp(cl, pt):
    """Place a clamp so its jaws sit round the point pt (the slot centre)."""
    return cl.shift(np.array(pt) - (cl[2].get_center() + 0.2 * RIGHT))


# ---------------------------------------------------------------- the problem template
CARD_TL = np.array([-6.5, 2.82, 0])     # the question card's top-left corner


class QCard(VGroup):
    """The question card (slate, top-left of centre). self.box, self.body (the lines, left-aligned)."""

    def __init__(self, *lines, width=None, pad=0.3, buff=0.2, tl=CARD_TL, min_h=0.0, **kw):
        super().__init__(**kw)
        self.body = VGroup(*lines).arrange(DOWN, buff=buff, aligned_edge=LEFT)
        w = width or self.body.width + 2 * pad
        h = max(min_h, self.body.height + 2 * pad)
        self.box = RoundedRectangle(corner_radius=0.18, width=w, height=h)
        self.box.set_stroke(SLATE, 1.8).set_fill(GRID, 1)
        self.box.move_to(tl + np.array([w / 2, -h / 2, 0]))
        self.body.move_to(self.box.get_corner(UL) + np.array([pad, -pad, 0]), aligned_edge=UL)
        self.add(self.box, self.body)


def strip(*parts, size=22, width=None):
    """The question card shrunk to a strip along the top (work slides)."""
    if len(parts) == 1 and isinstance(parts[0], Mobject):
        t = parts[0]
    elif any(p.startswith("$") for p in parts):
        t = mixed(*parts, size=size, color=PAPER)
    else:
        t = T("".join(parts), size=size, color=PAPER)
    if t.width > 12.7:
        t.scale_to_fit_width(12.7)
    w = width or t.width + 0.5
    box = RoundedRectangle(corner_radius=0.14, width=w, height=max(0.56, t.height + 0.26))
    box.set_stroke(SLATE, 1.5).set_fill(GRID, 1)
    box.move_to([-6.6 + w / 2, 2.68, 0])
    t.move_to(box).align_to(box, LEFT).shift(0.25 * RIGHT)
    return VGroup(box, t)


def to_strip(q, st, run_time=0.9):
    """The question card shrinks to the strip along the top."""
    return AnimationGroup(ReplacementTransform(q.box, st[0]), FadeTransform(q.body, st[1]), run_time=run_time)


def top_clamp(mob, color=AMBER, gap=0.12):
    """The clamp closed on a glyph from above: a bar over it, a jaw either side, the screw upward."""
    l, r = mob.get_left()[0] - gap, mob.get_right()[0] + gap
    top = mob.get_top()[1] + 0.1
    mid = mob.get_center()[1] + 0.05
    g = VGroup(Line([l, top, 0], [r, top, 0]), Line([l, top, 0], [l, mid, 0]), Line([r, top, 0], [r, mid, 0]),
               Line([(l + r) / 2, top, 0], [(l + r) / 2, top + 0.22, 0]))
    g.set_stroke(color, 5)
    knob = RoundedRectangle(corner_radius=0.04, width=0.3, height=0.1).set_stroke(color, 3).set_fill(color, 1)
    knob.move_to([(l + r) / 2, top + 0.26, 0])
    return VGroup(*g, knob)


def answer_box(mob, label=None, buff=0.18, color=GREEN):
    """The green answer box round mob, with an optional part label (a), (b), ..."""
    box = SurroundingRectangle(mob, color=color, buff=buff, corner_radius=0.12, stroke_width=3)
    box.set_fill(color, 0.08)
    g = VGroup(box)
    if label:
        lab = T(label, size=24, color=color, weight=BOLD).next_to(box, LEFT, buff=0.14)
        g.add(lab)
    return g


BANNER_R = 2.4   # the banner stops short of the docked Toolkit card


def banner(*lines, size=23, width=None):
    """The takeaway banner along the bottom, left of the dock. Each line is a string or a mobject;
    one long string is wrapped to fit."""
    maxw = (width or (BANNER_R + SAFE_X)) - 0.75
    mobs = []
    for ln in lines:
        if isinstance(ln, Mobject):
            mobs.append(ln)
            continue
        words, cur = ln.split(), ""
        for w in words:
            trial = (cur + " " + w).strip()
            if cur and T(trial, size=size).width > maxw:
                mobs.append(T(cur, size=size, color=INK))
                cur = w
            else:
                cur = trial
        if cur:
            mobs.append(T(cur, size=size, color=INK))
    body = VGroup(*mobs).arrange(DOWN, buff=0.12, aligned_edge=LEFT)
    w = width or (BANNER_R + SAFE_X)
    box = RoundedRectangle(corner_radius=0.14, width=w, height=body.height + 0.36)
    box.set_stroke(SLATE, 1.5).set_fill("#1f232b", 1)
    box.move_to([-SAFE_X + w / 2, -3.28 + box.height / 2, 0])
    acc = RoundedRectangle(corner_radius=0.04, width=0.09, height=box.height - 0.2).set_stroke(width=0).set_fill(AMBER, 1)
    acc.move_to(box.get_left() + 0.17 * RIGHT)
    body.move_to(box).align_to(box, LEFT).shift(0.4 * RIGHT)
    return VGroup(box, acc, body)


def rise(b, run_time=0.8):
    return FadeIn(b, shift=0.45 * UP, run_time=run_time)


# ---------------------------------------------------------------- Toolkit cards
DOCK_S = 0.3


class Toolkit(VGroup):
    """A Toolkit card: title, up to six rows (each a mobject), soft amber glow underlays (opacity 0 until used).
    Extras (machine, sample rows, instruments) go in self.extra and dock with the card."""

    def __init__(self, title, rows, width=10.8, title_color=INK, stroke=SLATE, pitch=0.78, center=(0, 0.05, 0),
                 body_x=2.75, head=1.2, keys=None, key_color=SLATE, **kw):
        super().__init__(**kw)
        self.keys = keys or []
        self.key_color, self.stroke_color = key_color, stroke
        self.docked = False
        self.title = T(title, size=32, color=title_color, weight=BOLD) if isinstance(title, str) else title
        n = len(rows)
        pitches = pitch if isinstance(pitch, (list, tuple)) else [pitch] * n
        h = head + sum(pitches) + 0.25
        self.box = RoundedRectangle(corner_radius=0.22, width=width, height=h).set_stroke(stroke, 2).set_fill(GRID, 1)
        self.box.move_to(center)
        self.title.move_to(self.box.get_corner(UL) + np.array([0.4, -0.6, 0]), aligned_edge=LEFT)
        self.rows = VGroup(*rows)
        self.glows = VGroup()
        y = self.box.get_top()[1] - head
        x0 = self.box.get_left()[0] + 0.4
        for i, r in enumerate(rows):
            yc = y - pitches[i] / 2
            y -= pitches[i]
            if hasattr(r, "lab"):
                r.lab.move_to([x0, yc, 0], aligned_edge=LEFT)
                r.body.move_to([x0 + body_x, yc, 0], aligned_edge=LEFT)
            else:
                r.move_to([x0, yc, 0], aligned_edge=LEFT)
            g = Rectangle(width=width - 0.3, height=pitches[i] - 0.06).set_stroke(width=0).set_fill(AMBER, 0)
            g.move_to([self.box.get_center()[0], yc, 0])
            self.glows.add(g)
        self.body_x = x0 + body_x
        self.extra = VGroup()
        self.add(self.box, self.glows, self.title, self.rows, self.extra)

    def dock_target(self):
        m = self.copy()
        return m.dock()

    def dock(self):
        """Become the docked card (no animation): a compact corner card, bold 'Toolkit' over the card's rows
        as keywords in two columns, bottom-right above the progress bar. Toolkit 1's machine and clamp sit,
        small, above its right end. Animate the change with FadeTransform(tk, tk.dock_target())."""
        card = compact_card(self.keys, self.stroke_color, self.key_color)
        card.move_to([SAFE_X - card.width / 2, -3.3 + card.height / 2, 0])
        icons = VGroup(*[m for m in (getattr(self, "machine", None), getattr(self, "clamp", None)) if m is not None])
        self.submobjects = []
        self.add(card)
        if len(icons):
            icons.scale(DOCK_S)
            icons.next_to(card, UP, buff=0.14).align_to(card, RIGHT).shift(0.1 * LEFT)
            self.add(icons)
        self.card, self.labels, self.hls = card, card.labels, card.hls
        self.docked = True
        return self

    def mark(self, i):
        """Docked: keyword i highlighted, no animation (a slide that continues the problem)."""
        self.labels[i].set_color(AMBER)
        self.hls[i].set_fill(AMBER, 0.16).set_stroke(AMBER, 1.5, opacity=1)
        return self

    def glow(self, i, run_time=None):
        """Undocked: row i's underlay glows and fades. Docked: keyword i is highlighted and stays highlighted
        (the row the current problem uses)."""
        if self.docked:
            return AnimationGroup(self.labels[i].animate.set_color(AMBER),
                                  self.hls[i].animate.set_fill(AMBER, 0.16).set_stroke(AMBER, 1.5, opacity=1),
                                  run_time=run_time or 0.6)
        return self.glows[i].animate(rate_func=there_and_back_with_pause, run_time=run_time or 1.2).set_fill(AMBER, 0.42)


KEY_SIZE = 20   # keyword size in the docked card: cap height about 26 px at 1080p


def compact_card(keys, stroke=SLATE, title_color=SLATE):
    """The docked Toolkit card: bold 'Toolkit' over its keywords in two columns, each with a hidden
    amber highlight."""
    labs = [T(k, size=KEY_SIZE, color=PAPER) for k in keys]
    per = (len(labs) + 1) // 2
    pitch = 0.36
    cols = VGroup()
    for c, part in enumerate((labs[:per], labs[per:])):
        if not part:
            continue
        col = VGroup(*part)
        for j, m in enumerate(part):      # rows on a fixed pitch
            m.move_to([0, -j * pitch, 0], aligned_edge=LEFT)
        cols.add(col)
    cols.arrange(RIGHT, buff=0.42, aligned_edge=UP)
    title = T("Toolkit", size=KEY_SIZE, color=title_color, weight=BOLD)
    inner = VGroup(title, cols).arrange(DOWN, aligned_edge=LEFT, buff=0.16)
    box = RoundedRectangle(corner_radius=0.14, width=inner.width + 0.44, height=inner.height + 0.36)
    box.set_stroke(stroke, 1.6).set_fill(GRID, 1)
    inner.move_to(box)
    hls = VGroup(*[SurroundingRectangle(m, buff=0.05, corner_radius=0.06).set_stroke(AMBER, 1.5, opacity=0)
                   .set_fill(AMBER, 0) for m in labs])
    card = VGroup(box, hls, title, cols)
    card.labels, card.hls = labs, hls
    return card


def tk_row(label, body, color=INK, size=25):
    lab = T(label, size=size, color=color, weight=BOLD)
    g = VGroup(lab, body)
    g.lab, g.body = lab, body
    return g


def stack(*m, buff=0.1):
    return VGroup(*m).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def toolkit1():
    """Toolkit 1, functions of two vectors (S1.1), with the two-slot machine at its right."""
    r1 = tk_row("bilinear", T("linear in each slot, the other held still", size=24, color=INK), color=LILAC)
    f2 = X(r"b(U, V) =", "e", r"\,u_1v_1", "+", "f", r"\,u_1v_2", "+", "g", r"\,u_2v_1", "+", "h", r"\,u_2v_2", size=32)
    f2.set_color(INK)
    for i in (1, 4, 7, 10):
        f2[i].set_color(AMBER)
    r2 = tk_row("on the plane", stack(f2, mixed("$u_j v_k$", ": one entry of U times one entry of V", size=20, color=DIM,
                                                tex_size=30), buff=0.12), color=LILAC)
    f3 = VGroup(X("a", r"\,b_1", "+", "c", r"\,b_2", size=36), T("is bilinear", size=24, color=INK))
    f3[0].set_color(INK)
    f3[0][0].set_color(AMBER); f3[0][3].set_color(AMBER)
    f3[0][1].set_color(LILAC); f3[0][4].set_color(LILAC)
    f3.arrange(RIGHT, buff=0.2)
    r3 = tk_row("combinations", f3, color=LILAC)
    tk = Toolkit("Functions of two vectors", [r1, r2, r3], width=9.5, center=(-1.75, 0.35, 0), pitch=[0.9, 1.3, 0.9],
                 body_x=2.4, keys=["bilinear", "on the plane", "combinations"], stroke=SLATE, key_color=SLATE)
    m = Machine("b", slots=2, w=2.3, h=2.0)
    m.move_to([4.85, tk.box.get_center()[1] + 0.35, 0])
    tk.machine = m
    tk.clamp = clamp(opened=True).next_to(m, DOWN, buff=0.45)
    tk.extra.add(m, tk.clamp)
    return tk


def toolkit2():
    """Toolkit 2, vectors in R^n (S4.1). The card sits left; S4.1's sample vectors use the space at its right."""
    rows = []
    rows.append(tk_row("ℝⁿ", X(r"U = (", "u_1", r", \dots,", "u_n", ")", size=34, color=BLUE), color=BLUE))
    c2 = X("c_1", "U_1", r"+ \cdots +", "c_k", "U_k", size=34)
    c2.set_color(INK)
    for i in (0, 3):
        c2[i].set_color(AMBER)
    for i in (1, 4):
        c2[i].set_color(BLUE)
    rows.append(tk_row("combinations", stack(c2, T("independent: only the zero combination gives 0", size=20, color=DIM)),
                       color=BLUE))
    rows.append(tk_row("too many", mixed("$n + 1$", " vectors in ", r"$\mathbb{R}^n$", " are dependent", size=24, color=RED),
                       color=RED))
    rows.append(tk_row("just enough", stack(mixed("$n$", " independent vectors", size=24, color=INK),
                                            T("reach every vector, in exactly one way", size=24, color=INK), buff=0.08),
                       color=GREEN))
    l5 = X("c_1", "u_1", r"+ \cdots +", "c_n", "u_n", size=34)
    l5.set_color(LILAC)
    for i in (0, 3):
        l5[i].set_color(AMBER)
    rows.append(tk_row("linear", l5, color=LILAC))
    tags = stack(mixed("symmetric: ", "$b(U, V) = b(V, U)$", size=18, color=INK, tex_size=26),
                 mixed("antisymmetric: ", "$b(U, V) = -b(V, U)$", size=18, color=INK, tex_size=26), buff=0.08)
    b6 = VGroup(X(r"\textstyle\sum_{j,k} b_{jk}\,u_j v_k", size=34, color=LILAC), tags).arrange(RIGHT, buff=0.35)
    rows.append(tk_row("bilinear", b6, color=LILAC))
    tk = Toolkit("Vectors in ℝⁿ", rows, width=9.3, center=(-1.95, -0.05, 0), pitch=[0.66, 0.92, 0.66, 0.92, 0.66, 0.94],
                 body_x=2.3, head=1.05,
                 keys=["vectors in ℝⁿ", "combinations", "too many", "just enough", "linear", "bilinear"])
    return tk


def toolkit3():
    """Toolkit 3, length and angle in R^n (S13.1). Each row has a small teal instrument at its left."""
    rows = []
    r1 = VGroup(X(r"\|U\| = \sqrt{u_1^2 + \cdots + u_n^2}", size=32, color=INK),
                X(r"U\cdot V = u_1v_1 + \cdots + u_nv_n", size=32, color=INK)).arrange(RIGHT, buff=0.55)
    rows.append(tk_row("length", r1, color=TEAL))
    r2 = stack(X(r"U\cdot V = 0", size=32, color=INK),
               T("orthonormal set: unit vectors, each pair orthogonal", size=20, color=DIM), buff=0.08)
    rows.append(tk_row("orthogonal", r2, color=TEAL))
    rows.append(tk_row("Cauchy–Schwarz", X(r"|U\cdot V| \le \|U\|\,\|V\|", size=34, color=INK), color=TEAL))
    r4 = VGroup(X(r"\|U + V\| \le \|U\| + \|V\|", size=32, color=INK), X(r"|a + b| \le |a| + |b|", size=32, color=INK))
    r4.arrange(RIGHT, buff=0.6)
    rows.append(tk_row("triangle", r4, color=TEAL))
    r5 = VGroup(X(r"\cos\theta = \dfrac{U\cdot V}{\|U\|\,\|V\|}", size=30, color=INK),
                T("definition", size=22, color=DIM, slant=ITALIC)).arrange(RIGHT, buff=0.35)
    rows.append(tk_row("angle", r5, color=TEAL))
    tk = Toolkit("Length and angle in ℝⁿ", rows, width=12.4, title_color=TEAL, stroke=TEAL, center=(0, 0.0, 0),
                 pitch=[0.82, 0.9, 0.78, 0.78, 1.05], body_x=3.85,
                 keys=["length", "orthogonal", "Cauchy–Schwarz", "triangle", "angle"], key_color=TEAL)
    ins = VGroup()
    for i, r in enumerate(rows):
        ins.add(instrument(i).move_to([tk.body_x - 0.58, r.body.get_center()[1], 0]))
    tk.instruments = ins
    tk.extra.add(ins)
    return tk


def instrument(i):
    """The small teal instruments of Toolkit 3."""
    if i == 0:      # a tape measure
        body = RoundedRectangle(corner_radius=0.06, width=0.3, height=0.3).set_stroke(TEAL, 2.5)
        tape = Line(body.get_right(), body.get_right() + 0.28 * RIGHT).set_stroke(TEAL, 3)
        return VGroup(body, tape)
    if i == 1:      # a right-angle mark
        return VGroup(Line([0, 0.3, 0], [0, 0, 0]), Line([0, 0, 0], [0.3, 0, 0]),
                      VMobject().set_points_as_corners([[0, 0.12, 0], [0.12, 0.12, 0], [0.12, 0, 0]])).set_stroke(TEAL, 2.5)
    if i == 2:      # a marker between two walls
        return VGroup(Line([-0.25, -0.14, 0], [-0.25, 0.14, 0]), Line([0.25, -0.14, 0], [0.25, 0.14, 0]),
                      Line([-0.25, 0, 0], [0.25, 0, 0]).set_stroke(width=1.5), Dot([0.08, 0, 0], radius=0.05, color=TEAL)).set_stroke(TEAL, 2.5)
    if i == 3:      # a detour beside a straight path
        return VGroup(Line([-0.25, -0.12, 0], [0.25, -0.12, 0]),
                      VMobject().set_points_as_corners([[-0.25, -0.12, 0], [0.0, 0.16, 0], [0.25, -0.12, 0]])).set_stroke(TEAL, 2.5)
    return VGroup(Line([0, 0, 0], [0.34, 0, 0]), Line([0, 0, 0], [0.26, 0.22, 0]),
                  Arc(radius=0.18, start_angle=0, angle=40 * DEGREES)).set_stroke(TEAL, 2.5)


# ---------------------------------------------------------------- tiles
def tiles18(s=0.6, gap=0.12):
    g = VGroup()
    for k in range(18):
        box = RoundedRectangle(corner_radius=0.08, width=s, height=s).set_stroke(SLATE, 1.6).set_fill(GRID, 1)
        num = N(str(k + 1), size=22, color=PAPER).move_to(box)
        g.add(VGroup(box, num))
    g.arrange_in_grid(rows=3, cols=6, buff=gap)
    return g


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
        g = VGroup(track, arc, num)
        self.add_chrome_like = g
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
