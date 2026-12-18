"""Thumbnail still: render with  manim -s -r 1920,1080 --media_dir media/thumb scenes/thumb.py Thumb"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *  # noqa: E402,F403


class Thumb(Scene):
    def construct(self):
        self.camera.background_color = BG
        title = VGroup(T("Between", size=112, color=INK, weight=BOLD),
                       T("Two Curves", size=112, color=INK, weight=BOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        title.shift(np.array([-6.3, 3.35, 0]) - title.get_corner(UL))
        bar = Line(title.get_corner(UL) + 0.08 * UP, title.get_corner(DL) + 0.12 * DOWN, color=TEAL, stroke_width=10)
        bar.shift(0.3 * LEFT)
        sub = T("growth, up to constant factors", size=34, color=DIM, weight=BOLD)
        sub.next_to(title, DOWN, buff=0.4, aligned_edge=LEFT)
        sigs = VGroup(*[X(s, color=AMBER, size=64) for s in (r"\Theta", "O", r"\Omega")]).arrange(RIGHT, buff=0.6)
        sigs.next_to(sub, DOWN, buff=0.7, aligned_edge=LEFT)

        # the sandwich: f(n) = n^2/2 - 3n between n^2/14 and n^2/2 from n0 = 7, banded
        sw = Sandwich(x_length=4.9, y_length=3.55, numbers=False)
        sw.shift(np.array([1.05, -2.85, 0]) - sw.ax.c2p(0, 0))
        band = sw.band(opacity=0.3)
        up = tag_at(sw.ax, 20, Sandwich.hi(20), r"c_2\, g(n)", size=34)
        lo = tag_at(sw.ax, 20, Sandwich.lo(20), r"c_1\, g(n)", size=34)
        fl = tag_at(sw.ax, 20, Sandwich.fn(20), r"f(n)", color=BLUE, size=34)
        self.add(bar, title, sub, sigs, sw.ax, band, sw.upper, sw.lower, sw.f, sw.ms.line, sw.ms.stone, up, lo, fl)
