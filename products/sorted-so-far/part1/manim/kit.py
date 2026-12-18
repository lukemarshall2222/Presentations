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
from manim.animation.animation import prepare_animation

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
# OUTLINE §0's six recurring elements: 1 the chrome and 2 the countdown ring (above), 3 the cards, 4 the array strip,
# 5 the listing and 6 the tally pad (below). Also here: the felt, the register panel, the key pocket, straight
# brackets, the INSERTION-SORT trace every scene replays, and the callbacks S7.1 recalls (the three spots and their
# question cards, the dot triangle, the share bar), so that each looks the same wherever it appears.
# KIT_NOTES.md (next to this file) lists the signatures, the layout conventions and a usage line for each.

FIG22 = [5, 2, 4, 6, 1, 3]          # Figure 2.2's array
HAND_DEAL = [5, 2, 10, 4, 7]        # S0.1: the order the cards are dealt (illustration); the hand is the source's


def insertion_trace(values):
    """Run INSERTION-SORT exactly as the listing does (1-based) and return (result, events).
    events, in execution order, each a tuple whose first item is the listing line:
      (1, j)              line 1's test passes for this j      (1, j, 'exit') the final test, j = n + 1
      (2, j, key)         key = A[j]
      (4, i)              i = j - 1
      (5, i, passes)      the while test; passes is True when i > 0 and A[i] > key
      (6, i)              A[i+1] = A[i]: the value in cell i moves to cell i + 1
      (7, i)              i = i - 1 (the new i)
      (8, i + 1)          A[i+1] = key: the key drops into this cell
    Scenes replay these events and assert the states they show (OUTLINE: every procedure shown runs for real)."""
    A = [None] + list(values)
    n = len(values)
    ev = []
    j = 2
    while True:
        if j > n:
            ev.append((1, j, "exit"))
            break
        ev.append((1, j))
        key = A[j]
        ev.append((2, j, key))
        i = j - 1
        ev.append((4, i))
        while True:
            ok = i > 0 and A[i] > key
            ev.append((5, i, ok))
            if not ok:
                break
            A[i + 1] = A[i]
            ev.append((6, i))
            i -= 1
            ev.append((7, i))
        A[i + 1] = key
        ev.append((8, i + 1))
        j += 1
    return A[1:], ev


def passes(values):
    """The trace grouped by pass: {j: dict(key=, state=array at the start of the pass, moved=[values moved right],
    tests=t_j, lands=cell the key drops into)}."""
    A = list(values)
    out = {}
    for j in range(2, len(A) + 1):
        state = list(A)
        key = A[j - 1]
        i = j - 1
        moved, tests = [], 1
        while i > 0 and A[i - 1] > key:
            moved.append(A[i - 1])
            A[i] = A[i - 1]
            i -= 1
            tests += 1
        A[i] = key
        out[j] = dict(key=key, state=state, moved=moved, tests=tests, lands=i + 1)
    return out


def stagger(anims, lag=0.3):
    """Lag a list of animations like LaggedStart, but return them as a plain list to unpack into self.play(*...).
    Use it for animations on parts of a bigger mobject (strip cells, listing lines, tally marks): LaggedStart and
    AnimationGroup wrap their targets in a Group that the scene re-adds on top, which can draw a cell's box over its
    value. stagger() only squishes each animation's rate function into its own window of the play."""
    anims = [prepare_animation(a) for a in anims]
    n = len(anims)
    if n == 0:
        return []
    w = 1.0 / (1 + (n - 1) * lag)
    for k, a in enumerate(anims):
        s0 = k * lag * w
        a.rate_func = squish_rate_func(a.rate_func, s0, min(1.0, s0 + w))
    return anims


# ---------------------------------------------------------------- the felt (the card table)
FELT_CENTER = np.array([0.0, -0.5, 0.0])
FELT_W, FELT_H = 12.9, 5.1


def felt(w=FELT_W, h=FELT_H, center=FELT_CENTER):
    """The card table: a wide rounded rectangle in GRID with a hairline edge, across the lower two-thirds of the
    frame (y from -3.05 to 2.05 by default). S0.1, S0.2, S7.1."""
    return RoundedRectangle(corner_radius=0.45, width=w, height=h).set_stroke(HAIR, 2).set_fill(GRID, 1).move_to(center)


# ---------------------------------------------------------------- recurring element 3: the cards
CARD_W, CARD_H = 1.15, 1.6
CARD_BACK = interpolate_color(ManimColor(BG), ManimColor(SLATE), 0.34).to_hex()


def club(h=0.22, color=BG):
    """A small club pip (three lobes and a stem), drawn, since the fonts have no ♣. h is its height."""
    r = h * 0.26
    lobes = [Circle(radius=r).move_to([0, 0.55 * r, 0]), Circle(radius=r).move_to([-0.95 * r, -0.95 * r, 0]),
             Circle(radius=r).move_to([0.95 * r, -0.95 * r, 0])]
    stem = Polygon([0, -0.6 * r, 0], [-0.55 * r, -2.25 * r, 0], [0.55 * r, -2.25 * r, 0])
    g = VGroup(*lobes, stem)
    for m in g:
        m.set_stroke(width=0).set_fill(color, 1)
    return g


def _hatch(w, h, gap=0.12, inset=0.09):
    """Diagonal lines (slope 1) clipped to a w x h rectangle centred on the origin."""
    x0, x1 = -w / 2 + inset, w / 2 - inset
    y0, y1 = -h / 2 + inset, h / 2 - inset
    lines = VGroup()
    c = (x0 - y1) + gap / 2
    while c < x1 - y0:
        a, b = max(x0, y0 + c), min(x1, y1 + c)
        if b - a > 0.02:
            lines.add(Line([a, a - c, 0], [b, b - c, 0]))
        c += gap
    return lines.set_stroke(SLATE, 1.3)


class PlayingCard(VGroup):
    """Recurring element 3: a playing card as Figure 2.1 draws it. Face up: a paper face, a large dark mono number at
    the top left with a small club pip under it, a slate rounded edge. Face down: CARD_BACK with a fine slate hatch.
    Parts: base, hatch, num, pip. Attributes: value, face_up, angle (radians; kept up to date by CardMove).
    Move cards only with CardMove (straight slides, the squash-flip); light(color) tints the face (e.g. AMBER = sorted)."""

    def __init__(self, value, face_up=True, w=CARD_W, h=CARD_H, size=40, **kw):
        super().__init__(**kw)
        self.value = value
        self.angle = 0.0
        self.face_up = face_up
        self.face_color = PAPER
        self.base = RoundedRectangle(corner_radius=0.1, width=w, height=h).set_stroke(SLATE, 2)
        self.hatch = _hatch(w, h)
        self.num = Text(str(value), font=MONO, font_size=size, weight=BOLD, color=BG)
        self.num.move_to(self.base.get_corner(UL) + np.array([0.11 + self.num.width / 2, -0.14 - self.num.height / 2, 0]))
        self.pip = club(0.24).next_to(self.num, DOWN, buff=0.11)
        self.pip.set_x(self.base.get_left()[0] + 0.11 + 0.19)
        self.add(self.base, self.hatch, self.num, self.pip)
        self._show(face_up)
        self.set_z_index(0)

    def set_z_index(self, z, family=True):
        """Cards keep their own layers (base < hatch < number and pip) whatever z they are given, so a card never
        draws its face over its own number, even after Manim regroups mobjects for an AnimationGroup."""
        self.z_index = z
        self.base.z_index = z
        for m in self.hatch.get_family():
            m.z_index = z + 0.1
        for m in [*self.num.get_family(), *self.pip.get_family()]:
            m.z_index = z + 0.2
        return self

    def _show(self, up):
        self.base.set_fill(self.face_color if up else CARD_BACK, 1)
        self.num.set_fill(opacity=1 if up else 0)
        self.pip.set_fill(opacity=1 if up else 0)
        self.hatch.set_stroke(opacity=0 if up else 0.85)
        return self

    def light(self, color=AMBER, **kw):
        """Animation: tint the face (face-up cards only). It animates the whole card, so it is safe in LaggedStart."""
        c0 = ManimColor(self.face_color)
        c1 = ManimColor(color)
        self.face_color = color

        def upd(m, a):
            m.base.set_fill(interpolate_color(c0, c1, a), 1)
        return UpdateFromAlphaFunc(self, upd, **kw)


class CardMove(Animation):
    """The one way a card moves: a straight slide of its centre to `to`, turning to `angle` (radians), and with
    flip=True the squash-and-stretch turn (it squashes to an edge halfway and comes back showing its other side).
    CardMove(card, flip=True, run_time=0.3) turns a card over where it lies. Never use Rotate on a card."""

    def __init__(self, card, to=None, angle=None, flip=False, **kw):
        kw.setdefault("run_time", 0.5)
        self.to, self.target_angle, self.flip = to, angle, flip
        super().__init__(card, **kw)

    def begin(self):
        c = self.mobject
        self.p0 = c.base.get_center().copy()
        self.p1 = np.array(self.to, dtype=float) if self.to is not None else self.p0
        self.a0 = c.angle
        self.a1 = self.a0 if self.target_angle is None else self.target_angle
        self.up0 = c.face_up
        super().begin()

    def interpolate_mobject(self, alpha):
        a = self.rate_func(alpha)
        c = self.mobject
        for sm, s0 in zip(c.family_members_with_points(), self.starting_mobject.family_members_with_points()):
            sm.points = s0.points.copy()
        c.rotate(-self.a0, about_point=self.p0)
        if self.flip:
            c.stretch(max(abs(np.cos(PI * a)), 0.03), 0, about_point=self.p0)
            c._show(self.up0 if a < 0.5 else not self.up0)
        c.rotate(self.a0 + (self.a1 - self.a0) * a, about_point=self.p0)
        c.shift((self.p1 - self.p0) * a)

    def finish(self):
        super().finish()
        c = self.mobject
        c.angle = self.a1
        if self.flip:
            c.face_up = not self.up0
        c._show(c.face_up)


class Pile(VGroup):
    """A pile of cards on the felt (face down by default), bottom card first; each card sits a hair up-right of the
    one below. top() is the card to take; pop() removes it from the pile (then move it with CardMove)."""

    def __init__(self, values, face_up=False, step=(0.035, 0.035), **kw):
        super().__init__(**kw)
        self.cards = []
        for k, v in enumerate(values):
            c = PlayingCard(v, face_up=face_up).shift(k * np.array([step[0], step[1], 0]))
            self.cards.append(c)
            self.add(c)

    def top(self):
        return self.cards[-1]

    def pop(self):
        c = self.cards.pop()
        self.remove(c)
        return c


class Fan(VGroup):
    """The left hand: n dashed card outlines in a shallow fan (tilted +spread ... -spread degrees about a point far
    below), and the cards that settle into them. The Fan group holds only the outlines; cards stay separate
    mobjects, listed left to right in fan.slots (None where empty). Slot k is at fan.pose(k) = (centre, angle).
      fan.place(card, k, flip=False)  -> a CardMove into slot k (records the card there)
      fan.open_gap(i)                 -> CardMoves that slide the cards in slots i.. one slot right
      fan.group()                     -> VGroup(outlines, cards) to move or scale the whole hand
    Cards to the right lie on top (z-index = slot + 1)."""

    def __init__(self, n=5, center=ORIGIN, spacing=0.9, spread=12, **kw):
        super().__init__(**kw)
        self.n = n
        self.spread = spread * DEGREES
        self.dtheta = 2 * self.spread / (n - 1)
        self.R = spacing / self.dtheta
        self.pivot = np.array(center, dtype=float) + DOWN * self.R
        self.slots = [None] * n
        self.outlines = VGroup()
        for k in range(n):
            p, a = self.pose(k)
            o = DashedVMobject(RoundedRectangle(corner_radius=0.1, width=CARD_W, height=CARD_H), num_dashes=28)
            o.set_stroke(SLATE, 1.6, opacity=0.7).rotate(a).move_to(p)
            self.outlines.add(o)
        self.add(self.outlines)

    def pose(self, k):
        th = self.spread - k * self.dtheta
        c = self.outlines[k].get_center() if len(getattr(self, "outlines", [])) > k else None
        if c is None:
            return self.pivot + self.R * np.array([-math.sin(th), math.cos(th), 0]), th
        return c, th

    def place(self, card, k, flip=False, **kw):
        self.slots[k] = card
        card.set_z_index(k + 1)
        p, a = self.pose(k)
        return CardMove(card, to=p, angle=a, flip=flip, **kw)

    def open_gap(self, i, **kw):
        anims = []
        last = max([k for k, c in enumerate(self.slots) if c is not None], default=-1)
        if last + 1 >= self.n:
            raise ValueError("the fan is full")
        for k in range(last, i - 1, -1):
            c = self.slots[k]
            self.slots[k + 1], self.slots[k] = c, None
            c.set_z_index(k + 2)
            p, a = self.pose(k + 1)
            anims.append(CardMove(c, to=p, angle=a, **kw))
        return anims

    def cards(self):
        return [c for c in self.slots if c is not None]

    def group(self):
        return VGroup(self.outlines, *self.cards())


def hand_fan(values=(2, 4, 5, 7, 10), center=ORIGIN, lit=None):
    """A Fan with face-up cards already in its slots (for scenes that start from a dealt hand, e.g. S0.2, S7.1).
    lit: a face colour for every card (AMBER = sorted). Returns the Fan; fan.group() is everything."""
    f = Fan(n=len(values), center=center)
    for k, v in enumerate(values):
        c = PlayingCard(v)
        if lit:
            c.face_color = lit
            c._show(True)
        p, a = f.pose(k)
        c.rotate(a).move_to(p)
        c.angle = a
        c.set_z_index(k + 1)
        f.slots[k] = c
    return f


# ---------------------------------------------------------------- the three spots (S0.2, recalled in S7.1)
SPOT_W, SPOT_H = 2.9, 1.8
SPOT_CENTERS = [np.array([x, -1.0, 0.0]) for x in (-4.25, 0.0, 4.25)]


def three_spots():
    """S0.2's three marked spots on the felt: dashed slate card outlines at SPOT_CENTERS (callback in S7.1)."""
    g = VGroup()
    for c in SPOT_CENTERS:
        o = DashedVMobject(RoundedRectangle(corner_radius=0.14, width=SPOT_W, height=SPOT_H), num_dashes=46)
        g.add(o.set_stroke(SLATE, 1.8, opacity=0.75).move_to(c))
    return g


class QuestionCard(VGroup):
    """A question card for a spot: a big face-up card (paper face, slate edge, a club pip top left) with dark bold
    Figtree text. Text too wide for one line breaks onto two (after a colon if there is one, else at the middle
    space; or give your own with \\n), lines centred, and only then shrinks to fit. Parts: base, pip, text.
    retext(s) builds a replacement text in place (ReplacementTransform card.text into it, then set card.text = new):
    S7.1 rewrites 'correct?' to its answer this way."""

    def __init__(self, text, w=SPOT_W, h=SPOT_H, size=30, **kw):
        super().__init__(**kw)
        self.size = size
        self.base = RoundedRectangle(corner_radius=0.14, width=w, height=h).set_stroke(SLATE, 2).set_fill(PAPER, 1)
        self.pip = club(0.24).move_to(self.base.get_corner(UL) + np.array([0.24, -0.26, 0]))
        self.text = self._make(text, size)
        self.add(self.base, self.pip, self.text)

    def _lines(self, s, size):
        if "\n" in s:
            return s.split("\n")
        if T(s, size=size, weight=BOLD).width <= self.base.width - 0.5:
            return [s]
        if ": " in s:
            a, b = s.split(": ", 1)
            return [a + ":", b]
        words = s.split(" ")
        k = min(range(1, len(words)), key=lambda q: abs(len(" ".join(words[:q])) - len(" ".join(words[q:]))))
        return [" ".join(words[:k]), " ".join(words[k:])]

    def _make(self, s, size):
        lines = [T(l, size=size, color=BG, weight=BOLD) for l in self._lines(s, size)]
        t = VGroup(*lines).arrange(DOWN, buff=0.16) if len(lines) > 1 else lines[0]
        if t.width > self.base.width - 0.5:
            t.scale_to_fit_width(self.base.width - 0.5)
        if t.height > self.base.height - 0.6:
            t.scale_to_fit_height(self.base.height - 0.6)
        return t.move_to(self.base).shift(0.05 * DOWN)

    def retext(self, s, size=None):
        return self._make(s, size or self.size)


# ---------------------------------------------------------------- recurring element 4: the array strip
class ArrayStrip(VGroup):
    """Recurring element 4: Figure 2.2's row of square cells. Index numbers above in dim mono, values in blue mono
    (ink-on-ground in the key cell, amber in the sorted part). Cells are numbered from `start` (1, as A[1..n]).
    The boxes stay put; the values move (straight slides). Values sit at z-index 1, above their boxes (give anything
    that must cover a value z > 1). The strip's logical contents are kept in step:
      strip.cell(i), strip.value(i) (or None), strip.index(i), strip.pos(i) (works past either end: pos(0), pos(7))
      strip.set_key(i) / strip.unset_key(i, with_value=True)   -> animations (ink fill, ground-coloured value)
      strip.tint(a, b, AMBER) / strip.tint_sorted(a, b) / strip.untint(a, b)   -> animations
      strip.slide(i, j)            -> animations: the value in cell i slides to cell j (an old value there fades)
      strip.lift(i, point)         -> (mob, animation): take the value out of cell i (the cell is left empty)
      strip.put(mob, i)            -> animations: an outside value (e.g. the key) drops into cell i
      strip.values()               -> the values now in the cells (None for empty)
      strip.j_marker(i), strip.caret(i), strip.marker_to(m, i)   -> lilac j marker / teal i caret under a cell
      strip.ghost_row(values, a=1), strip.bracket(a, b), strip.dashed_cell(i), strip.hatch(a, b), strip.outline()
    Default: cell 0.72, gap 0.08 (pitch 0.80), values size 30, indices size 20."""

    def __init__(self, values, start=1, cell=0.72, buff=0.08, size=30, color=BLUE, index=True, **kw):
        super().__init__(**kw)
        self.start, self.cs, self.size, self.color = start, cell, size, color
        self.pitch = cell + buff
        self.n = len(values)
        self.boxes = VGroup(*[Square(cell).set_stroke(SLATE, 2).set_fill(GRID, 1) for _ in values])
        self.boxes.arrange(RIGHT, buff=buff)
        self.idx = VGroup(*[N(start + k, size=20, color=DIM).next_to(b, UP, buff=0.1) for k, b in enumerate(self.boxes)])
        self.vals = VGroup()
        self._slot = []
        for v, b in zip(values, self.boxes):
            if v is None:
                self._slot.append(None)
                continue
            m = N(v, size=size, color=color).move_to(b).set_z_index(1)
            self._slot.append(m)
            self.vals.add(m)
        self.add(self.boxes, self.vals)
        if index:
            self.add(self.idx)
        self._key = set()
        self._tint = {}

    # ---- geometry
    def _k(self, i):
        return i - self.start

    def cell(self, i):
        return self.boxes[self._k(i)]

    def index(self, i):
        return self.idx[self._k(i)]

    def value(self, i):
        return self._slot[self._k(i)]

    def values(self):
        return [None if m is None else int(m.text.replace("−", "-")) if hasattr(m, "text") else m for m in self._slot]

    def pos(self, i):
        """Centre of cell i; extrapolated past either end (pos(0) is left of cell 1, pos(n+1) right of cell n)."""
        k = self._k(i)
        if 0 <= k < self.n:
            return self.boxes[k].get_center()
        first = self.boxes[0].get_center()
        step = (self.boxes[-1].get_center() - first) / max(self.n - 1, 1) if self.n > 1 else RIGHT * self.pitch
        return first + k * step

    def num(self, v, color=None):
        """A new value mobject in the strip's style (to drop into a cell with put)."""
        return N(v, size=self.size * self.boxes[0].width / self.cs, color=color or self.color).set_z_index(1)

    # ---- colour
    def _value_color(self, i):
        if i in self._key:
            return BG
        return self._tint.get(i, self.color)

    def set_key(self, i):
        self._key.add(i)
        an = [self.cell(i).animate.set_fill(INK, 1).set_stroke(INK)]
        if self.value(i) is not None:
            an.append(self.value(i).animate.set_color(BG))
        return an

    def unset_key(self, i, with_value=True):
        """Back to a plain (or tinted) cell; with_value=False leaves the value alone (e.g. it is about to be
        overwritten by a slide into this cell)."""
        self._key.discard(i)
        col = self._tint.get(i)
        box = self.cell(i).animate.set_fill(col or GRID, 0.16 if col else 1).set_stroke(col or SLATE)
        an = [box]
        if with_value and self.value(i) is not None:
            an.append(self.value(i).animate.set_color(self._value_color(i)))
        return an

    def tint(self, a, b, color, skip=()):
        """Tint cells a..b (box and value). skip: cells whose value is left alone, e.g. a cell a value is being
        put into in the same play (two animations on one mobject in one play fight). Call tint before put."""
        an = []
        for i in range(a, b + 1):
            self._tint[i] = color
            self._key.discard(i)
            an.append(self.cell(i).animate.set_fill(color, 0.16).set_stroke(color))
            if self.value(i) is not None and i not in skip:
                an.append(self.value(i).animate.set_color(color))
        return an

    def tint_sorted(self, a, b, skip=()):
        return self.tint(a, b, AMBER, skip)

    def untint(self, a, b):
        an = []
        for i in range(a, b + 1):
            self._tint.pop(i, None)
            self._key.discard(i)
            an.append(self.cell(i).animate.set_fill(GRID, 1).set_stroke(SLATE))
            if self.value(i) is not None:
                an.append(self.value(i).animate.set_color(self.color))
        return an

    # ---- moving values
    def slide(self, i, j, fade_old=True):
        """The value in cell i slides straight to cell j and takes that cell's colour; cell i is left empty."""
        m = self.value(i)
        old = self.value(j)
        self._slot[self._k(i)] = None
        self._slot[self._k(j)] = m
        an = [m.animate.move_to(self.pos(j)).set_color(self._value_color(j))]
        if old is not None and old is not m:
            self.vals.remove(old)
            if fade_old:
                an.append(FadeOut(old, run_time=0.2))
        return an

    def lift(self, i, point):
        """Take the value out of cell i and move it to point. Returns (mob, animation); the cell is left empty."""
        m = self.value(i)
        self._slot[self._k(i)] = None
        self.vals.remove(m)
        return m, m.animate.move_to(point)

    def put(self, mob, i, color=None):
        """An outside value (the key) drops into cell i; whatever was there fades. Returns animations."""
        old = self.value(i)
        self._slot[self._k(i)] = mob
        self.vals.add(mob.set_z_index(1))
        an = [mob.animate.move_to(self.pos(i)).set_color(color or self._value_color(i))]
        if old is not None and old is not mob:
            self.vals.remove(old)
            an.append(FadeOut(old, run_time=0.2))
        return an

    def set_values(self, values):
        """Instantly re-set every cell's value (no animation); returns self."""
        for m in list(self.vals):
            self.vals.remove(m)
        self._slot = []
        for k, v in enumerate(values):
            if v is None:
                self._slot.append(None)
                continue
            m = N(v, size=self.size * self.boxes[0].width / self.cs, color=self._value_color(self.start + k))
            m.move_to(self.boxes[k]).set_z_index(1)
            self._slot.append(m)
            self.vals.add(m)
        return self

    # ---- marks around the strip
    def _under(self, i, dy):
        return self.pos(i) + DOWN * (self.boxes[0].height / 2 + dy)

    def j_marker(self, i, label="j"):
        """The lilac j marker: a small upward triangle under cell i with an italic j below it."""
        tri = Triangle().set_stroke(width=0).set_fill(LILAC, 1).scale_to_fit_width(0.24)
        lab = X(label, color=LILAC, size=32).next_to(tri, DOWN, buff=0.06)
        g = VGroup(tri, lab)
        g.shift(self._under(i, 0.1) - tri.get_top())
        return g

    def caret(self, i, color=TEAL, label="i"):
        """A teal caret for i under cell i (a small chevron with an italic i), same height as the j marker."""
        tri = Triangle().set_stroke(color, 3).set_fill(opacity=0).scale_to_fit_width(0.22)
        lab = X(label, color=color, size=30).next_to(tri, DOWN, buff=0.06)
        g = VGroup(tri, lab)
        g.shift(self._under(i, 0.1) - tri.get_top())
        return g

    def marker_to(self, m, i):
        """Animation: move a j marker or caret under cell i (any i, including 0 and n + 1)."""
        return m.animate.shift(self._under(i, 0.1) - m[0].get_top())

    def ghost_row(self, values, a=None, color=DIM, size=None):
        """Dim values in a row above the index numbers, over cells a, a+1, ... (the keys that started there)."""
        a = self.start if a is None else a
        size = size or int(self.size * 0.8 * self.boxes[0].width / self.cs)
        y = self.idx[0].get_top()[1] + 0.32 if len(self.idx) else self.boxes[0].get_top()[1] + 0.35
        return VGroup(*[N(v, size=size, color=color).move_to([self.pos(a + k)[0], y, 0]) for k, v in enumerate(values)])

    def bracket(self, a, b, color=SLATE, depth=0.16, gap=0.1):
        """A straight slate bracket (three Lines, never a Brace) under cells a..b."""
        x0 = self.cell(a).get_left()[0]
        x1 = self.cell(b).get_right()[0]
        return span_bracket(x0, x1, self.boxes[0].get_bottom()[1] - gap, depth=depth, color=color)

    def dashed_cell(self, i, color=SLATE):
        """A dashed empty cell at position i (e.g. cell 7, just past the end)."""
        s = self.boxes[0].width
        return DashedVMobject(Square(s), num_dashes=16).set_stroke(color, 2, opacity=0.8).move_to(self.pos(i))

    def hatch(self, a, b):
        """Card-back overlays for cells a..b (S2.1's 'pile still on the table'): each a CARD_BACK square with the
        cards' slate hatch, z-index 2 so it covers the values. FadeIn / FadeOut the returned VGroup."""
        s = self.boxes[0].width
        g = VGroup()
        for i in range(a, b + 1):
            sq = Square(s * 0.9).set_stroke(width=0).set_fill(CARD_BACK, 0.94)
            h = _hatch(s * 0.9, s * 0.9, gap=0.1, inset=0.05)
            g.add(VGroup(sq, h).move_to(self.pos(i)).set_z_index(2))
        return g

    def outline(self, color=SLATE, buff=0.16, dashed=True):
        """A (dashed) rectangle round the cells and their index numbers."""
        r = SurroundingRectangle(VGroup(self.boxes, self.idx), buff=buff, corner_radius=0.08)
        r = DashedVMobject(r, num_dashes=60) if dashed else r
        return r.set_stroke(color, 2)


def key_pocket(cell=0.72, label="key"):
    """The key pocket: one spare slate slot the size of a cell, labelled (S1.1's spare pocket, S2.3's key pocket).
    Parts: [0] box, [1] label (to its left)."""
    box = RoundedRectangle(corner_radius=0.08, width=cell, height=cell).set_stroke(SLATE, 2).set_fill(BG, 1)
    lab = T(label, size=20, color=DIM, slant=ITALIC).next_to(box, LEFT, buff=0.14)
    return VGroup(box, lab)


def span_bracket(x0, x1, y, depth=0.16, color=SLATE, stroke=2.5, up=False):
    """A straight bracket from x0 to x1 hanging below y (up=True: standing above y): three Lines. Every span in this
    video that isn't S2.1's showpiece Brace is drawn this way."""
    d = depth if up else -depth
    return VGroup(Line([x0, y, 0], [x0, y + d, 0]), Line([x0, y + d, 0], [x1, y + d, 0]),
                  Line([x1, y + d, 0], [x1, y, 0])).set_stroke(color, stroke)


# ---------------------------------------------------------------- the register panel (S1.3)
class Register(VGroup):
    """S1.3's register panel: teal mono cells j, i and key, each a box with its name above in teal mono.
      reg.box(name), reg.value(name)
      reg.set(name, v)        -> animations: the old value fades, the new one (teal mono) sets in the box
      reg.take(name, mob)     -> animations: an outside mobject (a copy of the key from the strip) moves into the box
      reg.clear(name)         -> animations;  reg.release(name) -> the mobject, slot emptied (no animation)"""

    def __init__(self, names=("j", "i", "key"), cell=0.72, buff=0.42, size=28, **kw):
        super().__init__(**kw)
        self.names = list(names)
        self.size = size
        self.boxes = VGroup()
        self.labels = VGroup()
        for nm in names:
            b = RoundedRectangle(corner_radius=0.08, width=cell * (1.25 if len(nm) > 1 else 1), height=cell)
            b.set_stroke(TEAL, 2.2).set_fill(TEAL, 0.07)
            self.boxes.add(b)
        self.boxes.arrange(RIGHT, buff=buff)
        for nm, b in zip(names, self.boxes):
            self.labels.add(N(nm, size=22, color=TEAL).next_to(b, UP, buff=0.12))
        self.add(self.boxes, self.labels)
        self.vals = {nm: None for nm in names}

    def box(self, name):
        return self.boxes[self.names.index(name)]

    def value(self, name):
        return self.vals[name]

    def set(self, name, v, color=TEAL):
        new = N(v, size=self.size, color=color).move_to(self.box(name))
        old = self.vals[name]
        self.vals[name] = new
        an = [FadeIn(new, scale=0.8)]
        if old is not None:
            an.append(FadeOut(old, scale=1.2))
        return an

    def take(self, name, mob):
        old = self.vals[name]
        self.vals[name] = mob
        an = [mob.animate.move_to(self.box(name))]
        if old is not None:
            an.append(FadeOut(old))
        return an

    def clear(self, name):
        old = self.vals[name]
        self.vals[name] = None
        return [FadeOut(old)] if old is not None else []

    def release(self, name):
        """Empty the slot without animating, and return what was in it (e.g. the key, to put back in the strip)."""
        old = self.vals[name]
        self.vals[name] = None
        return old


# ---------------------------------------------------------------- recurring element 5: the listing
INSERTION_SORT = [   # (indent, Tex parts): keywords are their own parts so they can be addressed
    (0, [r"\textbf{for}", r" $j = 2$ ", r"\textbf{to}", r" $A.\mathit{length}$"]),
    (1, [r"$\mathit{key} = A[j]$"]),
    (1, [r"//", r" Insert $A[j]$ into the sorted sequence $A[1\,..\,j-1]$."]),
    (1, [r"$i = j - 1$"]),
    (1, [r"\textbf{while}", r" $i > 0$ ", r"and", r" $A[i] > \mathit{key}$"]),
    (2, [r"$A[i+1] = A[i]$"]),
    (2, [r"$i = i - 1$"]),
    (1, [r"$A[i+1] = \mathit{key}$"]),
]
_STRUT = r"\rule[-4.2pt]{0.1pt}{14.5pt}"     # an invisible strut: every row gets the same height and baseline


class Listing(VGroup):
    """Recurring element 5: INSERTION-SORT typeset as the source prints it (small-caps name, bold for/to/while,
    italic variables, = for assignment, // comment, dim mono line numbers) on a slate card. Static everywhere except
    S1.3's moving highlight. Lines are numbered from 1; every method takes listing line numbers.
      lst.line(k)            the code of line k (a Tex; its parts are the Tex args, e.g. line(1)[2] is 'to')
      lst.lines(a, b)        VGroup of lines a..b
      lst.number(k)          the dim line number;  lst.row(k) = VGroup(number, code) (S5.1 copies rows into its table)
      lst.header             INSERTION-SORT(A);  lst.box  the card
      lst.band(a, b)         (centre, width, height) of the full-width band over lines a..b
      lst.highlight(a, b)    S1.3's lilac bar (fill 0.18, lilac edge) over lines a..b, behind the text
      lst.bar_to(bar, a, b)  animation: move/stretch the bar onto lines a..b
      lst.margin_bar(a, b, label, side=RIGHT)   a lilac bar beside lines a..b, outside the card, with a label
      lst.underline(k)       a lilac underline under line k's code
      lst.price_tags(costs)  teal tags hanging right of each line (S4.2): costs = 8 MathTex strings
    Default size 26 (pitch 0.46): the card is about 7.5 wide and 4.7 tall."""

    def __init__(self, lines=INSERTION_SORT, name=r"\textsc{Insertion-Sort}$(A)$", size=26, color=INK,
                 pitch=None, indent=None, pad=0.3, **kw):
        super().__init__(**kw)
        k26 = size / 26
        self.pitch = pitch or 0.46 * k26
        ind = indent or 0.42 * k26
        self.code, self.nums, self.struts = VGroup(), VGroup(), VGroup()
        x_code = 0.0
        for k, (lev, parts) in enumerate(lines, 1):
            t = Tex(_STRUT, *parts, font_size=size)
            t.set_color(color)
            strut = t[0]
            code = VGroup(*t[1:])
            t.shift([x_code + lev * ind - code.get_left()[0], -(k - 1) * self.pitch - strut.get_center()[1], 0])
            strut.set_opacity(0)
            self.struts.add(strut)
            self.code.add(code)
            base_y = strut.get_bottom()[1] + strut.height * 4.2 / 14.5
            num = N(k, size=int(size * 0.78), color=DIM)
            num.move_to([x_code - 0.32 - num.width / 2, base_y + num.height / 2, 0])
            self.nums.add(num)
        hs = Tex(_STRUT, name, font_size=size)
        hs.set_color(color)
        self.header = VGroup(*hs[1:])
        hs.shift([self.nums.get_left()[0] - self.header.get_left()[0], self.pitch * 1.2 - hs[0].get_center()[1], 0])
        body = VGroup(self.header, self.code, self.nums, self.struts)
        self.box = RoundedRectangle(corner_radius=0.14, width=body.width + 2 * pad, height=body.height + 2 * pad)
        self.box.set_stroke(SLATE, 1.6).set_fill(GRID, 1).move_to(body)
        self.box.set_z_index(-2)
        self.add(self.box, self.header, self.nums, self.code, self.struts)
        self.lines_spec = lines

    def line(self, k):
        return self.code[k - 1]

    def lines(self, a, b=None):
        return VGroup(*[self.code[k - 1] for k in range(a, (b or a) + 1)])

    def number(self, k):
        return self.nums[k - 1]

    def row(self, k):
        return VGroup(self.nums[k - 1], self.code[k - 1])

    def band(self, a, b=None):
        b = b or a
        top = self.struts[a - 1].get_top()[1]
        bot = self.struts[b - 1].get_bottom()[1]
        w = self.box.width - 0.16
        h = (top - bot) + 0.04
        return np.array([self.box.get_center()[0], (top + bot) / 2, 0]), w, h

    def highlight(self, a, b=None, color=LILAC):
        c, w, h = self.band(a, b)
        bar = RoundedRectangle(corner_radius=0.06, width=w, height=h).set_stroke(color, 2).set_fill(color, 0.18).move_to(c)
        bar.set_z_index(-1)
        return bar

    def bar_to(self, bar, a, b=None):
        c, w, h = self.band(a, b)
        return bar.animate.stretch_to_fit_height(h).move_to(c)

    def margin_bar(self, a, b=None, label=None, side=RIGHT, color=LILAC, size=22):
        b = b or a
        top = self.struts[a - 1].get_top()[1] - 0.04
        bot = self.struts[b - 1].get_bottom()[1] + 0.04
        right = np.array(side)[0] > 0
        x = self.box.get_right()[0] + 0.2 if right else self.box.get_left()[0] - 0.2
        bar = Line([x, top, 0], [x, bot, 0]).set_stroke(color, 6)
        g = VGroup(bar)
        if label:
            lab = T(label, size=size, color=color).next_to(bar, side, buff=0.16)
            g.add(lab)
        return g

    def underline(self, k, color=LILAC):
        c = self.code[k - 1]
        y = self.struts[k - 1].get_bottom()[1] + 0.02
        return Line([c.get_left()[0], y, 0], [c.get_right()[0], y, 0]).set_stroke(color, 3)

    def price_tags(self, costs, color=TEAL, size=26):
        tags = VGroup()
        x = self.box.get_right()[0] + 0.22
        for k, cst in enumerate(costs, 1):
            m = X(cst, color=color, size=size)
            box = RoundedRectangle(corner_radius=0.06, width=m.width + 0.24, height=self.pitch * 0.82)
            box.set_stroke(color, 1.6).set_fill(color, 0.08)
            y = self.struts[k - 1].get_center()[1]
            tag = VGroup(box, m.move_to(box))
            tag.move_to([x + box.width / 2, y, 0])
            tags.add(tag)
        return tags


# ---------------------------------------------------------------- recurring element 6: the tally pad
class Tally(VGroup):
    """Recurring element 6: a small slate pad (bottom right by default) with one row per name ('tests', 'moves'),
    filled with teal tally marks in bundles of five (four strokes and a slash). Marks are drawn, never rolled.
      tally.mark(row, k)    -> an animation drawing k more marks (LaggedStart of Create); not `add`, which is VGroup's
      tally.marks[row]      VGroup of the marks drawn so far;  tally.bundle(row, b) the b-th bundle (0-based)
      tally.count[row]      how many;  tally.slot(row) the point where the first mark goes (for a '0')
    The pad holds 20 marks a row. Default place: right edge x = 6.55, bottom y = -3.12, clear of the progress bar."""

    STROKE_H, STEP, BUNDLE_GAP = 0.34, 0.1, 0.2

    def __init__(self, rows=("tests", "moves"), capacity=20, corner=True, **kw):
        super().__init__(**kw)
        self.rows = list(rows)
        self.labels = VGroup(*[T(r, size=20, color=DIM) for r in rows]).arrange(DOWN, aligned_edge=LEFT, buff=0.3)
        bundles = math.ceil(capacity / 5)
        self.mark_w = bundles * (3 * self.STEP + self.BUNDLE_GAP + 0.12)
        x0 = self.labels.get_right()[0] + 0.3
        self.pad = RoundedRectangle(corner_radius=0.12, width=self.labels.width + 0.3 + self.mark_w + 0.5,
                                    height=self.labels.height + 0.56)
        self.pad.set_stroke(SLATE, 1.6).set_fill(GRID, 1)
        self.pad.move_to([(self.labels.get_left()[0] - 0.25 + x0 + self.mark_w + 0.25) / 2, self.labels.get_center()[1], 0])
        self.anchors = VGroup(*[Dot([x0, l.get_center()[1], 0], radius=0.001).set_opacity(0) for l in self.labels])
        self.marks = {r: VGroup() for r in rows}
        self.count = {r: 0 for r in rows}
        self.add(self.pad, self.labels, self.anchors, *self.marks.values())
        if corner:
            self.shift([6.55 - self.pad.get_right()[0], -3.12 - self.pad.get_bottom()[1], 0])

    def slot(self, row):
        return self.anchors[self.rows.index(row)].get_center()

    def _mark(self, row, k):
        a = self.slot(row)
        b, p = divmod(k, 5)
        bx = a[0] + b * (3 * self.STEP + self.BUNDLE_GAP + 0.12)
        h = self.STROKE_H / 2
        if p < 4:
            x = bx + p * self.STEP
            return Line([x, a[1] - h, 0], [x, a[1] + h, 0])
        return Line([bx - 0.07, a[1] - h * 0.7, 0], [bx + 3 * self.STEP + 0.07, a[1] + h * 0.7, 0])

    def mark(self, row, k=1, lag=0.5):
        new = VGroup(*[self._mark(row, self.count[row] + q).set_stroke(TEAL, 3.2) for q in range(k)])
        self.count[row] += k
        self.marks[row].add(*new)
        return LaggedStart(*[Create(m) for m in new], lag_ratio=lag)

    def bundle(self, row, b):
        return VGroup(*self.marks[row][5 * b:5 * b + 5])


# ---------------------------------------------------------------- the dot triangle (S5.3, recalled in S7.1)
class DotTriangle(VGroup):
    """S5.3's dots: one row per key, j = 2..n top to bottom; row j holds j - 1 teal dots (the moves) then one slate
    dot (the test that ends it). Rows are left-aligned on a grid of n columns.
      tri.rows[r] (r = 0 for j = 2), tri.moves (all teal dots), tri.tests (the slate end dots)
      tri.grid_point(r, c)   the grid point of row r, column c (0-based): the rotated copy fills the rest of the
                             (n-1) x n rectangle, so row r's copy occupies columns r+1 .. n-1"""

    def __init__(self, n=6, step=0.36, r=0.09, **kw):
        super().__init__(**kw)
        self.n, self.step = n, step
        self.rows, self.moves, self.tests = VGroup(), VGroup(), VGroup()
        for row, j in enumerate(range(2, n + 1)):
            g = VGroup()
            for c in range(j - 1):
                d = Dot(self.grid_point(row, c), radius=r, color=TEAL)
                g.add(d)
                self.moves.add(d)
            t = Dot(self.grid_point(row, j - 1), radius=r, color=SLATE)
            g.add(t)
            self.tests.add(t)
            self.rows.add(g)
        self.frame_pts = VGroup(Dot(self.grid_point(0, 0), radius=0.001), Dot(self.grid_point(n - 2, n - 1), radius=0.001))
        self.frame_pts.set_opacity(0)
        self.add(self.rows, self.frame_pts)

    def grid_point(self, r, c):
        if hasattr(self, "frame_pts"):
            o = self.frame_pts[0].get_center()
            s = (self.frame_pts[1].get_center()[0] - o[0]) / (self.n - 1)
            return o + np.array([c * s, -r * s, 0])
        return np.array([c * self.step, -r * self.step, 0])


# ---------------------------------------------------------------- the share bar (S6.1, recalled in S7.1)
class ShareBar(VGroup):
    """S6.1's share bar: one full-width bar split into an amber part (the leading term) and a slate part (the rest).
      bar.set_share(f) -> animations moving the split point to fraction f (0..1)
      bar.lead, bar.rest, bar.frame;  bar.share is the current fraction"""

    def __init__(self, width=10.0, height=0.46, share=0.5, **kw):
        super().__init__(**kw)
        self.w, self.h, self.share = width, height, share
        self.frame = Rectangle(width=width, height=height).set_stroke(HAIR, 1.6).set_fill(opacity=0)
        self.lead = Rectangle(width=max(width * share, 0.02), height=height).set_stroke(width=0).set_fill(AMBER, 0.9)
        self.rest = Rectangle(width=max(width * (1 - share), 0.02), height=height).set_stroke(width=0).set_fill(SLATE, 0.45)
        self.lead.align_to(self.frame, LEFT)
        self.rest.align_to(self.frame, RIGHT)
        self.add(self.lead, self.rest, self.frame)

    def set_share(self, f):
        self.share = f
        L = self.frame.get_left()[0]
        R = self.frame.get_right()[0]
        wl = max((R - L) * f, 0.02)
        wr = max((R - L) * (1 - f), 0.02)
        y = self.frame.get_center()[1]
        return [self.lead.animate.stretch_to_fit_width(wl).move_to([L + wl / 2, y, 0]),
                self.rest.animate.stretch_to_fit_width(wr).move_to([R - wr / 2, y, 0])]


# ---------------------------------------------------------------- shared formulas and cards
def mixed_parts(*parts, size=26, color=INK, buff=0.07):
    """Like mixed(), but a part may also be a ready-made MathTex (split into args, so its pieces can be addressed).
    Strings are Figtree prose; a leading or trailing space in a string means a word space. All on one baseline."""
    mobs, bases = [], []
    for p in parts:
        if isinstance(p, Mobject):
            mobs.append(p)
            first = p[0][0] if len(p[0]) else p[0]
            bases.append(first.get_bottom()[1])
        else:
            t = T(p.strip(), size=size, color=color)
            t.lead, t.trail = p.startswith(" "), p.endswith(" ")
            mobs.append(t)
            bases.append(_baseline_text(t, p.strip()))
    g = VGroup()
    space = size * 0.0065
    for i, (m, b) in enumerate(zip(mobs, bases)):
        m.shift(-b * UP)
        if i == 0:
            m.shift(-m.get_left()[0] * RIGHT)
        else:
            prev = mobs[i - 1]
            gap = space if (getattr(m, "lead", False) or getattr(prev, "trail", False)) else buff
            m.shift((prev.get_right()[0] + gap - m.get_left()[0]) * RIGHT)
        g.add(m)
    return g.move_to(ORIGIN)


def span_tex(upper=r"j-1", size=None, color=INK):
    """A[1 .. j-1] as MathTex split [A[1 .., j, -1, ]] (upper must be 'j-1'), or any upper bound as one part."""
    size = size or 26 * 1.45
    if upper == r"j-1":
        return X(r"A[1\,..\,", r"j", r"-1", r"]", color=color, size=size)
    return X(r"A[1\,..\,", upper, r"]", color=color, size=size)


def invariant_card(size=26):
    """The loop invariant on a lilac card (S2.1 writes it; S2.4 recalls it and puts n + 1 in for j).
    Parts: .spans = the two A[1..j-1] MathTex, each split [A[1..], j, -1, ]] so span[1] is the j and span[2] the -1;
    .sorted_words = the words 'in sorted order.'; .lines = the two text lines; .box = the card."""
    s1, s2 = span_tex(size=size * 1.45), span_tex(size=size * 1.45)
    l1 = mixed_parts("At the start of each pass, ", s1, " holds", size=size)
    l2 = mixed_parts("the keys that started in ", s2, ",", " in sorted order.", size=size)
    lines = VGroup(l1, l2).arrange(DOWN, aligned_edge=LEFT, buff=0.22)
    c = card(lines, pad=0.26, color=LILAC, fill=LILAC, opacity=0.1, stroke=2.2)
    c.box, c.lines = c[0], lines
    c.spans = [s1, s2]
    c.sorted_words = l2[3]
    return c


def tn_sum(size=32, color=INK):
    """S5.1's running time, built once so S5.1-S5.3 show the same object:
    T(n) = c_1 n + c_2(n-1) + c_4(n-1) + c_5 Σ t_j + c_6 Σ (t_j - 1) + c_7 Σ (t_j - 1) + c_8(n-1).
    Parts (MathTex args): .lhs 'T(n)', .terms = the seven terms in listing order (lines 1, 2, 4, 5, 6, 7, 8), and
    .tj = the three t_j parts (to ReplacementTransform into '1' or 'j')."""
    parts = [r"T(n)", r"=", r"c_1 n", r"+", r"c_2(n-1)", r"+", r"c_4(n-1)", r"+", r"c_5 \sum", r"t_j",
             r"+", r"c_6 \sum (", r"t_j", r"- 1)", r"+", r"c_7 \sum (", r"t_j", r"- 1)", r"+", r"c_8(n-1)"]
    m = X(*parts, color=color, size=size)
    m.lhs = m[0]
    m.tj = [m[9], m[12], m[16]]
    m.terms = [m[2], m[4], m[6], VGroup(m[8], m[9]), VGroup(m[11], m[12], m[13]), VGroup(m[15], m[16], m[17]), m[19]]
    return m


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
