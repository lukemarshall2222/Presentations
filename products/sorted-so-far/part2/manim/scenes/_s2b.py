"""Helpers shared by F14-F21 (owned by the F14-F21 builder; kit.py stays the lead's).

    bush(...)       the bush of S4.4: a short, wide PlainTree with a teal band behind each level (recalled in S7.1)
    Captions        a mixin with stage(text): the dim bottom caption naming the current step, swapped in one play
    num_at(...)     a mono number placed on a point
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *


class Bush(VGroup):
    """S4.4's bush (recalled in S7.1): a short, wide recursion-tree outline (PlainTree, slate plain lines and dots)
    with a teal band behind each level, each band labelled at its right. bands[k] is level k (0 = root)."""

    def __init__(self, levels=4, width=4.0, height=1.8, band_h=0.34, pad=0.3, label="n", label_size=30,
                 dot_r=0.06, stroke=2.4):
        super().__init__()
        self.tree = PlainTree(levels, width=width, height=height, dot_r=dot_r, stroke=stroke)
        self.bands = VGroup()
        for l in range(levels):
            b = Rectangle(width=width + 2 * pad, height=band_h).set_stroke(TEAL, 1.6, 0.9).set_fill(TEAL, 0.16)
            self.bands.add(b.move_to([0, self.tree.level_y(l), 0]))
        self.labels = VGroup()
        if label:
            for b in self.bands:
                self.labels.add(X(label, color=TEAL, size=label_size).next_to(b, RIGHT, buff=0.14))
        self.add(self.bands, self.tree, self.labels)


class Captions:
    """stage(text): animations that swap the dim bottom caption (FadeOut old + FadeIn new, one quick play)."""

    def stage(self, s, y=-2.82, size=22):
        new = caption(s, y=y, size=size) if isinstance(s, str) else s.move_to([0, y, 0])
        old, self.cap = getattr(self, "cap", None), new
        return [FadeIn(new)] + ([FadeOut(old)] if old is not None else [])

    def unstage(self):
        old, self.cap = getattr(self, "cap", None), None
        return [FadeOut(old)] if old is not None else []


def dimmed(m, keep=0.35, run_time=0.4):
    """Restyle: m's opacities scaled down to `keep` (an empty outline stays empty; undo with restored)."""
    return Restyle(m, lambda c: c.fade(1 - keep), run_time=run_time)


def restored(m, tpl, run_time=0.4):
    """Restyle: m back to the style of tpl (a copy taken before dimming)."""
    return Restyle(m, lambda c: c.match_style(tpl), run_time=run_time)
