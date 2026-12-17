"""Shared kit for the Arrows and Angles Manim scenes.

Palette, fonts, text helpers, the chrome (section pill + progress bar), the
countdown ring, the recurring elements (cell row, Linear Machine, cold-open
pair, protractor) and the timing helpers that pin every step to the recorded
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

SANS = "Figtree"
MONO = "JetBrains Mono"
NOTO = "Noto Sans"

config.background_color = BG

# safe area: ~60 px (0.44 u) from every edge at 1920x1080
SAFE_X = 6.66
SAFE_TOP = 3.05      # below the section pill
SAFE_BOT = -3.25     # above the progress bar

SECTIONS = [
    ("Cold open", 2),
    ("Vectors in the plane", 4),
    ("Combinations, independence, and linear functions", 5),
    ("Length and the dot product", 3),
    ("What the dot product measures", 3),
    ("Functions of two vectors", 1),
    ("$n$ dimensions", 4),
    ("Measuring in $n$ dimensions", 4),
    ("Orthonormal sets", 3),
    ("Outro", 1),
]

_NOTO_CHARS = set("ℝ⟂⇒≠≤≥≈′·…−×→")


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
    # progress bar: 30 segments in 10 groups
    total = 2 * SAFE_X
    sg, gg = 0.035, 0.13
    w = (total - 9 * gg - 20 * sg) / 30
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


# ---------------------------------------------------------------- cold-open pair
class Pair4(VGroup):
    """The cold-open pair (1,1,1,1), (1,1,-1,-1) with an angle badge (recurring element 5)."""

    def __init__(self, size=26, **kw):
        super().__init__(**kw)
        self.U = Cells([1, 1, 1, 1], size=size)
        self.V = Cells([1, 1, -1, -1], size=size)
        self.V.next_to(self.U, DOWN, buff=0.28)
        self.Ul = named("U", self.U)
        self.Vl = named("V", self.V)
        rows = VGroup(self.Ul, self.U, self.Vl, self.V)
        self.badge = RoundedRectangle(corner_radius=0.16, width=1.7, height=1.0).set_stroke(TEAL, 2).set_fill(GRID, 1)
        self.badge.next_to(VGroup(self.U, self.V), RIGHT, buff=0.45)
        self.add(rows, self.badge)

    # badge contents, built at the badge's current position (call after moving the pair)
    def make_q(self):
        return T("?", size=34, color=INK).move_to(self.badge)

    def make_deg(self):
        return X(r"90^\circ", color=TEAL, size=40).move_to(self.badge.get_center() + 0.22 * RIGHT)

    def make_mark(self):
        a = Line([0, 0.32, 0], [0, 0, 0]).set_stroke(TEAL, 3)
        b = Line([0, 0, 0], [0.32, 0, 0]).set_stroke(TEAL, 3)
        sq = VMobject().set_points_as_corners([[0, 0.12, 0], [0.12, 0.12, 0], [0.12, 0, 0]]).set_stroke(TEAL, 2)
        return VGroup(a, b, sq).move_to(self.badge.get_center() + 0.48 * LEFT)

    def solved(self):
        """Badge filled with 90 deg and the right-angle mark (for callbacks)."""
        return VGroup(self, self.make_deg(), self.make_mark())


# ---------------------------------------------------------------- protractor
def protractor(r=1.6, color=SLATE):
    body = AnnularSector(inner_radius=r * 0.6, outer_radius=r, angle=PI, start_angle=0)
    body.set_fill(color, 0.13).set_stroke(color, 1.8)
    base = Line([-r, 0, 0], [r, 0, 0]).set_stroke(color, 2)
    ticks = VGroup()
    for d in range(0, 181, 10):
        a = d * DEGREES
        L = 0.2 if d % 30 else 0.32
        u = np.array([math.cos(a), math.sin(a), 0])
        ticks.add(Line(u * r, u * (r - L)).set_stroke(color, 1.6 if d % 30 else 2.4))
    pin = Dot(ORIGIN, radius=0.05, color=color)
    g = VGroup(body, base, ticks, pin)
    g.pivot = pin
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


class BaseLT(Kit, LinearTransformationScene):
    def add_chrome(self, m):
        self.add_foreground_mobject(m)
