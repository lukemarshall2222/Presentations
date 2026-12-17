import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
from f07 import p3_pt, p3_axes, p3_dots, p3_note, SPOKES


def p3_strip():
    return strip("Problem 3: ", r"$r = 1/(a + b\cos\theta)$", ", with ", "$0 < b < a$", ", is an ellipse")


class F08(Base):
    """S4.2 W1: (a) into x and y. The bottom climbs up, r walks into both terms, one dot gives r and x away."""

    def construct(self):
        st = p3_strip()
        dock = polar_dock()
        axes, dots, fe = p3_axes(), p3_dots(), p3_note()
        self.add(st, dock, axes, dots, fe)
        x0 = QX + 0.2
        # r = 1 / (a + b cos theta), built by hand so the bottom can move on its own
        rr = X("r", "=", size=44, color=INK)
        num = X("1", size=44, color=INK)
        den = X(r"a + b\cos\theta", size=44, color=INK)
        bar = Line(ORIGIN, (den.width + 0.1) * RIGHT).set_stroke(INK, 2.2)
        rr.move_to([x0, 1.6, 0], aligned_edge=LEFT)
        bar.next_to(rr, RIGHT, buff=0.2)
        num.next_to(bar, UP, buff=0.1)
        den.next_to(bar, DOWN, buff=0.1)
        frac = VGroup(rr, num, bar, den)
        self.at("0.00s")
        self.play(Write(frac), glow(dock, 0), run_time=0.9)
        l1 = X("r", r"\,(a + b\cos\theta)", "=", "1", size=44, color=INK).move_to([x0, 1.6, 0], aligned_edge=LEFT)
        self.at("1.28s")
        self.play(ReplacementTransform(rr[0], l1[0]), ReplacementTransform(den, l1[1], path_arc=-PI / 2),
                  ReplacementTransform(rr[1], l1[2]), ReplacementTransform(num, l1[3]), FadeOut(bar), run_time=1.0)
        self.at("5.04s")
        self.play(VGroup(l1[2], l1[3]).animate.set_color(AMBER), run_time=0.4)
        self.play(VGroup(l1[2], l1[3]).animate.set_color(INK), run_time=self.fit(0.3, "s2"))

        # s2: r walks into both terms
        l2 = X("a", "r", "+", "b", "r", r"\cos\theta", "=", "1", size=44, color=INK).move_to([x0, 0.55, 0], aligned_edge=LEFT)
        self.at("6.32s")
        self.play(FadeIn(l2[0]), TransformFromCopy(l1[0], l2[1], path_arc=PI / 3), run_time=0.7)
        self.at("7.44s")
        self.play(FadeIn(l2[2]), FadeIn(l2[3]), FadeIn(l2[5]), TransformFromCopy(l1[0], l2[4], path_arc=PI / 3), run_time=0.7)
        self.at("8.88s")
        self.play(FadeIn(l2[6]), FadeIn(l2[7]), run_time=0.4)

        # s3: one dot gives r and x away
        a135 = math.radians(135)
        r135 = SPOKES[3]
        P = p3_pt(r135 * math.cos(a135), r135 * math.sin(a135))
        O = p3_pt(0, 0)
        arm = Line(O, P).set_stroke(TEAL, 5)
        self.at("10.40s")
        self.play(Create(arm), dots[3].animate.set_color(INK), run_time=0.5)
        arml = X(r"r = \sqrt{x^2+y^2}", size=30, color=TEAL).next_to(P, UP, buff=0.12).shift(0.2 * RIGHT)
        l3 = X("a", r"\sqrt{x^2+y^2}", "+", "b", r"r\cos\theta", "=", "1", size=44, color=INK).move_to(l2, aligned_edge=LEFT)
        self.at("11.12s")
        self.play(FadeIn(arml), ReplacementTransform(l2[0], l3[0]), ReplacementTransform(l2[1], l3[1]),
                  ReplacementTransform(l2[2], l3[2]), ReplacementTransform(l2[3], l3[3]),
                  ReplacementTransform(VGroup(l2[4], l2[5]), l3[4]), ReplacementTransform(l2[6], l3[5]),
                  ReplacementTransform(l2[7], l3[6]), run_time=0.8)
        foot = p3_pt(r135 * math.cos(a135), 0)
        drop = DashedLine(P, foot, dash_length=0.08).set_stroke(PAPER, 2.2)
        self.at("13.68s")
        self.play(Create(drop), run_time=0.4)
        footl = X(r"x = r\cos\theta", size=30, color=PAPER).next_to(foot, DOWN, buff=0.15)
        self.at("14.24s")
        self.play(FadeIn(footl), run_time=0.4)
        l4 = X("a", r"\sqrt{x^2+y^2}", "+", "b", "x", "=", "1", size=44, color=INK).move_to(l2, aligned_edge=LEFT)
        self.at("15.28s")
        self.play(*[ReplacementTransform(l3[i], l4[i]) for i in range(7)], run_time=0.6)
        ok = check().next_to(l4, RIGHT, buff=0.35)
        tag = X("(a)", size=40, color=GREEN).next_to(ok, RIGHT, buff=0.2)
        self.at("16.44s")
        self.play(l4.animate.set_color(GREEN), Create(ok), FadeIn(tag), run_time=0.6)
        self.finish()
