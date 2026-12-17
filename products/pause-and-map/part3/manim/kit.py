"""Shared kit for the Pause and Map: Round Coordinates Manim scenes (adapted from Arrows and Angles).

Palette, fonts, text helpers, the chrome (section pill + progress bar), the countdown ring (and its quick
demo count), the question-and-answer template (question card, strip, answer box, banner), the toolkit card
and its dock, the Coordinate Map, the seven tiles, the stepping stones, and the timing helpers that pin every
step to the recorded voiceover (timing.json, built by tools/timing.mjs from audio/FNN.js).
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
    ("Toolkit · polar coordinates", 1),
    ("Problem 1 of 7 · The upper half-plane, unrolled", 2),
    ("Problem 2 of 7 · A disk and a quadrant in polar", 2),
    ("Problem 3 of 7 · An ellipse in disguise", 3),
    ("Toolkit · cylindrical and spherical", 1),
    ("Problem 4 of 7 · Match the formulas to the shapes", 2),
    ("Problem 5 of 7 · The dot product on a sphere", 2),
    ("Problem 6 of 7 · Shapes of orbitals", 3),
    ("Toolkit · complex numbers as points", 1),
    ("Problem 7 of 7 · Every polynomial has a root", 5),
    ("Outro", 1),
]
NFRAMES = sum(c for _, c in SECTIONS)

_NOTO_CHARS = set("ℝ⟂⇒≠≤≥≈′…−×→∞ρφθπεα√⁰¹²³ⁿ₁₂₃ᵢ↦✓✗")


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
    # progress bar: NFRAMES segments in len(SECTIONS) groups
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


# ---------------------------------------------------------------- dashed helpers
def dashed(mob, n=40, ratio=0.55, color=None, width=None):
    d = DashedVMobject(mob, num_dashes=n, dashed_ratio=ratio)
    if color is not None or width is not None:
        d.set_stroke(color or mob.get_stroke_color(), width if width is not None else mob.get_stroke_width())
    return d


def hollow_dot(pt, color=BLUE, r=0.08):
    return Circle(radius=r).set_stroke(color, 2.5).set_fill(BG, 1).move_to(pt)


# ---------------------------------------------------------------- ring (recurring element 2)
def ring_parts(center, radius=0.42, width=7, digit_size=26):
    """Track, arc and digit of a countdown ring driven by a ValueTracker (1 = full, 0 = empty)."""
    c = np.array(center, dtype=float)
    v = ValueTracker(1.0)
    track = Circle(radius=radius).set_stroke(HAIR, width).move_to(c)
    arc = always_redraw(lambda: Arc(radius=radius, start_angle=PI / 2, angle=max(v.get_value(), 1e-4) * TAU,
                                    arc_center=c).set_stroke(AMBER, width))

    def digit():
        k = math.ceil(4 * v.get_value() - 1e-6)
        return N(str(k) if k > 0 else "", size=digit_size, color=AMBER).move_to(c)
    num = always_redraw(digit)
    return VGroup(track, arc, num), v


# ---------------------------------------------------------------- question-and-answer template (recurring element 3)
QX = -6.66   # left edge of the left column


def qcard(*lines, width=None, buff=0.22, pad=0.32):
    """The slate question card: lines stacked, left-aligned. Placed at centre-left by the caller."""
    body = VGroup(*lines).arrange(DOWN, buff=buff, aligned_edge=LEFT)
    w = (width or body.width + 2 * pad)
    box = RoundedRectangle(corner_radius=0.18, width=w, height=body.height + 2 * pad)
    box.set_stroke(SLATE, 1.8).set_fill(GRID, 1)
    body.move_to(box).align_to(box, LEFT).shift(pad * RIGHT)
    g = VGroup(box, body)
    g.box, g.body = box, body
    return g


def strip(*parts, size=20):
    """The question shrunk to a strip along the top, under the pill (work slides)."""
    m = mixed(*parts, size=size, color=PAPER, tex_size=size * 1.45) if len(parts) > 1 or "$" in parts[0] else T(parts[0], size=size, color=PAPER)
    box = RoundedRectangle(corner_radius=0.12, width=m.width + 0.4, height=max(0.46, m.height + 0.18))
    box.set_stroke(SLATE, 1.4).set_fill(GRID, 1)
    m.move_to(box)
    g = VGroup(box, m)
    g.move_to([QX + g.width / 2, 2.66, 0])
    return g


def answer_box(mob, buff=0.16, fill=0.08):
    return SurroundingRectangle(mob, color=GREEN, buff=buff, corner_radius=0.1, stroke_width=3).set_fill(GREEN, fill)


def to_strip(card_, st):
    """The question card shrinks into the strip along the top."""
    return AnimationGroup(FadeOut(card_, target_position=st.get_center(), scale=0.35), FadeIn(st))


def to_dock(card_, dk):
    """The toolkit card shrinks into its dock at the bottom-right corner."""
    return AnimationGroup(FadeOut(card_, target_position=dk.get_center(), scale=0.38), FadeIn(dk))


def banner(*lines, size=22, right=2.7, y=-2.86):
    """The takeaway banner along the bottom (left of the dock)."""
    def one(l):
        if "$" in l:
            return mixed(*[q for q in l.split("|") if q], size=size, color=INK)
        return T(l, size=size, color=INK)
    ts = VGroup(*[one(l) for l in lines]).arrange(DOWN, buff=0.1)
    w = right - QX
    box = RoundedRectangle(corner_radius=0.14, width=w, height=ts.height + 0.3).set_stroke(GREEN, 2.2).set_fill(GRID, 1)
    box.move_to([QX + w / 2, y, 0])
    ts.move_to(box)
    assert ts.width <= w - 0.3, "banner text too wide"
    return VGroup(box, ts)


def reason(s, size=18):
    return T(s, size=size, color=DIM, slant=ITALIC)


# ---------------------------------------------------------------- toolkit card (recurring element 4)
DOCK_R, DOCK_B = SAFE_X, SAFE_BOT + 0.02


def toolkit_card(title, rows, width=6.2, row_buff=0.34):
    """The full toolkit card at the left: title, then rows (Mobjects). Returns g with g.title, g.rows, g.box."""
    tt = T(title, size=28, color=INK, weight=BOLD)
    rws = VGroup(*rows).arrange(DOWN, buff=row_buff, aligned_edge=LEFT)
    body = VGroup(tt, rws).arrange(DOWN, buff=0.36, aligned_edge=LEFT)
    box = RoundedRectangle(corner_radius=0.2, width=width, height=body.height + 0.6).set_stroke(SLATE, 1.8).set_fill(GRID, 1)
    box.move_to([QX + width / 2, 2.85 - box.height / 2, 0])
    body.move_to(box).align_to(box, LEFT).shift(0.3 * RIGHT)
    g = VGroup(box, tt, rws)
    g.box, g.title, g.rows = box, tt, rws
    return g


def dock_card(title, rows, size=15, width=3.05):
    """The compact docked card at the bottom-right: a small title, then short row labels.
    rows: list of strings ($...$ parts allowed, separated by '§')."""
    tt = T(title, size=size, color=SLATE, weight=BOLD)
    rr = VGroup()
    for r in rows:
        parts = [p for p in r.split("§") if p]
        rr.add(mixed(*parts, size=size, color=INK, tex_size=size * 1.5) if any(p.startswith("$") for p in parts)
               else T(r, size=size, color=INK))
    rr.arrange(DOWN, buff=0.1, aligned_edge=LEFT)
    body = VGroup(tt, rr).arrange(DOWN, buff=0.13, aligned_edge=LEFT)
    w = max(width, body.width + 0.36)
    box = RoundedRectangle(corner_radius=0.14, width=w, height=body.height + 0.3).set_stroke(SLATE, 1.5).set_fill(GRID, 1)
    box.move_to([DOCK_R - w / 2, DOCK_B + box.height / 2, 0])
    body.move_to(box).align_to(box, LEFT).shift(0.18 * RIGHT)
    g = VGroup(box, tt, rr)
    g.box, g.title, g.rows = box, tt, rr
    return g


def glow(dock, i, on=True):
    """A dock row glows amber (or goes back to ink)."""
    return dock.rows[i].animate.set_color(AMBER if on else INK)


POLAR_DOCK = ("Polar", [r"$x = r\cos\theta,\ y = r\sin\theta$", "r fixed: circles · θ fixed: rays", "polar map: rectangles → ring pieces"])
SPH_DOCK = ("Cylindrical and spherical", [r"cylindrical §$(r\cos\theta,\ r\sin\theta,\ z)$",
                                          r"spherical §$(\rho\sin\varphi\cos\theta,\ \rho\sin\varphi\sin\theta,\ \rho\cos\varphi)$",
                                          r"$\rho = c$§ sphere · §$\varphi = c$§ cone · §$\theta = c$§ half-plane"])
CPX_DOCK = ("Complex numbers as points", [r"points §$x + iy = (x, y)$", r"size §$|z| = \|(x, y)\|$",
                                          "polar form: lengths ×, angles +", "Extreme Value: a minimum"])


def polar_dock():
    return dock_card(*POLAR_DOCK)


def sph_dock():
    return dock_card(*SPH_DOCK, size=14)


def cpx_dock():
    return dock_card(*CPX_DOCK)


# ---------------------------------------------------------------- the Coordinate Map (recurring element 5)
class CoordMap(VGroup):
    """r-theta panel (r across, theta up, 0..2pi), a lilac arrow, an x-y panel.
    rt(r, th) and xy(x, y) convert to scene points."""

    def __init__(self, r_max=2.4, r_len=2.4, th_len=2.9, xy_max=2.3, xy_unit=0.62, gap=1.25, center=(3.3, -0.15, 0),
                 label=True, arrow_dy=0.9, **kw):
        super().__init__(**kw)
        self.r_max, self.r_len, self.th_len = r_max, r_len, th_len
        self.xy_max, self.xy_unit = xy_max, xy_unit
        xyw = 2 * xy_max * xy_unit
        total = r_len + gap + xyw
        c = np.array(center, dtype=float)
        self.o_rt = c + np.array([-total / 2, -th_len / 2, 0])
        self.o_xy = c + np.array([total / 2 - xyw / 2, 0, 0])
        # r-theta panel
        o = self.o_rt
        self.rt_grid = VGroup(*[Line(self.rt(0, t), self.rt(r_max, t)).set_stroke(GRID, 1.4) for t in (PI / 2, PI, 3 * PI / 2, TAU)],
                              *[Line(self.rt(r, 0), self.rt(r, TAU)).set_stroke(GRID, 1.4) for r in np.arange(0.5, r_max + 1e-6, 0.5)])
        self.rt_axes = VGroup(Line(o, self.rt(r_max, 0)).set_stroke(AXIS, 2.4), Line(o, self.rt(0, TAU)).set_stroke(AXIS, 2.4))
        labs = VGroup()
        for t, tx in [(0, "0"), (PI / 2, r"\pi/2"), (PI, r"\pi"), (TAU, r"2\pi")]:
            labs.add(X(tx, color=PAPER, size=26).next_to(self.rt(0, t), LEFT, buff=0.12))
        self.rt_r = X("r", color=PAPER, size=30).next_to(self.rt(r_max, 0), DOWN, buff=0.1)
        self.rt_th = X(r"\theta", color=PAPER, size=30).next_to(self.rt(0, TAU), UP, buff=0.08)
        self.rt_labels = VGroup(labs, self.rt_r, self.rt_th)
        self.rt_panel = VGroup(self.rt_grid, self.rt_axes, self.rt_labels)
        # x-y panel
        self.xy_plane = plane((-xy_max, xy_max), (-xy_max, xy_max), unit=xy_unit, center=self.o_xy)
        self.xy_x = X("x", color=PAPER, size=30).next_to(self.xy(xy_max, 0), DOWN, buff=0.08).shift(0.12 * LEFT)
        self.xy_y = X("y", color=PAPER, size=30).next_to(self.xy(0, xy_max), RIGHT, buff=0.1).shift(0.12 * DOWN)
        self.xy_panel = VGroup(self.xy_plane, self.xy_x, self.xy_y)
        # the lilac arrow
        y_arr = c[1] + arrow_dy
        a0 = np.array([self.rt(r_max, 0)[0] + 0.2, y_arr, 0])
        a1 = np.array([self.xy(-xy_max, 0)[0] - 0.15, y_arr, 0])
        self.arrow = Arrow(a0, a1, buff=0, color=LILAC, stroke_width=5, tip_length=0.22, max_tip_length_to_length_ratio=0.4)
        self.map_label = X(r"(r,\theta)\mapsto(r\cos\theta,\ r\sin\theta)", color=LILAC, size=26)
        self.map_label.next_to(VGroup(self.rt_panel, self.xy_panel), UP, buff=0.28).match_x(self.arrow)
        self.add(self.rt_panel, self.xy_panel, self.arrow)
        if label:
            self.add(self.map_label)

    def rt(self, r, th):
        return self.o_rt + np.array([r * self.r_len / self.r_max, th * self.th_len / TAU, 0])

    def xy(self, x, y):
        return self.o_xy + self.xy_unit * np.array([x, y, 0])

    def pol(self, r, th):
        return self.xy(r * math.cos(th), r * math.sin(th))

    def rt_rect(self, r0, r1, t0, t1, color=BLUE, fill=0.22, stroke=2.5):
        return Polygon(self.rt(r0, t0), self.rt(r1, t0), self.rt(r1, t1), self.rt(r0, t1)).set_stroke(color, stroke).set_fill(color, fill)

    def ring_piece(self, r0, r1, t0, t1, color=BLUE, stroke=2.5):
        """Inner arc, the two rays, the outer arc, as separate pieces (drawn, never morphed)."""
        u = self.xy_unit
        inner = Arc(radius=r0 * u, start_angle=t0, angle=t1 - t0, arc_center=self.o_xy).set_stroke(color, stroke)
        ray1 = Line(self.pol(r0, t0), self.pol(r1, t0)).set_stroke(color, stroke)
        ray2 = Line(self.pol(r0, t1), self.pol(r1, t1)).set_stroke(color, stroke)
        outer = Arc(radius=r1 * u, start_angle=t0, angle=t1 - t0, arc_center=self.o_xy).set_stroke(color, stroke)
        return VGroup(inner, ray1, outer, ray2)

    def ring_fill(self, r0, r1, t0, t1, color=BLUE, fill=0.22):
        return AnnularSector(inner_radius=r0 * self.xy_unit, outer_radius=r1 * self.xy_unit, angle=t1 - t0,
                             start_angle=t0, arc_center=self.o_xy).set_stroke(width=0).set_fill(color, fill)


# ---------------------------------------------------------------- the seven tiles
TILE_C = np.array([0.0, -0.4, 0])
TILE_R = 2.55
TILE_W, TILE_H = 1.75, 1.0


class Tiles7(VGroup):
    """Seven tiles on a circle, numbered 1-7 clockwise from the top (90 deg - k 360/7)."""

    def __init__(self, **kw):
        super().__init__(**kw)
        self.nums = VGroup()
        for k in range(7):
            a = math.radians(90 - k * 360 / 7)
            pc = TILE_C + TILE_R * np.array([math.cos(a), math.sin(a), 0])
            box = RoundedRectangle(corner_radius=0.14, width=TILE_W, height=TILE_H).set_stroke(SLATE, 2).set_fill(GRID, 1).move_to(pc)
            n = N(str(k + 1), size=17, color=DIM).move_to(box.get_corner(UL) + np.array([0.17, -0.17, 0]))
            self.add(VGroup(box, n))
            self.nums.add(n)

    def box(self, k):
        return self[k][0]


# ---------------------------------------------------------------- the stepping stones
STONE_NAMES = ["continuity", "roots", "sizes", "growth", "smallest", "expansion", "contradiction"]


class Stones(VGroup):
    """Seven stones lettered a-g, in a gentle arc (big) or as a small row (small=True, bottom-left)."""

    def __init__(self, small=False, **kw):
        super().__init__(**kw)
        self.small = small
        self.names = VGroup()
        for i, L in enumerate("abcdefg"):
            if small:
                box = Circle(radius=0.21).set_stroke(SLATE, 1.8).set_fill(GRID, 1)
                let = T(L, size=17, color=PAPER).move_to(box)
                box.move_to([QX + 0.25 + i * 0.52, SAFE_BOT + 0.25, 0])
                let.move_to(box)
                self.add(VGroup(box, let))
            else:
                box = RoundedRectangle(corner_radius=0.24, width=1.62, height=0.78).set_stroke(SLATE, 2).set_fill(GRID, 1)
                x = -5.4 + i * 1.8
                y = -2.35 + 0.07 * (x / 2.7) ** 2 * 2.6 - 0.0
                box.move_to([x, y, 0])
                let = T(L, size=17, color=DIM).move_to(box.get_corner(UL) + np.array([0.2, -0.17, 0]))
                self.add(VGroup(box, let))
                nm = T(STONE_NAMES[i], size=17, color=INK).move_to(box.get_center() + 0.08 * DOWN)
                self.names.add(nm)

    def fill(self, i, color=GREEN):
        """Small row: stone i fills (green by default)."""
        b = self[i][0]
        return AnimationGroup(b.animate.set_fill(color, 0.75).set_stroke(color, 2),
                              self[i][1].animate.set_color(BG))

    def glow(self, i, color=AMBER):
        return AnimationGroup(self[i][0].animate.set_stroke(color, 3.2), self[i][1].animate.set_color(color))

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
        """The countdown ring, top-right. Returns the group (not yet added)."""
        g, self._ring_v = ring_parts([SAFE_X - 0.5, 3.12, 0])
        if isinstance(self, ThreeDScene):
            self.add_fixed_in_frame_mobjects(g)
            self.remove(g)
        return g

    def ask(self, key):
        """Set the ring on key, then the pause: only the ring moves over the gap."""
        r = self.ring()
        self.at(key)
        self.play(FadeIn(r), run_time=self.fit(0.4, self.tm["gaps"][0]["at"], margin=0.0))
        self.countdown()
        return r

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


def screen_vec(sx, sy, phi=70 * DEGREES, theta=-50 * DEGREES):
    """The 3-D shift that moves a figure by (sx, sy) on screen under the oblique camera."""
    right = np.array([-math.sin(theta), math.cos(theta), 0])
    up = np.array([-math.cos(phi) * math.cos(theta), -math.cos(phi) * math.sin(theta), math.sin(phi)])
    return sx * right + sy * up


def sph(rho, phi, theta):
    return np.array([rho * math.sin(phi) * math.cos(theta), rho * math.sin(phi) * math.sin(theta), rho * math.cos(phi)])


def axes3(L=2.6, unit=0.9, shift=ORIGIN, labels=True):
    """Light 3-D axes x, y, z (lines from -L to L) with letters; returns (group, origin, to_scene)."""
    o = np.array(shift, dtype=float)
    f = lambda p: o + unit * np.array(p, dtype=float)
    g = VGroup(Line(f((-L, 0, 0)), f((L, 0, 0))), Line(f((0, -L, 0)), f((0, L, 0))), Line(f((0, 0, -L * 0.8)), f((0, 0, L)))).set_stroke(AXIS, 2.2)
    labs = VGroup(X("x", color=PAPER, size=30).move_to(f((L + 0.3, 0, 0))), X("y", color=PAPER, size=30).move_to(f((0, L + 0.3, 0))),
                  X("z", color=PAPER, size=30).move_to(f((0, 0, L + 0.3))))
    return g, labs, f


class Base3D(Kit, ThreeDScene):
    """Fixed oblique camera (phi = 70 deg, theta = -50 deg); chrome and text fixed in frame."""

    def setup(self):
        super().setup()
        self.set_camera_orientation(phi=70 * DEGREES, theta=-50 * DEGREES)

    def add_chrome(self, m):
        self.add_fixed_in_frame_mobjects(m)

    def fcopy(self, m):
        """A copy registered as fixed in frame (so a morph from it stays on the screen plane)."""
        c = m.copy()
        self.add_fixed_in_frame_mobjects(c)
        return c

    def fix(self, *mobs):
        """Fix mobjects in frame without adding them (they appear when played in)."""
        self.add_fixed_in_frame_mobjects(*mobs)
        self.remove(*mobs)
        return mobs[0] if len(mobs) == 1 else mobs



