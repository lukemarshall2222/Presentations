"""Shared kit for the Pause and Plot: In the Plane Manim scenes (adapted from Arrows and Angles).

Palette, fonts, text helpers, the chrome (section pill + progress bar), the
countdown ring, the recurring elements (frame template: question card, strip,
answer box, banner; Toolkit card and dock; Linear Machine) and the timing helpers that pin every step to the recorded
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
CARD = "#1d2027"     # card fill: darker than the grid lines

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
    ("Toolkit: vectors in the plane", 1),
    ("Problem 1 of 16 · Measure c", 2),
    ("Problem 2 of 16 · A tilted pair", 3),
    ("Problem 3 of 16 · A linear function from two values", 2),
    ("Problem 4 of 16 · Why it's a parallelogram", 2),
    ("Problem 5 of 16 · A triangle of arrows", 2),
    ("Problem 6 of 16 · Is $u_1 - 8u_2$ linear?", 2),
    ("Problem 7 of 16 · A vector equation as a system", 2),
    ("Problem 8 of 16 · Two addresses for one point", 2),
    ("Problem 9 of 16 · Three points on a circle", 3),
    ("Problem 10 of 16 · One value, one sign", 2),
    ("Toolkit: length and the dot product", 1),
    ("Problem 11 of 16 · The dot product's two rules", 2),
    ("Problem 12 of 16 · Which are unit vectors?", 2),
    ("Problem 13 of 16 · Find the vector C", 2),
    ("Problem 14 of 16 · The square of a sum", 2),
    ("Problem 15 of 16 · Coefficients by dot product", 3),
    ("Problem 16 of 16 · Turn the axes", 2),
    ("Outro", 1),
]
NFRAMES = sum(c for _, c in SECTIONS)
assert NFRAMES == 39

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


_MARK = {"A": AMBER, "B": BLUE, "T": TEAL, "L": LILAC, "R": RED, "G": GREEN}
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
            # a leading 0 sits on the baseline: measure it, then drop it.
            # colour marks inside maths: \A{a} amber, \B{} blue, \T{} teal, \L{} lilac, \R{} red, \G{} green
            pieces = [(q, None) for q in [p[1:-1]]]
            import re as _re
            toks = _re.split(r"\\([ABTLRG])\{([^{}]*)\}", p[1:-1])
            pieces = []
            for i in range(0, len(toks), 3):
                if toks[i].strip():
                    pieces.append((toks[i], color))
                if i + 2 < len(toks):
                    pieces.append((toks[i + 2], _MARK[toks[i + 1]]))
            m = MathTex(*[q for q, _ in pieces], r"\quad 0", font_size=tex_size)
            m.set_color(color)
            for k, (_, c) in enumerate(pieces):
                m[k].set_color(c)
            zero = m[-1]
            bases.append(zero.get_bottom()[1])
            m.remove(zero)
            mobs.append(m)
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
    import re as _re
    parts = [p for p in _re.split(r"(\$[^$]+\$)", name) if p]
    label = mixed(*parts, size=19, color=INK, tex_size=27) if "$" in name else T(name, size=19, color=INK)
    pill = RoundedRectangle(corner_radius=0.22, width=label.width + 0.5, height=0.44)
    pill.set_stroke(SLATE, 1.4, opacity=0.7).set_fill(SLATE, 0.16)
    label.move_to(pill)
    back = pill.copy().set_stroke(width=0).set_fill(BG, 1)   # opaque backing, so nothing shows through the pill
    pg = VGroup(back, pill, label)
    pg.move_to([-SAFE_X + pg.width / 2, 3.56 - 0.22, 0])
    # progress bar: one segment per scene, grouped by section
    total = 2 * SAFE_X
    sg, gg = 0.03, 0.11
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
def plane(x_range=(-4, 4), y_range=(-3, 3), unit=0.6, center=ORIGIN, lines=True, line_color=HAIR):
    xr = [x_range[0], x_range[1], 1]
    yr = [y_range[0], y_range[1], 1]
    p = NumberPlane(
        x_range=xr, y_range=yr,
        x_length=unit * (x_range[1] - x_range[0]), y_length=unit * (y_range[1] - y_range[0]),
        background_line_style={"stroke_color": line_color, "stroke_width": 1.6 if lines else 0, "stroke_opacity": 1},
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


def lamps(machine, labels, color=SLATE):
    """Unlit test lamps on the machine's roof, each with a tag above it. lamp[i] = VGroup(bulb, tag)."""
    g = VGroup()
    n = len(labels)
    w = machine.body.width
    for i, lab in enumerate(labels):
        x = machine.body.get_left()[0] + w * (i + 1) / (n + 1)
        bulb = Circle(radius=0.17).set_stroke(color, 2.5).set_fill(HAIR, 1)
        bulb.move_to([x, machine.body.get_top()[1] + 0.24, 0])
        base = Rectangle(width=0.2, height=0.08).set_stroke(width=0).set_fill(color, 1).next_to(bulb, DOWN, buff=0)
        tag = T(lab, size=20, color=DIM).next_to(bulb, UP, buff=0.1)
        g.add(VGroup(bulb, base, tag))
    return g


def light(lamp, color=GREEN):
    return AnimationGroup(lamp[0].animate.set_fill(color, 1).set_stroke(color),
                          lamp[2].animate.set_color(color))


# ---------------------------------------------------------------- frame template (recurring element 3)
# question card: the left two-thirds, below the pill; the top-right corner stays free for the ring
QX0, QX1, QY0, QY1 = -SAFE_X, 3.3, -3.18, 2.98
# strip (work slides): along the top, left of the dock
STRIP_X1, STRIP_Y0, STRIP_Y1 = 2.72, 2.34, 2.96
# dock: top-right corner on work slides
DOCK_X0, DOCK_Y0 = 2.92, 2.08
# content area on work slides: y in [WORK_Y0, WORK_Y1]
WORK_Y1, WORK_Y0 = 2.05, -2.5


def qbox():
    box = RoundedRectangle(corner_radius=0.2, width=QX1 - QX0, height=QY1 - QY0)
    box.set_stroke(SLATE, 1.8).set_fill(CARD, 1)
    return box.move_to([(QX0 + QX1) / 2, (QY0 + QY1) / 2, 0])


def M(s, size=26, color=INK, **kw):
    """Prose with inline maths: 'The points $-U$ and $cU$ ...' (maths in MathTex, the rest Figtree)."""
    import re as _re
    parts = [p for p in _re.split(r"(\$[^$]+\$)", s) if p]
    if len(parts) == 1 and not s.startswith("$"):
        return T(s, size=size, color=color, slant=kw.get("slant", NORMAL))
    return mixed(*parts, size=size, color=color, **kw)


def qline(s, size=26, color=INK, y=2.35, x=QX0 + 0.4):
    """A line of the question card, set left-aligned at (x, y)."""
    return M(s, size=size, color=color).move_to([x, y, 0], aligned_edge=LEFT)


def strip_box():
    box = RoundedRectangle(corner_radius=0.14, width=STRIP_X1 - QX0, height=STRIP_Y1 - STRIP_Y0)
    box.set_stroke(SLATE, 1.6).set_fill(CARD, 1)
    return box.move_to([(QX0 + STRIP_X1) / 2, (STRIP_Y0 + STRIP_Y1) / 2, 0])


def strip_text(s, size=21):
    m = M(s, size=size, color=INK)
    if m.width > STRIP_X1 - QX0 - 0.5:
        print(f"STRIP TOO WIDE: scale {(STRIP_X1 - QX0 - 0.5) / m.width:.2f}: {s}")
        m.scale_to_fit_width(STRIP_X1 - QX0 - 0.5)
    return m.move_to([QX0 + 0.3, (STRIP_Y0 + STRIP_Y1) / 2, 0], aligned_edge=LEFT)


def answer(content, label=None, size=40, buff=0.2):
    """The green answer box. content: a mobject or a MathTex string."""
    m = X(content, color=INK, size=size) if isinstance(content, str) else content
    g = VGroup()
    if label:
        lab = T(label, size=24, color=GREEN, weight=BOLD)
        g.add(VGroup(lab, m).arrange(RIGHT, buff=0.22))
    else:
        g.add(m)
    box = SurroundingRectangle(g, color=GREEN, buff=buff, corner_radius=0.12, stroke_width=3)
    box.set_fill(GREEN, 0.09)
    return VGroup(box, g)


def banner(s, size=23):
    t = T(s, size=size, color=INK, slant=ITALIC)
    if t.width > 2 * SAFE_X - 0.6:
        t.scale_to_fit_width(2 * SAFE_X - 0.6)
    box = RoundedRectangle(corner_radius=0.14, width=2 * SAFE_X, height=0.58)
    box.set_stroke(SLATE, 1.4).set_fill("#20242c", 1)
    box.move_to([0, -2.93, 0])
    t.move_to(box)
    return VGroup(box, t)


# ---------------------------------------------------------------- Toolkit card and dock (recurring element 4)
DOCK_ROWS = {
    "A": ["vectors", "picture", "combinations", "linear functions"],
    "B": ["norm", "dot product", "identity", "angle", "$\\ell = C\\cdot U$", "turning"],
}


def dock(kind="A"):
    """The docked Toolkit card, top right: its rows as one-word labels in two columns.
    dk.labels[name] is the label mobject."""
    rows = DOCK_ROWS[kind]
    labs = []
    for r in rows:
        if r.startswith("$"):
            labs.append(X(r.strip("$"), color=PAPER, size=26))
        else:
            labs.append(T(r, size=19, color=PAPER))
    per = (len(rows) + 1) // 2
    cols = [VGroup(*labs[:per]).arrange(DOWN, aligned_edge=LEFT, buff=0.11),
            VGroup(*labs[per:]).arrange(DOWN, aligned_edge=LEFT, buff=0.11)]
    for c in cols:
        for m in c:
            m.set_y(m.get_y())
    body = VGroup(*cols).arrange(RIGHT, buff=0.3, aligned_edge=UP)
    title = T("Toolkit", size=19, color=SLATE, weight=BOLD)
    inner = VGroup(title, body).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
    box = RoundedRectangle(corner_radius=0.14, width=SAFE_X - DOCK_X0, height=3.56 - DOCK_Y0)
    box.set_stroke(SLATE, 1.6).set_fill(CARD, 1).move_to([(DOCK_X0 + SAFE_X) / 2, (DOCK_Y0 + 3.56) / 2, 0])
    if inner.width > box.width - 0.3:
        inner.scale_to_fit_width(box.width - 0.3)
    inner.move_to(box).align_to(box, LEFT).shift(0.16 * RIGHT)
    dk = VGroup(box, inner)
    dk.labels = dict(zip(rows, labs))
    dk.box = box
    return dk


def glow(dk, row):
    """Animation: one dock row glows amber."""
    lab = dk.labels[row]
    hl = SurroundingRectangle(lab, buff=0.05, corner_radius=0.06).set_stroke(AMBER, 1.5).set_fill(AMBER, 0.16)
    dk.add(hl)
    return AnimationGroup(lab.animate.set_color(AMBER), FadeIn(hl))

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
        self.chrome = chrome(self.fid).set_z_index(50)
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

    def open_work(self, key, box, fade, strip_s, kind, row, moves=(), rt=0.6):
        """Work slide start: the question card shrinks to the strip, the dock appears, its row glows."""
        dk = dock(kind)
        anim, strip = shrink(box, fade, strip_s)
        if key is not None:
            self.at(key)
        g = glow(dk, row)
        self.play(anim, FadeIn(dk), *moves, run_time=rt)
        self.play(g, run_time=0.12)
        self.dk, self.strip = dk, strip
        return dk, strip

    def pause_beat(self, key="s1"):
        """Question slides: the ring fades in on the cue, then empties over the recorded gap."""
        ring = self.ring().set_z_index(60)
        self.at(key)
        self.play(FadeIn(ring), run_time=0.4)
        self.countdown()
        return ring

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


# ---------------------------------------------------------------- template animations
def slide_in(m, run_time=0.6):
    """The question card slides in from the left (call after positioning m)."""
    m.shift(12 * LEFT)
    return m.animate(rate_func=rate_functions.ease_out_cubic, run_time=run_time).shift(12 * RIGHT)


def shrink(box, fade, s):
    """The question card shrinks to the strip. Returns (animation, strip group)."""
    sb = strip_box()
    st = strip_text(s)
    anim = AnimationGroup(ReplacementTransform(box, sb), *[FadeOut(m) for m in fade], FadeIn(st))
    return anim, VGroup(sb, st)


def rise(b):
    return FadeIn(b, shift=0.45 * UP)


def scene_path():
    return str(Path(__file__).resolve().parent / "scenes")


def tile(n, side=0.62, color=SLATE, num_color=INK, size=22):
    sq = RoundedRectangle(corner_radius=0.1, width=side, height=side).set_stroke(color, 1.8).set_fill(GRID, 1)
    return VGroup(sq, N(str(n), size=size, color=num_color).move_to(sq))


def mini_ring(c, r=0.3, width=5, digit=None, size=22):
    """A small static countdown ring (for the intro, the outro logo)."""
    track = Circle(radius=r).set_stroke(HAIR, width).move_to(c)
    arc = Arc(radius=r, start_angle=PI / 2, angle=TAU - 1e-3, arc_center=np.array(c)).set_stroke(AMBER, width)
    g = VGroup(track, arc)
    if digit is not None:
        g.add(N(str(digit), size=size, color=AMBER).move_to(c))
    return g


def pin(pt, color=AMBER, hollow=False, r=0.1):
    d = Circle(radius=r).move_to(pt).set_stroke(color, 3)
    if not hollow:
        d.set_fill(color, 1)
    ring = Circle(radius=r * 2.0).move_to(pt).set_stroke(color, 2, opacity=0.7)
    return VGroup(ring, d)
