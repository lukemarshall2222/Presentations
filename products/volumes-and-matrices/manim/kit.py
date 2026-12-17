"""Shared kit for the Volumes and Matrices Manim scenes.

Palette, fonts, text helpers, the chrome (section pill + progress bar), the
countdown ring, the recurring elements (Three Rules card, Linear Machine,
hero tetrahedron) and the timing helpers that pin every step to the recorded
voiceover (timing.json, built by tools/timing.mjs from audio/FNN.js).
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
LBLUE = "#8fc0ff"

SANS = "Figtree"
MONO = "JetBrains Mono"
NOTO = "Noto Sans"

config.background_color = BG

# safe area: ~60 px (0.44 u) from every edge at 1920x1080
SAFE_X = 6.66
SAFE_TOP = 3.05      # below the section pill
SAFE_BOT = -3.25     # above the progress bar

SECTIONS = [
    ("Cold open", 1),
    ("What we need about vectors", 2),
    ("The determinant: three rules", 3),
    ("The determinant: the formula", 3),
    ("Orientation", 2),
    ("Signed volume", 4),
    ("Linear functions are matrices", 4),
    ("Square matrices and inverses", 2),
    ("Lines, planes and hyperplanes", 3),
    ("The cross product", 5),
    ("Outro", 2),
]
NSCENES = sum(c for _, c in SECTIONS)
assert NSCENES == 31

_NOTO_CHARS = set("ℝ⟂⇒⇔↦①②≠≤≥≈′·…−×→✓✗")


# ---------------------------------------------------------------- text
def T(s, size=26, color=INK, weight=NORMAL, slant=NORMAL, font=SANS):
    """Prose in Figtree. Symbols Figtree lacks fall to Noto Sans. Never below 24 (legibility floor at 1080p)."""
    size = max(size, 24)
    t2f = {ch: NOTO for ch in set(s) if ch in _NOTO_CHARS}
    return Text(s, font=font, font_size=size, color=color, weight=weight, slant=slant, t2f=t2f)


def N(s, size=26, color=PAPER, weight=NORMAL):
    """Numbers and readouts in JetBrains Mono (ASCII minus becomes U+2212). Never below 22."""
    size = max(size, 22)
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
    # progress bar: 31 segments in 11 groups
    total = 2 * SAFE_X
    sg, gg = 0.035, 0.13
    ng = len(SECTIONS)
    w = (total - (ng - 1) * gg - (NSCENES - ng) * sg) / NSCENES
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


def Col(values, size=26, gap=0.08, **kw):
    """A vector as a column of number cells (vectors stand as columns in this video)."""
    c = Cells(values, size=size, gap=gap, **kw)
    c.arrange(DOWN, buff=gap)
    return c


def snap_arc(arc, color=RED):
    """The two halves of an arc, for snapping it (each half falls away)."""
    a = arc.copy().pointwise_become_partial(arc, 0, 0.5)
    b = arc.copy().pointwise_become_partial(arc, 0.5, 1)
    return a, b


# ---------------------------------------------------------------- Three Rules card
RULES = ["linear in each vector", "two equal vectors give 0", "1 on the unit vectors"]


class RulesCard(VGroup):
    """The Three Rules card (recurring element 3): gold-edged, three rule lines.
    light(i) lights a rule; hang(tag) places a tag under the card."""

    def __init__(self, numbered=True, filled=3, size=28, width=4.2, **kw):
        super().__init__(**kw)
        self.head = T("three rules", size=size + 2, color=GOLD, weight=BOLD)
        self.lines = VGroup()
        for i, r in enumerate(RULES):
            num = T(["(i)", "(ii)", "(iii)"][i], size=size, color=DIM)
            txt = T(r, size=size, color=INK)
            ln = VGroup(num, txt).arrange(RIGHT, buff=0.15)
            self.lines.add(ln)
        self.lines.arrange(DOWN, buff=0.16, aligned_edge=LEFT)
        body = VGroup(self.head, self.lines).arrange(DOWN, buff=0.24, aligned_edge=LEFT)
        w = max(width, body.width + 0.5)
        self.box = RoundedRectangle(corner_radius=0.16, width=w, height=body.height + 0.5)
        self.box.set_stroke(GOLD, 2.2).set_fill(GRID, 1)
        body.move_to(self.box)
        self.add(self.box, self.head, self.lines)
        self.tags = VGroup()
        for i in range(3):
            if not numbered:
                self.lines[i][0].set_opacity(0)
            if i >= filled:
                self.lines[i].set_opacity(0)

    def light(self, i, color=GOLD):
        return Indicate(self.lines[i], color=color, scale_factor=1.06)

    def lit(self, i, color=GOLD):
        return self.lines[i][1].animate.set_color(color)

    def mini(self, s=0.85, corner=True):
        """The card at miniature size (text stays >= 24 px), parked top-right below the pill row."""
        self.scale(s)
        if corner:
            self.to_corner(UR, buff=0.45).shift(0.32 * DOWN)
        return self

    def tag(self, s, color=INK, size=24):
        t = card(T(s, size=size, color=color), pad=0.1, color=color, r=0.1)
        return t

    def tag_pos(self, t):
        anchor = self.tags[-1] if len(self.tags) else self.box
        t.next_to(anchor, DOWN, buff=0.14).align_to(self.box, LEFT)
        return t


# ---------------------------------------------------------------- Linear Machine
class Machine(VGroup):
    """The Linear Machine (recurring element 4): a lilac box, input slot at the left,
    output chute at the right (a tall spout with spout=True; mirror=True flips it so the
    slot faces right and the chute left); what it does to the unit vectors is written on its side."""

    def __init__(self, label=r"\ell", w=3.4, h=2.0, spout=False, mirror=False, color=LILAC, **kw):
        super().__init__(**kw)
        self.w, self.h = w, h
        self.body = RoundedRectangle(corner_radius=0.28, width=w, height=h).set_stroke(color, 3).set_fill(color, 0.1)
        self.slot = RoundedRectangle(corner_radius=0.05, width=0.22, height=0.6).set_stroke(color, 2.5).set_fill(BG, 1)
        self.slot.move_to([-w / 2, 0, 0])
        self.chute = self.make_chute(spout, color)
        self.label = X(label, color=color, size=44) if label else VGroup()
        if label:
            self.label.move_to([-w / 2 + 0.25 + self.label.width / 2, h / 2 - 0.36, 0])
        self.add(self.body, self.slot, self.chute, self.label)
        self.side_items = VGroup()
        if mirror:
            self.flip_lr()

    def make_chute(self, spout, color=LILAC):
        w, h = self.w, self.h
        if spout:
            c = Polygon([w / 2, 0.45, 0], [w / 2 + 0.5, 0.75, 0], [w / 2 + 0.5, -0.75, 0], [w / 2, -0.45, 0])
        else:
            c = Polygon([w / 2, 0.28, 0], [w / 2 + 0.42, 0.18, 0], [w / 2 + 0.42, -0.18, 0], [w / 2, -0.28, 0])
        return c.set_stroke(color, 2.5).set_fill(color, 0.25)

    def flip_lr(self):
        c = self.body.get_center()
        for m in (self.slot, self.chute):
            m.flip(UP, about_point=c)
        if len(self.label):
            self.label.move_to(self.label.get_center()).shift(0)
        return self

    def side(self):
        return self.body.get_center() + 0.25 * DOWN

    def slot_pt(self):
        return self.slot.get_center()

    def out_pt(self):
        c = self.body.get_center()
        if self.chute.get_center()[0] > c[0]:
            return self.chute.get_right()
        return self.chute.get_left()


# ---------------------------------------------------------------- hero tetrahedron
HERO = [(1, 1, 3), (2, 4, 1), (5, 2, 2)]
HERO_M = [[1, 2, 5], [1, 4, 2], [3, 1, 2]]
assert round(np.linalg.det(np.array(HERO_M, dtype=float))) == -41
assert [list(c) for c in zip(*HERO_M)] == [list(h) for h in HERO]
HERO_PHI, HERO_THETA = 65 * DEGREES, -20 * DEGREES


def hero_axes(unit=0.55, top=(6.2, 5.2, 3.8)):
    ax = ThreeDAxes(x_range=[0, top[0], 1], y_range=[0, top[1], 1], z_range=[0, top[2], 1],
                    x_length=top[0] * unit, y_length=top[1] * unit, z_length=top[2] * unit,
                    axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False, "include_tip": False})
    ax.shift(-ax.c2p(0, 0, 0))
    return ax


def hero(ax, fill=SLATE, opacity=0.22):
    """The hero tetrahedron on given ThreeDAxes: faces, near edges (from 0), far edges, corner points."""
    o = ax.c2p(0, 0, 0)
    P = [ax.c2p(*h) for h in HERO]
    faces = VGroup(*[Polygon(*tri).set_stroke(width=0).set_fill(fill, opacity)
                     for tri in ([o, P[0], P[1]], [o, P[1], P[2]], [o, P[2], P[0]], [P[0], P[1], P[2]])])
    near = VGroup(*[Line(o, q).set_stroke(BLUE, 4) for q in P])
    far = VGroup(Line(P[0], P[1]), Line(P[1], P[2]), Line(P[2], P[0])).set_stroke(SLATE, 2.5)
    return faces, near, far, P


def coord(t, size=26, color=PAPER):
    """A coordinate triple like (1, 1, 3) in MathTex."""
    return X("(" + ", ".join(str(v) for v in t) + ")", size=size * 1.35, color=color)


def ral(corner, a, b, s=0.22, color=TEAL, width=2.5):
    """Right-angle mark at corner between unit directions a and b (works in 3-D)."""
    a = np.array(a, float); b = np.array(b, float)
    a = a / np.linalg.norm(a); b = b / np.linalg.norm(b)
    c = np.array(corner, float)
    return VMobject().set_points_as_corners([c + s * a, c + s * a + s * b, c + s * b]).set_stroke(color, width)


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
    """3-D scenes: one fixed camera (set once, never moved). Text is fixed in frame."""

    def add_chrome(self, m):
        self.add_fixed_in_frame_mobjects(m)

    def fix(self, *mobs):
        """Register mobjects as fixed in frame without showing them yet (FadeIn later)."""
        self.add_fixed_in_frame_mobjects(*mobs)
        self.remove(*mobs)
        return mobs[0] if len(mobs) == 1 else mobs

    def fcopy(self, m, to=None):
        """A fixed-in-frame copy (copies of fixed mobjects are not fixed; Transform this one instead of TransformFromCopy).
        Pass the Transform target as `to`: the copy is aligned to it first, so the extra submobjects
        Transform would add are fixed in frame too (otherwise they render tilted in 3-D)."""
        c = m.copy()
        if to is not None:
            c.align_data(to.copy())
        self.add_fixed_in_frame_mobjects(c)
        return c

    def proj(self, p):
        """Screen position (frame units) of a 3-D scene point, for fixed-in-frame labels."""
        self.camera.reset_rotation_matrix()
        q = self.camera.project_point(np.array(p, dtype=float))
        return np.array([q[0], q[1], 0.0])

    def ax_to(self, ax, target, at=(0, 0, 0)):
        """Shift axes so that the point `at` (axis coords) projects to screen point `target`."""
        self.camera.reset_rotation_matrix()
        R = self.camera.get_rotation_matrix()
        for _ in range(4):
            cur = self.proj(ax.c2p(*at))
            d = np.array([target[0] - cur[0], target[1] - cur[1], 0.0])
            ax.shift(R.T @ d)
        return ax
