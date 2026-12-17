import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def teal_cell(v, ref):
    c = Cells([v], size=32, color=TEAL, stroke=TEAL, w=ref.cw, h=ref.ch)
    return c


class F13(Base):
    """S3.2 The dot product: matching cells pair up, multiply, and fold into one number."""

    def construct(self):
        U, V = (1, 2), (3, 1)
        prods = [U[0] * V[0], U[1] * V[1]]
        assert prods == [3, 2] and sum(prods) == 5
        assert 1 * 1 + 2 * 2 == 5
        cx = -3.3

        top = X("U", r"\cdot", "V", "=", "u_1", "v_1", "+", "u_2", "v_2", size=48, color=INK)
        for i in (0, 2):
            top[i].set_color(BLUE)
        top.move_to([0, 2.35, 0])
        self.at("0.28s")
        self.play(Write(top), run_time=1.0)
        b1 = Brace(VGroup(top[4], top[5]), DOWN, buff=0.08, color=TEAL)
        b2 = Brace(VGroup(top[7], top[8]), DOWN, buff=0.08, color=TEAL)
        self.at("1.92s")
        self.play(GrowFromCenter(b1), GrowFromCenter(b2), run_time=0.7)
        self.at("4.00s")
        self.play(top[6].animate.set_color(TEAL).scale(1.3), run_time=0.5)

        # s1: (1, 2) . (3, 1) fold into 5
        ru = Cells(["1", "2"], size=32, h=0.7)
        rv = Cells(["3", "1"], size=32, h=0.7)
        rows = VGroup(ru, rv).arrange(DOWN, buff=0.22).move_to([cx, 0.45, 0])
        dotm = X(r"(1, 2)\cdot(3, 1)", size=36, color=PAPER).next_to(rows, UP, buff=0.3)
        self.at("s1")
        self.play(FadeIn(rows, shift=0.2 * DOWN), FadeIn(dotm), run_time=0.6)
        c3 = teal_cell("3", ru).move_to(VGroup(ru[0], rv[0]))
        c2 = teal_cell("2", ru).move_to(VGroup(ru[1], rv[1]))
        self.at("7.92s")
        self.play(ReplacementTransform(VGroup(ru[0], rv[0]), c3), run_time=0.6)
        self.at("8.68s")
        self.play(ReplacementTransform(VGroup(ru[1], rv[1]), c2), run_time=0.55)
        c5 = teal_cell("5", ru).move_to(VGroup(c3, c2))
        self.at("9.28s")
        self.play(ReplacementTransform(VGroup(c3, c2), c5), run_time=0.7)
        inst = X(r"= 3 + 2 = 5", size=36, color=INK).next_to(c5, DOWN, buff=0.35)
        self.play(FadeIn(inst), run_time=0.4)

        # s2: algebra rules
        rx = 3.3
        dist = X("U", r"\cdot", "(V + W)", "=", r"U\cdot V", "+", r"U\cdot W", size=40, color=INK).move_to([rx, 1.25, 0])
        comm = X(r"U\cdot V", "=", r"V\cdot U", size=40, color=INK).move_to([rx, 0.45, 0])
        self_ = X(r"U\cdot U", "=", r"\|U\|^2", size=40, color=INK).move_to([rx, -0.35, 0])
        self_[2].set_color(TEAL)
        ex = X(r"(1, 2)\cdot(1, 2) = 5 = \|(1, 2)\|^2", size=36, color=PAPER).move_to([rx, -1.1, 0])
        self.at("12.08s")
        self.play(Write(dist), run_time=0.8)
        self.at("13.20s")
        self.play(Write(comm), run_time=0.7)
        self.at("15.48s")
        self.play(Write(self_), run_time=0.7)
        self.at("16.96s")
        self.play(FadeIn(ex, shift=0.15 * DOWN), run_time=0.7)

        # s3: every linear function is a dot product with a fixed vector
        m = Machine(w=3.6, h=1.8).move_to([cx, -0.7, 0])
        side = X("p", "x", "+", "q", "y", size=40, color=INK).move_to(m.side())
        side[0].set_color(AMBER); side[3].set_color(AMBER)
        mg = VGroup(m, side)
        mg.shift(5 * LEFT)
        self.at("s3")
        self.play(FadeOut(VGroup(c5, inst, dotm)), run_time=0.4)
        self.play(mg.animate.shift(5 * RIGHT), run_time=0.9)
        side2 = X("(p, q)", r"\cdot", "(x, y)", size=40, color=INK).move_to(m.side())
        side2[0].set_color(AMBER)
        self.at("22.72s")
        self.play(ReplacementTransform(side, side2), run_time=0.8)
        lab2 = mixed("dot with ", "$C$", size=22, color=LILAC)
        lab2.move_to(m.label.get_center()).align_to(m.label, LEFT)
        self.at("27.64s")
        self.play(ReplacementTransform(m.label, lab2), run_time=0.6)
        fin = X(r"\ell(U) = C\cdot U", size=44, color=INK).move_to([cx, -2.1, 0])
        fin2 = X(r"3x + 2y = (3, 2)\cdot(x, y)", size=36, color=PAPER).move_to([cx, -2.8, 0])
        self.at("29.76s")
        self.play(FadeIn(fin, shift=0.1 * UP), FadeIn(fin2, shift=0.1 * UP), run_time=0.5)
        self.finish()
