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
# The card table: Felt, PlayingCard (+ Flip), Pile, Fan.  The array: ArrayStrip (+ Marker, bracket).  The listings:
# Listing, MERGE, MERGE_SORT.  The tally pad: Tally.  Pieces with callbacks: FencePost (S0.1, S7.1), FeltSquare (S0.2,
# S7.1), BandStrip (S4.3, S7.1), PlainTree (every tree but S4.2's Graph), pill (S4.2's vertices).  The pause card:
# question_card.  Style-safe motion: Slide (moves only), Restyle (styles only), Appear / Vanish (parts of a group).
# The procedures every scene replays: insertion_passes, merge_trace, merge_sort_runs, binary_probes.
# KIT_NOTES.md has the signatures and the layout conventions.

def blend(a, b, t):
    """A colour t of the way from a to b (palette constants are strings)."""
    return interpolate_color(ManimColor(a), ManimColor(b), t)


CELL_FILL = BG                          # a plain array cell: a dark slot
SORTED_FILL = blend(BG, AMBER, 0.16)    # a cell of the sorted part
BACK_FILL = blend(BG, SLATE, 0.30)      # a face-down card, a sentinel card
CARD_W, CARD_H = 0.8, 1.12              # a playing card (5 : 7)


# ---- style-safe motion
class Slide(Animation):
    """Moves a mobject's centre in straight lines through absolute waypoints (never an arc), touching nothing but its
    position, so it can run with a Restyle of the same mobject. The path starts wherever the mobject is when the
    animation begins, so Slides chain safely in a Succession.
        self.play(Slide(tok, strip.above(3), strip.pos(1), run_time=0.6))"""

    def __init__(self, mob, *points, run_time=0.5, rate_func=smooth, **kw):
        self.targets = [np.array(p, dtype=float) for p in points]
        super().__init__(mob, run_time=run_time, rate_func=rate_func, **kw)

    def begin(self):
        self.path = [self.mobject.get_center()] + self.targets
        seg = [np.linalg.norm(b - a) for a, b in zip(self.path, self.path[1:])]
        self.cum = np.concatenate([[0.0], np.cumsum(seg)])
        super().begin()

    def interpolate_mobject(self, alpha):
        total = self.cum[-1]
        if total < 1e-9:
            return
        d = self.rate_func(alpha) * total
        k = int(np.clip(np.searchsorted(self.cum, d, side="right") - 1, 0, len(self.path) - 2))
        seg = self.cum[k + 1] - self.cum[k]
        t = 0.0 if seg < 1e-9 else (d - self.cum[k]) / seg
        self.mobject.move_to(self.path[k] + t * (self.path[k + 1] - self.path[k]))


class Restyle(Animation):
    """Changes only style (colours, opacities, stroke widths), never points: fn styles a copy, and the mobject's style
    moves to it. Runs alongside Slide on the same mobject. fn must not add or remove submobjects.
        self.play(Restyle(cell, lambda m: m.set_stroke(AMBER).set_fill(SORTED_FILL, 1)))"""

    def __init__(self, mob, fn, run_time=0.4, **kw):
        self.fn = fn
        super().__init__(mob, run_time=run_time, **kw)

    def begin(self):
        s0, s1 = self.mobject.copy(), self.mobject.copy()
        self.fn(s1)
        self.trip = [(m, a, b) for m, a, b in zip(self.mobject.get_family(), s0.get_family(), s1.get_family())
                     if isinstance(m, VMobject)]
        super().begin()

    def interpolate_mobject(self, alpha):
        a = self.rate_func(alpha)
        for m, x, y in self.trip:
            m.interpolate_color(x, y, a)


class Appear(Animation):
    """Fades in a mobject that is already part of a kit group (FadeIn would pull it out of the group in the scene).
    Optional shift: it also travels in from mob.center - shift. The mobject is hidden as soon as this is built.
        tok = strip.put(4, 7); self.play(Appear(tok, shift=0.2 * DOWN))"""

    def __init__(self, mob, shift=None, run_time=0.4, **kw):
        self.tpl = mob.copy()
        self.shift_v = np.zeros(3) if shift is None else np.array(shift, dtype=float)
        mob.set_opacity(0)
        super().__init__(mob, run_time=run_time, **kw)

    def begin(self):
        self.zero = self.mobject.copy()
        self.end_c = self.mobject.get_center()
        self.trip = [(m, a, b) for m, a, b in zip(self.mobject.get_family(), self.zero.get_family(), self.tpl.get_family())
                     if isinstance(m, VMobject)]
        super().begin()

    def interpolate_mobject(self, alpha):
        a = self.rate_func(alpha)
        for m, x, y in self.trip:
            m.interpolate_color(x, y, a)
        self.mobject.move_to(self.end_c - (1 - a) * self.shift_v)


class Vanish(Restyle):
    """Fades out a part of a kit group and takes it out of the group (FadeOut would split the group in the scene and
    the part would come back the next time the group is animated). parent: the group to remove it from.
        self.play(Vanish(strip.markers.pop("j")))     # a standalone part: parent not needed"""

    def __init__(self, mob, parent=None, run_time=0.4, **kw):
        self.parent = parent
        super().__init__(mob, lambda m: m.set_opacity(0), run_time=run_time, **kw)

    def clean_up_from_scene(self, scene):
        super().clean_up_from_scene(scene)
        if self.parent is not None:
            self.parent.remove(self.mobject)
        if self.mobject in scene.mobjects:
            scene.remove(self.mobject)


class _Then(AnimationGroup):
    """An AnimationGroup that runs a callback when it is cleaned up (bookkeeping after a move)."""

    def __init__(self, *anims, then=None, **kw):
        self.then = then
        super().__init__(*anims, **kw)

    def clean_up_from_scene(self, scene):
        super().clean_up_from_scene(scene)
        if self.then:
            self.then()


# ---- the card table (recurring element 3, and the felt)
class Felt(VGroup):
    """The card table: a wide rounded rectangle of felt (GRID) with a hairline edge and a faint inner rim. Sits behind
    everything (z_index -5). Across the lower two-thirds of the frame: Felt().move_to([0, -1.0, 0]).
        felt = Felt(12.8, 4.3).move_to([0, -1.0, 0]); self.play(FadeIn(felt))"""

    def __init__(self, width=12.8, height=4.3, r=0.36):
        super().__init__()
        top = RoundedRectangle(corner_radius=r, width=width, height=height).set_stroke(HAIR, 2).set_fill(GRID, 1)
        rim = RoundedRectangle(corner_radius=r * 0.7, width=width - 0.28, height=height - 0.28)
        rim.set_stroke(HAIR, 1.2, opacity=0.7).set_fill(opacity=0)
        self.add(top, rim)
        self.set_z_index(-5)


def club(r=0.055, color=BG):
    """A small club pip: three round leaves and a stem, filled."""
    g = VGroup(Circle(radius=r).move_to([0, 0.95 * r, 0]), Circle(radius=r).move_to([-0.95 * r, -0.4 * r, 0]),
               Circle(radius=r).move_to([0.95 * r, -0.4 * r, 0]),
               Polygon([0, 0, 0], [-0.55 * r, -1.75 * r, 0], [0.55 * r, -1.75 * r, 0]))
    return g.set_stroke(width=0).set_fill(color, 1)


def _hatch(w, h, step, color=SLATE, width=1.2, opacity=0.5):
    """45-degree lines clipped to a w x h rectangle centred at the origin."""
    x0, x1, y0, y1 = -w / 2, w / 2, -h / 2, h / 2
    g = VGroup()
    for c in np.arange(y0 - x1 + step / 2, y1 - x0, step):          # the line y = x + c
        pts = [(x, x + c) for x in (x0, x1) if y0 - 1e-9 <= x + c <= y1 + 1e-9]
        pts += [(y - c, y) for y in (y0, y1) if x0 - 1e-9 <= y - c <= x1 + 1e-9]
        pts.sort()
        if len(pts) >= 2 and math.dist(pts[0], pts[-1]) > 1e-3:
            g.add(Line([*pts[0], 0], [*pts[-1], 0]))
    return g.set_stroke(color, width, opacity)


def card_back(w=CARD_W, h=CARD_H):
    """A face-down card on its own (slate, fine diagonal hatch): the felt square's edge, bundles, decks drawn small."""
    r = 0.1 * w
    back = RoundedRectangle(corner_radius=r, width=w, height=h).set_stroke(SLATE, 2 * min(1, w / CARD_W + 0.3))
    back.set_fill(BACK_FILL, 1)
    m = 0.08 * w
    hatch = _hatch(w - 2 * m, h - 2 * m, 0.085 * max(w / CARD_W, 0.45), width=1.2 * min(1, w / CARD_W + 0.2))
    rim = RoundedRectangle(corner_radius=r * 0.6, width=w - 2 * m, height=h - 2 * m).set_stroke(SLATE, 1.1, 0.55)
    return VGroup(back, hatch, rim.set_fill(opacity=0))


def _tone_face(face, color, mix):
    face[0].set_stroke(color, 3.5).set_fill(blend(PAPER, color, mix), 1)
    return face


class PlayingCard(VGroup):
    """Recurring element 3: a playing card. Face: paper, a large dark mono number, a small club pip, a slate rounded
    edge. Back: slate with a fine diagonal hatch. value: an int or str, or "inf" for the sentinel's infinity.
    Both faces are submobjects; the hidden one has opacity 0. card.flip() turns it over by a horizontal squash and
    stretch (Flip, 0.3 s; never Rotate). card.tone(AMBER) tints its edge and face (Restyle, face up only).
        c = PlayingCard(5, face_up=False).move_to(LEFT); self.play(FadeIn(c)); self.play(c.flip())"""

    def __init__(self, value, face_up=True, w=CARD_W, h=CARD_H, size=None):
        super().__init__()
        self.value, self.face_up = value, face_up
        self.back = card_back(w, h)
        face = RoundedRectangle(corner_radius=0.1 * w, width=w, height=h).set_stroke(SLATE, 2).set_fill(PAPER, 1)
        size = size or 34 * w / CARD_W
        if value == "inf":
            num = MathTex(r"\infty", font_size=size * 1.5).set_color(BG)
        else:
            num = Text(str(value), font=MONO, font_size=size, color=BG, weight=BOLD)
        if num.width > 0.8 * w:
            num.scale_to_fit_width(0.8 * w)
        num.move_to([0, 0.17 * h, 0])
        pip = club(0.058 * w / CARD_W).move_to([0, -0.27 * h, 0])
        self.front = VGroup(face, num, pip)
        self.num = num
        self.add(self.back, self.front)
        hidden = self.back if face_up else self.front
        self._hidden_tpl = hidden.copy()
        hidden.set_opacity(0)

    def flip(self, run_time=0.3):
        return Flip(self, run_time=run_time)

    def tone(self, color, mix=0.3, run_time=0.3):
        """Restyle: the edge in `color`, the face tinted towards it. Face-up cards only (see tone_now)."""
        assert self.face_up, "tone() needs a face-up card"
        return Restyle(self.front, lambda f: _tone_face(f, color, mix), run_time=run_time)

    def tone_now(self, color, mix=0.3):
        """Instant tone, face up or down (a face-down card shows it when flipped)."""
        _tone_face(self.front if self.face_up else self._hidden_tpl, color, mix)
        return self


class Flip(Animation):
    """Turns a PlayingCard over: the shown face squashes to an edge, the other face stretches out (0.3 s). Run it on a
    card at rest; put a Slide before or after it in a Succession for a card that moves and turns."""

    def __init__(self, card, run_time=0.3, **kw):
        super().__init__(card, run_time=run_time, rate_func=linear, **kw)

    def begin(self):
        c = self.mobject
        self.a, self.b = (c.front, c.back) if c.face_up else (c.back, c.front)
        self.a_tpl, self.b_tpl = self.a.copy(), c._hidden_tpl
        self.a_pts = [m.points.copy() for m in self.a.get_family()]
        self.b_pts = [m.points.copy() for m in self.b.get_family()]
        self.c0 = self.a.get_center()
        self.swapped = False
        super().begin()

    def _show(self, face, pts, s):
        for m, p in zip(face.get_family(), pts):
            m.points = p.copy()
        face.stretch(max(s, 0.02), 0, about_point=self.c0)

    def interpolate_mobject(self, alpha):
        if alpha < 0.5:
            self._show(self.a, self.a_pts, math.cos(PI * alpha))
            return
        if not self.swapped:
            self._show(self.a, self.a_pts, 1)
            self.a.set_opacity(0)
            for m, t in zip(self.b.get_family(), self.b_tpl.get_family()):
                if isinstance(m, VMobject):
                    m.interpolate_color(m, t, 1)
            self.swapped = True
        self._show(self.b, self.b_pts, -math.cos(PI * alpha))

    def finish(self):
        super().finish()
        c = self.mobject
        c._hidden_tpl = self.a_tpl
        c.face_up = not c.face_up


class Pile(VGroup):
    """A pile of PlayingCards; values[0] is the top card. spread > 0 fans it so every card shows: the top card sits
    lowest and in front, each deeper card peeks out above it by `spread` (spread=0 squares the pile up).
    cards[0] is the top card. take() pops it (it stays drawn); slot() is where the next card put on this pile goes,
    and put(card) records it there (raising its z_index so it lies on top).
        left = Pile([2, 7, 10]); c = left.take(); self.play(Slide(c, out.slot())); out.put(c)"""

    def __init__(self, values=(), face_up=True, spread=0.6, **card_kw):
        super().__init__()
        self.spread, self.face_up = spread, face_up
        self.cards = [PlayingCard(v, face_up, **card_kw) for v in values]
        for k, c in enumerate(self.cards):
            c.shift(UP * spread * k)
        if self.cards:
            self.add(*reversed(self.cards))
        self.base = self.cards[0].get_center() if self.cards else ORIGIN.copy()

    def top(self):
        return self.cards[0] if self.cards else None

    def take(self):
        return self.cards.pop(0)

    def slot(self, lift=0.035):
        """Where the next card goes: on top of a squared-up pile (each a hair higher than the last)."""
        return self.base + UP * lift * len(self.cards)

    def put(self, card):
        self.cards.insert(0, card)
        card.set_z_index(10 + len(self.cards))
        return card


class Fan(VGroup):
    """Cards side by side, each overlapping the last a little and tilted like a hand held open; cards[k] is k-th from
    the left. Values readable down to step = 0.56 (one digit) or 0.64 (two digits) at the default card size.
        fan = Fan([2, 4, 5, 7]).move_to(LEFT * 3); fan.tone_now(AMBER)"""

    def __init__(self, values, step=0.58, tilt=3.0, face_up=True, **card_kw):
        super().__init__()
        n = len(values)
        self.cards = []
        for k, v in enumerate(values):
            c = PlayingCard(v, face_up, **card_kw)
            off = k - (n - 1) / 2
            c.rotate(-off * tilt * DEGREES).shift(RIGHT * off * step + DOWN * 0.012 * off * off)
            self.cards.append(c)
        self.add(*self.cards)

    def tone_now(self, color, mix=0.3):
        for c in self.cards:
            c.tone_now(color, mix)
        return self

    def tone(self, color, mix=0.3, run_time=0.4):
        return AnimationGroup(*[c.tone(color, mix) for c in self.cards], run_time=run_time)


# ---- the array strip (recurring element 4)
def _cell_style(c, kind):
    if kind == "sorted":
        return c.set_stroke(AMBER, 2.6, 1).set_fill(SORTED_FILL, 1)
    if kind == "dim":
        return c.set_stroke(HAIR, 2, 1).set_fill(CELL_FILL, 1)
    return c.set_stroke(SLATE, 2, 1).set_fill(CELL_FILL, 1)


def _tok_style(t, kind):
    """A value token's look: plain (blue digits), sorted (amber), key (ink tile, ground digits), dim, paper."""
    if t.value == "inf":
        return t
    t.tile.set_fill(INK, 1 if kind == "key" else 0)
    t.txt.set_color({"plain": BLUE, "sorted": AMBER, "key": BG, "dim": DIM, "paper": PAPER}[kind])
    return t


def sentinel_card(w=0.62, h=0.72, size=40):
    """The sentinel: a small slate card marked infinity (S2.1-S2.3). Also the 'inf' token of an ArrayStrip."""
    box = RoundedRectangle(corner_radius=0.07, width=w, height=h).set_stroke(SLATE, 2).set_fill(BACK_FILL, 1)
    return VGroup(box, MathTex(r"\infty", font_size=size).set_color(INK).move_to(box))


class Marker(VGroup):
    """A variable marker under a cell: a small upward caret and its italic name (j, p, q, r, k, i), lilac by default."""

    def __init__(self, name, color=LILAC, size=30):
        super().__init__()
        tri = Triangle().set_stroke(width=0).set_fill(color, 1)
        tri.stretch_to_fit_width(0.2).stretch_to_fit_height(0.13)
        lab = X(name, color=color, size=size).next_to(tri, DOWN, buff=0.05)
        self.add(tri, lab)
        self.name = name


def bracket(p0, p1, color=TEAL, depth=0.14, side=DOWN, stroke=3):
    """A straight bracket of three Lines from p0 to p1 (never a Brace): the bar sits `depth` out on `side`, and two
    end ticks reach back to p0 and p1. Label it with .next_to(b, side)."""
    a, b = np.array(p0, dtype=float), np.array(p1, dtype=float)
    off = depth * np.array(side, dtype=float)
    return VGroup(Line(a, a + off), Line(a + off, b + off), Line(b + off, b)).set_stroke(color, stroke)


class ArrayStrip(VGroup):
    """Recurring element 4: the array as the source draws it: square cells, indices above in dim mono, values in blue
    mono. Each value is a token (an invisible tile + its digits, or a sentinel card for "inf"; None = empty) that
    moves from cell to cell: the key's tile turns ink-filled, the sorted part tints amber. Positions are numbered from
    `start` (1 by default; 9 for A[9..16]). Cells, indices, tokens and the name are submobjects, so the strip moves
    and scales as one; markers and brackets are separate mobjects the strip keeps track of.
    Methods that move tokens return an animation and update the bookkeeping at once: build them right before play.
        a = ArrayStrip([6, 5, 4, 3, 2, 1], cell=0.9, name="A").move_to(DOWN)
        self.play(a.key(2)); self.play(a.lift(2)); self.play(a.shift_right(1, 1)); self.play(a.drop(1))
        anim, moves = a.insertion_pass(3); self.play(anim)"""

    def __init__(self, values, start=1, cell=0.72, name=None, size=None, index=True, index_size=20, kind="plain"):
        super().__init__()
        self.start, self.cell0 = start, cell
        self.size = size or round(40 * cell)
        self.cells = VGroup(*[_cell_style(Square(cell), kind) for _ in values]).arrange(RIGHT, buff=0)
        self.idx = VGroup()
        if index:
            for k, c in enumerate(self.cells):
                self.idx.add(N(start + k, size=index_size, color=DIM).next_to(c, UP, buff=0.1))
        self.add(self.cells, self.idx)
        self.slots = [None] * len(values)
        for k, v in enumerate(values):
            if v is not None:
                self.slots[k] = self._place(self.token(v, "sorted" if kind == "sorted" else "plain"), k)
        self.label = None
        if name:
            self.label = X(name, color=INK, size=40 * cell / 0.72 * 0.9).next_to(self.cells, LEFT, buff=0.25)
            self.add(self.label)
        self.markers = {}
        self.held = None

    def at(self, point):
        """Moves the strip so the centre of its cells is at point (labels and indices come along)."""
        return self.shift(np.array(point, dtype=float) - self.cells.get_center())

    # geometry (live: right after any move or scale)
    def cw(self):
        return self.cells[0].width

    def _k(self, i):
        return i - self.start

    def pos(self, i):
        """Centre of cell i (extrapolated past either end: pos(7) on a 6-cell strip is where cell 7 would be)."""
        k = self._k(i)
        if 0 <= k < len(self.cells):
            return self.cells[k].get_center()
        end = 0 if k < 0 else len(self.cells) - 1
        return self.cells[end].get_center() + RIGHT * self.cw() * (k - end)

    def cell(self, i):
        return self.cells[self._k(i)]

    def tok(self, i):
        return self.slots[self._k(i)]

    def index(self, i):
        return self.idx[self._k(i)]

    def values(self):
        return [t.value if t is not None else None for t in self.slots]

    def above(self, i):
        """Where a lifted token rides: above cell i, clear of the index row."""
        top = (self.idx.get_top() if len(self.idx) else self.cells.get_top())[1]
        return np.array([self.pos(i)[0], top + 0.06 + 0.44 * self.cw(), 0])

    def seam_x(self, k):
        """x of the seam after cell k (k = start - 1: the left edge)."""
        return self.pos(k)[0] + self.cw() / 2

    def span(self, a, b):
        """The cells a..b as a VGroup (for brackets, SurroundingRectangles, pulses)."""
        return VGroup(*[self.cell(i) for i in range(a, b + 1)])

    # tokens
    def token(self, v, kind="plain"):
        cw = self.cw() if len(self.cells) else self.cell0
        if v == "inf":
            t = sentinel_card(0.78 * cw, 0.86 * cw, size=self.size * 1.3)
            t.tile, t.txt = t[0], t[1]
        else:
            tile = RoundedRectangle(corner_radius=0.06 * cw, width=0.86 * cw, height=0.86 * cw)
            tile.set_stroke(width=0).set_fill(INK, 0)
            txt = N(v, size=self.size, color=BLUE)
            if txt.width > 0.8 * cw:
                txt.scale_to_fit_width(0.8 * cw)
            t = VGroup(tile, txt)
            t.tile, t.txt = tile, txt
        t.value = v
        return _tok_style(t, kind)

    def _place(self, t, k):
        t.move_to(self.cells[k])
        self.add(t)
        return t

    def put(self, i, v, kind="plain"):
        """A new token in cell i (instantly part of the strip); show it with Appear(tok)."""
        t = self._place(self.token(v, kind), self._k(i))
        self.slots[self._k(i)] = t
        return t

    def restyle(self, a, b=None, kind="sorted", cells=True, toks=True, run_time=0.4):
        """Cells and/or tokens a..b to a look: "sorted" (amber), "plain", "dim", "key" (tokens only)."""
        b = a if b is None else b
        anims = []
        for i in range(a, b + 1):
            if cells and kind != "key":
                anims.append(Restyle(self.cell(i), lambda c, k=kind: _cell_style(c, k)))
            t = self.tok(i)
            if toks and t is not None:
                anims.append(Restyle(t, lambda m, k=kind: _tok_style(m, k)))
        return AnimationGroup(*anims, run_time=run_time)

    def key(self, i, run_time=0.35):
        """Token i becomes the key: ink-filled tile, ground-coloured digits."""
        return Restyle(self.tok(i), lambda m: _tok_style(m, "key"), run_time=run_time)

    def lift(self, i, run_time=0.4):
        """Token i rises straight up above the strip; it is held until drop()."""
        t = self.tok(i)
        self.slots[self._k(i)], self.held = None, t
        return Slide(t, self.above(i), run_time=run_time)

    def shift_right(self, a, b, run_time=0.5):
        """Tokens a..b slide straight right one cell each (cell b + 1 must be empty)."""
        anims = []
        for i in range(b, a - 1, -1):
            t = self.tok(i)
            self.slots[self._k(i) + 1], self.slots[self._k(i)] = t, None
            anims.append(Slide(t, self.pos(i + 1)))
        return AnimationGroup(*anims, run_time=run_time)

    def drop(self, i, kind="plain", run_time=0.45):
        """The held token travels across above the strip and drops into cell i, taking look `kind`."""
        t, self.held = self.held, None
        self.slots[self._k(i)] = t
        return AnimationGroup(Slide(t, self.above(i), self.pos(i), run_time=run_time),
                              Restyle(t, lambda m: _tok_style(m, kind), run_time=run_time))

    def insertion_pass(self, j, kind="sorted", run_time=0.6):
        """One whole pass of insertion sort for the key in cell j: it turns key and lifts, every bigger key to its left
        slides one place right, it drops into the gap. kind="sorted" tints cells start..j amber as it lands.
        Returns (animation, number of moves)."""
        k = self._k(j)
        vals = self.values()
        g = k
        while g > 0 and vals[g - 1] > vals[k]:
            g -= 1
        key_t = self.slots[k]
        movers = self.slots[g:k]
        tgt = [self.pos(self.start + m + 1) for m in range(g, k)]
        self.slots[g:k + 1] = [key_t] + movers
        up, over, home = self.above(j), self.above(self.start + g), self.pos(self.start + g)
        anims = [Succession(Slide(key_t, up, run_time=0.25 * run_time),
                            Slide(key_t, over, run_time=0.42 * run_time),
                            Slide(key_t, home, run_time=0.33 * run_time)),
                 Succession(Restyle(key_t, lambda m: _tok_style(m, "key"), run_time=0.2 * run_time),
                            Wait(0.55 * run_time),
                            Restyle(key_t, lambda m: _tok_style(m, kind), run_time=0.25 * run_time))]
        for t, p in zip(movers, tgt):
            anims.append(Slide(t, p, run_time=run_time, rate_func=squish_rate_func(smooth, 0.22, 0.66)))
        if kind == "sorted":
            for i in range(self.start, j + 1):
                anims.append(Restyle(self.cell(i), lambda c: _cell_style(c, "sorted"), run_time=run_time,
                                     rate_func=squish_rate_func(smooth, 0.7, 1.0)))
                if self.slots[self._k(i)] is not key_t:
                    anims.append(Restyle(self.slots[self._k(i)], lambda m: _tok_style(m, "sorted"),
                                         run_time=run_time, rate_func=squish_rate_func(smooth, 0.7, 1.0)))
        return AnimationGroup(*anims, run_time=run_time), k - g

    def reset(self, values, kind="plain", run_time=0.5):
        """Re-sets the strip to new values in place (a quick cross-fade): a rewind or a re-deal. kind is one look for
        every cell ("plain", "sorted", "dim") or a list of looks, one per cell."""
        kinds = list(kind) if isinstance(kind, (list, tuple)) else [kind] * len(self.cells)
        old = [t for t in self.slots if t is not None]
        anims = [Vanish(t, parent=self) for t in old]
        self.slots = [None] * len(self.cells)
        for k, v in enumerate(values):
            if v is not None:
                self.slots[k] = self._place(self.token(v, "sorted" if kinds[k] == "sorted" else "plain"), k)
                anims.append(Appear(self.slots[k]))
            anims.append(Restyle(self.cells[k], lambda c, kk=kinds[k]: _cell_style(c, kk)))
        return AnimationGroup(*anims, run_time=run_time)

    def pulse(self, a=None, b=None, width=6, run_time=0.5):
        """The cells a..b (default: all) pulse once: their edges thicken and come back."""
        cells = self.cells if a is None else self.span(a, a if b is None else b)
        return Restyle(cells, lambda g: g.set_stroke(width=width), run_time=run_time, rate_func=there_and_back)

    # markers and brackets (separate mobjects: FadeIn / FadeOut them freely)
    def marker(self, name, i, color=LILAC):
        """A Marker under cell i, recorded as self.markers[name]; add it with FadeIn or GrowFromEdge."""
        m = Marker(name, color=color).move_to(self.pos(i))
        m.shift(UP * (self.cells.get_bottom()[1] - 0.08 - m.get_top()[1]))
        self.markers[name] = m
        return m

    def move_marker(self, name, i, run_time=0.4):
        m = self.markers[name]
        return Slide(m, [self.pos(i)[0], m.get_center()[1], 0], run_time=run_time)

    def bracket(self, a, b, color=TEAL, side=DOWN, gap=0.1, depth=0.16, inset=0.08):
        """A straight three-Line bracket spanning cells a..b, below (side=DOWN) or above (UP, over the indices)."""
        cw = self.cw()
        if np.array_equal(side, DOWN):
            y = self.cells.get_bottom()[1] - gap
        else:
            y = (self.idx.get_top() if len(self.idx) else self.cells.get_top())[1] + gap
        p0 = [self.pos(a)[0] - cw / 2 + inset, y, 0]
        p1 = [self.pos(b)[0] + cw / 2 - inset, y, 0]
        return bracket(p0, p1, color=color, side=side, depth=depth)

    def ghost(self, i, color=SLATE):
        """A dashed outline where cell i would be (past the end: j = n + 1)."""
        return DashedVMobject(Square(self.cw()).move_to(self.pos(i)).set_stroke(color, 2), num_dashes=16)


# ---- the listings (recurring element 5)
MERGE = ("Merge", "A, p, q, r", [
    (0, r"n_1 = q - p + 1"),
    (0, r"n_2 = r - q"),
    (0, r"\textbf{let}\ L[1\,..\,n_1+1]\ \text{and}\ R[1\,..\,n_2+1]\ \text{be new arrays}"),
    (0, r"\textbf{for}\ i = 1\ \textbf{to}\ n_1"),
    (1, r"L[i] = A[p+i-1]"),
    (0, r"\textbf{for}\ j = 1\ \textbf{to}\ n_2"),
    (1, r"R[j] = A[q+j]"),
    (0, r"L[n_1+1] = \infty"),
    (0, r"R[n_2+1] = \infty"),
    (0, r"i = 1"),
    (0, r"j = 1"),
    (0, r"\textbf{for}\ k = p\ \textbf{to}\ r"),
    (1, r"\textbf{if}\ L[i] \le R[j]"),
    (2, r"A[k] = L[i]"),
    (2, r"i = i + 1"),
    (1, r"\textbf{else}\ A[k] = R[j]"),
    (2, r"j = j + 1"),
])
MERGE_SORT = ("Merge-Sort", "A, p, r", [
    (0, r"\textbf{if}\ p < r"),
    (1, r"q = \lfloor (p+r)/2 \rfloor"),
    (1, r"\textsc{Merge-Sort}(A, p, q)"),
    (1, r"\textsc{Merge-Sort}(A, q+1, r)"),
    (1, r"\textsc{Merge}(A, p, q, r)"),
])


class Listing(VGroup):
    """Recurring element 5: a procedure as the source prints it, on a slate card: small-caps name, bold keywords,
    italic variables, dim mono line numbers. Static: point at lines with a lilac margin bar, never a moving highlight.
    spec: MERGE or MERGE_SORT. line(k) is row k (1-based, the MathTex), num(k) its number; bar(a, b) makes a margin
    bar beside rows a..b, and bar_to(bar, a, b) moves it.
        lst = Listing(MERGE, size=22).to_edge(LEFT); bar = lst.bar(1, 7); self.play(FadeIn(lst), FadeIn(bar))
        self.play(lst.bar_to(bar, 8, 9))"""

    def __init__(self, spec, size=24, pitch=None, indent=0.42, num_size=None, color=INK):
        super().__init__()
        name, args, lines = spec
        pitch = pitch or size * 0.0148
        self.rows, self.nums = VGroup(), VGroup()
        title = X(r"\textsc{" + name + "}(" + args + ")", color=color, size=size * 1.08)
        for k, (ind, tex) in enumerate(lines):
            m = MathTex("[", tex, font_size=size).set_color(color)
            m[0].set_opacity(0)                       # an invisible bracket: every row gets the same height
            m.move_to([0, -k * pitch, 0]).align_to([ind * indent, 0, 0], LEFT)
            m.shift(LEFT * (m[1].get_left()[0] - m.get_left()[0]))     # the text, not the strut, starts the row
            self.rows.add(m)
            n = N(k + 1, size=num_size or round(size * 0.82), color=DIM)
            n.move_to([-0.25, m.get_center()[1], 0]).align_to([-0.25, 0, 0], RIGHT)
            self.nums.add(n)
        title.next_to(self.rows, UP, buff=0.3 * pitch / 0.38).align_to(self.nums, LEFT)
        body = VGroup(title, self.nums, self.rows)
        self.box = RoundedRectangle(corner_radius=0.14, width=body.width + 0.9, height=body.height + 0.55)
        self.box.set_stroke(SLATE, 1.6).set_fill(GRID, 1).move_to(body).shift(LEFT * 0.12)
        self.title = title
        self.add(self.box, title, self.nums, self.rows)

    def line(self, k):
        return self.rows[k - 1]

    def num(self, k):
        return self.nums[k - 1]

    def lines(self, a, b):
        return VGroup(*self.rows[a - 1:b])

    def _bar_shape(self, a, b, color):
        top = self.rows[a - 1].get_top()[1] + 0.02
        bot = self.rows[b - 1].get_bottom()[1] - 0.02
        x = self.box.get_left()[0] + 0.17
        r = RoundedRectangle(corner_radius=0.035, width=0.075, height=max(top - bot, 0.1))
        return r.set_stroke(width=0).set_fill(color, 1).move_to([x, (top + bot) / 2, 0])

    def bar(self, a, b=None, color=LILAC):
        """A lilac margin bar beside rows a..b (a separate mobject: FadeIn it)."""
        return self._bar_shape(a, a if b is None else b, color)

    def bar_to(self, bar, a, b=None, run_time=0.4):
        return Transform(bar, self._bar_shape(a, a if b is None else b, bar.get_fill_color()), run_time=run_time)


# ---- the tally pad (recurring element 6)
class Tally(VGroup):
    """Recurring element 6: the tally pad, bottom-right above the progress bar: a slate pad with labelled rows, filled
    with teal tally marks in bundles of five (four strokes and a slash). Marks are drawn, never rolled like digits.
    mark(row, k) draws k more (an animation; build it right before play); clear(row) wipes a row.
        pad = Tally(["moves"]); self.play(FadeIn(pad)); self.play(pad.mark("moves", 3), run_time=0.6)"""

    BW = 0.56          # one bundle's width (four strokes 0.1 apart + the gap to the next)

    def __init__(self, rows=("moves",), bundles=4, label_size=20, mark_h=0.32):
        super().__init__()
        self.row_names = list(rows)
        self.labels = VGroup(*[T(r, size=label_size, color=DIM, slant=ITALIC) for r in rows])
        self.labels.arrange(DOWN, buff=0.26, aligned_edge=RIGHT)
        self.mark_h = mark_h
        lw = self.labels.width
        w = lw + 0.25 + bundles * self.BW + 0.3
        h = len(rows) * (mark_h + 0.2) + 0.22
        self.pad = RoundedRectangle(corner_radius=0.1, width=w, height=h).set_stroke(SLATE, 1.6).set_fill(GRID, 1)
        for k, lab in enumerate(self.labels):
            lab.move_to(self.pad.get_top() + DOWN * (0.11 + (k + 0.5) * (mark_h + 0.2)))
            lab.align_to(self.pad.get_left() + RIGHT * (0.2 + lw), RIGHT)
        self.marks = {r: VGroup() for r in rows}
        self.counts = {r: 0 for r in rows}
        self.add(self.pad, self.labels, *self.marks.values())
        self._w0 = w
        self.move_to([SAFE_X - w / 2, SAFE_BOT + h / 2 + 0.06, 0])

    def _stroke(self, row, n):
        s = self.pad.width / self._w0
        lab = self.labels[self.row_names.index(row)]
        x0 = lab.get_right()[0] + 0.3 * s
        y0 = lab.get_center()[1]
        h = self.mark_h * s
        b, q = divmod(n, 5)
        x = x0 + b * self.BW * s
        if q < 4:
            ln = Line([x + q * 0.1 * s, y0 - h / 2, 0], [x + q * 0.1 * s, y0 + h / 2, 0])
        else:
            ln = Line([x - 0.07 * s, y0 - h / 2 + 0.05 * s, 0], [x + 0.37 * s, y0 + h / 2 - 0.05 * s, 0])
        return ln.set_stroke(TEAL, 4 * max(s, 0.6))

    def mark(self, row, k=1, run_time=None, lag=1.0):
        """Draws k more marks in `row` (an animation, one stroke after another)."""
        new = [self._stroke(row, self.counts[row] + m) for m in range(k)]
        self.counts[row] += k
        self.marks[row].add(*new)
        anims = [Create(m, introducer=False) for m in new]
        kw = {} if run_time is None else {"run_time": run_time}
        return LaggedStart(*anims, lag_ratio=lag, **kw)

    def clear(self, row, run_time=0.3):
        marks = list(self.marks[row])
        self.counts[row] = 0
        return AnimationGroup(*[Vanish(m, parent=self.marks[row]) for m in marks], run_time=run_time)


# ---- the fence post (S0.1, recalled in S7.1)
def post_tag(text, color=SLATE, size=20):
    """A tag for the fence post: slate (INK text) or lilac (lilac text)."""
    t = T(text, size=size, color=INK if color == SLATE else color)
    box = RoundedRectangle(corner_radius=0.06, width=t.width + 0.36, height=t.height + 0.24)
    box.set_stroke(color, 1.8).set_fill(blend(BG, color, 0.16), 1)
    t.move_to(box)
    g = VGroup(box, t)
    g.tag_color = color
    return g


class FencePost(VGroup):
    """S0.1's device (recalled in S7.1): a short lilac post standing in the seam after cell k of an ArrayStrip, the
    sorted part to its left. It rises just past the cells' top and reaches down below them; tags hang from it to the
    left, below the sorted cells: hang(text, slot) with slot 0 just under the cells and slot 1 below that. step(k)
    slides the post and its tags to another seam; retag(tag, text) rewrites a tag in place.
        post = FencePost(strip, 2); self.play(GrowFromEdge(post, DOWN))
        tag = post.hang("sorted so far", slot=1); self.play(FadeIn(tag, shift=0.1 * DOWN)); self.play(post.step(3))"""

    def __init__(self, strip, k, color=LILAC):
        super().__init__()
        self.strip, self.k, self.color = strip, k, color
        cw = strip.cw()
        top = strip.cells.get_top()[1] + 0.16 * cw / 0.9
        bot = strip.cells.get_bottom()[1] - 1.08 * cw / 0.9
        x = strip.seam_x(k)
        self.line = Line([x, bot, 0], [x, top, 0]).set_stroke(color, 7 * min(1, cw / 0.9 + 0.2))
        self.cap = RoundedRectangle(corner_radius=0.03, width=0.22 * cw / 0.9, height=0.11 * cw / 0.9)
        self.cap.set_stroke(width=0).set_fill(color, 1).move_to([x, top, 0])
        self.add(self.line, self.cap)
        self.tags = []

    def slot_y(self, slot):
        s = self.strip.cw() / 0.9
        return self.strip.cells.get_bottom()[1] - (0.3 + 0.46 * slot) * s

    def hang(self, text, slot=1, color=SLATE, size=20):
        """A tag hanging left of the post at `slot` (a separate mobject: FadeIn it); step() carries it along."""
        tag = post_tag(text, color, size=round(size * min(1, self.strip.cw() / 0.9 + 0.15)))
        x = self.line.get_center()[0]
        tag.move_to([0, self.slot_y(slot), 0]).align_to([x - 0.05, 0, 0], RIGHT)
        tag.slot = slot
        self.tags.append(tag)
        return tag

    def retag(self, tag, text, run_time=0.4):
        """Rewrites a hung tag (same slot and colour); returns the animation, and the new tag replaces the old."""
        new = post_tag(text, tag.tag_color, size=20)
        new.match_height(tag).move_to(tag).align_to(tag, RIGHT)
        new.slot = tag.slot
        self.tags[self.tags.index(tag)] = new
        return FadeTransform(tag, new, run_time=run_time)

    def step(self, k, run_time=0.4, rate_func=smooth):
        """Slides the post (and its tags) to the seam after cell k."""
        dx = self.strip.seam_x(k) - self.line.get_center()[0]
        self.k = k
        anims = [Slide(m, m.get_center() + RIGHT * dx, run_time=run_time, rate_func=rate_func)
                 for m in [self, *self.tags]]
        return AnimationGroup(*anims)


# ---- the felt square (S0.2, recalled in S7.1)
class FeltSquare(VGroup):
    """S0.2's device (recalled in S7.1): a square patch of felt n cells on a side, n small card backs along its top
    edge, the edge labelled (edge_label at the left side) and the patch (area_label at its centre). grid=True draws
    the n x n cells faintly (S7.1's 8 x 8 patch). double() grows it to twice its side about its bottom-left corner,
    the row of card backs doubling too; quarters() then copies the old outline into each of the four quarters.
        sq = FeltSquare(6, 0.3); self.play(FadeIn(sq)); self.play(sq.double("2n"), run_time=0.6)
        anim, copies = sq.quarters(); self.play(anim)"""

    def __init__(self, n=6, cell=0.3, edge_label="n", area_label="n^2", grid=False, label_size=34):
        super().__init__()
        self.n, self.c, self.label_size = n, cell, label_size
        side = n * cell
        self.patch = Square(side).set_stroke(blend(HAIR, SLATE, 0.25), 2.6).set_fill(GRID, 1)
        self.grid = VGroup()
        if grid:
            for k in range(1, n):
                self.grid.add(Line(self.patch.get_corner(DL) + RIGHT * k * cell, self.patch.get_corner(UL) + RIGHT * k * cell),
                              Line(self.patch.get_corner(DL) + UP * k * cell, self.patch.get_corner(DR) + UP * k * cell))
            self.grid.set_stroke(HAIR, 1.2, 0.9)
        self.backs = VGroup(*[self._back(k) for k in range(n)])
        self.edge = X(edge_label, color=INK, size=label_size).next_to(self.patch, LEFT, buff=0.16)
        self.area = X(area_label, color=INK, size=label_size)
        self.area.move_to(self.patch)
        self.add(self.patch, self.grid, self.backs, self.edge, self.area)
        self.outline0 = None

    def _back(self, k):
        c = self.c
        b = card_back(0.8 * c, 1.08 * c)
        tl = self.patch.get_corner(UL)
        return b.move_to(tl + RIGHT * (k + 0.5) * c + UP * (0.54 * c + 0.05))

    def double(self, edge_label="2n", run_time=0.6):
        """Twice the side: the patch grows from its bottom-left corner, the card backs double, the edge label
        rewrites. The area label stays with the old square (the bottom-left quarter)."""
        self.outline0 = self.patch.copy().set_fill(opacity=0).set_stroke(INK, 2.4)
        dl = self.patch.get_corner(DL)
        new_patch = self.patch.copy().scale(2, about_point=dl)
        n, c = self.n, self.c
        tl = new_patch.get_corner(UL)
        spots = [tl + RIGHT * (k + 0.5) * c + UP * (0.54 * c + 0.05) for k in range(2 * n)]
        anims = [Transform(self.patch, new_patch)]
        anims += [Slide(b, spots[k]) for k, b in enumerate(self.backs)]
        fresh = VGroup()
        for k in range(n, 2 * n):
            b = card_back(0.8 * c, 1.08 * c).move_to(spots[k])
            fresh.add(b)
        self.backs.add(*fresh)
        anims += [Appear(b, shift=0.15 * DOWN) for b in fresh]
        new_edge = X(edge_label, color=INK, size=self.label_size).next_to(new_patch, LEFT, buff=0.16)
        anims.append(Transform(self.edge, new_edge))
        self.n *= 2
        return AnimationGroup(*anims, run_time=run_time)

    def quarters(self, run_time=0.8):
        """After double(): the old square's outline copied into each of the four quarters, each with the old area
        label. Returns (animation, VGroup of the four copies with their labels)."""
        assert self.outline0 is not None, "call double() first"
        side = self.outline0.width
        copies, anims = VGroup(), []
        for d in (ORIGIN, RIGHT, UP, UR):
            o = self.outline0.copy().shift(d * side)
            lab = self.area.copy().move_to(o)
            copies.add(VGroup(o, lab))
            anims.append(AnimationGroup(TransformFromCopy(self.outline0, o), TransformFromCopy(self.area, lab)))
        return LaggedStart(*anims, lag_ratio=0.35, run_time=run_time), copies


# ---- the band rectangle (S4.3, recalled in S7.1)
class BandStrip(VGroup):
    """The band rectangle (S4.3, recalled in S7.1): `levels` teal bands, each n units wide, stacked (top band first)
    into one rectangle n wide and `levels` tall. ticks=True marks the n units along each band.
    bands[k] is level k + 1 from the top. Labels are the scene's to add.
        r = BandStrip(8, 4, unit=0.3, band_h=0.3).move_to(RIGHT * 2)"""

    def __init__(self, n=8, levels=4, unit=0.3, band_h=0.3, gap=0.0, ticks=True, color=TEAL):
        super().__init__()
        self.bands = VGroup()
        for _ in range(levels):
            b = Rectangle(width=n * unit, height=band_h).set_stroke(color, 2).set_fill(color, 0.22)
            if ticks:
                tk = VGroup(*[Line(b.get_corner(DL) + RIGHT * k * unit, b.get_corner(UL) + RIGHT * k * unit)
                              for k in range(1, n)]).set_stroke(color, 1, 0.45)
                b = VGroup(b, tk)
            self.bands.add(b)
        self.bands.arrange(DOWN, buff=gap)
        self.add(self.bands)


# ---- trees: plain lines and dots everywhere except S4.2's Graph
class PlainTree(VGroup):
    """A plain recursion-tree outline of Lines and Dots (slate): `levels` levels, 2**(levels-1) leaves, nodes in heap
    order. nodes[l][i] is node i of level l (0 = root); edges[l][i] joins node i of level l (l >= 1) to its parent.
    level(l) is that level's nodes and the edges into it, for level-by-level reveals; level_y(l) its height.
        t = PlainTree(4, width=4.0, height=2.4).move_to(RIGHT * 3); self.play(Create(t.level(0)), ...)"""

    def __init__(self, levels=4, width=4.0, height=2.4, dot_r=0.06, color=SLATE, stroke=2.4):
        super().__init__()
        self.nodes, self.edges = [], []
        for l in range(levels):
            n = 2 ** l
            y = height / 2 - (height * l / (levels - 1) if levels > 1 else 0)
            row = VGroup(*[Dot([-width / 2 + width * (i + 0.5) / n, y, 0], radius=dot_r, color=color) for i in range(n)])
            self.nodes.append(row)
            if l:
                self.edges.append(VGroup(*[Line(self.nodes[l - 1][i // 2].get_center(), row[i].get_center())
                                           .set_stroke(color, stroke) for i in range(n)]))
            else:
                self.edges.append(VGroup())
        for l in range(levels):
            self.add(self.edges[l])
        for l in range(levels):
            self.add(self.nodes[l])

    def level(self, l):
        return VGroup(self.edges[l], self.nodes[l])

    def level_y(self, l):
        return self.nodes[l][0].get_center()[1]


def pill(tex, color=SLATE, size=30, text_color=INK):
    """S4.2's vertex: a MathTex label on a small slate pill."""
    lab = X(tex, color=text_color, size=size)
    box = RoundedRectangle(corner_radius=0.16, width=max(lab.width + 0.34, 0.62), height=lab.height + 0.24)
    box.set_stroke(color, 1.8).set_fill(GRID, 1)
    return VGroup(box, lab.move_to(box))


# ---- the pause card
def question_card(*lines, size=24, width=None):
    """The pause beats' question card, bottom-left above the progress bar: a slate card with one to three lines.
        q = question_card("Just before the last merge,", "what are the two sorted halves?"); self.play(FadeIn(q))"""
    txt = VGroup(*[T(s, size=size, color=INK) for s in lines]).arrange(DOWN, buff=0.12, aligned_edge=LEFT)
    w = width or txt.width + 0.6
    box = RoundedRectangle(corner_radius=0.14, width=w, height=txt.height + 0.46).set_stroke(SLATE, 1.6)
    box.set_fill(GRID, 1)
    txt.move_to(box).align_to(box.get_left() + RIGHT * 0.3, LEFT)
    g = VGroup(box, txt)
    return g.move_to([-SAFE_X + w / 2, SAFE_BOT + g.height / 2 + 0.06, 0])


# ---- the procedures, run for real (assert against the outline's numbers in each scene)
def insertion_passes(a):
    """Insertion sort on a copy of a: [(j, state at the start of pass j, moves in pass j)] for j = 2..n (1-based),
    then the final state. Moves = keys shifted right."""
    a = list(a)
    out = []
    for j in range(1, len(a)):
        state = list(a)
        key, i = a[j], j - 1
        while i >= 0 and a[i] > key:
            a[i + 1] = a[i]
            i -= 1
        a[i + 1] = key
        out.append((j + 1, state, j - 1 - i))
    return out, a


def merge_trace(L, R):
    """MERGE with sentinels on runs L and R: [(source 'L' or 'R', value)] for the r - p + 1 steps (ties go to L)."""
    L, R = list(L) + [math.inf], list(R) + [math.inf]
    i = j = 0
    out = []
    for _ in range(len(L) + len(R) - 2):
        if L[i] <= R[j]:
            out.append(("L", L[i]))
            i += 1
        else:
            out.append(("R", R[j]))
            j += 1
    return out


def merge_sort_runs(a):
    """Merge sort seen bottom up (length a power of two): the runs at each level, from single keys to one run."""
    levels = [[[x] for x in a]]
    while len(levels[-1]) > 1:
        prev = levels[-1]
        levels.append([[v for _, v in merge_trace(prev[k], prev[k + 1])] for k in range(0, len(prev), 2)])
    return levels


def binary_probes(lo, hi, v):
    """Binary search for v among the keys lo..hi (key = position): the keys probed, mid = floor((lo + hi) / 2)."""
    out = []
    while lo <= hi:
        mid = (lo + hi) // 2
        out.append(mid)
        if mid == v:
            break
        lo, hi = (mid + 1, hi) if mid < v else (lo, mid - 1)
    return out


# ---------------------------------------------------------------- the scene base
def _norm(w):
    return re.sub(r"[^\w']", "", w.lower().replace("’", "'"))


LATE_OK = 0.3   # at() may start up to this late (with a warning); later is an error


class SafeGroups:
    """Mixin with two fixes to Manim's Cairo rendering. Base and BaseZoom have it through Kit.
    1. A composite animation (AnimationGroup, LaggedStart, Succession) adds to the scene only the parts that are not
       on screen yet, never its own synthetic Group. Manim would add that Group, which pulls kit parts (a strip's
       tokens and cells) out of their group in the scene and redraws them in animation order: a token buried under
       its cell, a strip split apart.
    2. When nothing moves (every wait), Manim draws every mobject again over the static image that already holds
       them, so anything semi-transparent (a dimmed strip, a faint copy) looks brighter in waits than in plays and
       flickers at each play. Here a frame with nothing moving is the static image alone."""

    def setup(self):
        super().setup()
        r = self.renderer
        orig = r.update_frame

        def update_frame(scene, mobjects=None, include_submobjects=True, ignore_skipping=True, **kw):
            if mobjects is not None and len(list(mobjects)) == 0 and r.static_image is not None:
                if r.skip_animations and not ignore_skipping:
                    return
                r.camera.set_frame_to_background(r.static_image)
                return
            return orig(scene, mobjects, include_submobjects=include_submobjects, ignore_skipping=ignore_skipping,
                        **kw)
        r.update_frame = update_frame

    def add_mobjects_from_animations(self, animations):
        curr = self.get_mobject_family_members()

        def visit(anims):
            for a in anims:
                if a.is_introducer() or isinstance(a, Wait):
                    continue
                if isinstance(a, AnimationGroup):
                    visit(a.animations)
                    continue
                m = a.mobject
                if m is not None and m not in curr:
                    self.add(m)
                    curr.extend(m.get_family())
        visit(animations)


class Kit(SafeGroups):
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
