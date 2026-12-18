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
# Owned by the F01-F05 lead; read manim/KIT_NOTES.md before using them. Scenes never restyle these: if a scene needs
# something different, it builds its own object instead.
#   plot_axes / curve          the plotted-function look (F01, F02, F06, F07, F08)
#   slate_tag                  a small slate tag (F01 tags, F02 family pile)
#   question_card              the pause beat's question card, bottom-left (F10, F16)
#   Milestone                  recurring element 3: the n0 milestone (F01 at 6, F06 at 59, F21 at 5)
#   Chip, GrowthRail           recurring element 4: the growth rail and its chips (F05 ... F18, F21)
#   Clamp                      the clamp (F01, callback in F21)
#   Tower                      the tower of twos (F14, callback in F16)
#   THIRTY, RUNGS, thirty_scatter   the thirty functions (F19, callback in F20)

def fmt(v, places=None):
    """A tick or readout number: integers comma-grouped (65,536), floats as given or to `places` decimals."""
    if places is not None:
        return f"{v:,.{places}f}"
    if float(v) == int(v):
        return f"{int(v):,}"
    return f"{v:g}"


def plot_axes(x_range, y_range, x_length, y_length, center=ORIGIN, origin=None, x_nums=None, y_nums=None,
              x_label="n", y_label=None, num_size=20, grid=False, zero_line=False, tips=True, over=0.05, x_at=None):
    """The plotted-function look, shared with the companion video's fn_axes: AXIS-grey lines (2.4) with small tips,
    crossing at (0, 0) when 0 is in range (else at the range minimum); short ticks (0.07 each side) at every step;
    JetBrains Mono tick numbers in dim ink, size 20, comma-grouped, beside the axis lines; an italic n just right of
    the n-axis tip; an optional y label (MathTex, or prose if it has no "$") right of the y-axis tip.
    x_range/y_range are (min, max, step) in data units. The axes run `over` (5 %) past each range's max so the last
    tick is not under the tip; x_length/y_length are the drawn lengths. x_nums/y_nums: the tick values to number
    (default: every x tick but 0 if the axes cross there, every y tick but 0). grid=True adds faint GRID lines at the
    ticks; zero_line=True draws y = 0 in slate over the x-axis (ax.zero). x_at=y0 lays the n-axis at that y instead
    of at 0 (e.g. x_at=-30 puts it along the bottom of a -30..30 range; the y-axis still stands at n = 0 or the min).
    Everything is a submobject of the returned Axes, so ax.c2p / ax.plot work and moving ax moves it all.
    Extra attributes: ax.xnums, ax.ynums (dicts value -> label), ax.ticks, ax.grid, ax.xlab, ax.ylab, ax.data_x/y,
    ax.cx / ax.cy (the data x of the y-axis and the data y of the n-axis)."""
    x0, x1, dx = x_range
    y0, y1, dy = y_range
    X1, Y1 = x1 + over * (x1 - x0), y1 + over * (y1 - y0)
    ax = Axes(x_range=[x0, X1, X1 - x0], y_range=[y0, Y1, Y1 - y0], x_length=x_length, y_length=y_length,
              axis_config={"stroke_color": AXIS, "stroke_width": 2.4, "include_ticks": False, "include_tip": tips,
                           "tip_width": 0.15, "tip_height": 0.15})
    if origin is None:
        ax.move_to(center)
    else:
        ax.shift(np.array(center) - ax.c2p(*origin))
    ax.data_x, ax.data_y = (x0, x1), (y0, y1)
    cx = 0 if x0 <= 0 <= x1 else x0          # where the y-axis stands
    cy = 0 if y0 <= 0 <= y1 else y0          # where the x-axis lies
    if x_at is not None:                     # shifting x_axis vertically leaves c2p unchanged (origin moves with it)
        ax.x_axis.shift((ax.c2p(cx, x_at)[1] - ax.c2p(cx, cy)[1]) * UP)
        cy = x_at
    ax.cx, ax.cy = cx, cy
    xt = [x0 + i * dx for i in range(int(round((x1 - x0) / dx)) + 1)]
    yt = [y0 + i * dy for i in range(int(round((y1 - y0) / dy)) + 1)]
    g = VGroup()
    if grid:
        for v in xt:
            if v != cx:
                g.add(Line(ax.c2p(v, y0), ax.c2p(v, y1)))
        for v in yt:
            if v != cy:
                g.add(Line(ax.c2p(x0, v), ax.c2p(x1, v)))
        g.set_stroke(GRID, 1.4)
    ax.grid = g
    ax.add_to_back(g)
    ax.ticks = VGroup()
    for v in xt:
        if v != cx:
            q = ax.c2p(v, cy)
            ax.ticks.add(Line(q + 0.07 * DOWN, q + 0.07 * UP))
    for v in yt:
        if v != cy:
            q = ax.c2p(cx, v)
            ax.ticks.add(Line(q + 0.07 * LEFT, q + 0.07 * RIGHT))
    ax.ticks.set_stroke(AXIS, 2.2)
    ax.add(ax.ticks)
    ax.xnums, ax.ynums = {}, {}
    for v in (xt if x_nums is None else x_nums):
        if x_nums is None and v == cx and cy == 0 and y0 < 0:
            continue
        lab = N(fmt(v), size=num_size, color=DIM).next_to(ax.c2p(v, cy), DOWN, buff=0.14)
        ax.xnums[v] = lab
        ax.add(lab)
    for v in ([t for t in yt if t != cy or x_at is not None] if y_nums is None else y_nums):
        lab = N(fmt(v), size=num_size, color=DIM).next_to(ax.c2p(cx, v), LEFT, buff=0.14)
        ax.ynums[v] = lab
        ax.add(lab)
    if zero_line and y0 <= 0 < y1:
        ax.zero = Line(ax.c2p(x0, 0), ax.c2p(x1, 0)).set_stroke(SLATE, 2.6)
        ax.add(ax.zero)
    ax.xlab = None
    if x_label:
        ax.xlab = X(x_label, color=DIM, size=32).next_to(ax.x_axis.get_end(), RIGHT, buff=0.1)
        ax.add(ax.xlab)
    ax.ylab = None
    if y_label:
        if "$" in y_label or "\\" in y_label:
            ax.ylab = X(y_label.strip("$"), color=DIM, size=28)
        else:
            ax.ylab = T(y_label, size=20, color=DIM, slant=ITALIC)
        ax.ylab.next_to(ax.y_axis.get_end(), RIGHT, buff=0.14)
        ax.add(ax.ylab)
    return ax


def curve(ax, f, x_range, color=BLUE, width=None, dashed=False, dash=0.16):
    """A plotted function in the shared look: f(n) blue at width 4.5, bounds teal at 3.5 (dashed=True: a dashed
    bound, dash length ~0.16). Keep x_range where f stays inside the axes' y-range."""
    width = width if width is not None else (4.5 if color == BLUE else 3.5)
    a, b = x_range
    c = ax.plot(f, x_range=[a, b, (b - a) / 200], color=color, stroke_width=width)
    if dashed:
        n = max(6, int(c.get_arc_length() / dash))
        return DashedVMobject(c, num_dashes=n, dashed_ratio=0.55).set_stroke(color, width)
    return c


def slate_tag(content, size=24, color=SLATE, text_color=None, pad=(0.18, 0.09)):
    """A small slate tag: prose (Figtree) or "$tex$" (MathTex) on a rounded plate with a slate rim."""
    tc = text_color or (INK if color == SLATE else color)
    if content.startswith("$") and content.endswith("$"):
        t = X(content[1:-1], color=tc, size=size * 1.35)
    else:
        t = T(content, size=size, color=tc)
    plate = RoundedRectangle(corner_radius=0.08, width=t.width + 2 * pad[0], height=max(t.height, 0.26) + 2 * pad[1])
    plate.set_stroke(color, 1.6).set_fill(interpolate_color(ManimColor(BG), ManimColor(color), 0.12), 1)
    t.move_to(plate)
    return VGroup(plate, t)


def question_card(s, size=26):
    """The pause beat's question card (F10, F16): an italic question on a slate card at the bottom-left."""
    c = card(T(s, size=size, color=INK, slant=ITALIC), pad=0.22, color=SLATE)
    return c.move_to([-SAFE_X + c.width / 2, SAFE_BOT + c.height / 2 + 0.12, 0])


class Milestone(VGroup):
    """Recurring element 3, the n0 milestone (the same stone as the companion video's): a rounded teal stone with n_0 cut
    in it (and its value once known), standing just under the n-axis at n in place of a tick label, with a dashed teal
    line rising from the axis.
      m = Milestone(6); self.play(m.plant(ax, 6))          # F01; F06: Milestone(59).plant(ax, 59)
      m = Milestone(5, scale=0.8); self.play(m.plant_at(p, line_to=q))   # F21: no axes, stone top at p
    plant() fades any x tick number the stone would touch. Parts: .stone (shape + text), .line (after planting)."""

    def __init__(self, value=None, scale=1.0, label="n_0", color=TEAL):
        super().__init__()
        self.color = color
        txt = VGroup(X(label, color=color, size=28))
        if value is not None:
            txt.add(N(fmt(value), size=20, color=color))
        txt.arrange(DOWN, buff=0.07)
        w = max(0.6, txt.width + 0.26)
        h = txt.height + 0.22 + 0.32 * w
        r = w / 2
        body = VMobject()
        body.start_new_path(np.array([-r, 0, 0]))
        body.add_line_to(np.array([-r, h - r, 0]))
        body.append_points(Arc(radius=r, start_angle=PI, angle=-PI, arc_center=[0, h - r, 0]).points)
        body.add_line_to(np.array([r, 0, 0]))
        body.add_line_to(np.array([-r, 0, 0]))
        body.set_stroke(color, 2.4).set_fill(color, 0.13)
        txt.move_to([0, (h - 0.3 * w) / 2 + 0.02, 0])
        self.stone = VGroup(body, txt).scale(scale, about_point=ORIGIN)
        self.add(self.stone)
        self.line = None

    def _line(self, a, b):
        self.line = DashedLine(a, b, dash_length=0.09, dashed_ratio=0.55).set_stroke(self.color, 2.4, opacity=0.85)
        self.add_to_back(self.line)

    def plant(self, ax, n, top=None, run_time=0.8):
        """Stand the stone under ax's n-axis at n and raise the dashed line to y = top (default: the top of the data
        range). Returns one animation (the stone drops in, then the line rises); colliding tick numbers fade."""
        y_ax = getattr(ax, "cy", 0 if ax.data_y[0] <= 0 <= ax.data_y[1] else ax.data_y[0])
        base = ax.c2p(n, y_ax)
        self.stone.next_to(base, DOWN, buff=0.07)
        self._line(base, ax.c2p(n, ax.data_y[1] if top is None else top))
        hide = [lab for lab in getattr(ax, "xnums", {}).values()
                if lab.get_right()[0] > self.stone.get_left()[0] - 0.02 and lab.get_left()[0] < self.stone.get_right()[0] + 0.02]
        drop = FadeIn(self.stone, shift=0.3 * DOWN, run_time=run_time * 0.45)
        if hide:
            drop = AnimationGroup(drop, *[FadeOut(h, run_time=run_time * 0.45) for h in hide])
        return Succession(drop, Create(self.line, run_time=run_time * 0.55))

    def plant_at(self, top_center, line_to=None, run_time=0.8):
        """Stand the stone with its top at a scene point (no axes); optionally raise the dashed line to line_to."""
        self.stone.next_to(top_center, DOWN, buff=0.07)
        if line_to is None:
            return FadeIn(self.stone, shift=0.3 * DOWN, run_time=run_time * 0.45)
        self._line(top_center, line_to)
        return Succession(FadeIn(self.stone, shift=0.3 * DOWN, run_time=run_time * 0.45),
                          Create(self.line, run_time=run_time * 0.55))


# the growth rail, bottom (slowest) to top (fastest)
RAIL_ORDER = [r"\lg^* n", r"\lg n", r"\lg^2 n", r"\sqrt n", "n", "n^2", "n^3", "F_n", "2^n", "n!"]
# which scene clicks which chips on (in this order)
RAIL_PLACED = {"F05": ["n", "n^2", "n^3"], "F06": ["2^n"], "F09": [r"\lg n", r"\lg^2 n", r"\sqrt n"],
               "F12": ["n!"], "F14": [r"\lg^* n"], "F18": ["F_n"]}


class Chip(VGroup):
    """A chip for the growth rail: a small rounded plate with a function in MathTex. Amber on the rail (lit), slate when
    dim (F21 starts dim), blue for a newcomer (F21's 3n^2 + 5n). chip.set_state("lit" | "dim") works with .animate."""
    W, H = 1.24, 0.5

    def __init__(self, tex, color=AMBER, size=34, w=None):
        super().__init__()
        self.tex = tex
        self.plate = RoundedRectangle(corner_radius=0.1, width=w or self.W, height=self.H)
        self.label = X(tex, color=color, size=size)
        if self.label.height > self.H - 0.1:
            self.label.scale_to_fit_height(self.H - 0.1)
        if self.label.width > (w or self.W) - 0.16:
            self.label.scale_to_fit_width((w or self.W) - 0.16)
        self.add(self.plate, self.label)
        self._paint(color)

    def _paint(self, color, text=None):
        self.plate.set_stroke(color, 2.2).set_fill(interpolate_color(ManimColor(BG), ManimColor(color), 0.16), 1)
        self.label.set_color(text or color)
        return self

    def set_state(self, state):
        if state == "lit":
            return self._paint(AMBER)
        if state == "dim":
            return self._paint(HAIR, DIM)
        return self._paint(state)          # any colour


class GrowthRail(VGroup):
    """Recurring element 4, the growth rail: a slim slate rail standing at the right edge with ten notched slots
    (RAIL_ORDER, slowest at the bottom), onto which amber chips click. It waits off-screen to the right, slides in only
    when a scene places a chip, and may slide out again.
      rail = GrowthRail("F06"); self.add(rail)       # off-screen, holding every chip placed before F06
      self.play(rail.slide_in())
      self.play(rail.click("2^n"))                   # the new chip slides onto its slot and clicks
      self.play(rail.slide_out())                    # only if there is time before the scene ends
    GrowthRail(have=[...]) holds a given list instead; GrowthRail("all", state="dim") holds all ten, dim (F21).
    rail.chip(tex) is the Chip on a slot, rail.slot(tex) the slot's centre (where it is now). While the rail is in, keep
    other content left of x = 5.1."""
    X_ON = 5.92        # the rail's x when on screen
    X_OFF = 2.7        # how far right it waits
    Y_BOT, Y_TOP = -2.76, 2.64   # centres of the bottom and top slots

    def __init__(self, fid=None, have=None, on=False, state="lit"):
        super().__init__()
        if fid == "all":
            have = list(RAIL_ORDER)
        elif have is None:
            have = []
            if fid is not None:
                for k in sorted(RAIL_PLACED):
                    if k < fid:
                        have += RAIL_PLACED[k]
        n = len(RAIL_ORDER)
        self.ys = [self.Y_BOT + i * (self.Y_TOP - self.Y_BOT) / (n - 1) for i in range(n)]
        top, bot = self.Y_TOP + 0.38, self.Y_BOT - 0.36
        bar = RoundedRectangle(corner_radius=0.05, width=0.11, height=top - bot).move_to([0, (top + bot) / 2, 0])
        bar.set_stroke(SLATE, 1.6).set_fill(HAIR, 1)
        tip = Triangle().set_stroke(width=0).set_fill(SLATE, 1).scale_to_fit_width(0.24).move_to([0, top + 0.1, 0])
        notches = VGroup(*[Line([-0.34, y, 0], [0.34, y, 0]) for y in self.ys]).set_stroke(SLATE, 2, opacity=0.55)
        self.body = VGroup(bar, tip, notches)
        self.chips = VGroup()
        self.add(self.body, self.chips)
        self._by_tex = {}
        for tex in have:
            c = Chip(tex).move_to([0, self.ys[RAIL_ORDER.index(tex)], 0]).set_state(state)
            self._by_tex[tex] = c
            self.chips.add(c)
        self.shift((self.X_ON + (0 if on else self.X_OFF)) * RIGHT)

    def slot(self, tex):
        return np.array([self.body[0].get_center()[0], self.body[2][RAIL_ORDER.index(tex)].get_center()[1], 0])

    def chip(self, tex):
        return self._by_tex[tex]

    def _slide(self, dx, run_time):
        done = [0.0]

        def upd(m, a):
            m.shift((dx * a - done[0]) * RIGHT)
            done[0] = dx * a
        return UpdateFromAlphaFunc(self, upd, run_time=run_time, rate_func=smooth)

    def slide_in(self, run_time=0.6):
        return self._slide(self.X_ON - self.body[0].get_center()[0], run_time)

    def slide_out(self, run_time=0.6):
        return self._slide(self.X_ON + self.X_OFF - self.body[0].get_center()[0], run_time)

    def click(self, *texs, run_time=None, lag=0.45):
        """Chips slide in from the left onto their slots, one after another, each with a small click."""
        anims = []
        for tex in texs:
            c = Chip(tex).move_to(self.slot(tex))
            target = c.copy()
            c.shift(0.75 * LEFT).set_opacity(0)
            self.chips.add(c)
            self._by_tex[tex] = c
            anims.append(Succession(Transform(c, target, run_time=0.42, rate_func=rush_from),
                                    ScaleInPlace(c, 1.12, run_time=0.2, rate_func=there_and_back)))
        g = LaggedStart(*anims, lag_ratio=lag)
        if run_time is not None:
            g.run_time = run_time
        return g


class Clamp(VGroup):
    """The teal clamp (F01; callback in F21): two jaws joined by a spine on the left, the mouth opening right. The
    upper jaw's face sits on the upper curve and the lower jaw's on the lower curve, so the clamp opens as they part.
      clamp = Clamp(ax, lower=lambda n: n * n, upper=lambda n: 2 * n * n, x=6)    # seated on two curves at n = 6
      self.play(clamp.ride(20, run_time=1.2))      # UpdateFromAlphaFunc re-seats both jaws at every n (no tracker)
      self.play(clamp.drop("lower"))  /  self.play(clamp.seat("lower"))         # a jaw drops away / comes back
      clamp = Clamp(top=p, bottom=q)               # free (F21): jaw faces at scene points p and q
      self.play(clamp.close_on(chip))              # free clamp closes from open onto a mobject's top and bottom
    clamp.upper / clamp.lower are the two jaws (VGroups). A BG halo under the spine makes curves pass behind it."""
    W = 0.62      # spine to the jaw faces' centre
    PAD = 0.36    # jaw face width
    TH = 0.11     # jaw face thickness

    def __init__(self, ax=None, lower=None, upper=None, x=None, top=None, bottom=None, color=TEAL):
        super().__init__()
        self.ax, self.f_lo, self.f_up, self.color = ax, lower, upper, color
        self.w = self.W
        self.upper, self.lower = VGroup(), VGroup()
        self.add(self.upper, self.lower)
        if ax is not None:
            self.set_x(x)
        else:
            self.seat_points(top, bottom)

    def _jaw(self, xf, yf, xs, ym, sgn):
        """One jaw: face centred at (xf, yf + sgn*TH/2) touching y = yf, an arm to the spine at xs, half the spine to ym."""
        yc = yf + sgn * self.TH / 2
        face = Rectangle(width=self.PAD, height=self.TH).set_stroke(width=0).set_fill(self.color, 1)
        face.move_to([xf, yc, 0])
        arm = VMobject(joint_type=LineJointType.ROUND)
        arm.set_points_as_corners([[xf - self.PAD / 2, yc, 0], [xs, yc, 0], [xs, ym, 0]])
        arm.set_stroke(self.color, 5).set_stroke(BG, 12, background=True)
        return VGroup(arm, face)

    def seat_points(self, p_up, p_lo):
        p_up, p_lo = np.array(p_up, dtype=float), np.array(p_lo, dtype=float)
        self._p_up, self._p_lo = p_up, p_lo
        xf = p_up[0]
        xs = xf - self.w
        ym = (p_up[1] + p_lo[1]) / 2
        self.upper.become(self._jaw(xf, p_up[1], xs, ym, +1))
        self.lower.become(self._jaw(xf, p_lo[1], xs, ym, -1))
        self.x_scene = xf
        return self

    def set_x(self, x):
        self.x = x
        return self.seat_points(self.ax.c2p(x, self.f_up(x)), self.ax.c2p(x, self.f_lo(x)))

    def ride(self, x1, run_time=1.2, rate_func=smooth):
        x0 = self.x
        return UpdateFromAlphaFunc(self, lambda m, a: m.set_x(x0 + (x1 - x0) * a), run_time=run_time,
                                   rate_func=rate_func)

    def _reseat(self):
        if self.ax is not None:
            self.set_x(self.x)
        else:
            self.seat_points(self._p_up, self._p_lo)

    def drop(self, which, run_time=0.7):
        """The jaw unscrews (a small turn) and falls away (lower) or lifts away (upper)."""
        jaw = self.lower if which == "lower" else self.upper
        sgn = -1 if which == "lower" else 1
        return Succession(Rotate(jaw, 0.22 * sgn, about_point=jaw[1].get_right(), run_time=run_time * 0.35),
                          FadeOut(jaw, shift=0.6 * sgn * UP, run_time=run_time * 0.65))

    def seat(self, which, run_time=0.6):
        """A dropped jaw comes back to its seat (from below for the lower jaw, from above for the upper)."""
        jaw = self.lower if which == "lower" else self.upper
        self._reseat()
        sgn = -1 if which == "lower" else 1
        return FadeIn(jaw, shift=0.6 * sgn * DOWN, run_time=run_time)

    def close_on(self, mob, open_by=0.6, run_time=0.7):
        """Free clamp: start open_by wider on each side, close onto mob's top and bottom (its x centre); the spine
        stands clear of mob's left edge."""
        c = mob.get_center()
        self.w = max(self.W, mob.width / 2 + 0.22)
        p_up, p_lo = np.array([c[0], mob.get_top()[1], 0]), np.array([c[0], mob.get_bottom()[1], 0])
        self.seat_points(p_up + open_by * UP, p_lo + open_by * DOWN)

        def upd(m, a):
            m.seat_points(p_up + open_by * (1 - a) * UP, p_lo + open_by * (1 - a) * DOWN)
        return UpdateFromAlphaFunc(self, upd, run_time=run_time, rate_func=smooth)


def tower_tex(k):
    """The power-tower MathTex for k storeys: 2, 2^2, 2^{2^2}, ..."""
    s = "2"
    for _ in range(k - 1):
        s = "2^{" + s + "}"
    return s


def tower_value(k):
    """The value of a k-storey tower as MathTex: 2, 4, 16, 65{,}536, 2^{65{,}536}."""
    return ["1", "2", "4", "16", "65{,}536", "2^{65{,}536}"][k]


class Tower(VGroup):
    """The tower of twos (F14; callback in F16): k storeys stacked bottom-up, the bottom one the base, so the tower is
    2^2^...^2 read from the bottom. Each lg knocks the bottom storey out sideways and the rest settle one storey down;
    a lone 2, knocked, becomes 1. Knocks can be chained in one Succession/LaggedStart (they move by increments).
      t = Tower(4).move_to(p); self.play(FadeIn(t)); self.play(t.knock())     # 2^{2^{2^2}} -> 2^{2^2}
      self.play(Succession(*[t.knock(run_time=0.2) for _ in range(5)]))       # five knocks
    t.storeys lists the standing storeys, bottom first; len(t.storeys) is the storeys left."""
    S = 0.5        # storey side
    GAP = 0.06

    def __init__(self, k, s=None, color=BLUE):
        super().__init__()
        self.s = s or self.S
        self.color = color
        self.storeys = []
        for i in range(k):
            box = RoundedRectangle(corner_radius=0.06, width=self.s, height=self.s)
            box.set_stroke(color, 2.4).set_fill(interpolate_color(ManimColor(BG), ManimColor(color), 0.16), 1)
            two = N("2", size=int(56 * self.s), color=INK).move_to(box)
            st = VGroup(box, two).move_to([0, i * (self.s + self.GAP), 0])
            self.storeys.append(st)
            self.add(st)

    def knock(self, run_time=0.3, hammer=True):
        """One lg: a lilac flash on the bottom storey, which leaves to the right; the rest drop one storey."""
        step = self.s + self.GAP
        if len(self.storeys) == 1:
            st = self.storeys[0]
            one = N("1", size=int(56 * self.s), color=INK)
            state = {"done": False}

            def upd1(m, a):
                m[0].set_stroke(interpolate_color(ManimColor(LILAC), ManimColor(self.color), a))
                if a >= 0.5 and not state["done"]:
                    m[1].become(one.move_to(m[0]))
                    state["done"] = True
            return UpdateFromAlphaFunc(st, upd1, run_time=run_time)
        bottom, rest = self.storeys[0], VGroup(*self.storeys[1:])
        self.storeys = self.storeys[1:]
        done = {"b": 0.0, "r": 0.0}

        def upd_b(m, a):
            m.shift((0.7 * a - done["b"]) * RIGHT)
            done["b"] = 0.7 * a
            m.set_opacity(1 - a)
            if a < 1:
                m[0].set_stroke(LILAC)

        def upd_r(m, a):
            m.shift((step * a - done["r"]) * DOWN)
            done["r"] = step * a
        return AnimationGroup(UpdateFromAlphaFunc(bottom, upd_b, rate_func=rush_into),
                              UpdateFromAlphaFunc(rest, upd_r, rate_func=smooth), run_time=run_time)


# the thirty functions to rank (F19 scatters them, F20 ranks them), in the order the source lists them
THIRTY = [r"\lg(\lg^* n)", r"2^{\lg^* n}", r"(\sqrt2)^{\lg n}", r"n^2", r"n!", r"(\lg n)!", r"(3/2)^n", r"n^3",
          r"\lg^2 n", r"\lg(n!)", r"2^{2^n}", r"n^{1/\lg n}", r"\ln\ln n", r"\lg^* n", r"n\cdot 2^n",
          r"n^{\lg\lg n}", r"\ln n", r"1", r"2^{\lg n}", r"(\lg n)^{\lg n}", r"e^n", r"4^{\lg n}", r"(n+1)!",
          r"\sqrt{\lg n}", r"\lg^*(\lg n)", r"2^{\sqrt{2\lg n}}", r"n", r"2^n", r"n\lg n", r"2^{2^{n+1}}"]
# the 24 rungs, fastest first; functions on one rung are in the same class
RUNGS = [[r"2^{2^{n+1}}"], [r"2^{2^n}"], [r"(n+1)!"], [r"n!"], [r"e^n"], [r"n\cdot 2^n"], [r"2^n"], [r"(3/2)^n"],
         [r"(\lg n)^{\lg n}", r"n^{\lg\lg n}"], [r"(\lg n)!"], [r"n^3"], [r"n^2", r"4^{\lg n}"],
         [r"n\lg n", r"\lg(n!)"], [r"n", r"2^{\lg n}"], [r"(\sqrt2)^{\lg n}"], [r"2^{\sqrt{2\lg n}}"], [r"\lg^2 n"],
         [r"\ln n"], [r"\sqrt{\lg n}"], [r"\ln\ln n"], [r"2^{\lg^* n}"], [r"\lg^* n", r"\lg^*(\lg n)"],
         [r"\lg(\lg^* n)"], [r"n^{1/\lg n}", r"1"]]
assert len(THIRTY) == 30 and len(set(THIRTY)) == 30 and len(RUNGS) == 24
assert sorted(THIRTY) == sorted(t for r in RUNGS for t in r)


def thirty_scatter(size=30, color=SLATE, seed=3):
    """The thirty functions scattered in no order (F19's opening, F20's starting point): a 6 x 5 jittered grid over the
    frame, in slate. Returns a VGroup in THIRTY order; each member has .tex. Same layout every call."""
    rng = np.random.default_rng(seed)
    order = rng.permutation(30)
    g = VGroup()
    for i, tex in enumerate(THIRTY):
        k = int(order[i])
        r, c = divmod(k, 6)
        x = -5.3 + c * 2.12 + rng.uniform(-0.45, 0.45)
        y = 2.3 - r * 1.2 + rng.uniform(-0.3, 0.3)
        m = X(tex, color=color, size=size).move_to([x, y, 0])
        m.tex = tex
        g.add(m)
    return g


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


class BaseZoom(Kit, ZoomedScene):
    """A zoomed scene. Keep the zoom frame's stroke at 0 (it is magnified) and give the display an opaque backing."""
    pass
