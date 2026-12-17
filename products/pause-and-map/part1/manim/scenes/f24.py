import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *
from f23 import YC, RX0, UT, UTH, C, R, TH0, TS, THS, tp, polar, rect_grid, rect_axes, circle_fig

# the slice spans 2 radians, about 114.6 degrees, from -57.3 to 57.3 degrees
assert abs(math.degrees(2) - 114.6) < 0.05 and abs(math.degrees(1) - 57.3) < 0.05


def to_polar(p):
    """Scene point on the (t, theta) rectangle -> scene point of F(t, theta) = (t cos theta, t sin theta)."""
    t = (p[0] - RX0) / UT
    th = (p[1] - YC) / UTH
    return polar(t, th)


class F24(Base):
    """S12.2 W: the polar map, and a slice of the disk. ApplyPointwiseFunction (the video's only one)."""

    def construct(self):
        c = card_p9()
        axs, circ = circle_fig()
        end = polar(1, TH0)
        ray = Line(C, end).set_stroke(TEAL, 3.5)
        o = Dot(C, radius=0.07, color=PAPER)
        e = Dot(end, radius=0.07, color=TEAL)
        t0 = X("t = 0", size=28, color=PAPER).next_to(C, DL, buff=0.1)
        ct = X(r"(\cos\theta, \sin\theta)", size=30, color=TEAL).next_to(end, RIGHT, buff=0.2).shift(0.12 * DOWN)
        fe = note("for example, θ = 0.6").next_to(ct, UP, buff=0.12).align_to(ct, LEFT)
        grid, edge = rect_grid()
        rax, rlab = rect_axes()
        lab = VGroup(N("1", size=24, color=PAPER).next_to(tp(0, 1), LEFT, buff=0.12),
                     N("-1", size=24, color=PAPER).next_to(tp(0, -1), LEFT, buff=0.12),
                     N("1", size=24, color=PAPER).next_to(tp(1, 0), DR, buff=0.08))
        fa = Arrow(tp(1.35, 0) + 0.95 * RIGHT, C + 1.95 * LEFT, buff=0, color=LILAC, stroke_width=5, tip_length=0.24)
        fl = X("F", size=32, color=LILAC).next_to(fa, UP, buff=0.08)
        q = X("?", size=38, color=AMBER).next_to(fa.get_end(), UP, buff=0.12)
        self.add(c, axs, circ, ray, o, e, t0, ct, fe, rax, rlab, edge, grid, lab, fa, fl, q)

        # s1: strip; the toolkit's row 2 glows; a fraction t of the way
        self.play(c.to_strip(), glow_anim(self.chip, 1, run_time=0.5), run_time=0.5)
        TF = 0.55
        d = Dot(polar(TF, TH0), radius=0.1, color=AMBER).set_z_index(3)
        part = Line(C, polar(TF, TH0)).set_stroke(AMBER, 6)
        tl = X("t", size=30, color=AMBER).next_to(part.get_center(), UL, buff=0.06)
        self.at("0.56s")
        self.play(Create(part), FadeIn(d, scale=2), FadeIn(tl), run_time=0.5)
        self.at("2.00s")
        self.play(Indicate(ct, color=TEAL, scale_factor=1.15), run_time=0.6)
        top = c.strip_bottom - 0.25
        fx = X(r"F(t, \theta)", "=", r"t\,(\cos\theta, \sin\theta)", size=38, color=INK).move_to([-0.9, top - 0.45, 0])
        self.at("4.08s")
        self.play(Write(fx), run_time=0.8)
        fx2 = X(r"F(t, \theta)", "=", r"(t\cos\theta,\ t\sin\theta)", size=38, color=INK).move_to(fx)
        bx = answer_box(fx2)
        self.at("6.12s")
        self.play(ReplacementTransform(fx, fx2), run_time=0.6)
        self.play(Create(bx), run_time=0.3)
        self.sfx("pop", -0.3, gain=-14)

        # s2: the rectangle maps point by point onto the slice
        cp = grid.copy().set_stroke(BLUE, 2.5, 0.9)
        for m in cp.family_members_with_points():
            m.insert_n_curves(40)
        self.at("s2")
        self.play(FadeOut(VGroup(ray, e, part, d, tl, t0, fe, fa, fl, q)), ct.animate.set_opacity(0.0), run_time=0.5)
        self.add(cp)
        self.at("9.52s")
        self.play(ApplyPointwiseFunction(to_polar, cp), run_time=2.4)
        fill = Sector(radius=R, start_angle=-1, angle=2, arc_center=C).set_stroke(width=0).set_fill(BLUE, 0.18).set_z_index(-1)
        self.at("13.20s")
        self.play(FadeIn(fill), run_time=0.5)
        rim = Arc(radius=R + 0.12, start_angle=-1, angle=2, arc_center=C)
        br = ArcBrace(rim, direction=RIGHT).set_color(AMBER)
        brl = T("2 radians", size=26, color=AMBER).next_to(br, RIGHT, buff=0.12)
        self.at("14.88s")
        self.play(FadeIn(br), FadeIn(brl), run_time=0.5)

        # s3: lines of fixed theta become radii, lines of fixed t become arcs; t = 0 collapses
        self.at("s3")
        self.play(grid.animate.set_stroke(SLATE, 2, 0.45), edge.animate.set_stroke(SLATE, 3), run_time=0.5)
        k_th = 6                                    # theta = 0.5
        k_t = 3                                     # t = 0.75
        assert THS[k_th] == 0.5 and TS[k_t] == 0.75
        self.at("18.48s")
        self.play(grid[1][k_th].animate.set_stroke(TEAL, 6, 1), cp[1][k_th].animate.set_stroke(TEAL, 6, 1), run_time=0.5)
        self.at("21.04s")
        self.play(grid[0][k_t].animate.set_stroke(BLUE, 6, 1), cp[0][k_t].animate.set_stroke(BLUE, 6, 1), run_time=0.5)
        red_edge = Line(tp(0, -1), tp(0, 1)).set_stroke(RED, 6)
        self.at("23.36s")
        self.play(Create(red_edge), run_time=0.4)
        tipd = Dot(C, radius=0.11, color=RED).set_z_index(4)
        self.at("23.92s")
        self.play(FadeIn(tipd, scale=2.5), Flash(C, color=RED, line_length=0.25, flash_radius=0.3), run_time=0.6)

        bn = banner("This is the polar map: t is the distance out, and θ is the angle.")
        self.at("s4")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
