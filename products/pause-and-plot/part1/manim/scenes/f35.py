import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from f34 import question, picture, right_mark, DIR_C, DIR_D

STRIP = r"$C \perp D$, $U = \A{a}C + \A{b}D$. (a) Show $a = C\cdot U/\|C\|^2$. (b) Find $b$. (c) Find $a$."


class F35(Base):
    """S17.2 W: (a) and (b), dot and divide. Showpiece: TransformMatchingTex re-forms the equation as a fraction."""

    def construct(self):
        Q = question(); P0 = Q["pic"]
        self.add(Q["box"], Q["l0"], Q["la"], Q["lb"], Q["lc"], *P0.values())
        P = picture([3.55, -2.3, 0], 0.78)
        P["tag"].next_to(P["U"].get_end(), UP, buff=0.12)
        P["fe"].next_to(P["C"].get_start(), DOWN, buff=0.12).shift(0.3 * LEFT)
        moves = [ReplacementTransform(P0[k], P[k]) for k in P0]
        LX, S = QX0 + 0.3, 44
        e0 = X("U", "=", r"a\,C", "+", r"b\,D", size=S, color=INK).move_to([LX, 1.45, 0], aligned_edge=LEFT)
        self.open_work("0.00s", Q["box"], [Q["l0"], Q["la"], Q["lb"], Q["lc"]], STRIP, "B", "angle",
                       moves=moves + [FadeIn(e0)], rt=0.5)
        e1 = X(r"C\cdot U", "=", r"a\,C\cdot C", "+", r"b\,C\cdot D", size=S, color=INK).move_to([LX, 1.45, 0], aligned_edge=LEFT)
        self.at("0.64s")
        self.play(FadeTransform(e0, e1), run_time=0.6)
        # s1: the right-angle mark settles on the b C.D term, which collapses to 0 and falls away
        mk = P["mk"].copy()
        self.at("3.92s")
        self.play(mk.animate.scale(1.6).move_to(e1[4].get_top() + 0.22 * UP), run_time=0.5)
        zero = X("0", size=S, color=TEAL).move_to(e1[4])
        self.play(ReplacementTransform(e1[4], zero), FadeOut(mk), run_time=0.3)
        self.play(FadeOut(zero, shift=0.5 * DOWN), FadeOut(e1[3], shift=0.5 * DOWN), run_time=self.fit(0.3, "5.04s"))
        why = M(r"$C \perp D$, so $C\cdot D = 0$", size=24, color=DIM).move_to([LX + 5.6, 1.45, 0], aligned_edge=LEFT)
        self.at("5.04s")
        self.play(FadeIn(why), run_time=0.4)
        e3 = X(r"C\cdot U", "=", "a", r"\,", r"\|C\|^2", size=S, color=INK).move_to([LX, 1.45, 0], aligned_edge=LEFT)
        self.at("8.64s")
        self.play(ReplacementTransform(e1[0], e3[0]), ReplacementTransform(e1[1], e3[1]),
                  FadeTransform(e1[2], VGroup(e3[2], e3[3], e3[4])), run_time=0.6)
        # s2: the showpiece. Parts C.U, =, a, ||C||^2 re-form as a = {C.U \over ||C||^2}
        e4 = X("a", "=", r"{C\cdot U", r"\over", r"\|C\|^2}", size=S, color=INK).move_to([LX, 1.3, 0], aligned_edge=LEFT)
        self.at("9.68s")
        self.play(TransformMatchingTex(e3, e4, key_map={r"C\cdot U": r"{C\cdot U", r"\|C\|^2": r"\|C\|^2}"}), run_time=1.0)
        ba = answer(X(r"a = \dfrac{C\cdot U}{\|C\|^2}", size=40, color=INK), label="(a)").move_to([LX, -0.15, 0], aligned_edge=LEFT)
        self.at("13.60s")
        self.play(FadeIn(ba, scale=0.95), run_time=0.5)
        # s3: the same steps in grey miniature with D
        mini = VGroup(X(r"D\cdot U = a\,D\cdot C + b\,D\cdot D", size=30, color=DIM),
                      X(r"\Rightarrow", size=30, color=DIM),
                      X(r"D\cdot U = b\,\|D\|^2", size=30, color=DIM)).arrange(RIGHT, buff=0.25)
        mini.move_to([LX, -1.35, 0], aligned_edge=LEFT)
        self.at("15.12s")
        self.play(LaggedStart(*[FadeIn(m, shift=0.1 * RIGHT) for m in mini], lag_ratio=0.5), run_time=0.9)
        bb = answer(X(r"b = \dfrac{D\cdot U}{\|D\|^2}", size=40, color=INK), label="(b)").move_to([LX, -2.4, 0], aligned_edge=LEFT)
        self.at("17.28s")
        self.play(FadeIn(bb, scale=0.95), run_time=0.4)
        self.finish()
