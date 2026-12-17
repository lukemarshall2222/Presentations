import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

from fractions import Fraction
m = Fraction(1, 2)
assert (1 - m * m) / (1 + m * m) == Fraction(3, 5)
assert abs(crease_f(1, 0.5) - 0.6) < 1e-12 and abs(crease_f(1, -0.5) - 0.6) < 1e-12
assert abs(crease_f(1, math.sqrt(3)) + 0.5) < 1e-12 and abs(crease_f(1, 1)) < 1e-12


class F11(Base):
    """S3.3 The crease, from above: one line through the hole, read off at its slope, then mirrored. Pause beat."""

    def construct(self):
        p = plane((-3.3, 3.3), (-2.4, 2.4), unit=0.95, center=[-2.35, 0.3, 0])
        O = p.c2p(0, 0)
        hole = hole_ring(O, r=0.13)
        xl = X("x", color=DIM, size=30).next_to(p.c2p(3.3, 0), DOWN, buff=0.1)
        yl = X("y", color=DIM, size=30).next_to(p.c2p(0, 2.4), RIGHT, buff=0.1)
        self.at("3.04s")
        self.play(FadeIn(p), FadeIn(xl), FadeIn(yl), FadeIn(hole), run_time=0.6)

        def ll(slope=None, vertical=False, color=AMBER, R=None):
            if vertical:
                R = R or 2.4
            elif R is None:
                R = min(3.3 * math.sqrt(1 + slope * slope), 2.4 * math.sqrt(1 + slope * slope) / max(abs(slope), 1e-9))
            return level_line(p, slope=slope, vertical=vertical, R=R, color=color, width=4)

        L1 = ll(0.5)
        self.at("4.64s")
        self.play(Create(L1), run_time=0.8)
        fe = note("for example").move_to([3.85, -0.35, 0])
        t1 = X("y = mx", color=AMBER, size=32).next_to(p.c2p(3.0, 1.5), UP, buff=0.12).shift(0.2 * LEFT)
        self.at("6.08s")
        self.play(FadeIn(t1), FadeIn(fe), run_time=0.4)
        rx = 3.85
        fm = X(r"f = \frac{1 - m^2}{1 + m^2}", color=INK, size=44).move_to([rx, 1.35, 0])
        self.at("8.28s")
        self.play(Write(fm), run_time=1.0)
        rd = X(r"m = \tfrac12:\ \ f = \tfrac35", color=AMBER, size=40).move_to([rx, 0.15, 0])
        dd = Dot(p.c2p(2.8, 1.4), radius=0.09, color=AMBER)
        path_out = Line(p.c2p(2.8, 1.4), p.c2p(-2.8, -1.4))
        self.at("12.72s")
        self.play(FadeIn(rd), FadeIn(dd), run_time=0.4)
        self.play(MoveAlongPath(dd, path_out), run_time=self.fit(1.6, "16.24s"), rate_func=there_and_back)
        self.play(FadeOut(dd), run_time=self.fit(0.2, "16.24s"))
        L2 = ll(-0.5)
        self.at("16.24s")
        self.play(Create(L2), run_time=0.6)
        c35a = X(r"c = \tfrac35", color=AMBER, size=30).next_to(p.c2p(-3.0, 1.5), DOWN, buff=0.15)
        c35b = X(r"c = \tfrac35", color=AMBER, size=30).next_to(p.c2p(-3.0, -1.5), UP, buff=0.15)
        self.at("17.52s")
        self.play(FadeIn(c35a), FadeIn(c35b), FadeOut(t1), run_time=0.5)

        # s1: the axes
        Lx = ll(0.0, R=3.3)
        cx1 = X("c = 1", color=AMBER, size=30).next_to(p.c2p(3.3, 0), UP, buff=0.1).shift(0.35 * LEFT)
        self.at("19.20s")
        self.play(Create(Lx), FadeIn(cx1), run_time=0.6)
        Ly = ll(vertical=True)
        cy1 = X("c = -1", color=AMBER, size=30).next_to(p.c2p(0, -2.4), RIGHT, buff=0.12).shift(0.3 * UP)
        self.at("21.12s")
        self.play(Create(Ly), FadeIn(cy1), run_time=0.6)

        # s2: the question
        q = mixed("Which lines make up the level set ", "$c = 0$", "?", size=26, color=INK, tex_size=38)
        qc = card(q, pad=0.22)
        qc.move_to([-6.66 + qc.width / 2, -2.75, 0])
        self.at("25.36s")
        self.play(FadeIn(qc, shift=0.2 * UP), run_time=0.5)
        ring = self.ring()
        self.at("26.56s")
        self.play(FadeIn(ring), run_time=0.4)
        self.countdown()

        # s4: the answer
        self.at("s4")
        self.play(FadeOut(ring), run_time=0.3)
        a0 = X("x^2 - y^2 = 0", color=INK, size=42).move_to([rx, -0.95, 0])
        self.at("31.72s")
        self.play(Write(a0), run_time=0.8)
        D1, D2 = ll(1.0, color=GREEN), ll(-1.0, color=GREEN)
        self.at("35.72s")
        self.play(Create(D1), Create(D2), run_time=0.8)
        d1 = X("y = x", color=GREEN, size=30).next_to(p.c2p(2.3, 2.3), RIGHT, buff=0.1)
        d2 = X("y = -x", color=GREEN, size=30).next_to(p.c2p(2.3, -2.3), RIGHT, buff=0.1)
        self.at("37.56s")
        self.play(FadeIn(d1), run_time=0.4)
        k = check().next_to(a0, RIGHT, buff=0.25)
        self.at("39.00s")
        self.play(FadeIn(d2), Create(k), run_time=0.5)

        # s5: c = -1/2
        ch = X(r"c = -\tfrac12:", r"\ \ y = \pm\sqrt3\,x", color=LILAC, size=40).move_to([rx, -2.05, 0])
        self.at("40.92s")
        self.play(FadeIn(ch[0]), run_time=0.5)
        S1, S2 = ll(vertical=True, color=LILAC), ll(vertical=True, color=LILAC)
        tgt1, tgt2 = ll(math.sqrt(3), color=LILAC), ll(-math.sqrt(3), color=LILAC)
        self.add(S1, S2)
        self.at("43.56s")
        self.play(Rotate(S1, -30 * DEGREES, about_point=O), Rotate(S2, 30 * DEGREES, about_point=O),
                  FadeIn(ch[1]), run_time=0.9)
        self.remove(S1, S2)
        self.add(tgt1, tgt2)
        allL = VGroup(L1, L2, Lx, Ly, D1, D2, tgt1, tgt2)
        inner = VGroup(*[Dot(seg.get_start(), radius=0.05, color=RED) for L in allL for seg in L])
        self.at("46.92s")
        self.play(Indicate(hole, color=RED, scale_factor=1.6), FadeIn(inner, rate_func=there_and_back), run_time=0.7)
        self.finish()
