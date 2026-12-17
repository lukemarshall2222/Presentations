import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *


def slot(m):
    return RoundedRectangle(corner_radius=0.08, width=m.width + 0.2, height=m.height + 0.16).set_stroke(LILAC, 2.5).set_fill(LILAC, 0.15).move_to(m)


class F32(Base):
    """S15.3 W: (b), put in the vectors. Braces turn a long sum into two letters; the Taylor forms dock into h's slot."""

    def construct(self):
        c = card_p12()
        c.as_strip(keep=[3, 4, 5], rows=[[3, 4, 5]])
        self.add(c)
        self.play(c.to_strip(keep=[0, 6], rows=[[0, 6]], lit=[6]), glow_anim(self.chip, 2, run_time=0.15), run_time=0.15)
        top = c.strip_bottom - 0.25
        x0 = -6.3
        S = 36
        e1 = X(r"\|A + U\|^2", "=", r"\|A\|^2", "+", r"2A\cdot U + \|U\|^2", size=S, color=INK).move_to([x0, top - 0.45, 0], aligned_edge=LEFT)
        self.at("0.16s")
        self.play(Write(e1), run_time=0.9)
        y2 = top - 1.95
        e2 = VGroup(X("=", size=S, color=INK), X("a^2", size=S, color=AMBER), X("+", size=S, color=INK), X("u", size=S, color=AMBER))
        e2[0].move_to([e1[1].get_x(), y2, 0])
        e2[1].move_to([e1[2].get_x(), y2, 0])
        e2[2].move_to([e1[3].get_x(), y2, 0])
        e2[3].move_to([e1[4].get_x(), y2, 0])
        self.at("2.96s")
        self.play(FadeIn(e2[0]), FadeIn(e2[1]), FadeIn(e2[2]), FadeIn(e2[3]), run_time=0.5)
        ba = Brace(e1[2], DOWN, buff=0.08).set_color(AMBER)
        bal = X(r"a = \|A\|", size=28, color=AMBER).next_to(ba, DOWN, buff=0.06)
        self.at("5.04s")
        self.play(GrowFromCenter(ba), FadeIn(bal), Indicate(e2[1], color=AMBER), run_time=0.6)
        bu = Brace(e1[4], DOWN, buff=0.08).set_color(AMBER)
        bul = X(r"u", size=30, color=AMBER).next_to(bu, DOWN, buff=0.06)
        self.at("7.04s")
        self.play(GrowFromCenter(bu), FadeIn(bul), Indicate(e2[3], color=AMBER), run_time=0.6)

        # s2: G(A + U) = (A + U) h(u)
        yg = top - 2.8
        g1 = X("G(A + U)", "=", r"\frac{A + U}{\|A + U\|^3}", size=S, color=INK).move_to([x0, yg, 0], aligned_edge=LEFT)
        self.at("11.52s")
        self.play(Write(g1), run_time=0.8)
        g2 = X("G(A + U)", "=", "(A + U)", r"(a^2 + u)^{-3/2}", size=S, color=INK).move_to([x0, yg, 0], aligned_edge=LEFT)
        self.at("12.96s")
        self.play(ReplacementTransform(g1[0], g2[0]), ReplacementTransform(g1[1], g2[1]), ReplacementTransform(g1[2], VGroup(g2[2], g2[3])),
                  run_time=0.7)
        g3 = X("G(A + U)", "=", "(A + U)", r"\,h(u)", size=S, color=INK).move_to([x0, yg, 0], aligned_edge=LEFT)
        g3[3].set_color(LILAC)
        sl = slot(g3[3])
        self.at("14.44s")
        self.play(ReplacementTransform(g2[0:3], g3[0:3]), ReplacementTransform(g2[3], g3[3]), FadeIn(sl), run_time=0.6)

        # s3: the two Taylor forms (from the last slide) dock into copies of the slot
        S3 = 28
        y1, y2b = yg - 0.8, yg - 1.5
        forms = VGroup(X(r"h(u) = a^{-3} - \tfrac32(a^2 + \theta_1)^{-5/2}u", size=24, color=INK),
                       X(r"h(u) = a^{-3} - \tfrac32 a^{-5}u + \tfrac{15}{8}(a^2 + \theta_2)^{-7/2}u^2", size=24, color=INK))
        forms[0].move_to([-9.5, y1, 0])
        forms[1].move_to([-9.5, y2b, 0])
        fin = VGroup(X(r"G(A + U) = \Big[\|A\|^{-3} - \tfrac32(\|A\|^2 + \theta_1)^{-5/2}u\Big](A + U)", size=S3, color=INK),
                     X(r"G(A + U) = \Big[\|A\|^{-3} - \tfrac32\|A\|^{-5}u + \tfrac{15}{8}(\|A\|^2 + \theta_2)^{-7/2}u^2\Big](A + U)", size=S3, color=INK))
        fin[0].move_to([x0, y1, 0], aligned_edge=LEFT)
        fin[1].move_to([x0, y2b, 0], aligned_edge=LEFT)
        cps = VGroup(VGroup(g3.copy(), sl.copy()), VGroup(g3.copy(), sl.copy()))
        self.at("15.92s")
        self.play(cps[0].animate.move_to([x0, y1, 0], aligned_edge=LEFT), cps[1].animate.move_to([x0, y2b, 0], aligned_edge=LEFT),
                  forms[0].animate.move_to([x0 + 7.4, y1, 0]), forms[1].animate.move_to([x0 + 8.4, y2b, 0]), run_time=0.5)
        self.play(ReplacementTransform(VGroup(cps[0], forms[0]), fin[0]), ReplacementTransform(VGroup(cps[1], forms[1]), fin[1]), run_time=0.4)
        tags = VGroup(T("(1)", size=26, color=DIM).next_to(fin[0], RIGHT, buff=0.3), T("(2)", size=26, color=DIM).next_to(fin[1], RIGHT, buff=0.3))
        self.at("18.24s")
        self.play(FadeIn(tags), Indicate(fin, color=INK, scale_factor=1.03), run_time=0.5)
        self.finish()
