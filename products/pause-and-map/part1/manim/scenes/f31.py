import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *
from fractions import Fraction as Fr

assert Fr(-3, 2) * Fr(-5, 2) == Fr(15, 4) and Fr(1, 2) * Fr(15, 4) == Fr(15, 8)


class F31(Base):
    """S15.2 W: (a), Taylor in one variable. Each exponent drops down in front, and the next one takes its place."""

    def construct(self):
        c = card_p12()
        self.add(c)
        self.play(c.to_strip(keep=[3, 4, 5], rows=[[3, 4, 5]]), glow_anim(self.chip, 3, run_time=0.6), run_time=0.6)
        top = c.strip_bottom - 0.25
        x0, x1 = -6.3, -0.75
        S = 34
        h1 = X(r"h(u) = (a^2 + u)", r"^{-3/2}", size=S, color=INK).move_to([x0, top - 0.4, 0], aligned_edge=LEFT)
        self.at("1.04s")
        self.play(Write(h1), run_time=0.7)
        h0 = X(r"h(0) = (a^2)^{-3/2} = a^{-3}", size=S, color=INK).move_to([x0, top - 1.2, 0], aligned_edge=LEFT)
        self.at("2.72s")
        self.play(Write(h0), run_time=0.7)

        # the device: the exponent falls down in front, and the power steps on
        hp = X(r"h'(u) =", r"-\tfrac32", r"(a^2 + u)", r"^{-5/2}", size=S, color=INK).move_to([x0, top - 2.0, 0], aligned_edge=LEFT)
        hp[1].set_color(AMBER)
        self.at("5.76s")
        self.play(FadeIn(hp[0]), TransformFromCopy(h1[1], hp[1], path_arc=-PI / 2), run_time=0.7)
        self.at("6.72s")
        self.play(FadeIn(hp[2]), TransformFromCopy(h1[1], hp[3]), run_time=0.6)
        hpp = X(r"h''(u) =", r"\left(-\tfrac32\right)", r"\left(-\tfrac52\right)", r"(a^2 + u)", r"^{-7/2}", size=S, color=INK)
        hpp.move_to([x0, top - 2.85, 0], aligned_edge=LEFT)
        hpp[1].set_color(AMBER)
        hpp[2].set_color(AMBER)
        self.at("8.88s")
        self.play(FadeIn(hpp[0]), TransformFromCopy(hp[1], hpp[1]), TransformFromCopy(hp[3], hpp[2], path_arc=-PI / 2),
                  FadeIn(hpp[3]), FadeIn(hpp[4]), run_time=0.8)
        hpp2 = X(r"h''(u) =", r"\tfrac{15}{4}", r"(a^2 + u)", r"^{-7/2}", size=S, color=INK).move_to(hpp, aligned_edge=LEFT)
        hpp2[1].set_color(AMBER)
        self.at("10.00s")
        self.play(ReplacementTransform(hpp[0], hpp2[0]), ReplacementTransform(VGroup(hpp[1], hpp[2]), hpp2[1]),
                  ReplacementTransform(hpp[3], hpp2[2]), ReplacementTransform(hpp[4], hpp2[3]), run_time=0.7)

        # s2: Taylor with the first derivative
        S2 = 32
        t1 = X(r"h(u) = h(0) + h'(\theta_1)u", size=S2, color=INK).move_to([x1, top - 0.4, 0], aligned_edge=LEFT)
        self.at("11.60s")
        self.play(Write(t1), run_time=0.7)
        i0 = np.array([x1 + 4.75, top - 0.4, 0])
        Li = 1.6
        iv = VGroup(Line(i0, i0 + Li * RIGHT).set_stroke(PAPER, 3),
                    Line(i0 + 0.09 * DOWN, i0 + 0.09 * UP).set_stroke(PAPER, 3),
                    Line(i0 + Li * RIGHT + 0.09 * DOWN, i0 + Li * RIGHT + 0.09 * UP).set_stroke(PAPER, 3),
                    N("0", size=22, color=PAPER).next_to(i0, DOWN, buff=0.12),
                    X("u", size=28, color=PAPER).next_to(i0 + Li * RIGHT, DOWN, buff=0.1))
        th1 = Dot(i0 + 0.58 * Li * RIGHT, radius=0.08, color=AMBER)
        th1l = X(r"\theta_1", size=28, color=AMBER).next_to(th1, UP, buff=0.1)
        self.at("13.44s")
        self.play(FadeIn(iv), FadeIn(th1, scale=2), FadeIn(th1l), run_time=0.5)
        f1 = X(r"= a^{-3} - \tfrac32(a^2 + \theta_1)^{-5/2}u", size=S2, color=INK).move_to([x1 + 0.55, top - 1.2, 0], aligned_edge=LEFT)
        ck1 = check(s=0.28).next_to(f1, RIGHT, buff=0.2)
        self.at("14.80s")
        self.play(Write(f1), run_time=0.6)
        self.play(FadeIn(ck1, scale=1.5), run_time=0.25)

        # s3: Taylor with the second derivative
        t2 = X(r"h(u) = h(0) + h'(0)u + \tfrac12 h''(\theta_2)u^2", size=S2, color=INK).move_to([x1, top - 2.0, 0], aligned_edge=LEFT)
        self.at("15.84s")
        self.play(Write(t2), run_time=0.8)
        f2 = X("=", "a^{-3}", r"- \tfrac32 a^{-5}u", r"+ \tfrac{15}{8}(a^2 + \theta_2)^{-7/2}u^2", size=S2, color=INK)
        f2.move_to([x1 + 0.55, top - 2.85, 0], aligned_edge=LEFT)
        dots = X(r"+ \dots", size=S2, color=INK).move_to(f2[3], aligned_edge=LEFT)
        self.at("18.80s")
        self.play(Write(f2[0:3]), FadeIn(dots), run_time=0.7)
        half = X(r"\tfrac12\cdot\tfrac{15}{4}", size=S2, color=AMBER).next_to(f2[3], DOWN, buff=0.3).align_to(f2[3], LEFT)
        self.at("19.92s")
        self.play(FadeIn(half, shift=0.1 * UP), run_time=0.5)
        ck2 = check(s=0.28).next_to(f2, RIGHT, buff=0.2)
        self.at("22.24s")
        self.play(ReplacementTransform(VGroup(dots, half), f2[3]), run_time=0.45)
        self.play(FadeIn(ck2, scale=1.5), run_time=0.2)
        self.finish()
