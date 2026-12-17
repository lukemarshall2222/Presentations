import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *


# along the line through A = (1, 0, 0) with U = (u, 0, 0): |G| = 1/(1+u)^2, G(A)+L1 = 1+u, G(A)+L2 = 1-2u
def g(u):
    return 1 / (1 + u) ** 2


def l1(u):
    return 1 + u


def l2(u):
    return 1 - 2 * u


def rel(f, u):
    return abs(f(u) - g(u)) / g(u)


assert abs(g(0.1) - 0.8264) < 1e-4
assert round(rel(l1, 0.1), 2) == 0.33 and round(rel(l2, 0.1), 2) == 0.03
assert round(rel(l1, 0.01), 2) == 0.03 and round(rel(l2, 0.01), 4) == 0.0003
assert abs(l1(0.1) - g(0.1) - 0.274) < 1e-3 and abs(l1(0.01) - g(0.01) - 0.0297) < 1e-4
assert abs(rel(l2, 0.1) / rel(l2, 0.01) - 106) < 1      # the voice's "a hundred times"

K = 0.1        # the zoom


class F33(BaseMC):
    """S15.4 W: (c), sort the terms. MovingCameraScene x10 zoom (the video's only camera move)."""

    def to_frame(self, m):
        """Place a mobject built in default-frame coordinates into the current (zoomed) camera frame."""
        f = self.camera.frame
        k = f.width / self._W0
        return m.scale(k, scale_stroke=True, about_point=self._C0).shift(f.get_center() - self._C0)

    def construct(self):
        c = card_p12()
        c.as_strip(keep=[6], lit=[6])
        self.add(c)
        self.play(c.to_strip(keep=[7, 8], rows=[[7, 8]]), run_time=0.5)
        top = c.strip_bottom - 0.2
        x0 = -6.3
        S = 30
        # formula (1), with the bracket multiplied out
        f1 = X("G(A + U) =", r"\|A\|^{-3}(A + U)", r"- \tfrac32(\|A\|^2 + \theta_1)^{-5/2}", "u", "(A + U)", size=S, color=INK)
        f1.move_to([x0, top - 0.35, 0], aligned_edge=LEFT)
        t1 = T("(1)", size=24, color=DIM).next_to(f1, RIGHT, buff=0.3)
        self.play(FadeIn(f1), FadeIn(t1), run_time=0.5)
        self.at("2.08s")
        self.play(f1[1].animate.set_color(AMBER), run_time=0.4)
        s1a = X(r"\|A\|^{-3}A = G(A)", size=28, color=AMBER).next_to(f1[1], DOWN, buff=0.3).align_to(f1[1], LEFT)
        self.at("5.12s")
        self.play(TransformFromCopy(f1[1], s1a), run_time=0.6)
        s1b = X(r"\|A\|^{-3}U = L_1(U)", size=28, color=AMBER).next_to(s1a, RIGHT, buff=0.4)
        self.at("6.32s")
        self.play(FadeIn(s1b, shift=0.1 * RIGHT), run_time=0.5)
        rest1 = VGroup(f1[2], f1[3], f1[4])
        large = note("large").set_color(RED).next_to(s1b, RIGHT, buff=0.45)
        self.at("7.44s")
        self.play(rest1.animate.set_color(RED), FadeIn(large), run_time=0.5)
        ru = Circle(radius=0.2).set_stroke(AMBER, 3).move_to(f1[3])
        self.at("8.56s")
        self.play(Create(ru), run_time=0.4)
        bnd = VGroup(X(r"|u| \le (2\|A\| + \|U\|)\|U\|", size=28, color=INK), note("order ‖U‖")).arrange(RIGHT, buff=0.25)
        bnd.next_to(s1a, DOWN, buff=0.25).align_to(s1a, LEFT)
        self.at("10.40s")
        self.play(FadeIn(bnd), run_time=0.5)

        # formula (2)
        f2 = X("G(A + U) =", r"\|A\|^{-3}(A + U)", r"- \tfrac32\|A\|^{-5}", r"(2A\cdot U", r"+ \|U\|^2)(A + U)",
               r"+ \tfrac{15}{8}(\|A\|^2 + \theta_2)^{-7/2}u^2(A + U)", size=28, color=INK)
        f2.move_to([x0, top - 2.3, 0], aligned_edge=LEFT)
        t2 = T("(2)", size=24, color=DIM).next_to(f2, RIGHT, buff=0.25)
        self.at("s2")
        self.play(FadeIn(f2), FadeIn(t2), run_time=0.5)
        self.at("13.44s")
        self.play(f2[3].animate.set_color(AMBER), run_time=0.4)
        piece = X(r"-\frac{3(A\cdot U)A}{\|A\|^5}", size=28, color=AMBER).next_to(VGroup(f2[2], f2[3]), DOWN, buff=0.3)
        self.at("16.28s")
        self.play(TransformFromCopy(VGroup(f2[2], f2[3]), piece), run_time=0.6)
        s2 = X(r"\|A\|^{-3}A = G(A),", r"\quad \|A\|^{-3}U", r"-\frac{3(A\cdot U)A}{\|A\|^5}", r"= L_2(U)", size=28, color=GREEN)
        s2.next_to(f2, DOWN, buff=0.3).align_to(f2[1], LEFT)
        s2[2].set_color(AMBER)
        self.at("17.20s")
        self.play(ReplacementTransform(piece, s2[2]), FadeIn(s2[0]), FadeIn(s2[1]), FadeIn(s2[3]), run_time=0.6)
        self.at("19.04s")
        self.play(VGroup(f2[4], f2[5]).animate.set_color(GREEN), run_time=0.5)
        tags = VGroup(*[card(X(t, size=26, color=GREEN), pad=0.07, color=GREEN, r=0.06, stroke=1.4) for t in (r"\|U\|^2", r"(A\cdot U)U", "u^2")]).arrange(RIGHT, buff=0.2)
        small = note("small, order ‖U‖²").set_color(GREEN)
        tg = VGroup(tags, small).arrange(RIGHT, buff=0.3).next_to(s2, DOWN, buff=0.25).align_to(s2, LEFT)
        self.at("20.96s")
        self.play(LaggedStart(*[FadeIn(t, shift=0.1 * UP) for t in tags], lag_ratio=0.3), FadeIn(small), run_time=0.7)

        # "So": the formulas shrink to the left; the graph along the line through A = (1, 0, 0)
        formulas = VGroup(f1, t1, s1a, s1b, large, ru, bnd, f2, t2, s2, tags, small)
        ax = Axes(x_range=[-0.1, 0.25, 0.1], y_range=[0.6, 1.4, 0.2], x_length=4.375, y_length=4.0,
                  axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False, "include_tip": False})
        ax.shift(np.array([2.35, -0.35, 0]) - ax.c2p(0, 1))
        cg = ax.plot(g, x_range=[-0.1, 0.25, 0.0005]).set_stroke(AMBER, 4)
        c1 = DashedVMobject(ax.plot(l1, x_range=[-0.1, 0.25, 0.05]), num_dashes=30).set_stroke(RED, 3.5)
        c2 = ax.plot(l2, x_range=[-0.1, 0.2, 0.05]).set_stroke(GREEN, 3.5)
        ul = X("u", size=28, color=PAPER).next_to(ax.x_axis.get_end(), RIGHT, buff=0.1)
        labs = VGroup(X(r"\frac{1}{(1 + u)^2}", size=26, color=AMBER).next_to(ax.c2p(0.25, g(0.25)), RIGHT, buff=0.15).shift(0.35 * UP),
                      X("1 + u", size=28, color=RED).next_to(ax.c2p(0.25, l1(0.25)), DOWN, buff=0.15),
                      X("1 - 2u", size=28, color=GREEN).move_to(ax.c2p(0.12, 0.76), aligned_edge=UR).shift(0.35 * DOWN))
        assert labs[0].get_right()[0] <= SAFE_X
        # the conclusion, at a readable size, replaces the long formulas at the left
        sm = VGroup(
            VGroup(T("(1)", size=26, color=DIM), X(r"G(A) + L_1(U) +", r"\text{large}", size=32, color=INK)).arrange(RIGHT, buff=0.2),
            note("large: order ‖U‖").set_color(RED),
            VGroup(T("(2)", size=26, color=DIM), X(r"G(A) + L_2(U) +", r"\text{small}", size=32, color=INK)).arrange(RIGHT, buff=0.2),
            note("small: order ‖U‖²").set_color(GREEN)).arrange(DOWN, buff=0.14, aligned_edge=LEFT)
        sm[0][1][1].set_color(RED)
        sm[2][1][1].set_color(GREEN)
        sm[1].shift(0.55 * RIGHT)
        sm[3].shift(0.55 * RIGHT)
        sm.move_to([x0, top - 0.3, 0], aligned_edge=UL)
        cap = note("along A = (1, 0, 0), U = (u, 0, 0)").next_to(sm, DOWN, buff=0.3).align_to(sm, LEFT)
        for m in (ax, cg, c1, c2):
            m.set_z_index(-2)
        self.at("22.08s")
        smA, smB = VGroup(sm[0], sm[1]), VGroup(sm[2], sm[3])
        self.play(ReplacementTransform(VGroup(f1, t1, s1a, s1b, large, ru, bnd), smA),
                  ReplacementTransform(VGroup(f2, t2, s2, tags, small), smB), run_time=0.6)
        formulas = VGroup(sm, cap)
        self.play(Create(ax), Create(cg), Create(c1), Create(c2), FadeIn(ul), FadeIn(labs), FadeIn(cap), run_time=self.fit(1.0, "24.00s"))
        u1 = 0.1
        gap1 = Line(ax.c2p(u1, g(u1)), ax.c2p(u1, l1(u1))).set_stroke(RED, 7)
        gt1 = N("0.33", size=24, color=RED).next_to(gap1, RIGHT, buff=0.12)   # right of the bar, clear of the tangent line
        self.at("24.00s")
        self.play(Create(gap1), FadeIn(gt1), run_time=0.4)
        gap2 = Line(ax.c2p(u1, l2(u1)), ax.c2p(u1, g(u1))).set_stroke(GREEN, 7)
        gt2 = N("0.03", size=24, color=GREEN).next_to(gap2, LEFT, buff=0.1).shift(0.3 * DOWN)
        rn = VGroup(note("relative errors,"), note("‖G − approximation‖ / ‖G‖")).arrange(DOWN, buff=0.06, aligned_edge=LEFT)
        rn.next_to(cap, DOWN, buff=0.25).align_to(cap, LEFT)
        ut = X(r"u = 1/10", size=28, color=PAPER).next_to(ax.c2p(u1, l1(u1)), UP, buff=0.12)
        self.at("26.48s")
        self.play(Create(gap2), FadeIn(gt2), FadeIn(rn), FadeIn(ut), run_time=0.4)

        # s3: the zoom: x10 onto u = 0, strokes held, overlays pinned
        gap1.set_z_index(-1)
        gap2.set_z_index(-1)
        self.keep_stroke(ax, cg, c1, c2, gap1, gap2)
        back = bg_rect(VGroup(formulas, rn, Dot([x0, -2.15, 0], radius=0.01)), buff=0.15, opacity=1.0)
        self.remove(smA, smB, cap, rn)
        self.add(back, formulas, rn)
        back.set_z_index(2)
        for m in (self.chrome, self.chip, c, formulas, rn):
            m.set_z_index(3)
        self.bring_to_front(back, self.chrome, self.chip, c, formulas, rn)
        # a viewport: bands above the strip and below the graph hide the magnified curves there
        yb = min(c.strip_bottom - 0.05, back.get_top()[1])
        topband = Rectangle(width=16, height=4.2 - yb, stroke_width=0).set_fill(BG, 1).move_to([0, (4.2 + yb) / 2, 0])
        botband = Rectangle(width=16, height=4.2 - 2.45, stroke_width=0).set_fill(BG, 1).move_to([0, (-4.2 - 2.45) / 2, 0])
        for m in (topband, botband):
            m.set_z_index(2)
        self.add(topband, botband)
        self.bring_to_front(back, self.chrome, self.chip, c, formulas, rn)
        self.pin(c, back, formulas, rn, topband, botband)
        f = self.camera.frame
        P = ax.c2p(0, 1)
        self.at("s3")
        self.play(f.animate.scale(K).move_to(P), FadeOut(VGroup(gt1, gt2, ut, labs, ul)), run_time=1.6)
        u2 = 0.01
        w = 7 * K
        gap1b = Line(ax.c2p(u2, g(u2)), ax.c2p(u2, l1(u2))).set_stroke(RED, w)
        gap2b = Line(ax.c2p(u2, l2(u2)), ax.c2p(u2, g(u2))).set_stroke(GREEN, w)
        ut2 = X(r"u = 1/100", size=28, color=PAPER).scale(K).next_to(ax.c2p(u2, l1(u2)), UP, buff=0.3 * K).shift(0.5 * K * LEFT)   # clear of the rising dashes
        zl = note("zoomed ×10").set_z_index(4).scale(K).move_to(P + K * np.array([x0, -1.95, 0]), aligned_edge=LEFT)
        c1z = DashedVMobject(ax.plot(l1, x_range=[-0.075, 0.075, 0.05]), num_dashes=30).set_stroke(RED, 3.5 * K).set_z_index(-2)
        gap1b.set_z_index(-1)
        gap2b.set_z_index(-1)
        self.play(Create(gap1b), Create(gap2b), FadeIn(ut2), FadeIn(zl), FadeOut(c1), FadeIn(c1z), run_time=0.45)
        gt1b = N("0.03", size=24, color=RED).scale(K).next_to(ax.c2p(u2, l1(u2)), RIGHT, buff=0.25 * K).shift(0.4 * K * DOWN)   # right of the bar, clear of both lines
        self.at("30.40s")
        self.play(FadeIn(gt1b), run_time=0.4)
        gt2b = VGroup(N("0.0003", size=24, color=GREEN), X(r"\div 100", size=28, color=GREEN)).arrange(RIGHT, buff=0.25).scale(K)
        gt2b.next_to(ax.c2p(u2, g(u2)), RIGHT, buff=0.25 * K).shift(0.4 * K * UP)
        self.at("31.12s")
        self.play(FadeIn(gt2b), run_time=0.4)

        bn = self.to_frame(banner("Keep one more Taylor term, and the error falls from the size of the step to its square.")).set_z_index(4)
        self.at("s4")
        self.play(FadeIn(bn, shift=0.2 * K * UP), run_time=0.6)
        self.finish()
