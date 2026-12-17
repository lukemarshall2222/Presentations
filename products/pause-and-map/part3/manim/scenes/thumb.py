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
        h = head("Pause", "and Map", "Round Coordinates", "worked problems", ring=True)
        o = np.array([1.6, -2.6, 0]); R = 4.2; th = 0.82
        ax = VGroup(Line(o + 0.4 * LEFT, o + (R + 0.6) * RIGHT, color=AXIS, stroke_width=4),
                    Line(o + 0.4 * DOWN, o + (R + 0.6) * UP, color=AXIS, stroke_width=4))
        circ = Arc(radius=R, start_angle=-0.05, angle=PI / 2 + 0.1, arc_center=o, color=HAIR, stroke_width=4)
        p = o + R * np.array([np.cos(th), np.sin(th), 0])
        r = Line(o, p, color=BLUE, stroke_width=10)
        dx = DashedLine(p, np.array([p[0], o[1], 0]), color=DIM, stroke_width=4)
        dy = DashedLine(p, np.array([o[0], p[1], 0]), color=DIM, stroke_width=4)
        arc = Arc(radius=1.0, start_angle=0, angle=th, arc_center=o, color=TEAL, stroke_width=7)
        lt = X(r"\theta", color=TEAL, size=60).move_to(o + 1.45 * np.array([np.cos(th / 2), np.sin(th / 2), 0]))
        lr = X("r", color=BLUE, size=60).move_to(o + 0.55 * (p - o) + 0.4 * np.array([-np.sin(th), np.cos(th), 0]))
        pt = Dot(p, radius=0.13, color=AMBER)
        eq = X(r"(x, y)", "=", r"(r\cos\theta,\ r\sin\theta)", size=56, color=INK)
        eq[2].set_color(TEAL)
        self.add(h, eqcard(eq), ax, circ, dx, dy, r, arc, lt, lr, pt)
