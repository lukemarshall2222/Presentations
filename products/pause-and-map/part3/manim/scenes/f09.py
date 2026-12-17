import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
from f07 import p3_pt, p3_axes, p3_dots, p3_note, P3_U
from f08 import p3_strip

# a = 2, b = 1: alpha = -1/3, c = 2/3, d = 1/sqrt 3, foci at 0 and -2/3
A, B = 2.0, 1.0
AL, CC, DD = -B / (A * A - B * B), A / (A * A - B * B), 1 / math.sqrt(A * A - B * B)
assert abs(AL + 1 / 3) < 1e-12 and abs(CC - 2 / 3) < 1e-12 and abs(DD - 1 / math.sqrt(3)) < 1e-12
assert abs(math.sqrt(CC ** 2 - DD ** 2) - 1 / 3) < 1e-12
for th in np.linspace(0, TAU, 50):
    r = 1 / (A + B * math.cos(th))
    x, y = r * math.cos(th), r * math.sin(th)
    assert abs((x - AL) ** 2 / CC ** 2 + y ** 2 / DD ** 2 - 1) < 1e-9


class F09(Base):
    """S4.3 W2: (b) complete the square. Showpiece: TracedPath (the video's only one): an arm from the focus
    traces r = 1/(2 + cos theta) onto the dashed Cartesian ellipse."""

    def construct(self):
        st = p3_strip()
        dock = polar_dock()
        x0 = QX + 0.2
        S = 38
        L0 = X(r"a\sqrt{x^2+y^2}", "+", "bx", "=", "1", size=S, color=INK).move_to([x0, 1.95, 0], aligned_edge=LEFT)
        self.add(st, dock, L0)
        L0b = X(r"a\sqrt{x^2+y^2}", "=", "1", "-", "bx", size=S, color=INK).move_to(L0, aligned_edge=LEFT)
        self.at("0.64s")
        self.play(ReplacementTransform(L0[0], L0b[0]), ReplacementTransform(L0[2], L0b[4], path_arc=-PI * 0.8),
                  ReplacementTransform(L0[1], L0b[3]), ReplacementTransform(L0[3], L0b[1]), ReplacementTransform(L0[4], L0b[2]),
                  run_time=self.fit(1.4, "2.16s", margin=0.0))
        # s2: square both sides
        L0c = X(r"\big(a\sqrt{x^2+y^2}\big)^2", "=", r"\big(1 - bx\big)^2", size=S, color=INK).move_to(L0, aligned_edge=LEFT)
        self.at("3.20s")
        self.play(ReplacementTransform(L0b[0], L0c[0]), ReplacementTransform(L0b[1], L0c[1]),
                  ReplacementTransform(VGroup(*L0b[2:]), L0c[2]), run_time=0.5)
        sq1 = VGroup()
        sq2 = VGroup()
        L0b = L0c
        L1 = X(r"a^2(x^2+y^2)", "=", "1", "-", "2bx", "+", "b^2x^2", size=S, color=INK).move_to([x0, 1.2, 0], aligned_edge=LEFT)
        self.at("3.92s")
        self.play(Write(L1), run_time=self.fit(0.9, "s3"))
        # s3: collect terms
        L2 = X(r"(a^2-b^2)", "x^2", r"+\,2bx", r"+\,a^2y^2", "=", "1", size=S, color=INK).move_to([x0, 0.45, 0], aligned_edge=LEFT)
        rs = reason("move b²x² across, collect").next_to(L2, RIGHT, buff=0.4)
        self.at("6.48s")
        self.play(TransformFromCopy(L1[6], L2[0], path_arc=PI / 3), FadeIn(rs), run_time=0.8)
        self.at("8.48s")
        self.play(FadeIn(L2[1]), run_time=0.4)
        self.at("9.80s")
        self.play(FadeIn(L2[2]), run_time=0.4)
        self.at("11.24s")
        self.play(FadeIn(L2[3]), run_time=0.4)
        self.at("13.16s")
        self.play(FadeIn(L2[4]), FadeIn(L2[5]), run_time=0.4)
        # s4: complete the square, then divide by the right side
        L3 = X(r"(a^2-b^2)\Big(x + \dfrac{b}{a^2-b^2}\Big)^2", "+", "a^2y^2", "=", r"\dfrac{a^2}{a^2-b^2}", size=S, color=INK)
        L3.move_to([x0, -0.5, 0], aligned_edge=LEFT)
        add = mixed("add ", r"$\tfrac{b^2}{a^2-b^2}$", " to both sides", size=18, color=AMBER, slant=ITALIC)
        add.next_to(L3, DOWN, buff=0.12).align_to(L3, LEFT)
        self.at("14.32s")
        self.play(FadeOut(rs), VGroup(L0b, sq1, sq2, L1).animate.set_opacity(0.4), Write(L3), FadeIn(add),
                  Flash(L3[4], color=AMBER, line_length=0.2, flash_radius=0.55), run_time=self.fit(1.2, "16.08s"))
        self.play(add.animate.set_color(DIM), run_time=self.fit(0.3, "16.08s", margin=0))
        rhs = L3[4].copy()
        L4 = X(r"\dfrac{(x-\alpha)^2}{c^2}", "+", r"\dfrac{y^2}{d^2}", "=", "1", size=S + 2, color=INK).move_to([x0, -1.65, 0], aligned_edge=LEFT)
        div = reason("divide by the right side").next_to(L4, RIGHT, buff=0.4)
        self.at("16.08s")
        self.play(rhs.animate.move_to(L4.get_center()).set_color(AMBER), FadeIn(div), run_time=self.fit(1.2, "17.36s"))
        self.at("17.36s")
        self.play(ReplacementTransform(rhs, L4), L2.animate.set_opacity(0.4), run_time=0.8)

        # s5: the answer box builds
        self.at("s5")
        self.play(FadeOut(VGroup(L0b, sq1, sq2, L1, L2, L3, add, div)), L4.animate.move_to([x0, 1.65, 0], aligned_edge=LEFT),
                  run_time=self.fit(0.5, "18.60s", margin=0))
        r1 = X(r"\alpha = -\dfrac{b}{a^2-b^2},\quad \beta = 0", size=S, color=INK)
        r2 = X(r"c = \dfrac{a}{a^2-b^2},", size=S, color=INK)
        r3 = X(r"d = \dfrac{1}{\sqrt{a^2-b^2}}", size=S, color=INK)
        r23 = VGroup(r2, r3).arrange(RIGHT, buff=0.45)
        rows = VGroup(r1, r23).arrange(DOWN, buff=0.3, aligned_edge=LEFT).move_to([x0 + 0.25, -0.17, 0], aligned_edge=LEFT)
        box = answer_box(rows, buff=0.22)
        self.at("18.60s")
        self.play(Create(box), FadeIn(r1), run_time=0.7)
        self.at("22.72s")
        self.play(FadeIn(r2), run_time=0.5)
        self.at("26.24s")
        self.play(FadeIn(r3), run_time=0.5)

        # s6: a = 2, b = 1 on the plane with the eight dots
        axes, dots, fe = p3_axes(), p3_dots(), p3_note()
        self.at("s6")
        self.play(FadeIn(axes), FadeIn(dots), FadeIn(fe), run_time=0.6)
        nums = X(r"\alpha = -\tfrac13,", r"\quad c = \tfrac23,", r"\quad d = \tfrac{1}{\sqrt3}", size=S, color=PAPER)
        nums.move_to([x0 + 0.25, -1.86, 0], aligned_edge=LEFT)
        nbox = SurroundingRectangle(nums, color=SLATE, buff=0.16, corner_radius=0.1, stroke_width=2)
        ab = X("a = 2,\ b = 1", size=30, color=DIM).next_to(nbox, RIGHT, buff=0.25)
        self.at("29.20s")
        self.play(FadeIn(ab), Create(nbox), FadeIn(nums[0], shift=0.2 * DOWN), run_time=0.6)
        self.at("30.48s")
        self.play(FadeIn(nums[1:], shift=0.2 * DOWN), run_time=0.6)
        ell = Ellipse(width=2 * CC * P3_U, height=2 * DD * P3_U).move_to(p3_pt(AL, 0))
        dell = DashedVMobject(ell, num_dashes=48).set_stroke(SLATE, 2.5)
        self.at("31.68s")
        self.play(Create(dell), run_time=0.7)
        cen = dot(p3_pt(AL, 0), color=INK, r=0.065)
        b1 = BraceBetweenPoints(p3_pt(AL - CC, 0), p3_pt(AL, 0), direction=UP, buff=0.05).set_color(TEAL)
        b1.shift(DD * P3_U * UP + 0.02 * UP)
        b1l = X(r"\tfrac23", size=30, color=TEAL).next_to(b1, UP, buff=0.06)
        b2 = BraceBetweenPoints(p3_pt(AL, 0), p3_pt(AL, DD), direction=LEFT, buff=0.05).set_color(TEAL)
        b2.shift(-CC * P3_U * RIGHT)
        b2l = X(r"\tfrac{1}{\sqrt3}", size=30, color=TEAL).next_to(b2, LEFT, buff=0.06)
        self.at("32.48s")
        self.play(FadeIn(cen, scale=2.5), GrowFromCenter(b1), GrowFromCenter(b2), FadeIn(b1l), FadeIn(b2l), run_time=0.6)

        # the showpiece: an arm from the origin turns once, keeping length 1/(2 + cos theta); its tip lays a trail
        O = p3_pt(0, 0)

        def tip(th):
            r = 1 / (A + B * math.cos(th))
            return p3_pt(r * math.cos(th), r * math.sin(th))
        arm = Line(O, tip(0)).set_stroke(AMBER, 4)
        trail = TracedPath(arm.get_end, stroke_color=AMBER, stroke_width=4.5)
        self.add(trail, arm)
        self.at("34.08s")
        self.play(UpdateFromAlphaFunc(arm, lambda m, a: m.put_start_and_end_on(O, tip(TAU * a))), run_time=1.9, rate_func=linear)
        trail.clear_updaters()

        # s7: the takeaway; the focus and an orbit (illustration)
        bn = banner("This polar curve is an ellipse with a focus at the origin:", "the shape of a planet's orbit.", size=20)
        self.at("s7")
        self.play(FadeOut(arm), FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        sun = VGroup(Dot(O, radius=0.09, color=AMBER),
                     *[Line(O + 0.14 * np.array([math.cos(k * PI / 4), math.sin(k * PI / 4), 0]),
                            O + 0.24 * np.array([math.cos(k * PI / 4), math.sin(k * PI / 4), 0])).set_stroke(AMBER, 2.2)
                       for k in range(8)])
        fl = T("focus", size=20, color=AMBER).next_to(O, DOWN, buff=0.28).shift(0.25 * LEFT)
        f2 = dot(p3_pt(-2 / 3, 0), color=DIM, r=0.06)
        ill = note("illustration").move_to(p3_pt(0.55, -0.62))
        self.at("38.52s")
        self.play(FadeIn(sun, scale=0.5), FadeIn(fl), FadeIn(f2), FadeIn(ill), run_time=0.6)
        planet = Dot(p3_pt(-1, 0), radius=0.1, color=BLUE)
        self.at("40.96s")
        self.play(FadeIn(planet, scale=2), run_time=0.5)
        self.finish()
