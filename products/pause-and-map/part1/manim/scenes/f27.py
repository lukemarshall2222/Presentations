import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *
from fractions import Fraction as Fr


def comp(x, y):
    """S^-1 L S (x, y) = (2x, x^2 + y^2 - 1) / (x^2 + (y + 1)^2)."""
    d = x * x + (y + 1) ** 2
    return (2 * x / d, (x * x + y * y - 1) / d)


ASIDE = [((Fr(0), Fr(1)), (Fr(0), Fr(0))), ((Fr(1), Fr(1)), (Fr(2, 5), Fr(1, 5))), ((Fr(-2), Fr(1, 2)), (Fr(-16, 25), Fr(13, 25)))]
for (p, q) in ASIDE:
    assert comp(*p) == q and q[0] ** 2 + q[1] ** 2 < 1
# the first coordinate keeps the sign of x (right half-plane onto itself); e.g. (1, -5) -> (2/17, 25/17), outside the disk
assert comp(Fr(1), Fr(-5)) == (Fr(2, 17), Fr(25, 17))

GY = 0.95
GX = [-4.2, -1.4, 1.4]
TV = np.array([4.6, -1.0, 0])
TU = 0.6


def gate(tex):
    b = RoundedRectangle(corner_radius=0.2, width=1.3, height=0.8).set_stroke(LILAC, 3).set_fill(LILAC, 0.1)
    return VGroup(b, X(tex, size=40, color=LILAC).move_to(b))


def tvp(x, y):
    return TV + TU * np.array([float(x), float(y), 0])


class F27(Base):
    """S13.3 W: follow the sign of x. A sign token passed through three gates."""

    def construct(self):
        c = card_p10()
        c.as_strip(keep=[1, 2, 3])
        self.add(c)
        gates = VGroup(*[gate(t).move_to([x, GY, 0]) for t, x in zip(("S", "L", r"S^{-1}"), GX)])
        tok = VGroup(Circle(radius=0.3).set_stroke(BLUE, 3).set_fill(BLUE, 0.25), X("+", size=40, color=BLUE)).move_to([-6.0, GY, 0]).set_z_index(3)
        tl = X("x > 0", size=30, color=BLUE).next_to(tok, DOWN, buff=0.15)
        self.play(FadeIn(gates, lag_ratio=0.2), FadeIn(tok), FadeIn(tl), run_time=0.6)
        fc = note("first coordinate").next_to(tok, UP, buff=0.15).align_to(tok, LEFT)
        self.at("0.88s")
        self.play(Indicate(tok, color=AMBER, scale_factor=1.25), FadeIn(fc), run_time=0.6)

        # s1: S
        fS = X(r"\frac{2x}{1 + x^2 + y^2}", size=34, color=INK).move_to([GX[0], 0.0, 0])
        self.at("3.20s")
        self.play(Write(fS), run_time=0.6)
        pos = X("> 0", size=30, color=AMBER).next_to(fS[0][3:], RIGHT, buff=0.12)
        self.at("4.48s")
        self.play(FadeIn(pos, shift=0.1 * LEFT), run_time=0.4)
        self.at("6.00s")
        self.play(tok.animate.move_to([(GX[0] + GX[1]) / 2, GY, 0]), run_time=0.9)
        # s2: L
        fL = X(r"(x,\ z,\ -y)", size=34, color=INK).move_to([GX[1], 0.0, 0])
        ringx = Circle(radius=0.2).set_stroke(AMBER, 3).move_to(fL[0][1])
        self.at("7.84s")
        self.play(Write(fL), run_time=0.4)
        self.play(Create(ringx), run_time=0.3)
        self.play(tok.animate.move_to([(GX[1] + GX[2]) / 2, GY, 0]), run_time=self.fit(0.6, "s3"))
        # s3: S^-1
        fI = X(r"\frac{s_1}{1 - s_3}", size=34, color=INK).move_to([GX[2], 0.0, 0])
        self.at("10.32s")
        self.play(Write(fI), run_time=0.6)
        pn = VGroup(X(r"1 - s_3 > 0", size=30, color=AMBER), note("(s₃ < 1 away from N)")).arrange(DOWN, buff=0.08)
        pn.next_to(fI, DOWN, buff=0.22)
        self.at("12.96s")
        self.play(FadeIn(pn), run_time=0.5)
        # s4: out of the last gate, still +
        self.at("15.12s")
        self.play(tok.animate.move_to([3.0, GY, 0]), run_time=0.7)
        self.play(Indicate(tok[1], color=BLUE, scale_factor=1.4), run_time=0.5)
        frame = Rectangle(width=5 * TU, height=2.6 * TU).set_stroke(SLATE, 1.5).move_to(TV)
        tax = VGroup(Line(tvp(-2.5, 0), tvp(2.5, 0)), Line(tvp(0, -1.3), tvp(0, 1.3))).set_stroke(AXIS, 2)
        tvl = note("the plane, from above").next_to(frame, UP, buff=0.1).align_to(frame, RIGHT)
        half = Rectangle(width=2.5 * TU, height=2.6 * TU).set_stroke(width=0).set_fill(BLUE, 0.3).move_to(tvp(1.25, 0))
        self.at("17.48s")
        self.play(FadeIn(frame), Create(tax), FadeIn(tvl), FadeIn(half), run_time=0.6)
        loop = CurvedArrow(tvp(0.7, 0.6), tvp(1.9, -0.6), angle=-1.6 * PI / 2, color=BLUE, tip_length=0.18).set_stroke(width=3.5)
        ans = T("the right half-plane goes onto itself", size=26, color=INK).move_to([-6.3, -0.95, 0], aligned_edge=LEFT)
        bx = answer_box(ans)
        self.at("18.64s")
        self.play(Create(loop), FadeIn(ans), run_time=0.6)
        self.play(Create(bx), run_time=0.3)
        self.sfx("pop", -0.3, gain=-14)

        # s5: aside: the whole formula, and the upper half-plane onto the unit disk
        fa = X(r"S^{-1}LS(x, y) = \frac{(2x,\ x^2 + y^2 - 1)}{x^2 + (y + 1)^2}", size=30, color=INK)
        fa.move_to([-6.3, -1.8, 0], aligned_edge=LEFT)
        fat = note("aside").next_to(fa, RIGHT, buff=0.25)
        self.at("23.44s")
        self.play(Write(fa), FadeIn(fat), run_time=0.8)
        upper = Rectangle(width=5 * TU, height=1.3 * TU).set_stroke(width=0).set_fill(TEAL, 0.25).move_to(tvp(0, 0.65))
        pts = VGroup(*[Dot(tvp(*p), radius=0.07, color=TEAL).set_z_index(3) for p, _ in ASIDE])
        self.at("24.48s")
        self.play(ReplacementTransform(half, upper), FadeOut(loop), FadeIn(pts), run_time=0.6)
        self.at("25.44s")
        self.play(*[d.animate.move_to(tvp(*q)) for d, (_, q) in zip(pts, ASIDE)], run_time=0.8)
        disk = Circle(radius=TU, arc_center=TV).set_stroke(AMBER, 3)
        self.at("26.40s")
        self.play(Create(disk), run_time=0.6)

        bn = banner("Turning the sphere moves the plane in ways that are hard to guess from the plane alone.")
        self.at("s6")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
