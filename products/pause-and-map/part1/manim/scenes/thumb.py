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
        h = head("Pause", "and Map", "Level Sets and Linear Maps", "worked problems", ring=True)
        c0 = np.array([4.3, -1.55, 0])
        cols = [TEAL, BLUE, LILAC, AMBER]
        rings = VGroup(*[Ellipse(width=1.25 * k, height=0.9 * k, color=cols[k - 1], stroke_width=7).move_to(c0) for k in range(1, 5)])
        labs = VGroup()
        for k in range(1, 5):
            t = 0.75
            pt = c0 + np.array([0.625 * k * np.cos(t), 0.45 * k * np.sin(t), 0])
            l = X(str(k), color=cols[k - 1], size=48).move_to(pt)
            labs.add(BackgroundRectangle(l, color=BG, fill_opacity=1, buff=0.06), l)
        lc = X("f = c", color=INK, size=52).next_to(rings, UP, buff=0.25)
        dot = Dot(c0, radius=0.1, color=INK)
        eq = X(r"\{\, X : f(X) = c \,\}", size=60, color=INK)
        self.add(h, eqcard(eq), rings, dot, labs, lc)
