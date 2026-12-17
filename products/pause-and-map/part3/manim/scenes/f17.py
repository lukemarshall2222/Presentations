import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

HALF = math.degrees(math.acos(1 / math.sqrt(3)))
assert f"{HALF:.1f}" == "54.7" and f"{180 - HALF:.1f}" == "125.3"
assert abs(math.degrees(math.atan(math.sqrt(2))) - HALF) < 1e-9
d3s = lambda x, z: (2 * z * z - x * x) * math.exp(-math.sqrt(x * x + z * z))
assert abs(d3s(0, 2) - 8 * math.exp(-2)) < 1e-12 and abs(d3s(2, 0) + 4 * math.exp(-2)) < 1e-12
# the outermost positive contour (c = 0.1) reaches rho ~ 6.84 on the z-axis, inside the +-7.5 slice
assert d3s(0, 6.8) > 0.1 > d3s(0, 6.9)


class F17(Base):
    """S8.3 W2: (d)-(e) the shape. Showpiece: an ImplicitFunction contour family (the video's only one):
    d3's level curves in a slice, amber lobes inside the double cone, blue lobes outside it."""

    def construct(self):
        st = strip("Problem 6: where is ", "$d_3$", " positive, and where negative?")
        dk = sph_dock()
        C = np.array([3.75, 0.35, 0])
        u = 3.6 / 15

        def sp(x, z):
            return C + u * np.array([x, z, 0])
        frame = Square(side_length=3.6).move_to(C).set_stroke(HAIR, 1.5)
        axs = VGroup(Line(sp(-7.5, 0), sp(7.5, 0)), Line(sp(0, -7.5), sp(0, 7.5))).set_stroke(AXIS, 2)
        xl = X("x", size=26, color=PAPER).next_to(sp(7.5, 0), DOWN, buff=0.08).shift(0.15 * LEFT)
        zl = X("z", size=26, color=PAPER).next_to(sp(0, 7.5), RIGHT, buff=0.08).shift(0.15 * DOWN)
        lab = note("slice through the z-axis").next_to(frame, UP, buff=0.08).align_to(frame, RIGHT)
        self.add(st, dk, frame, axs, xl, zl, lab)
        x0 = QX + 0.2
        S = 34
        L1 = X("d_3 =", r"(3\cos^2\varphi - 1)", r"\,\rho^2e^{-\rho}", size=S + 2, color=INK).move_to([x0, 1.85, 0], aligned_edge=LEFT)
        self.at("0.36s")
        self.play(Write(L1), run_time=1.0)
        L2 = X(r"\rho^2e^{-\rho} > 0", size=S, color=INK).move_to([x0 + 0.3, 1.1, 0], aligned_edge=LEFT)
        L2n = mixed("for ", r"$\rho > 0$", size=22, color=DIM, slant=ITALIC, tex_size=32).next_to(L2, RIGHT, buff=0.3)
        ul = Line(L1[2].get_corner(DL) + 0.08 * DOWN, L1[2].get_corner(DR) + 0.08 * DOWN).set_stroke(TEAL, 4)
        self.at("2.96s")
        self.play(FadeIn(L2), FadeIn(L2n), Create(ul), run_time=0.7)
        L3 = X(r"\operatorname{sign} d_3 = \operatorname{sign}(3\cos^2\varphi - 1)", size=S, color=INK).move_to([x0 + 0.3, 0.4, 0], aligned_edge=LEFT)
        bx = SurroundingRectangle(L1[1], color=AMBER, buff=0.06, corner_radius=0.06, stroke_width=2.5)
        self.at("5.20s")
        self.play(Create(bx), FadeIn(L3), run_time=0.8)

        # s2: positive when cos^2 phi > 1/3: within about 54.7 degrees of the z-axis
        L4 = X(r"3\cos^2\varphi - 1 > 0", size=S, color=INK).move_to([x0 + 0.3, -0.3, 0], aligned_edge=LEFT)
        self.at("8.80s")
        self.play(FadeIn(L4), run_time=0.5)
        L5 = X(r"\iff \cos^2\varphi > \tfrac13", size=S, color=INK).next_to(L4, RIGHT, buff=0.25)
        self.at("11.36s")
        self.play(FadeIn(L5), run_time=0.5)
        L6 = X(r"\varphi < 54.7^\circ\ \text{ or }\ \varphi > 125.3^\circ\ \ (\approx)", size=S, color=INK).move_to([x0 + 0.3, -1.0, 0], aligned_edge=LEFT)
        k = 7.5 / math.sqrt(2)
        cone = VGroup(DashedLine(sp(-7.5, -k), sp(7.5, k), dash_length=0.1), DashedLine(sp(-7.5, k), sp(7.5, -k), dash_length=0.1)).set_stroke(SLATE, 2.5)
        self.at("12.80s")
        self.play(FadeIn(L6), Create(cone), run_time=0.5)
        arc = Arc(radius=1.0, start_angle=PI / 2, angle=-math.radians(HALF), arc_center=C).set_stroke(TEAL, 4)
        arl = X(r"\approx 54.7^\circ", size=26, color=TEAL).move_to(C + 1.35 * np.array([math.sin(math.radians(HALF / 2)), math.cos(math.radians(HALF / 2)), 0]) + 0.35 * RIGHT)
        arl.add_to_back(bg_rect(arl, buff=0.04))
        arl.set_z_index(5)
        self.at("13.36s")
        self.play(Create(arc), FadeIn(arl), run_time=0.6)
        up = Polygon(C, sp(7.5, k), sp(7.5, 7.5), sp(-7.5, 7.5), sp(-7.5, k)).set_stroke(width=0).set_fill(AMBER, 0.1)
        dn = Polygon(C, sp(7.5, -k), sp(7.5, -7.5), sp(-7.5, -7.5), sp(-7.5, -k)).set_stroke(width=0).set_fill(AMBER, 0.1)
        self.at("14.96s")
        self.play(FadeIn(up), run_time=0.4)
        self.at("15.48s")
        self.play(FadeIn(dn), run_time=0.4)

        # s3: the showpiece: level curves of d3 in the slice, (2z^2 - x^2) e^(-sqrt(x^2 + z^2)) = c
        def fam(levels, color):
            out = VGroup()
            for c in levels:
                g = lambda x, y, c=c: d3s((x - C[0]) / u, (y - C[1]) / u) - c
                out.add(ImplicitFunction(g, x_range=[C[0] - 1.8, C[0] + 1.8], y_range=[C[1] - 1.8, C[1] + 1.8],
                                         min_depth=6, max_quads=4000).set_stroke(color, 3))
            return out
        pos = fam([0.1, 0.4, 0.8], AMBER)
        self.at("17.36s")
        self.play(LaggedStart(*[Create(c) for c in pos], lag_ratio=0.3), run_time=1.2)
        plus = VGroup(*[X("+", size=36, color=AMBER).move_to(sp(0, z)) for z in (3.9, -3.9)])
        for pm in plus:
            pm.add_to_back(bg_rect(pm, buff=0.03))
        self.at("18.56s")
        self.play(FadeIn(plus, scale=1.5), run_time=0.4)
        # s4: outside the cone, round the equator, negative
        neg = fam([-0.1, -0.3, -0.5], BLUE)
        self.at("19.76s")
        self.play(LaggedStart(*[Create(c) for c in neg], lag_ratio=0.3), run_time=1.2)
        eq = Line(sp(-7.5, 0), sp(7.5, 0)).set_stroke(TEAL, 3)
        eql = T("equator", size=18, color=TEAL).next_to(sp(-7.5, 0), UP, buff=0.06).shift(0.5 * RIGHT)
        eql.add_to_back(bg_rect(eql, buff=0.04))
        eql.set_z_index(5)
        minus = VGroup(*[X("-", size=36, color=BLUE).move_to(sp(x, 0.9)) for x in (3.6, -3.6)])
        for mm in minus:
            mm.add_to_back(bg_rect(mm, buff=0.03))
        self.at("21.08s")
        self.play(Create(eq), FadeIn(eql), FadeIn(minus, scale=1.5), run_time=0.6)
        ans = VGroup(mixed("(d) inside the double cone of half-angle ", r"$\approx 54.7^\circ$", " about the ", "$z$", "-axis", size=19, color=INK),
                     mixed("(e) negative outside it ", "(0 at the origin)", size=19, color=INK)).arrange(DOWN, buff=0.12, aligned_edge=LEFT)
        ans.move_to([x0 + 0.15, -1.85, 0], aligned_edge=LEFT)
        abox = answer_box(ans, buff=0.12)
        spin = note("spin the slice round the z-axis for the solid", size=18).next_to(abox, DOWN, buff=0.08).align_to(abox, LEFT)
        self.at("22.64s")
        self.play(VGroup(L2, L2n, L3).animate.set_opacity(0.45), FadeIn(ans), Create(abox), FadeIn(spin), run_time=self.fit(0.8, "s5"))
        # s5: the takeaway
        bn = banner("In spherical coordinates, a factor of |$\\rho$| sets the size,", "and a factor of |$\\varphi$| sets the shape.", size=20, right=2.05)
        self.at("23.68s")
        self.play(FadeOut(spin), FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.at("26.72s")
        self.play(Indicate(ul, color=TEAL, scale_factor=1.15), run_time=0.6)
        self.at("29.04s")
        self.play(Indicate(cone, color=AMBER, scale_factor=1.03), run_time=0.4)
        self.finish()
