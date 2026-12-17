"""Shared kit for the Pause and Map: Tolerance and Precision Manim scenes.

Palette, fonts, text helpers, the chrome (section pill + progress bar), the
countdown ring, the recurring elements (question card and strip, answer box,
banner, toolkit card and dock) and the timing helpers that pin every step to
the recorded voiceover (timing.json, built by tools/timing.mjs from audio/FNN.js).
Adapted from products/arrows-and-angles/manim/kit.py.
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
    ("Toolkit: continuity", 1),
    ("Problem 1 of 10 · Fill in the tolerances", 3),
    ("Problem 2 of 10 · Sums and products by composition", 3),
    ("Problem 3 of 10 · Built from continuous pieces", 2),
    ("Toolkit: sets and extremes", 1),
    ("Problem 4 of 10 · An open cylinder", 2),
    ("Problem 5 of 10 · Inside the triangle, barely", 2),
    ("Problem 6 of 10 · The highest point of a tilted disk", 2),
    ("Problem 7 of 10 · True or false on the disk", 2),
    ("Toolkit: uniform continuity", 1),
    ("Problem 8 of 10 · One $\\delta$ for every point", 2),
    ("Problem 9 of 10 · Dot products are continuous", 3),
    ("Problem 10 of 10 · $1/\\|X\\|$ away from the origin", 2),
    ("Outro", 1),
]
NSEG = sum(c for _, c in SECTIONS)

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
            # baseline from a reference x set in the same formula, so a leading minus, g or bracket doesn't shift it
            ref = MathTex("x", "{}" + p[1:-1], font_size=tex_size).set_color(color)
            m = ref[1]
            mobs.append(m)
            bases.append(ref[0].get_bottom()[1])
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
    if "$" in name:
        bits = name.split("$")
        parts = [("$" + b + "$") if i % 2 else b for i, b in enumerate(bits) if b]
        label = mixed(*parts, size=19, color=INK, tex_size=26)
    else:
        label = T(name, size=19, color=INK)
    pill = RoundedRectangle(corner_radius=0.22, width=label.width + 0.5, height=0.44)
    pill.set_stroke(SLATE, 1.4, opacity=0.7).set_fill(SLATE, 0.16)
    label.move_to(pill)
    back = pill.copy().set_stroke(width=0).set_fill(BG, 1)   # opaque backing, so nothing shows through the pill
    pg = VGroup(back, pill, label)
    pg.move_to([-SAFE_X + pg.width / 2, 3.56 - 0.22, 0])
    # progress bar: 28 segments in 15 groups
    total = 2 * SAFE_X
    sg, gg = 0.035, 0.13
    ng = len(SECTIONS)
    w = (total - (ng - 1) * gg - (NSEG - ng) * sg) / NSEG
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


def axes(x_range, y_range, x_length, y_length, center=ORIGIN, origin=None, tips=False):
    """Plain axes in the axis colour, positioned so that `origin` (data) or the axes' centre sits at `center`."""
    a = Axes(x_range=list(x_range) + ([1] if len(x_range) == 2 else []),
             y_range=list(y_range) + ([1] if len(y_range) == 2 else []),
             x_length=x_length, y_length=y_length,
             axis_config={"stroke_color": AXIS, "stroke_width": 2.2, "include_ticks": False, "include_tip": tips,
                          "tip_width": 0.16, "tip_height": 0.16})
    if origin is None:
        a.move_to(center)
    else:
        a.shift(np.array(center) - a.c2p(*origin))
    return a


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


def band(x0, x1, y0, y1, color=AMBER, op=0.15, stroke=2):
    """A tolerance band: two hairlines and a pale fill between y0 and y1 (scene coordinates)."""
    fill = Polygon([x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]).set_stroke(width=0).set_fill(color, op)
    edges = VGroup(Line([x0, y0, 0], [x1, y0, 0]), Line([x0, y1, 0], [x1, y1, 0])).set_stroke(color, stroke)
    return VGroup(fill, edges)


def vband(y0, y1, x0, x1, color=BLUE, op=0.18, stroke=2):
    """A precision interval drawn as a vertical strip between x0 and x1."""
    fill = Polygon([x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]).set_stroke(width=0).set_fill(color, op)
    edges = VGroup(Line([x0, y0, 0], [x0, y1, 0]), Line([x1, y0, 0], [x1, y1, 0])).set_stroke(color, stroke)
    return VGroup(fill, edges)


def chip(m, color=SLATE, fill=GRID, pad=(0.16, 0.08), stroke=1.4, r=0.1, h=None):
    if isinstance(m, str):
        m = T(m, size=20, color=INK)
    hh = h if h is not None else m.height + 2 * pad[1]
    box = RoundedRectangle(corner_radius=r, width=m.width + 2 * pad[0], height=hh)
    box.set_stroke(color, stroke).set_fill(fill, 1).move_to(m)
    return VGroup(box, m)


# ---------------------------------------------------------------- question card, strip, answer box, banner
QX = -SAFE_X          # left edge of the question card and strip
QTOP = 2.98           # top of the card / strip (under the pill)


def qcard(content, pad=0.3, width=None):
    """The question card (recurring element 4): a slate card at the left, under the pill."""
    w = max(content.width + 2 * pad, width or 0)
    box = RoundedRectangle(corner_radius=0.16, width=w, height=content.height + 2 * pad)
    box.set_stroke(SLATE, 1.6).set_fill(GRID, 1)
    content.move_to(box).align_to(box, LEFT).shift(pad * RIGHT)
    c = VGroup(box, content)
    c.move_to([QX + c.width / 2, QTOP - c.height / 2, 0])
    return c


def strip(content, pad=0.16):
    """The question shrunk to a strip along the top, under the pill."""
    c = card(content, pad=pad, opacity=1.0)
    c.move_to([QX + c.width / 2, QTOP - c.height / 2, 0])
    return c


def answer_box(content, part=None, size=36):
    """The green answer box, lettered (a), (b), ... for parts."""
    if isinstance(content, str):
        content = X(content, color=INK, size=size)
    g = VGroup(content)
    if part:
        lab = X(f"({part})", color=GREEN, size=size)
        g = VGroup(lab, content).arrange(RIGHT, buff=0.18)
        lab.align_to(content, DOWN) if content.height < lab.height * 1.4 else None
    box = RoundedRectangle(corner_radius=0.1, width=g.width + 0.34, height=g.height + 0.28)
    box.set_stroke(GREEN, 3).set_fill(GRID, 1).move_to(g)
    return VGroup(box, g)


DOCK_LEFT = 3.85      # nothing in a banner runs right of this


def banner(s, size=24, maxw=None):
    """The takeaway banner along the bottom, left of the dock, with a green rule."""
    maxw = maxw or (DOCK_LEFT - 0.25 - QX - 0.55)
    t = T(s, size=size, color=INK)
    if t.width > maxw:
        words = s.split(" ")
        best = None
        for k in range(1, len(words)):
            a, b = " ".join(words[:k]), " ".join(words[k:])
            w = max(T(a, size=size).width, T(b, size=size).width)
            if best is None or w < best[0]:
                best = (w, a, b)
        t = VGroup(T(best[1], size=size, color=INK), T(best[2], size=size, color=INK)).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
    rule = Line(UP, DOWN).set_stroke(GREEN, 5)
    rule.set_height(t.height + 0.22)
    bg = RoundedRectangle(corner_radius=0.1, width=t.width + 0.6, height=t.height + 0.3).set_stroke(HAIR, 1.2).set_fill(GRID, 1)
    bg.move_to(t).shift(0.12 * LEFT)
    rule.move_to(bg.get_left() + 0.14 * RIGHT)
    g = VGroup(bg, rule, t)
    g.move_to([QX + g.width / 2, SAFE_BOT + g.height / 2, 0])
    return g


# ---------------------------------------------------------------- toolkit card and dock
DOCKS = {
    "D": ["$\\varepsilon\\,\\text{--}\\,\\delta$", "components", "building blocks", "coordinate ≤ distance"],
    "E": ["open", "boundary · closed · bounded", "Extreme Value", "Intermediate Value"],
    "F": ["one $\\delta$ everywhere", "$\\delta = \\varepsilon/K$", "$\\|C\\|$", "Cauchy–Schwarz · reverse $\\triangle$"],
}


def dock_group(fid):
    n = int(fid[1:])
    if 3 <= n <= 11:
        return "D"
    if 12 <= n <= 20:
        return "E"
    if 21 <= n <= 27:
        return "F"
    return None


def _chip_label(s, size=19):
    if "$" in s:
        bits = s.split("$")
        parts = [("$" + b + "$") if i % 2 else b for i, b in enumerate(bits) if b]
        return mixed(*parts, size=size, color=INK, tex_size=size * 1.35)
    return T(s, size=size, color=INK)


class Dock(VGroup):
    """The toolkit dock: a column of short chips at the bottom-right, above the progress bar."""

    def __init__(self, group, **kw):
        super().__init__(**kw)
        self.group = group
        h = 0.36
        for s in DOCKS[group]:
            lab = _chip_label(s)
            self.add(chip(lab, h=h, pad=(0.14, 0.06)))
        self.arrange(DOWN, buff=0.07, aligned_edge=RIGHT)
        self.move_to([SAFE_X - self.width / 2, SAFE_BOT + self.height / 2, 0])

    def glow(self, i, run_time=0.9):
        c = self[i]
        return AnimationGroup(
            c[0].animate(rate_func=there_and_back_with_pause).set_stroke(AMBER, 2.6).set_fill(AMBER, 0.28),
            c[1].animate(rate_func=there_and_back_with_pause).set_color(AMBER), run_time=run_time)

    def lit(self, i):
        """Animation: the chip turns amber and stays."""
        c = self[i]
        return AnimationGroup(c[0].animate.set_stroke(AMBER, 2.6).set_fill(AMBER, 0.22), c[1].animate.set_color(AMBER))


class ToolCard(VGroup):
    """A toolkit card at the left: a title and rows that build one by one."""

    def __init__(self, title, rows, width=6.2, gap=0.32, **kw):
        super().__init__(**kw)
        self.title = T(title, size=30, color=INK, weight=BOLD)
        self.rows = VGroup(*rows)
        self.rows.arrange(DOWN, buff=gap, aligned_edge=LEFT)
        body = VGroup(self.title, self.rows).arrange(DOWN, buff=0.34, aligned_edge=LEFT)
        self.box = RoundedRectangle(corner_radius=0.16, width=width, height=body.height + 0.6)
        self.box.set_stroke(SLATE, 1.6).set_fill(GRID, 1)
        body.move_to(self.box).align_to(self.box, LEFT).shift(0.3 * RIGHT)
        self.add(self.box, self.title, self.rows)
        self.move_to([QX + width / 2, QTOP - self.box.height / 2, 0])

    def to_dock(self, dock, run_time=0.8):
        anims = [ReplacementTransform(r, d) for r, d in zip(self.rows, dock)]
        return AnimationGroup(*anims, FadeOut(VGroup(self.box, self.title), target_position=dock.get_center(), scale=0.3),
                              run_time=run_time)


def row(*parts, size=24, tex=36, color=INK, head=None, width=5.6):
    """A toolkit row: a bold head and a body of prose and maths."""
    if len(parts) == 1 and isinstance(parts[0], Mobject):
        body = parts[0]
    elif len(parts) > 1 or parts[0].startswith("$"):
        body = mixed(*parts, size=size, color=color, tex_size=tex)
    else:
        body = T(parts[0], size=size, color=color)
    if head is not None:
        h = T(head, size=22, color=AMBER, weight=BOLD)
        g = VGroup(h, body).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
    else:
        g = body
    if g.width > width:
        g.scale_to_fit_width(width)
    return g



# ---------------------------------------------------------------- the scene base
class Kit:
    """Mixin: ground, chrome, audio at t = 0, cue/word timing, ring, end check."""
    SECTION_BG = None
    DOCK = True

    def setup(self):
        super().setup()
        self.fid = type(self).__name__[:3]
        self.tm = TIMING[self.fid]
        self.fps = config.frame_rate
        self.camera.background_color = BG
        self._last_move = 0.0
        self.chrome = chrome(self.fid)
        self.add_chrome(self.chrome)
        g = dock_group(self.fid)
        self.dock = Dock(g) if g and self.DOCK else None
        if self.dock is not None:
            self.add_chrome(self.dock)
        self.add_sound(str(ROOT / "audio" / f"{self.fid}.mp3"))

    def add_chrome(self, m):
        self.add(m)

    def banner(self, s, dock=None):
        """The takeaway banner, kept clear of this scene's dock."""
        d = dock if dock is not None else self.dock
        right = d.get_left()[0] if d is not None else SAFE_X
        return banner(s, maxw=min(right, DOCK_LEFT + 2) - 0.3 - QX - 0.55)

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
    def ring(self, center=None, r=0.42, width=7, size=26, tracker=None):
        """The countdown ring (recurring element 2), top-right unless a centre is given."""
        c = np.array([SAFE_X - 0.5, 3.12, 0]) if center is None else np.array(center)
        v = tracker if tracker is not None else ValueTracker(1.0)
        if tracker is None:
            self._ring_v = v
        track = Circle(radius=r).set_stroke(HAIR, width).move_to(c)
        arc = always_redraw(lambda: Arc(radius=r, start_angle=PI / 2, angle=max(v.get_value(), 1e-4) * TAU,
                                        arc_center=c).set_stroke(AMBER, width))

        def digit():
            k = math.ceil(4 * v.get_value() - 1e-6)
            return N(str(k) if k > 0 else "", size=size, color=AMBER).move_to(c)
        num = always_redraw(digit)
        return VGroup(track, arc, num)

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


class BaseMC(Kit, MovingCameraScene):
    """For the one camera zoom (S7-2): chrome, dock and anything pinned stay put on screen,
    scaled by frame.width / 14.22, and strokes and dots registered with keep() keep their on-screen size.
    Call sync() from the frame's own updater, so everything follows the frame in the same video frame."""
    W0 = 14.222222222222221

    def setup(self):
        self._pinned, self._kept = [], []
        super().setup()

    @property
    def k(self):
        return self.camera.frame.width / self.W0

    def add_chrome(self, m):
        self.pin(m)
        self.add(m)

    def pin(self, m):
        """Keep m fixed on screen as the camera moves (its current place is taken at k = 1, frame at ORIGIN)."""
        m.set_z_index(10)
        self._pinned.append((m, m.copy()))
        return m

    def keep(self, m, dot_radius=None):
        """Rescale m's stroke widths (or a dot's radius) with the frame width."""
        subs = [s for s in m.family_members_with_points()]
        self._kept.append((m, subs, [s.get_stroke_width() for s in subs], dot_radius, m.get_center().copy()))
        return m

    def sync(self):
        f = self.camera.frame
        k = f.width / self.W0
        c = f.get_center()
        for m, orig in self._pinned:
            m.become(orig.copy().scale(k, about_point=ORIGIN, scale_stroke=True).shift(c))
        for m, subs, widths, r, ctr in self._kept:
            if r is not None:
                m.scale_to_fit_width(2 * r * k).move_to(ctr)
            else:
                for s, w in zip(subs, widths):
                    s.set_stroke(width=w * k)
