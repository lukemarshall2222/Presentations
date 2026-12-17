import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc


def tiles():
    def tile(tex, color):
        b = RoundedRectangle(corner_radius=0.2, width=1.3, height=1.0).set_stroke(color, 2.5).set_fill(color, 0.1)
        return VGroup(b, X(tex, color=color, size=40).move_to(b))
    t = VGroup(tile(r"\mathbb{R}^n", BLUE), tile(r"\mathbb{R}^2", AMBER), tile(r"\mathbb{R}", AMBER))
    t.arrange(RIGHT, buff=1.0).move_to([3.55, -0.2, 0])
    return t


class F06(Base):
    """S3.1 Q: sums and products by composition. Three spaces in a row, two arrows, and the long way round."""

    def construct(self):
        cd = qc.q2()
        p = cd.parts
        for k in "abcd":
            p[k].set_opacity(0)
        self.at(0)
        self.play(FadeIn(cd, shift=0.6 * RIGHT), run_time=0.6)

        t = tiles()
        self.at("1.92s")
        self.play(LaggedStart(*[FadeIn(x, shift=0.2 * UP) for x in t], lag_ratio=0.2), run_time=0.8)

        def show(k, rt=0.5):
            p[k].set_opacity(1)
            return FadeIn(p[k], shift=0.1 * RIGHT, run_time=rt)
        self.at("4.88s")
        self.play(show("a"), run_time=0.5)
        F = Arrow(t[0].get_right(), t[1].get_left(), buff=0.1, color=LILAC, stroke_width=5, max_tip_length_to_length_ratio=0.3)
        Fl = X("F", color=LILAC, size=34).next_to(F, UP, buff=0.08)
        g = Arrow(t[1].get_right(), t[2].get_left(), buff=0.1, color=LILAC, stroke_width=5, max_tip_length_to_length_ratio=0.3)
        gl = X("g", color=LILAC, size=34).next_to(g, UP, buff=0.08)
        self.at("6.08s")
        self.play(GrowArrow(F), FadeIn(Fl), run_time=0.5)
        self.at("7.52s")
        self.play(GrowArrow(g), FadeIn(gl), run_time=0.5)
        arc = CurvedArrow(t[0].get_top() + 0.1 * UP, t[2].get_top() + 0.1 * UP, angle=-PI / 2.4, color=LILAC, stroke_width=4)
        al = X(r"g \circ F", color=LILAC, size=34).next_to(arc, UP, buff=0.08)
        q = T("?", size=30, color=INK).next_to(al, RIGHT, buff=0.15)
        self.at("8.48s")
        self.play(Create(arc), FadeIn(al), FadeIn(q), run_time=0.8)
        self.at("9.92s")
        self.play(show("b"), run_time=0.5)
        plus = chip(X("+", color=LILAC, size=34), color=LILAC, pad=(0.18, 0.1)).next_to(g, DOWN, buff=0.6)
        hang = Line(g.get_center() + 0.05 * DOWN, plus.get_top()).set_stroke(LILAC, 1.5, opacity=0.6)
        self.at("10.72s")
        self.play(Create(hang), FadeIn(plus, shift=0.2 * DOWN), run_time=0.5)
        self.at("14.08s")
        self.play(show("c"), run_time=0.5)
        qd = VGroup(DashedVMobject(RoundedRectangle(corner_radius=0.1, width=plus.width, height=plus.height).set_stroke(SLATE, 2), num_dashes=16),
                    T("?", size=26, color=SLATE))
        qd.next_to(plus, RIGHT, buff=0.25)
        qd[1].move_to(qd[0])
        self.at("15.36s")
        self.play(FadeIn(qd, shift=0.2 * DOWN), run_time=0.45)
        self.at("16.40s")
        self.play(show("d"), run_time=0.5)

        ring = self.ring()
        self.at("s1")
        self.play(FadeIn(ring), run_time=0.3)
        self.countdown()
        self.finish()
