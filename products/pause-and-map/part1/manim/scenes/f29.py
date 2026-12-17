import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *
from fractions import Fraction as Fr

# one variable, for example: y = x^2, tangent at a = 1 is y = 2x - 1; at x = 3/2 the gap is 1/4 = (1/2)^2
A1, XH = Fr(1), Fr(3, 2)
assert XH ** 2 - (2 * XH - 1) == Fr(1, 4) == (XH - A1) ** 2


class F29(Base):
    """S14.2 W: expand the square. g laid over the expansion like a stencil."""

    def construct(self):
        c = card_p11()
        self.add(c)
        self.play(c.to_strip(keep=[0, 1, 2, 3, 4, 5]), glow_anim(self.chip, 2, run_time=0.45), run_time=0.45)
        top = c.strip_bottom - 0.2
        x0 = -6.3
        l0 = X("X = A + U", size=38, color=INK).move_to([x0, top - 0.35, 0], aligned_edge=LEFT)
        self.at("0.64s")
        self.play(Write(l0), run_time=0.6)
        l1 = X(r"f(X) = \|A + U\|^2", "=", r"\|A\|^2", r"+ 2A\cdot U", r"+ \|U\|^2", size=38, color=INK)
        l1.move_to([x0, top - 1.3, 0], aligned_edge=LEFT)
        self.at("3.12s")
        self.play(Write(l1[0]), run_time=0.6)
        for key, i in (("4.08s", (1, 2)), ("5.76s", (3,)), ("7.72s", (4,))):
            self.at(key)
            self.play(*[FadeIn(l1[j], shift=0.15 * DOWN) for j in i], run_time=0.45)

        # s2: the stencil: g's formula on a translucent lilac card slides down over the first two terms
        cov = VGroup(l1[2], l1[3])
        gtx = X(r"\|A\|^2 + 2A\cdot U", size=38, color=INK).move_to(cov)
        sten = RoundedRectangle(corner_radius=0.1, width=cov.width + 0.1, height=cov.height + 0.3).set_stroke(LILAC, 2.5).set_fill(LILAC, 0.35)
        sten.move_to(cov)
        gl = X("g(X)", size=30, color=LILAC).next_to(sten, UP, buff=0.08)
        stencil = VGroup(sten, gtx, gl).shift(0.95 * UP)
        self.at("9.48s")
        self.play(FadeIn(stencil, shift=0.2 * DOWN), run_time=0.35)
        self.play(stencil.animate.shift(0.95 * DOWN), run_time=self.fit(0.5, "10.40s"))
        ck = check(s=0.28).next_to(gl, RIGHT, buff=0.15)
        self.at("10.40s")
        self.play(FadeIn(ck, scale=1.5), run_time=0.3)

        # s3: the one uncovered term lifts out: f - g = ||U||^2
        res = X(r"f - g", "=", r"\|U\|^2", size=40, color=INK).move_to([x0, top - 2.3, 0], aligned_edge=LEFT)
        tag_a = T("(a)", size=26, color=DIM).next_to(res, LEFT, buff=0.15)
        res.shift((tag_a.width + 0.35) * RIGHT)
        tag_a.next_to(res, LEFT, buff=0.35)
        bxa = answer_box(res)
        self.at("12.48s")
        self.play(TransformFromCopy(l1[4], res[2], path_arc=-PI / 4), FadeIn(res[0:2]), FadeIn(tag_a), run_time=0.7)
        self.play(Create(bxa), run_time=0.3)
        self.sfx("pop", -0.3, gain=-14)

        # s4: (b)
        b1 = X(r"\|U\| < 10^{-2}", size=38, color=BLUE).move_to([x0, top - 3.2, 0], aligned_edge=LEFT)
        tag_b = T("(b)", size=26, color=DIM)
        b1.shift((0.6) * RIGHT)
        tag_b.next_to(b1, LEFT, buff=0.15)
        self.at("16.08s")
        self.play(FadeIn(tag_b), Write(b1), run_time=0.6)
        b2 = X(r"\Rightarrow\ \|U\|^2 < 10^{-4}", size=38, color=AMBER).next_to(b1, RIGHT, buff=0.3)
        ckb = check(s=0.3).next_to(b2, RIGHT, buff=0.2)
        self.at("17.16s")
        self.play(Write(b2), run_time=0.6)
        self.play(FadeIn(ckb, scale=1.5), run_time=0.3)

        # s5: one variable: a parabola and its tangent line (for example, a = 1)
        ax = Axes(x_range=[0, 2, 1], y_range=[-0.5, 4, 1], x_length=3.7, y_length=3.0,
                  axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False, "include_tip": False})
        ax.move_to([4.45, -0.55, 0])
        par = ax.plot(lambda x: x * x, x_range=[0, 1.85]).set_stroke(AMBER, 3.5)
        leg = VGroup(X("y = x^2", size=28, color=AMBER), X("y = 2x - 1", size=28, color=TEAL),
                     note("for example, a = 1")).arrange(DOWN, buff=0.08, aligned_edge=LEFT)
        leg.move_to(ax.c2p(0.04, 4.0), aligned_edge=UL)
        assert ax.p2c(leg.get_corner(DR))[0] ** 2 + 0.1 < ax.p2c(leg.get_corner(DR))[1]      # the legend clears the parabola
        self.at("21.04s")
        self.play(Create(ax), Create(par), FadeIn(leg[0]), run_time=0.7)
        tan = ax.plot(lambda x: 2 * x - 1, x_range=[0.25, 1.95]).set_stroke(TEAL, 3.5)
        self.at("22.00s")
        self.play(Create(tan), FadeIn(leg[1:]), run_time=0.6)
        xh = float(XH)
        gap = Line(ax.c2p(xh, 2 * xh - 1), ax.c2p(xh, xh * xh)).set_stroke(RED, 6)
        self.at("23.36s")
        self.play(Create(gap), run_time=0.4)
        br = BraceBetweenPoints(ax.c2p(1, 0), ax.c2p(xh, 0), direction=DOWN, buff=0.05).set_color(PAPER)
        brl = X(r"h = \tfrac12", size=28, color=PAPER).next_to(br, DOWN, buff=0.06)
        tick = DashedLine(ax.c2p(1, 0), ax.c2p(1, 1), dash_length=0.06).set_stroke(DIM, 1.5)
        tick2 = DashedLine(ax.c2p(xh, 0), ax.c2p(xh, 2 * xh - 1), dash_length=0.06).set_stroke(DIM, 1.5)
        self.at("24.16s")
        self.play(FadeIn(br), FadeIn(brl), Create(tick), Create(tick2), run_time=0.35)
        gl2 = X(r"h^2 = \tfrac14", size=28, color=RED).next_to(gap, RIGHT, buff=0.25).shift(0.2 * DOWN)
        self.at("24.56s")
        self.play(FadeIn(gl2, shift=0.1 * LEFT), run_time=0.4)

        bn = banner("g is the linear approximation, and its error shrinks like the square of the step.")
        self.at("s6")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
