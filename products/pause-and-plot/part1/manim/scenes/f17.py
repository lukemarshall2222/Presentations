import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from f16 import question, a7, b7


def row(vals, size=30):
    return Cells(vals, size=size, h=0.62, w=0.7)


class F17(Base):
    """S8.2 W: one equation per entry. The vectors stood upright as columns; a band across each row reads one equation."""

    def construct(self):
        Q = question()
        self.add(*Q.values())
        # the equation, its pairs as two-cell rows
        y0 = 0.3
        R0, R1, R2 = row([4, 5]), row([1, 3]), row([3, 1])
        eqs = X("=", size=52, color=INK); pl = X("+", size=52, color=INK)
        a = X("a", size=52, color=AMBER); b = X("b", size=52, color=AMBER)
        line = VGroup(R0, eqs, a, R1, pl, b, R2).arrange(RIGHT, buff=0.25).move_to([-2.6, y0, 0])
        self.open_work("0.00s", Q["box"], [Q["head"], Q["slots"]],
                       r"Write $(4, 5) = \A{a}(1, 3) + \A{b}(3, 1)$ as a system of two equations for $\A{a}$ and $\A{b}$.",
                       "A", "vectors", moves=[FadeTransform(Q["e"], line)])
        # each row pivots a quarter turn into a column; digits stay upright
        self.at("1.28s")
        anims = []
        for R in (R0, R1, R2):
            anims.append(Rotate(R, -PI / 2, about_point=R.get_center()))
        self.play(*anims, run_time=0.7)
        for R in (R0, R1, R2):
            for c in R:
                c[1].rotate(PI / 2)
        # tidy the gaps after the pivot
        tgt = VGroup(R0, eqs, a, R1, pl, b, R2).copy().arrange(RIGHT, buff=0.25).move_to([-2.6, y0, 0])
        self.play(*[m.animate.move_to(t) for m, t in zip([R0, eqs, a, R1, pl, b, R2], tgt)], run_time=0.3)

        # s1: the two columns on the right slide together and merge
        top_y, bot_y = R0[0].get_y(), R0[1].get_y()
        RC = VGroup(*[RoundedRectangle(corner_radius=0.1, width=1.9, height=0.62).set_stroke(SLATE, 1.6).set_fill(GRID, 1)
                      for _ in range(2)]).arrange(DOWN, buff=0.1)
        RC.next_to(eqs, RIGHT, buff=0.3).match_y(R0)
        self.at("2.32s")
        self.play(VGroup(a, R1).animate.next_to(eqs, RIGHT, buff=0.3), VGroup(pl, b, R2).animate.next_to(eqs, RIGHT, buff=1.65),
                  run_time=0.6)
        t1 = X("a + 3b", size=38, color=INK).move_to(RC[0]); t2 = X("3a + b", size=38, color=INK).move_to(RC[1])
        self.at("5.28s")
        self.play(TransformFromCopy(VGroup(a, R1[0], pl, b, R2[0]), VGroup(RC[0], t1)), R1[0].animate.set_opacity(0),
                  R2[0].animate.set_opacity(0), run_time=0.6)
        self.at("7.36s")
        self.play(TransformFromCopy(VGroup(a, R1[1], pl, b, R2[1]), VGroup(RC[1], t2)), FadeOut(VGroup(a, pl, b, R1, R2)), run_time=0.6)
        whole = VGroup(R0, eqs, RC, t1, t2)
        # s2, s3: a band across each row reads one equation
        band1 = Rectangle(width=whole.width + 0.4, height=0.72).set_stroke(width=0).set_fill(AMBER, 0.2).move_to([whole.get_x(), RC[0].get_y(), 0])
        band2 = band1.copy().set_fill(TEAL, 0.2).set_y(RC[1].get_y())
        e1 = X("a + 3b = 4", size=44, color=INK).move_to([3.2, RC[0].get_y(), 0])
        e2 = X("3a + b = 5", size=44, color=INK).move_to([3.2, RC[1].get_y() - 0.3, 0])
        self.at("9.36s")
        self.play(GrowFromEdge(band1, LEFT), run_time=0.6)
        self.at("13.12s")
        self.play(TransformFromCopy(VGroup(t1, R0[0]), e1), run_time=0.6)
        self.at("14.08s")
        self.play(band1.animate.set_opacity(0.25), GrowFromEdge(band2, LEFT), run_time=0.6)
        self.at("16.96s")
        self.play(TransformFromCopy(VGroup(t2, R0[1]), e2), run_time=0.6)
        sysg = VGroup(e1, e2)
        br = Brace(sysg, LEFT, color=INK)
        box = answer(VGroup(br, sysg.copy()), buff=0.22)
        self.at("18.32s")
        self.play(GrowFromCenter(br), run_time=0.4)
        self.play(FadeIn(box[0]), run_time=0.4)
        sa = X(r"a = \tfrac{11}{8}", size=40, color=DIM).next_to(box, DOWN, buff=0.35).align_to(box, LEFT).shift(0.3 * RIGHT)
        sb = X(r"b = \tfrac78", size=40, color=DIM).next_to(sa, RIGHT, buff=0.6)
        self.at("21.20s")
        self.play(FadeIn(sa), run_time=0.4)
        self.at("22.96s")
        self.play(FadeIn(sb), run_time=0.4)
        bn = banner("One vector equation in the plane is two number equations, one per entry.")
        self.at("s6")
        self.play(rise(bn), run_time=0.6)
        self.finish()
