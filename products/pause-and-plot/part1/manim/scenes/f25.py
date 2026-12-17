import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from f02 import card_box, rows_y, rules, keyword, F, KEYX, FX, CARD_W, CARD_H, CARD_C


def card_A_final():
    """The first Toolkit card as it ended in F02 (rows written, no pocket pictures: they performed their facts there)."""
    box, title = card_box("Vectors in the plane")
    ys, h = rows_y(4, 2.12, -3.15)
    kws = VGroup(*[keyword(k, y) for k, y in zip(["vectors", "picture", "combinations", "linear functions"], ys)])
    r = VGroup(F(r"U = (u_1,\ u_2),\quad cU = (cu_1,\ cu_2),\quad U + V = (u_1 + v_1,\ u_2 + v_2)", ys[0], size=30),
               F(r"0,\ U,\ U + V,\ V:\ \text{a parallelogram};\quad P \to Q:\ Q - P", ys[1], size=30),
               F(r"aU + bV;\quad aU + bV = 0 \Rightarrow a = b = 0", ys[2], size=30),
               F(r"\ell(cU) = c\,\ell(U),\quad \ell(U + V) = \ell(U) + \ell(V),\quad \ell = px + qy", ys[3], size=30, color=LILAC))
    return VGroup(box, title, rules(ys, h), kws, r)


class F25(Base):
    """S12.1 Toolkit: length and the dot product. The first card comes back out of the dock and turns over."""

    def construct(self):
        dk = dock("A")
        self.add(dk)
        front = card_A_final()
        self.at("0.16s")
        self.play(ReplacementTransform(dk.box, front[0]), FadeTransform(dk[1], VGroup(*front[1:])), run_time=0.8)
        # the card turns over about its vertical axis
        box, title = card_box("Length and the dot product", color=TEAL)
        ys, h = rows_y(6, 2.12, -3.15)
        keys = ["norm", "dot product", "identity", "angle", r"$\ell = C\cdot U$", "turning"]
        kws = VGroup(*[keyword(k, y) for k, y in zip(keys, ys)])
        back = VGroup(box, title, rules(ys, h), kws)
        self.at("1.52s")
        self.play(front.animate.stretch(0.02, 0), run_time=0.35, rate_func=rate_functions.ease_in_sine)
        self.remove(front)
        back.stretch(0.02, 0)
        self.add(back)
        self.play(back.animate.stretch(50, 0), run_time=0.35, rate_func=rate_functions.ease_out_sine)
        S = 32
        r1 = F(r"\|U\| = \sqrt{u_1^2 + u_2^2}", ys[0], size=S)
        r1b = VGroup(T("unit vector:", size=22, color=DIM), X(r"\|U\| = 1", size=S, color=INK)).arrange(RIGHT, buff=0.15)
        r1b.move_to([1.3, ys[0], 0], aligned_edge=LEFT)
        self.at("2.72s")
        self.play(Write(r1), run_time=0.7)
        self.at("4.80s")
        self.play(FadeIn(r1b), run_time=0.4)
        r2 = F(r"U\cdot V = u_1v_1 + u_2v_2", ys[1], size=S)
        r2b = X(r"U\cdot U = \|U\|^2", size=S, color=INK).move_to([1.3, ys[1], 0], aligned_edge=LEFT)
        self.at("7.24s")
        self.play(Write(r2), run_time=0.7)
        self.at("11.88s")
        self.play(FadeIn(r2b), run_time=0.4)
        r3 = VGroup(T("the identity:", size=22, color=DIM), X(r"\|U - V\|^2 = \|U\|^2 + \|V\|^2 - 2\,U\cdot V", size=S, color=INK))
        r3.arrange(RIGHT, buff=0.2).move_to([FX, ys[2], 0], aligned_edge=LEFT)
        self.at("16.16s")
        self.play(FadeIn(r3), run_time=0.6)
        r4 = F(r"U\cdot V = \|U\|\,\|V\|\cos\theta", ys[3], size=S)
        mark = VGroup(Line([0, 0.3, 0], [0, 0, 0]), Line([0, 0, 0], [0.3, 0, 0]),
                      VMobject().set_points_as_corners([[0, 0.12, 0], [0.12, 0.12, 0], [0.12, 0, 0]])).set_stroke(TEAL, 3)
        r4b = VGroup(T("orthogonal:", size=22, color=DIM), X(r"U\cdot V = 0", size=S, color=INK), mark).arrange(RIGHT, buff=0.18)
        r4b.move_to([1.3, ys[3], 0], aligned_edge=LEFT)
        self.at("19.68s")
        self.play(Write(r4), run_time=0.7)
        self.at("21.44s")
        self.play(FadeIn(r4b), run_time=0.5)
        r5 = F(r"\ell(U) = C\cdot U", ys[4], size=S, color=LILAC)
        self.at("26.80s")
        self.play(Write(r5), run_time=0.6)
        r6 = T("turning the axes changes no length and no dot product", size=24, color=INK).move_to([FX, ys[5], 0], aligned_edge=LEFT)
        self.at("28.20s")
        self.play(FadeIn(r6), run_time=0.6)
        dkB = dock("B")
        content = VGroup(*[m for m in self.mobjects if isinstance(m, VMobject) and m is not self.chrome and m is not box])
        self.at("31.68s")
        self.play(ReplacementTransform(box, dkB.box), FadeTransform(content, dkB[1]), run_time=0.8)
        self.finish()
