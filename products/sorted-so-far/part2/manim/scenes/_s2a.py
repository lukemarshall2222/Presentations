"""Helpers shared by F06-F13 (owned by the s2a builder; kit.py is the lead's file).

- Stage: a mixin whose stage(text, x) swaps the dim bottom caption (FadeOut old + FadeIn new, rule 6).
- relook(strip, values, cell_kinds, tok_kinds): re-deal a strip in place with any token look, "dim" included
  (ArrayStrip.reset only deals plain or sorted tokens). Also takes None for an empty cell.
- floor_stripe(strip, i): the hatched slate floor under a sentinel card (S2.1's device; F06 only).
- key_after(scene, word, t): the "w:word#n" key of the first time word is spoken at or after t.
- pulse_cells(strip, a, b): like ArrayStrip.pulse(a, b), but one Restyle per cell. (pulse(a, b) animates a fresh
  span VGroup that is not in the scene, so SafeGroups adds it on top and the cells hide their tokens.)
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *
from kit import _cell_style, _tok_style, _hatch


class Stage:
    """Mixin: self.stage(text) returns the animations that swap the bottom caption."""

    def stage(self, s, x=0.0, y=-2.8, size=22, color=DIM, rt=0.3):
        """s: a string, or a ready mobject (e.g. from mixed()). rt: the run_time of the play it joins; the swap
        itself always takes about 0.3 s, at the start of that play."""
        if isinstance(s, str):
            new = caption(s, y=y, size=size, color=color)
        else:
            new = s
        new.move_to([x, y, 0])
        old, self.cap = getattr(self, "cap", None), new
        rf = squish_rate_func(smooth, 0, min(1.0, 0.3 / rt))
        return [FadeIn(new, rate_func=rf)] + ([FadeOut(old, rate_func=rf)] if old is not None else [])

    def unstage(self, rt=0.3):
        old, self.cap = getattr(self, "cap", None), None
        rf = squish_rate_func(smooth, 0, min(1.0, 0.3 / rt))
        return [FadeOut(old, rate_func=rf)] if old is not None else []


def relook(strip, values, cells, toks, run_time=0.5):
    """Re-deal `strip` in place (a quick cross-fade): values (None = empty), one cell look and one token look per
    cell ("plain", "sorted", "dim"; tokens also "key", "paper"). Updates strip.slots; returns the animation."""
    old = [t for t in strip.slots if t is not None]
    anims = [Vanish(t, parent=strip) for t in old]
    strip.slots = [None] * len(strip.cells)
    for k, v in enumerate(values):
        anims.append(Restyle(strip.cells[k], lambda c, kk=cells[k]: _cell_style(c, kk)))
        if v is None:
            continue
        t = strip.token(v, "plain")
        _tok_style(t, toks[k])
        strip.slots[k] = strip._place(t, k)
        anims.append(Appear(t))
    return AnimationGroup(*anims, run_time=run_time)


def floor_stripe(strip, i, h=0.13, color=SLATE):
    """A hatched slate stripe just under cell i: the floor a sentinel card rests on."""
    cw = strip.cw()
    box = Rectangle(width=cw, height=h).set_stroke(color, 1.6).set_fill(BACK_FILL, 1)
    hatch = _hatch(cw - 0.02, h - 0.02, 0.07, color=color, width=1.3, opacity=0.8)
    g = VGroup(box, hatch)
    return g.move_to(strip.pos(i) + DOWN * (cw / 2 + 0.05 + h / 2))


def pulse_cells(strip, a, b=None, width=6, run_time=0.5):
    """Cells a..b pulse once (edges thicken and come back), one Restyle per cell."""
    b = a if b is None else b
    return AnimationGroup(*[Restyle(strip.cell(i), lambda c: c.set_stroke(width=width), rate_func=there_and_back)
                            for i in range(a, b + 1)], run_time=run_time)


def key_after(scene, word, t):
    """The key 'w:word#n' of the first time `word` is spoken at or after time t (for numbers said twice in a row,
    where the plain 'w:word' would find the occurrence just played)."""
    from kit import _norm
    hits = [w for w in scene.tm["words"] if _norm(w["w"]) == _norm(word)]
    for n, w in enumerate(hits, start=1):
        if w["s"] >= t - 0.05:
            return f"w:{word}#{n}"
    raise RuntimeError(f"{scene.fid}: {word!r} is not spoken after {t:.2f} s")
