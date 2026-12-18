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
# (add them here: one class or function each, used by every scene that shows them)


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
