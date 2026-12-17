"""Thumbnail still: tools/render.sh is not used; render with  manim -s -r 1920,1080 scenes/thumb.py Thumb"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *  # noqa: E402,F403


class Thumb(Scene):
    def construct(self):
        self.camera.background_color = BG
        title = VGroup(T("Arrows", size=120, color=INK, weight=BOLD),
                       T("and Angles", size=120, color=INK, weight=BOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        title.to_corner(UL, buff=0.0).shift(np.array([-7.11 + 1.05, 4.0 - 0.55, 0]) - title.get_corner(UL))
        bar = Line(title.get_corner(UL) + 0.08 * UP, title.get_corner(DL) + 0.12 * DOWN, color=TEAL, stroke_width=10)
        bar.shift(0.32 * LEFT)
        sub = T("vectors, length and angle", size=40, color=DIM, weight=BOLD)
        sub.next_to(title, DOWN, buff=0.55, aligned_edge=LEFT)

        o = np.array([2.6, -2.95, 0])
        u = o + np.array([3.3, 1.0, 0])
        v = o + np.array([1.05, 2.75, 0])
        U = Arrow(o, u, buff=0, color=BLUE, stroke_width=10, max_tip_length_to_length_ratio=0.12)
        V = Arrow(o, v, buff=0, color=AMBER, stroke_width=10, max_tip_length_to_length_ratio=0.12)
        a0, a1 = np.arctan2(1.0, 3.3), np.arctan2(2.75, 1.05)
        arc = Arc(radius=1.0, start_angle=a0, angle=a1 - a0, arc_center=o, color=TEAL, stroke_width=6)
        th = X(r"\theta", color=TEAL, size=64).move_to(o + 1.45 * np.array([np.cos((a0 + a1) / 2), np.sin((a0 + a1) / 2), 0]))
        lu = X("U", color=BLUE, size=60).next_to(u, RIGHT, buff=0.15)
        lv = X("V", color=AMBER, size=60).next_to(v, UP, buff=0.15)
        eq = X(r"U \cdot V", "=", r"\|U\|\,\|V\|", r"\cos\theta", size=56, color=INK)
        eq[0].set_color(BLUE)
        eq[3].set_color(TEAL)
        eq.move_to([-3.35, -2.55, 0])
        box = card(eq, pad=0.38, color=TEAL, fill=GRID, r=0.2, stroke=3)
        self.add(bar, title, sub, box, eq, arc, U, V, th, lu, lv)
