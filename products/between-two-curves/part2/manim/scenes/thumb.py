"""Thumbnail still: render with  manim -s -r 1920,1080 --media_dir media/thumb scenes/thumb.py Thumb"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *  # noqa: E402,F403


class Thumb(Scene):
    def construct(self):
        self.camera.background_color = BG
        title = VGroup(T("A Rung for", size=104, color=INK, weight=BOLD),
                       T("Every Function", size=104, color=INK, weight=BOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        title.shift(np.array([-6.3, 3.35, 0]) - title.get_corner(UL))
        bar = Line(title.get_corner(UL) + 0.08 * UP, title.get_corner(DL) + 0.12 * DOWN, color=AMBER, stroke_width=10)
        bar.shift(0.3 * LEFT)
        sub = T("the standard functions, in order", size=36, color=DIM, weight=BOLD)
        sub.next_to(title, DOWN, buff=0.4, aligned_edge=LEFT)

        # the growth rail, every chip lit, and one polynomial clamped onto its rung
        rail = GrowthRail("all", on=True)
        y = rail.slot("n^2")[1]
        chip = Chip("3n^2 + 5n", color=BLUE, w=2.2)
        th = X(r"= \Theta", color=AMBER, size=44)
        row = VGroup(chip, th).arrange(RIGHT, buff=0.18)
        row.move_to([rail.chip("n^2").get_left()[0] - 0.3 - row.width / 2, y, 0])
        fact = VGroup(X(r"\lg^* 2^{65536} = 5", color=AMBER, size=56),
                      T("five logs take a 19,729-digit number down to 1", size=28, color=DIM)).arrange(DOWN, aligned_edge=LEFT, buff=0.25)
        fact.move_to([-6.3 + fact.width / 2, -2.2, 0])
        self.add(bar, title, sub, rail, row, fact)
