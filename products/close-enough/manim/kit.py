"""Shared kit for the Close Enough Manim scenes (adapted from Arrows and Angles).

Palette, fonts, text helpers, the chrome (section pill + progress bar), the
countdown ring, the recurring elements (the Machine, the crease, the tolerance
pair), a fixed oblique projection for flat 3-D insets, and the timing helpers that pin every step to the recorded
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
    ("Many in, many out", 2),
    ("Linear functions and the size of a matrix", 4),
    ("Picturing many-in, one-out", 4),
    ("Curves and arrow fields", 3),
    ("Continuity", 4),
    ("Building continuous functions", 2),
    ("The shape of a set", 4),
    ("Highest and lowest", 3),
    ("Uniform continuity", 1),
    ("Coordinates that fit the shape", 4),
    ("Outro", 2),
]
NFRAMES = sum(c for _, c in SECTIONS)
assert NFRAMES == 35

_NOTO_CHARS = set("ℝ⟂⇒≠≤≥≈′·…−×→⊂∪∂εδθφρπ↦∞ⁿᵐ³²√")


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
    # progress bar: one segment per scene, grouped by section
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


# ---------------------------------------------------------------- the Machine (recurring element 3)
class Machine(VGroup):
    """A lilac rounded box, blue input slots on the left (n_in), amber output spouts on the right (n_out),
    its name on its face.  dots_in / dots_out put a dotted gap in the column (for symbolic n, m)."""

    def __init__(self, n_in=2, n_out=3, label="F", w=2.4, h=None, dots_in=False, dots_out=False,
                 label_size=46, **kw):
        super().__init__(**kw)
        k_in = n_in + (1 if dots_in else 0)
        k_out = n_out + (1 if dots_out else 0)
        h = h or max(1.5, 0.5 * max(k_in, k_out) + 0.5)
        self.w, self.h = w, h
        self.body = RoundedRectangle(corner_radius=0.24, width=w, height=h).set_stroke(LILAC, 3).set_fill(LILAC, 0.1)

        def column(k, x, dots):
            ys = [h / 2 - (i + 0.5) * h / k for i in range(k)]
            if dots:
                ys = ys[:-2] + [ys[-1]]
                dy = h / 2 - (k - 1.5) * h / k
                return ys, dy
            return ys, None
        ys_in, gy_in = column(k_in, -w / 2, dots_in)
        ys_out, gy_out = column(k_out, w / 2, dots_out)
        self.slots = VGroup(*[
            RoundedRectangle(corner_radius=0.05, width=0.2, height=0.34).set_stroke(BLUE, 2.5).set_fill(BG, 1)
            .move_to([-w / 2, y, 0]) for y in ys_in])
        self.spouts = VGroup(*[
            Polygon([w / 2, 0.15, 0], [w / 2 + 0.3, 0.1, 0], [w / 2 + 0.3, -0.1, 0], [w / 2, -0.15, 0])
            .set_stroke(AMBER, 2.5).set_fill(AMBER, 0.25).shift(y * UP) for y in ys_out])
        self.gaps = VGroup()
        for gy, x in ((gy_in, -w / 2), (gy_out, w / 2 + 0.15)):
            if gy is not None:
                self.gaps.add(VGroup(*[Dot([x, gy + d, 0], radius=0.03, color=SLATE) for d in (-0.1, 0, 0.1)]))
        self.label = X(label, color=LILAC, size=label_size).move_to(self.body)
        self.add(self.body, self.slots, self.spouts, self.gaps, self.label)

    def slot_pt(self, i=0):
        return self.slots[i].get_center()

    def spout_pt(self, i=0):
        return self.spouts[i].get_right()

    def seams(self, color=LILAC, opacity=0.8):
        """Horizontal seams between the slices, one slice per spout."""
        k = len(self.spouts)
        tl = self.body.get_corner(UL)
        H = self.body.height
        W = self.body.width
        return VGroup(*[DashedLine(tl + DOWN * H * i / k, tl + DOWN * H * i / k + RIGHT * W, dash_length=0.08)
                        .set_stroke(color, 2, opacity=opacity) for i in range(1, k)])

    def split(self, labels=None, size=36):
        """The slices: one box per spout, each keeping its spout (and a copy of every slot), laid exactly
        over the body.  Shift them apart with .animate."""
        k = len(self.spouts)
        tl = self.body.get_corner(UL)
        H, W = self.body.height, self.body.width
        out = VGroup()
        for i in range(k):
            box = RoundedRectangle(corner_radius=0.12, width=W, height=H / k)
            box.set_stroke(LILAC, 3).set_fill(LILAC, 0.1)
            box.move_to(tl + RIGHT * W / 2 + DOWN * H * (i + 0.5) / k)
            sp = self.spouts[i].copy().move_to(box.get_right() + RIGHT * self.spouts[i].width / 2)
            sl = RoundedRectangle(corner_radius=0.04, width=0.16, height=0.26).set_stroke(BLUE, 2.2).set_fill(BG, 1)
            sl.move_to(box.get_left())
            g = VGroup(box, sl, sp)
            if labels:
                g.add(X(labels[i], color=LILAC, size=size).move_to(box))
            out.add(g)
        return out


# ---------------------------------------------------------------- the crease (recurring element 4)
def crease_f(x, y):
    return (x * x - y * y) / (x * x + y * y)


def crease_surface(ax, r0=0.3, r1=2.0, rings=(0.3, 0.6, 0.9, 1.2, 1.5, 1.8, 2.0), spokes=24, color=AMBER,
                   width=1.6, opacity=0.75):
    """The crease as an amber polar-mesh wireframe on 3-D axes: z = cos 2 theta.  Every spoke is level.
    Returns VGroup(rings, spokes, hole) where hole is the red ring at the inner rim."""
    P = ax.c2p if hasattr(ax, "c2p") else ax
    rs = VGroup()
    for r in rings:
        if r <= r0 + 1e-9:
            continue
        rs.add(ParametricFunction(lambda t, r=r: P(r * np.cos(t), r * np.sin(t), np.cos(2 * t)),
                                  t_range=[0, TAU, TAU / 96]).set_stroke(color, width, opacity=opacity))
    sp = VGroup()
    for k in range(spokes):
        t = TAU * k / spokes
        z = math.cos(2 * t)
        sp.add(Line(P(r0 * math.cos(t), r0 * math.sin(t), z), P(r1 * math.cos(t), r1 * math.sin(t), z))
               .set_stroke(color, width, opacity=opacity))
    hole = ParametricFunction(lambda t: P(r0 * np.cos(t), r0 * np.sin(t), np.cos(2 * t)),
                              t_range=[0, TAU, TAU / 96]).set_stroke(RED, 4)
    return VGroup(rs, sp, hole)


def hole_ring(center, r=0.12, width=4):
    """The red hollow ring at the origin (seen from above)."""
    return Circle(radius=r).set_stroke(RED, width).set_fill(BG, 1).move_to(center)


def level_line(p, slope=None, vertical=False, R=None, gap=0.14, color=AMBER, width=4, opacity=1.0):
    """The level line through the origin of plane p (y = slope x, or the y-axis), cut at the hole:
    two segments from radius gap (scene units) out to R (plane units)."""
    O = p.c2p(0, 0)
    if vertical:
        d = np.array([0, 1, 0.0])
    else:
        d = np.array([1, slope, 0.0])
    d = d / np.linalg.norm(d)
    R = R or 3
    end = p.c2p(*(R * d[:2])) - O
    u = end / np.linalg.norm(end)
    return VGroup(Line(O + gap * u, O + end), Line(O - gap * u, O - end)).set_stroke(color, width, opacity=opacity)


# ---------------------------------------------------------------- the tolerance pair (recurring element 5)
def eps_disc(center, eps, color=AMBER):
    return Circle(radius=eps).set_stroke(color, 3).set_fill(color, 0.18).move_to(center)


def delta_disc(center, delta, color=BLUE):
    c = Circle(radius=delta).move_to(center)
    d = DashedVMobject(c, num_dashes=max(12, int(28 * delta / 0.6) + 8)).set_stroke(color, 3)
    f = Circle(radius=delta).set_stroke(width=0).set_fill(color, 0.12).move_to(center)
    return VGroup(f, d)


def tolerance(center_out, eps, center_in, delta):
    """(amber eps disc round the output, dashed blue delta disc round the input)."""
    return eps_disc(center_out, eps), delta_disc(center_in, delta)


# ---------------------------------------------------------------- probe ball for boundary points (S7.3)
def hatched_half(center, r, inside=LEFT, fill=BLUE, hatch=SLATE, n=7):
    """A probe ball on an edge: the half toward `inside` shaded, the other half hatched."""
    center = np.array(center, dtype=float)
    u = np.array(inside, dtype=float)
    u = u / np.linalg.norm(u)
    a0 = math.atan2(u[1], u[0])
    shade = Sector(radius=r, angle=PI, start_angle=a0 - PI / 2, arc_center=center).set_stroke(width=0).set_fill(fill, 0.45)
    v = -u
    w = np.array([-v[1], v[0], 0])
    lines = VGroup()
    for i in range(1, n + 1):
        s = -r + 2 * r * i / (n + 1)        # along the diagonal direction (v + w)
        d = (v + w) / math.sqrt(2)
        e = (v - w) / math.sqrt(2)
        # chord of the circle along e at offset s along d, clipped to the outside half (dot with v > 0)
        h = math.sqrt(max(r * r - s * s, 0))
        p0, p1 = center + s * d - h * e, center + s * d + h * e
        def clip(pa, pb):
            fa, fb = np.dot(pa - center, v), np.dot(pb - center, v)
            if fa < 0 and fb < 0:
                return None
            if fa < 0:
                pa = pa + (pb - pa) * (-fa) / (fb - fa)
            if fb < 0:
                pb = pb + (pa - pb) * (-fb) / (fa - fb)
            return pa, pb
        c = clip(p0, p1)
        if c and np.linalg.norm(c[1] - c[0]) > 0.02:
            lines.add(Line(*c).set_stroke(hatch, 1.6))
    ring = Circle(radius=r).set_stroke(TEAL, 2.5).move_to(center)
    return VGroup(shade, lines, ring)


# ---------------------------------------------------------------- the bridged lobes (S7.1, recalled in S8.3)
def lobes(c=ORIGIN, r=0.85, d=1.35, h=0.22, n=40):
    """Two round lobes joined by a bridge, as one outline (the bridged lobes; recalled in S8.3)."""
    c = np.array(c, dtype=float)
    cl, cr = c + d * LEFT, c + d * RIGHT
    a = math.asin(h / r)
    pts = []
    pts += [cl + r * np.array([math.cos(a), math.sin(a), 0]), cr + r * np.array([math.cos(PI - a), math.sin(PI - a), 0])]
    for k in range(n + 1):
        t = (PI - a) - (2 * PI - 2 * a) * k / n
        pts.append(cr + r * np.array([math.cos(t), math.sin(t), 0]))
    for k in range(n + 1):
        t = -a - (2 * PI - 2 * a) * k / n
        pts.append(cl + r * np.array([math.cos(t), math.sin(t), 0]))
    return Polygon(*pts).set_stroke(BLUE, 2.5).set_fill(BLUE, 0.25)


# ---------------------------------------------------------------- flat 3-D insets
def view(phi=62, theta=-50, s=1.0, o=ORIGIN):
    """An orthographic copy of ThreeDScene's camera (phi, theta in degrees), for 3-D drawings on flat slides."""
    th = -(theta + 90) * DEGREES
    ph = -phi * DEGREES
    Rz = np.array([[math.cos(th), -math.sin(th), 0], [math.sin(th), math.cos(th), 0], [0, 0, 1]])
    Rx = np.array([[1, 0, 0], [0, math.cos(ph), -math.sin(ph)], [0, math.sin(ph), math.cos(ph)]])
    M = Rx @ Rz
    o = np.array(o, dtype=float)

    def P(x, y, z):
        q = M @ np.array([x, y, z], dtype=float)
        return o + s * np.array([q[0], q[1], 0.0])
    return P


ISO_X = np.array([-0.5, -0.36, 0.0])
ISO_Y = np.array([0.88, -0.14, 0.0])
ISO_Z = np.array([0.0, 0.9, 0.0])


def cam_dir(phi, theta):
    """Unit vector from the origin toward a ThreeDScene camera at (phi, theta) in degrees."""
    ph, th = math.radians(phi), math.radians(theta)
    return np.array([math.sin(ph) * math.cos(th), math.sin(ph) * math.sin(th), math.cos(ph)])


def world_offset(phi, theta, dx, dy):
    """The world-space shift that moves a figure by (dx, dy) on screen under a camera at (phi, theta)."""
    th = -(theta + 90) * DEGREES
    ph = -phi * DEGREES
    Rz = np.array([[math.cos(th), -math.sin(th), 0], [math.sin(th), math.cos(th), 0], [0, 0, 1]])
    Rx = np.array([[1, 0, 0], [0, math.cos(ph), -math.sin(ph)], [0, math.sin(ph), math.cos(ph)]])
    return (Rx @ Rz).T @ np.array([dx, dy, 0.0])


def wire_sphere(P, R, c=(0, 0, 0), n_lat=5, n_lon=8, pieces=16, color=TEAL, width=2, opacity=0.8,
                camera=None, upper=False):
    """A wireframe sphere of radius R about c, drawn through P (axes.c2p or a projection), as short arcs.
    With camera=(phi, theta), returns (all, front, back) split by the side facing the camera.
    upper=True keeps the upper hemisphere only."""
    c = np.array(c, dtype=float)
    segs = []
    top = PI / 2 if upper else PI
    lats = [PI * (i + 1) / (n_lat + 1) for i in range(n_lat)]
    if upper:
        lats = [l for l in lats if l <= PI / 2 + 1e-9]
        if all(abs(l - PI / 2) > 1e-6 for l in lats):
            lats.append(PI / 2)
    for ph in lats:
        for k in range(pieces):
            a, b = TAU * k / pieces, TAU * (k + 1) / pieces
            segs.append((lambda t, ph=ph: c + R * np.array([math.sin(ph) * math.cos(t), math.sin(ph) * math.sin(t), math.cos(ph)]), a, b))
    for j in range(n_lon):
        th = PI * j / n_lon if not upper else TAU * j / (2 * n_lon)
        rng = (-PI, PI) if not upper else (0, PI / 2)
        if upper:
            th = TAU * j / n_lon
        n = pieces if not upper else pieces // 4
        lo, hi = rng
        for k in range(n):
            a, b = lo + (hi - lo) * k / n, lo + (hi - lo) * (k + 1) / n
            segs.append((lambda t, th=th: c + R * np.array([math.sin(t) * math.cos(th), math.sin(t) * math.sin(th), math.cos(t)]), a, b))
    allg, front, back = VGroup(), VGroup(), VGroup()
    d = cam_dir(*camera) if camera else None
    for f, a, b in segs:
        m = ParametricFunction(lambda t, f=f: P(*f(t)), t_range=[a, b, (b - a) / 6]).set_stroke(color, width, opacity=opacity)
        allg.add(m)
        if d is not None:
            mid = f((a + b) / 2) - c
            (front if np.dot(mid, d) > 0 else back).add(m)
    return (allg, front, back) if camera else allg


def iso(x, y, z, s=1.0, o=ORIGIN):
    """A fixed oblique projection for the small 3-D insets on flat slides."""
    return np.array(o, dtype=float) + s * (x * ISO_X + y * ISO_Y + z * ISO_Z)


def iso_axes(s=1.0, o=ORIGIN, lx=1.6, ly=1.6, lz=1.6, color=AXIS, labels=True, size=26):
    g = VGroup(Line(iso(0, 0, 0, s, o), iso(lx, 0, 0, s, o)), Line(iso(0, 0, 0, s, o), iso(0, ly, 0, s, o)),
               Line(iso(0, 0, 0, s, o), iso(0, 0, lz, s, o))).set_stroke(color, 2)
    if labels:
        for name, p in (("x", iso(lx + 0.25, 0, 0, s, o)), ("y", iso(0, ly + 0.25, 0, s, o)), ("z", iso(0, 0, lz + 0.25, s, o))):
            g.add(X(name, color=DIM, size=size).move_to(p))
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


W0 = config.frame_width


class BaseCam(Kit, MovingCameraScene):
    """For the zoom (S8.2): the chrome rides with the camera frame at screen size, and hold_stroke keeps
    a mobject's stroke at screen width (Cairo strokes are in frame units, so they thicken on zoom)."""

    def add_chrome(self, m):
        frame = self.camera.frame
        m.set_z_index(50)
        orig = m.copy()

        def ride(mm):
            k = frame.width / W0
            mm.become(orig.copy().scale(k, about_point=ORIGIN, scale_stroke=True).shift(frame.get_center()))
        m.add_updater(ride)
        self.add(m)

    def zoom_k(self):
        return self.camera.frame.width / W0

    def hold_stroke(self, m, w):
        m.add_updater(lambda mm: mm.set_stroke(width=w * self.zoom_k()))
        return m
