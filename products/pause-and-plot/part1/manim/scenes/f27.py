import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from f26 import question


class F27(Base):
    """S13.2 W: write it out in entries. Each outside factor reaches over its bracket with two amber arcs."""

    def construct(self):
        Q = question()
        self.add(*Q.values())
        self.open_work("0.00s", Q["box"], [Q["head"], Q["a"], Q["b"]],
                       r"Prove (a) $U\cdot(V + W) = U\cdot V + U\cdot W$ and (b) $U\cdot V = V\cdot U$.", "B", "dot product")
        LX, S = QX0 + 0.3, 40
        l0 = X(r"U\cdot(V + W)", size=S, color=INK).move_to([LX, 1.15, 0], aligned_edge=LEFT)
        self.at("0.72s")
        self.play(Write(l0), run_time=0.7)
        l1 = X("=", "u_1", "(", "v_1", "+", "w_1", ")", "+", "u_2", "(", "v_2", "+", "w_2", ")", size=S, color=INK)
        l1.next_to(l0, RIGHT, buff=0.2)
        self.at("4.88s")
        self.play(Write(l1), run_time=0.8)
        arcs = VGroup()
        for i, j in ((1, 3), (1, 5), (8, 10), (8, 12)):
            arcs.add(ArcBetweenPoints(l1[i].get_top() + 0.08 * UP, l1[j].get_top() + 0.08 * UP, angle=-PI / 2)
                     .set_stroke(AMBER, 3))
        l2 = X("=", "u_1v_1", "+", "u_1w_1", "+", "u_2v_2", "+", "u_2w_2", size=S, color=INK)
        l2.next_to(l1, DOWN, buff=0.45).align_to(l1, LEFT)
        self.at("6.08s")
        self.play(LaggedStart(*[Create(a) for a in arcs], lag_ratio=0.4), FadeIn(l2, rate_func=squish_rate_func(smooth, 0.4, 1)),
                  run_time=1.2)
        l3 = X("=", "(u_1v_1 + u_2v_2)", "+", "(u_1w_1 + u_2w_2)", size=S, color=INK)
        l3[1].set_color(BLUE); l3[3].set_color(TEAL)
        l3.next_to(l2, DOWN, buff=0.4).align_to(l2, LEFT)
        self.at("7.68s")
        self.play(*[l2[i].animate.set_color(BLUE) for i in (1, 5)], *[l2[i].animate.set_color(TEAL) for i in (3, 7)], run_time=0.35)
        self.play(FadeIn(l3, shift=0.15 * DOWN), run_time=self.fit(0.5, "s2"))
        b1 = Brace(l3[1], DOWN, color=BLUE, buff=0.08); t1 = X(r"U\cdot V", size=34, color=BLUE).next_to(b1, DOWN, buff=0.08)
        b2 = Brace(l3[3], DOWN, color=TEAL, buff=0.08); t2 = X(r"U\cdot W", size=34, color=TEAL).next_to(b2, DOWN, buff=0.08)
        self.at("8.64s")
        self.play(GrowFromCenter(b1), FadeIn(t1), run_time=0.5)
        self.at("10.16s")
        self.play(GrowFromCenter(b2), FadeIn(t2), run_time=0.5)
        ok = check(s=0.3).next_to(t2, RIGHT, buff=0.3)
        ba = answer(X(r"U\cdot(V + W) = U\cdot V + U\cdot W", size=34, color=INK), label="(a)").move_to([2.9, 0.35, 0], aligned_edge=LEFT)
        ba.scale_to_fit_width(min(ba.width, 4.25)).move_to([6.55 - min(ba.width, 4.25) / 2, 0.44, 0])
        self.at("11.04s")
        self.play(Create(ok), FadeIn(ba, scale=0.95), run_time=0.5)

        # s3: (b): each product's two factors swap places
        yb = -1.75
        m1 = X(r"U\cdot V", "=", "u_1", "v_1", "+", "u_2", "v_2", size=S, color=INK).move_to([LX, yb, 0], aligned_edge=LEFT)
        self.at("12.32s")
        self.play(Write(m1), run_time=0.7)
        m2 = X("=", "u_1", "v_1", "+", "u_2", "v_2", size=S, color=INK).next_to(m1, RIGHT, buff=0.2)
        self.add(m2[0], m2[3])
        self.play(TransformFromCopy(VGroup(*m1[2:]), VGroup(*m2[1:])), run_time=self.fit(0.5, "14.88s"))
        self.at("14.88s")
        self.play(Swap(m2[1], m2[2]), Swap(m2[4], m2[5]), run_time=0.6)
        m3 = X(r"= V\cdot U", size=S, color=INK).next_to(m2, RIGHT, buff=0.2)
        ok2 = check(s=0.3).next_to(m3, RIGHT, buff=0.25)
        bb = answer(X(r"U\cdot V = V\cdot U", size=34, color=INK), label="(b)")
        bb.move_to([6.55 - bb.width / 2, yb, 0])
        self.at("17.52s")
        self.play(FadeIn(m3), Create(ok2), FadeIn(bb, scale=0.95), run_time=0.6)
        bn = banner("The dot product gets its rules from ordinary multiplication, one entry at a time.")
        self.at("s4")
        self.play(rise(bn), run_time=0.6)
        self.finish()
