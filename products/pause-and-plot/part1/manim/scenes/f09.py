import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from f08 import question, machine, feed

# p + 2q = 3, 2p + 3q = 5; twice the first minus the second
p_, q_ = 1, 1
assert p_ + 2 * q_ == 3 and 2 * p_ + 3 * q_ == 5 and (2 * 3 - 5) == q_ and 3 - 2 * q_ == p_


class F09(Base):
    """S4.2 W: two values, two equations. The first equation doubled in place, the second laid under it and taken away."""

    def construct(self):
        Q = question()
        self.add(*Q.values())
        M0 = np.array([3.9, 0.35, 0])
        dk, strip = self.open_work("0.00s", Q["box"], [Q["head"]], r"Find linear $\L{\ell}$ with $\ell(1, 2) = 3$ and $\ell(2, 3) = 5$.",
                                   "A", "linear functions",
                                   moves=[VGroup(Q["m"], Q["q"]).animate.move_to(M0 + (Q["q"].get_center() - Q["m"].get_center()) * 0),
                                          FadeOut(Q["r1"]), FadeOut(Q["r2"])])
        m = Q["m"]
        rule = X("p", "x", "+", "q", "y", size=46, color=LILAC).move_to(m.side())
        self.at("2.32s")
        self.play(ReplacementTransform(Q["q"], rule), run_time=0.6)
        self.at("4.72s")
        self.play(rule[0].animate.set_color(AMBER), rule[3].animate.set_color(AMBER), run_time=0.4)

        LX = QX0 + 0.5
        e1 = X("p", "+", "2", "q", "=", "3", size=44, color=INK).move_to([LX, 1.4, 0], aligned_edge=LEFT)
        e2 = X("2", "p", "+", "3", "q", "=", "5", size=44, color=INK)
        e2.next_to(e1, DOWN, buff=0.35).align_to(e1, RIGHT)
        start = m.slot_pt() + 1.7 * LEFT
        self.at("9.28s")
        self.play(Write(e1), run_time=0.6)
        feed(self, m, (1, 2), start, rt=0.35)
        self.at("11.76s")
        self.play(Write(e2), run_time=0.6)
        feed(self, m, (2, 3), start, rt=0.35)

        # s2: twice the first, in place
        d1 = X("2", "p", "+", "4", "q", "=", "6", size=44, color=INK).align_to(e1, RIGHT).match_y(e1)
        self.at("14.64s")
        self.play(FadeIn(d1[0], scale=1.8), ReplacementTransform(e1[0], d1[1]), ReplacementTransform(e1[1], d1[2]),
                  ReplacementTransform(e1[2], d1[3]), ReplacementTransform(e1[3], d1[4]), ReplacementTransform(e1[4], d1[5]),
                  ReplacementTransform(e1[5], d1[6]), run_time=0.5)
        self.play(*[Indicate(d1[i], color=AMBER, scale_factor=1.35) for i in (0, 3, 6)], run_time=self.fit(0.45, "15.60s"))
        mn = X("-", size=44, color=AMBER).next_to(e2, LEFT, buff=0.3)
        ru = Line(e2.get_corner(DL) + 0.15 * DOWN + 0.5 * LEFT, e2.get_corner(DR) + 0.15 * DOWN).set_stroke(AMBER, 2.5)
        self.at("15.60s")
        self.play(e2.animate.shift(0.1 * UP), FadeIn(mn), Create(ru), run_time=0.6)
        ru.shift(0.1 * UP); mn.shift(0.1 * UP)
        s1 = Line(VGroup(d1[0], d1[1]).get_left() + 0.05 * LEFT, VGroup(d1[0], d1[1]).get_right() + 0.05 * RIGHT).set_stroke(RED, 3)
        s2 = Line(VGroup(e2[0], e2[1]).get_left() + 0.05 * LEFT, VGroup(e2[0], e2[1]).get_right() + 0.05 * RIGHT).set_stroke(RED, 3)
        q1 = X("q", "=", "1", size=44, color=INK).next_to(ru, DOWN, buff=0.25).align_to(e2, RIGHT)
        q1[0].set_color(AMBER)
        self.at("17.12s")
        self.play(Create(s1), Create(s2), run_time=0.3)
        self.play(VGroup(d1[0], d1[1], s1, e2[0], e2[1], s2).animate.set_opacity(0.25), FadeIn(q1, shift=0.25 * DOWN), run_time=0.5)

        # s3: q = 1 into the first equation
        pl = X("p", "+", "2", "=", "3", r"\;\Rightarrow\;", "p", "=", "1", size=44, color=INK)
        pl.next_to(q1, DOWN, buff=0.35).align_to(LX * RIGHT, LEFT)
        pl[6].set_color(AMBER); pl[0].set_color(AMBER)
        self.at("18.64s")
        self.play(TransformFromCopy(q1[2], pl[2]), FadeIn(VGroup(pl[0], pl[1], pl[3], pl[4])), run_time=0.5)
        self.play(FadeIn(VGroup(*pl[5:])), run_time=self.fit(0.4, "s4"))

        # s4: the machine's side becomes x + y; the green box
        rule2 = X("x + y", size=46, color=LILAC).move_to(m.side())
        box = answer(X(r"\ell(x, y) = x + y", size=44, color=INK)).move_to([LX, -1.55, 0], aligned_edge=LEFT)
        self.at("20.24s")
        self.play(ReplacementTransform(rule, rule2), FadeIn(box, scale=0.95), run_time=0.6)

        # s5: the two feeds once more
        c1 = VGroup(X("1 + 2 = 3", size=40, color=LILAC), check(s=0.26)).arrange(RIGHT, buff=0.25).move_to([3.9, -1.0, 0])
        c2 = VGroup(X("2 + 3 = 5", size=40, color=LILAC), check(s=0.26)).arrange(RIGHT, buff=0.25).move_to([3.9, -1.7, 0])
        self.at("23.60s")
        feed(self, m, (1, 2), start, rt=0.35)
        self.play(FadeIn(c1, shift=0.2 * DOWN), run_time=0.4)
        self.at("25.44s")
        feed(self, m, (2, 3), start, rt=0.35)
        self.play(FadeIn(c2, shift=0.2 * DOWN), run_time=0.4)
        bn = banner("A linear function on the plane is two numbers, and two values pin them down.")
        self.at("27.52s")
        self.play(rise(bn), run_time=0.6)
        self.finish()
