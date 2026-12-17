import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from f30 import question, grid13


class F31(Base):
    """S15.2 W: two values, two equations again. The difference of the two inputs read as an input in its own right."""

    def construct(self):
        Q = question(); G0 = Q["G"]
        self.add(Q["box"], Q["l1"], Q["l2"], *G0.values())
        G = grid13([2.6, -1.15, 0], 0.95)
        moves = [ReplacementTransform(G0[k], G[k]) for k in G0]
        self.open_work("0.00s", Q["box"], [Q["l1"], Q["l2"]],
                       r"$\L{\ell}$ is linear, $\ell(2, 1) = 3$, $\ell(1, 1) = 2$. Find $C$ with $\ell(U) = C\cdot U$.", "B",
                       r"$\ell = C\cdot U$", moves=moves)
        LX, S = QX0 + 0.3, 40
        c0 = X("C", "=", "(", "p", ",", "q", ")", size=S, color=INK).move_to([LX, 1.6, 0], aligned_edge=LEFT)
        c0[3].set_color(AMBER); c0[5].set_color(AMBER)
        self.at("0.72s")
        self.play(Write(c0), run_time=0.6)
        c1 = X(r"\ell(x, y) =", "p", "x +", "q", "y", size=S, color=INK).next_to(c0, RIGHT, buff=0.6)
        c1[1].set_color(AMBER); c1[3].set_color(AMBER); c1[0].set_color(LILAC)
        self.at("2.48s")
        self.play(Write(c1), run_time=0.7)
        e1 = X("2p + q", "=", "3", size=S, color=INK).move_to([LX + 0.6, 0.85, 0], aligned_edge=LEFT)
        e2 = X("p + q", "=", "2", size=S, color=INK)
        e2.next_to(e1, DOWN, buff=0.3).align_to(e1, RIGHT)
        self.at("7.20s")
        self.play(Write(e1), run_time=0.6)
        self.at("9.76s")
        self.play(Write(e2), run_time=0.6)
        g = G["g"]
        # s2: subtract: (2, 1) - (1, 1) = (1, 0), and 3 - 2 = 1
        d = Arrow(g.c2p(1, 1), g.c2p(2, 1), buff=0.1, color=AMBER, stroke_width=6, tip_length=0.2)
        dl = X("(1, 0)", size=28, color=AMBER).next_to(d, DOWN, buff=0.12)
        dt = X("3 - 2 = 1", size=30, color=LILAC).next_to(G["t21"], RIGHT, buff=0.25)
        mn = X("-", size=S, color=AMBER).next_to(e2, LEFT, buff=0.3)
        ru = Line(e2.get_corner(DL) + 0.14 * DOWN + 0.5 * LEFT, e2.get_corner(DR) + 0.14 * DOWN).set_stroke(AMBER, 2.5)
        self.at("11.76s")
        self.play(GrowArrow(d), FadeIn(dl), FadeIn(dt), FadeIn(mn), Create(ru), run_time=0.7)
        r1 = X("p", r"= \ell(1, 0) = 1", size=S, color=INK).next_to(ru, DOWN, buff=0.22).align_to(e1, LEFT)
        r1[0].set_color(AMBER)
        self.at("12.88s")
        self.play(FadeIn(r1, shift=0.15 * DOWN), run_time=0.5)
        r2 = X("q", "= 1", size=S, color=INK).next_to(r1, RIGHT, buff=0.6)
        r2[0].set_color(AMBER)
        self.at("14.32s")
        self.play(FadeIn(r2), run_time=0.4)
        # s3: C = (1, 1)
        Cs = vec(g.c2p(0, 0), g.c2p(1, 1), color=BLUE, width=6, tip=0.2)
        Csl = X("C", size=32, color=BLUE).next_to(Cs.get_center(), DR, buff=0.06)
        box = answer(X("C = (1, 1)", size=42, color=INK)).move_to([LX, -1.3, 0], aligned_edge=LEFT)
        self.at("15.52s")
        self.play(ReplacementTransform(G["C"], Cs), ReplacementTransform(G["Cl"], Csl), FadeIn(box, scale=0.95), run_time=0.7)
        f = X(r"\ell(x, y) = x + y", size=40, color=LILAC).next_to(box, RIGHT, buff=0.4)
        self.at("18.32s")
        self.play(Write(f), run_time=0.6)
        # s4: checks
        k1 = VGroup(X(r"C\cdot(2, 1) = 2 + 1 = 3", size=32, color=INK), check(s=0.24)).arrange(RIGHT, buff=0.2)
        k2 = VGroup(X(r"C\cdot(1, 1) = 1 + 1 = 2", size=32, color=INK), check(s=0.24)).arrange(RIGHT, buff=0.2)
        k1.move_to([LX, -2.05, 0], aligned_edge=LEFT); k2.next_to(k1, RIGHT, buff=0.5)
        self.at("20.72s")
        self.play(FadeIn(k1), run_time=0.4)
        self.at("22.64s")
        self.play(FadeIn(k2), run_time=0.4)
        bn = banner('Every linear function on the plane is "dot with some fixed vector".')
        self.at("s5")
        self.play(rise(bn), run_time=0.6)
        self.finish()
