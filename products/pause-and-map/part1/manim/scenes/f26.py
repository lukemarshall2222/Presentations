import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *
from fractions import Fraction as Fr


def S3(x, y):
    d = 1 + x * x + y * y
    return (2 * x / d, 2 * y / d, (x * x + y * y - 1) / d)


def Lmap(p):
    return (p[0], p[2], -p[1])


def Sinv(p):
    return (p[0] / (1 - p[2]), p[1] / (1 - p[2]))


P0 = (Fr(1), Fr(1))
SP = S3(*P0)
LSP = Lmap(SP)
BACK = Sinv(LSP)
assert SP == (Fr(2, 3), Fr(2, 3), Fr(1, 3)) and LSP == (Fr(2, 3), Fr(1, 3), Fr(-2, 3)) and BACK == (Fr(2, 5), Fr(1, 5))
# the ray from N through L(S(P)) meets z = 0 at t = 3/5
assert 1 + Fr(3, 5) * (LSP[2] - 1) == 0

RW = 1.45          # world units per unit


class F26(Base3D):
    """S13.2 W: L turns the sphere. A ThreeDScene with a Surface (the video's only one)."""

    def construct(self):
        self.set_camera_orientation(phi=70 * DEGREES, theta=-30 * DEGREES)
        O = self.world_at((3.45, -0.6))

        def w(p):
            return O + RW * np.array([float(v) for v in p])

        c = card_p10()
        self.fix(c)
        self.add(c)
        self.play(c.to_strip(keep=[1, 2, 3], lit=[3]), run_time=0.3)
        Lline = c.lines[3][0]
        top = c.strip_bottom - 0.3
        x0 = -6.3
        l1 = X(r"\|L(x, y, z)\|^2", "=", "x^2", "+ z^2", "+ (-y)^2", size=36, color=INK)
        l1.move_to([x0, top - 0.4, 0], aligned_edge=LEFT)
        l2 = X("=", "x^2 + y^2 + z^2", "=", "1", size=36, color=INK)
        l2.next_to(l1[1], DOWN, buff=0.45, aligned_edge=LEFT)
        ck = check().next_to(l2, RIGHT, buff=0.25)
        self.fix(l1, l2, ck)
        self.at("0.32s")
        self.play(FadeIn(l1[0]), FadeIn(l1[1]), run_time=0.5)
        # the terms fly out of L's formula: x at [10], z at [12], -y at [14:16]
        for key, src, dst in (("2.88s", Lline[10], l1[2]), ("3.92s", Lline[12], l1[3]), ("5.04s", Lline[14:16], l1[4])):
            fly = src.copy()
            self.fix(fly)
            self.at(key)
            self.play(Indicate(src, color=AMBER, scale_factor=1.3), ReplacementTransform(fly, dst), run_time=0.6)
        self.at("6.24s")
        self.play(Write(l2), run_time=0.7)
        self.play(FadeIn(ck, scale=1.5), run_time=0.25)

        # s2: the wireframe sphere, turned a quarter turn about the x axis
        ax = ThreeDAxes(x_range=[-1.7, 1.7, 1], y_range=[-1.7, 1.7, 1], z_range=[-1.5, 1.5, 1],
                        x_length=3.4 * RW, y_length=3.4 * RW, z_length=3.0 * RW,
                        axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False, "include_tip": False})
        ax.shift(O - ax.c2p(0, 0, 0))
        ax.x_axis.set_stroke(LILAC, 3)
        sph = Surface(lambda u, v: O + RW * np.array([math.cos(u) * math.cos(v), math.cos(u) * math.sin(v), math.sin(u)]),
                      u_range=[-PI / 2, PI / 2], v_range=[0, TAU], resolution=(12, 24),
                      fill_color=SLATE, fill_opacity=0.1, stroke_color=SLATE, stroke_width=1, checkerboard_colors=False)
        sph.set_stroke(SLATE, 1, opacity=0.5)
        Nd = Dot3D(w((0, 0, 1)), radius=0.07, color=RED)
        nlab = X("N", size=30, color=RED).move_to(self.screen_of(w((0, 0, 1))) + np.array([-0.3, 0.25, 0]))
        xlab = X("x", size=30, color=LILAC).move_to(self.screen_of(ax.c2p(1.7, 0, 0)) + np.array([-0.25, -0.2, 0]))
        self.fix(nlab, xlab)
        self.at("s2")
        self.play(Create(ax), FadeIn(sph), FadeIn(Nd), FadeIn(nlab), FadeIn(xlab), run_time=0.6)
        self.at("8.32s")
        self.play(Rotate(VGroup(sph, Nd), -PI / 2, axis=RIGHT, about_point=O), FadeOut(nlab), run_time=1.8)
        assert np.allclose(Nd.get_center(), w((0, 1, 0)), atol=1e-3)
        xa = 1.85
        qa = Arc(radius=0.45, start_angle=PI / 2, angle=-0.85 * PI / 2).add_tip(tip_length=0.18, tip_width=0.18)
        qa.set_stroke(LILAC, 4).set_color(LILAC)
        qa.apply_function(lambda p: O + np.array([xa * RW, p[0], p[1]]))
        ql = T("quarter turn", size=24, color=LILAC).move_to(self.screen_of(O + np.array([xa * RW, 0.3, 0.3])) + np.array([0.2, 0.75, 0]))
        self.fix(ql)
        self.at("10.40s")
        self.play(Create(qa), FadeIn(ql), run_time=0.6)

        # s3: wrap a point onto the sphere, turn it, unwrap it
        g = 1.25
        floor = VGroup(*[Line(w((k, -g, 0)), w((k, g, 0))) for k in np.arange(-g, g + 1e-9, 0.5)],
                       *[Line(w((-g, k, 0)), w((g, k, 0))) for k in np.arange(-g, g + 1e-9, 0.5)]).set_stroke(SLATE, 1, 0.4)
        p = Dot3D(w((1, 1, 0)), radius=0.08, color=AMBER).set_z_index(5)
        ray1 = DashedLine(w((1, 1, 0)), w((0, 0, 1)), dash_length=0.1).set_stroke(DIM, 2)
        pl = VGroup(mixed("$P = (1, 1)$", size=26, color=AMBER, tex_size=32), note("for example")).arrange(DOWN, buff=0.06, aligned_edge=LEFT)
        pl.move_to([5.55, 1.05, 0])
        pld = DashedLine(pl.get_bottom() + 0.05 * DOWN, self.screen_of(w((1, 1, 0))) + 0.1 * UP, dash_length=0.07).set_stroke(AMBER, 1.6)
        self.fix(pl, pld)
        self.at("12.80s")
        self.play(FadeIn(floor), FadeIn(p, scale=2), Create(ray1), FadeIn(pl), Create(pld), FadeOut(ql), FadeOut(qa), run_time=0.45)
        trail = TracedPath(p.get_center, stroke_color=AMBER, stroke_width=3)
        self.add(trail)
        self.play(MoveAlongPath(p, Line(w((1, 1, 0)), w(SP))), run_time=self.fit(1.0, "14.68s"))
        self.at("14.68s")
        self.play(Rotate(p, -PI / 2, axis=RIGHT, about_point=O), run_time=0.7)
        assert np.allclose(p.get_center(), w(LSP), atol=1e-3)
        ray2 = DashedLine(w((0, 0, 1)), w(LSP), dash_length=0.1).set_stroke(LILAC, 2)
        self.at("15.44s")
        self.play(Create(ray2), run_time=0.3)
        self.play(MoveAlongPath(p, Line(w(LSP), w((BACK[0], BACK[1], 0)))), run_time=self.fit(0.9, "16.64s"))
        bl = X(r"S^{-1}LS(P) = (\tfrac25, \tfrac15)", size=30, color=AMBER)
        bl.move_to([-2.2, -1.7, 0])
        lead = DashedLine(bl.get_right() + 0.1 * RIGHT, self.screen_of(w((BACK[0], BACK[1], 0))), dash_length=0.08).set_stroke(AMBER, 1.6)
        self.fix(bl, lead)
        self.at("16.64s")
        self.play(FadeIn(bl), Create(lead), Flash(p.get_center(), color=AMBER, line_length=0.18, flash_radius=0.22), run_time=0.5)
        self.finish()
