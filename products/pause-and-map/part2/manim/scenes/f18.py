import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc

U = 1.45                         # the unit disk's radius on screen
C = np.array([3.55, 0.75, 0])    # its centre


def D(x, y):
    return C + U * np.array([x, y, 0])


def flag(p, color=AMBER, h=0.62):
    pole = Line(p, p + h * UP).set_stroke(INK, 2.5)
    pen = Polygon(p + h * UP, p + (h - 0.24) * UP, p + (h - 0.12) * UP + 0.3 * RIGHT).set_stroke(color, 1.5).set_fill(color, 0.9)
    foot = Dot(p, radius=0.06, color=color)
    return VGroup(pole, pen, foot)


def claims_layout(top, **kw):
    cs = qc.claims(**kw)
    col = VGroup(*cs).arrange(DOWN, buff=0.14, aligned_edge=LEFT)
    col.move_to([QX + col.width / 2, top - col.height / 2, 0])
    return cs, col


class F18(Base):
    """S9.1 Q: true or false on the disk. The facts planted as flags on the disk; the claims dealt as cards."""

    def construct(self):
        cd = qc.q7()
        self.at(0)
        self.play(FadeIn(cd, shift=0.6 * RIGHT), run_time=0.6)

        ax = VGroup(Line(D(-1.3, 0), D(1.3, 0)), Line(D(0, -1.25), D(0, 1.25))).set_stroke(AXIS, 2)
        disk = Circle(radius=U).move_to(C).set_stroke(BLUE, 3).set_fill(BLUE, 0.16)
        cl = note("closed", size=21, color=BLUE).next_to(D(-0.72, -0.72), DL, buff=0.08)
        self.at("3.04s")
        self.play(FadeIn(ax), Create(disk), FadeIn(cl), run_time=0.7)

        f1 = flag(D(1, 0))
        self.at("5.20s")
        self.play(FadeIn(f1, shift=0.5 * DOWN), run_time=0.5)
        l1 = VGroup(N("10", size=24, color=AMBER), note("(max)", size=19)).arrange(RIGHT, buff=0.1)
        l1.next_to(f1[1], RIGHT, buff=0.1)
        self.at("6.72s")
        self.play(FadeIn(l1), run_time=0.4)
        f2 = flag(D(0, 0.25), color=RED)
        l2 = N("−10", size=24, color=RED).next_to(f2[1], RIGHT, buff=0.1)
        self.at("8.24s")
        self.play(FadeIn(f2, shift=1.0 * DOWN), FadeIn(l2, shift=1.0 * DOWN), run_time=1.72, rate_func=rush_into)

        cs, col = claims_layout(cd.get_bottom()[1] - 0.25)
        self.at("11.92s")
        self.play(LaggedStart(*[FadeIn(c, shift=0.35 * DOWN) for c in cs], lag_ratio=0.22), run_time=0.9)
        self.at("12.96s")
        self.play(*[c.verdict.animate.set_stroke(INK, 2.6) for c in cs], run_time=0.4)

        ring = self.ring()
        self.at("s1")
        self.play(FadeIn(ring), run_time=0.3)
        self.countdown()
        self.finish()
