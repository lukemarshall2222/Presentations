import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

from fractions import Fraction
assert [1 / Fraction(c) for c in (Fraction(1, 2), 1, 2)] == [2, 1, Fraction(1, 2)]

PHI, THETA = 70, -40


def cell(s, color):
    t = X(s, color=color, size=38)
    box = RoundedRectangle(corner_radius=0.1, width=0.72, height=0.66).set_stroke(color, 2).set_fill(GRID, 1)
    return VGroup(box, t.move_to(box))


class F12(Base3D):
    """S3.4 Up one dimension: a fourth cell with nowhere to go; shells that shrink as c grows."""

    def construct(self):
        self.set_camera_orientation(phi=PHI * DEGREES, theta=THETA * DEGREES)
        cells = VGroup(*[cell(v, BLUE) for v in "xyz"]).arrange(RIGHT, buff=0.12).move_to([-4.6, 2.3, 0])
        self.add_fixed_in_frame_mobjects(cells)
        self.remove(cells)
        self.at("0.48s")
        self.play(LaggedStart(*[FadeIn(c, shift=0.2 * DOWN) for c in cells], lag_ratio=0.2), run_time=0.7)
        fX = X(r"f(X) = 1/\|X\|", color=INK, size=42).move_to([-4.3, 1.3, 0])
        self.add_fixed_in_frame_mobjects(fX)
        self.remove(fX)
        self.at("3.04s")
        self.play(Write(fX), run_time=0.8)

        # s1: a fourth cell, and nowhere to put its axis
        f4 = cell("f", AMBER).next_to(cells, RIGHT, buff=0.12)
        o = np.array([-4.5, -1.2, 0])
        sk = iso_axes(s=1.0, o=o, lx=1.5, ly=1.5, lz=1.5)
        ill = note("illustration").move_to(o + np.array([0.3, -1.55, 0]))
        self.add_fixed_in_frame_mobjects(f4, sk, ill)
        self.remove(f4, sk, ill)
        self.at("5.28s")
        self.play(FadeIn(f4, shift=0.3 * LEFT), FadeIn(sk), FadeIn(ill), run_time=0.5)
        fourth = DashedLine(o, o + np.array([-1.35, 0.9, 0]), dash_length=0.08).set_stroke(AMBER, 3)
        q = T("?", size=30, color=AMBER).next_to(fourth.get_end(), UL, buff=0.05)
        self.add_fixed_in_frame_mobjects(fourth, q)
        self.remove(fourth, q)
        self.play(Create(fourth), FadeIn(q), run_time=self.fit(0.5, "6.16s"))
        x4 = cross(s=0.3).next_to(f4, RIGHT, buff=0.15)
        r4 = mixed("the graph lives in ", r"$\mathbb{R}^4$", size=24, color=DIM, tex_size=34).move_to([-4.4, 0.55, 0])
        self.add_fixed_in_frame_mobjects(x4, r4)
        self.remove(x4, r4)
        self.at("6.16s")
        self.play(f4.animate.set_color(SLATE).fade(0.5), fourth.animate.set_stroke(SLATE, opacity=0.4), FadeOut(q),
                  Create(x4), FadeIn(r4), run_time=0.6)

        # s2: the level sets fit in R^3
        ax = ThreeDAxes(x_range=[-2.3, 2.3, 1], y_range=[-2.3, 2.3, 1], z_range=[-2.3, 2.3, 1], x_length=4.4,
                        y_length=4.4, z_length=4.4, axis_config={"stroke_color": AXIS, "stroke_width": 2,
                                                                 "include_ticks": False, "include_tip": False})
        ax.shift(-ax.c2p(0, 0, 0) + world_offset(PHI, THETA, 2.6, -0.3))
        cap = mixed("the level sets still fit in ", r"$\mathbb{R}^3$", size=26, color=INK, tex_size=36).move_to([2.6, 2.6, 0])
        self.add_fixed_in_frame_mobjects(cap)
        self.remove(cap)
        self.at("8.32s")
        self.play(Create(ax), FadeIn(cap), run_time=0.6)
        S1, F1, B1 = wire_sphere(ax.c2p, 1.0, n_lat=4, n_lon=6, camera=(PHI, THETA), width=2.2)
        sc = np.array([2.6, -0.3, 0])
        k = 4.4 / 4.6

        def tagged(s, r, y, color):
            t = X(s, color=color, size=32).move_to([5.75, y, 0])
            pt = sc + r * k * np.array([math.cos(-0.35), math.sin(-0.35), 0])
            return VGroup(Line(pt, t.get_left() + 0.1 * LEFT).set_stroke(color, 1.2, opacity=0.7), t)
        tag1 = tagged("c = 1", 1.0, -0.55, TEAL)
        self.add_fixed_in_frame_mobjects(tag1)
        self.remove(tag1)
        self.at("10.80s")
        self.play(Create(S1), FadeIn(tag1), run_time=1.0)
        rad = mixed("radius ", "$= 1/c$", size=26, color=TEAL, tex_size=36).move_to([5.0, 1.6, 0])
        self.add_fixed_in_frame_mobjects(rad)
        self.remove(rad)
        self.at("12.00s")
        self.play(FadeIn(rad), run_time=0.5)

        # s3: nested shells
        S2, F2, B2 = wire_sphere(ax.c2p, 2.0, n_lat=5, n_lon=8, camera=(PHI, THETA), width=1.8, opacity=0.6)
        Sh, Fh, Bh = wire_sphere(ax.c2p, 0.5, n_lat=3, n_lon=4, pieces=12, camera=(PHI, THETA), width=2.2, color=AMBER)
        g2 = S1.copy()
        tag2 = tagged(r"c = \tfrac12", 2.0, -1.55, TEAL)
        tag3 = tagged("c = 2", 0.5, 0.35, AMBER)
        self.add_fixed_in_frame_mobjects(tag2, tag3)
        self.remove(tag2, tag3)
        self.at("13.92s")
        self.add(g2)
        self.play(ReplacementTransform(g2, S2), FadeIn(tag2), run_time=1.0)
        g3 = S1.copy()
        self.add(g3)
        self.at("15.20s")
        self.play(ReplacementTransform(g3, Sh), FadeIn(tag3), run_time=0.9)
        self.at("16.72s")
        self.play(F2.animate.set_stroke(opacity=0.08), F1.animate.set_stroke(opacity=0.15), run_time=0.7)
        self.finish()
