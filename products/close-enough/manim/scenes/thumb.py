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
        h = head("Close", "Enough", "functions, limits and continuity")
        ox, oy, sx, sy = 2.3, -3.3, 4.3, 3.9
        f = lambda x: 1.0 + 0.55 * x + 0.9 * np.sin(1.5 * x)
        P = lambda x, y: np.array([ox + x * sx / 5.0, oy + y * sy / 5.0, 0])
        ax = VGroup(Line(P(0, 0), P(5.1, 0), color=AXIS, stroke_width=4), Line(P(0, 0), P(0, 5.0), color=AXIS, stroke_width=4))
        a, d, e = 2.6, 0.35, 0.62
        fa = f(a)
        eb = Polygon(P(0, fa - e), P(5.0, fa - e), P(5.0, fa + e), P(0, fa + e), stroke_width=0, fill_color=TEAL, fill_opacity=0.18)
        db = Polygon(P(a - d, 0), P(a + d, 0), P(a + d, 4.9), P(a - d, 4.9), stroke_width=0, fill_color=AMBER, fill_opacity=0.2)
        curve = ParametricFunction(lambda t: P(t, f(t)), t_range=[0.15, 4.85], color=BLUE, stroke_width=8)
        pt = Dot(P(a, fa), radius=0.13, color=INK)
        le = X(r"\varepsilon", color=TEAL, size=60).next_to(P(5.0, fa + e), UP, buff=0.1).align_to(P(5.0, 0), RIGHT)
        ld = X(r"\delta", color=AMBER, size=60).next_to(P(a, 0), DOWN, buff=0.15)
        eq = X(r"|X - A| < \delta", r"\;\Rightarrow\;", r"|f(X) - f(A)| < \varepsilon", size=56, color=INK)
        eq[0].set_color(AMBER); eq[2].set_color(TEAL)
        self.add(h, eqcard(eq, at=(-3.2, -2.55), maxw=6.3), eb, db, ax, curve, pt, le, ld)
