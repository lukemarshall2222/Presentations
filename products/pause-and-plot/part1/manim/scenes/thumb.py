"""Thumbnail still: render with  manim -s -r 1920,1080 --media_dir media/thumb scenes/thumb.py Thumb"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *  # noqa: E402,F403


def head(l1, l2, sub1, sub2=None, ring=False):
    title = VGroup(T(l1, size=118, color=INK, weight=BOLD),
                   T(l2, size=118, color=INK, weight=BOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
    title.shift(np.array([-6.06, 3.45, 0]) - title.get_corner(UL))
    bar = Line(title.get_corner(UL) + 0.08 * UP, title.get_corner(DL) + 0.12 * DOWN, color=TEAL, stroke_width=10)
    bar.shift(0.32 * LEFT)
    subs = [T(sub1, size=44 if sub2 else 40, color=INK if sub2 else DIM, weight=BOLD)]
    if sub2:
        subs.append(T(sub2, size=34, color=DIM, weight=BOLD))
    sub = VGroup(*subs).arrange(DOWN, aligned_edge=LEFT, buff=0.16)
    sub.next_to(title, DOWN, buff=0.45, aligned_edge=LEFT)
    g = VGroup(bar, title, sub)
    if ring:
        r = Circle(radius=0.42, color=AMBER, stroke_width=12).next_to(title[0], RIGHT, buff=0.45)
        g.add(r)
    return g


def eqcard(eq, at=(-3.35, -2.55), maxw=6.0):
    if eq.width > maxw:
        eq.scale_to_fit_width(maxw)
    eq.move_to([at[0], at[1], 0])
    return VGroup(card(eq, pad=0.38, color=TEAL, fill=GRID, r=0.2, stroke=3), eq)


def arrow(a, b, color, w=10):
    return Arrow(np.array(a, dtype=float), np.array(b, dtype=float), buff=0, color=color, stroke_width=w,
                 max_tip_length_to_length_ratio=0.12)


class Thumb(Scene):
    def construct(self):
        self.camera.background_color = BG
        h = head("Pause", "and Plot", "In the Plane", "worked problems", ring=True)
        o = np.array([1.2, -3.0, 0]); u = np.array([3.6, 0.8, 0]); v = np.array([1.0, 2.9, 0])
        grid = NumberPlane(x_range=[-1, 7, 1], y_range=[-1, 6, 1], x_length=8 * 0.75, y_length=7 * 0.75,
                           background_line_style={"stroke_color": GRID, "stroke_width": 2},
                           axis_config={"stroke_color": AXIS, "stroke_width": 3})
        grid.move_to(o + np.array([3 * 0.75 - 0.75 * 0.0, 2.5 * 0.75, 0]) - np.array([0.75 * 0.0, 0.0, 0]))
        grid.shift(o - grid.c2p(0, 0))
        du = DashedLine(o + v, o + u + v, color=BLUE, stroke_width=4); dv = DashedLine(o + u, o + u + v, color=AMBER, stroke_width=4)
        U = arrow(o, o + u, BLUE); V = arrow(o, o + v, AMBER); S = arrow(o, o + u + v, TEAL)
        lu = X("U", color=BLUE, size=58).next_to(o + u, DOWN, buff=0.2)
        lv = X("V", color=AMBER, size=58).next_to(o + v, LEFT, buff=0.2)
        ls = X("U + V", color=TEAL, size=58).next_to(o + u + v, UP, buff=0.15)
        eq = X(r"U + V", "=", r"(u_1 + v_1,\ u_2 + v_2)", size=54, color=INK)
        eq[0].set_color(TEAL)
        self.add(grid, h, eqcard(eq), du, dv, U, V, S, lu, lv, ls)
