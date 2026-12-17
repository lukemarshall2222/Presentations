import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

# for example
V = np.array([1.6, 0.2, 0.3]); W = np.array([0.3, 1.5, 0.2]); Uv = np.array([0.9, 0.6, 1.6])
NV = np.cross(V, W)
assert abs(NV @ V) < 1e-9 and abs(NV @ W) < 1e-9
assert np.allclose(np.cross(W, V), -NV)
assert Uv @ NV > 0                     # the tetrahedron on U, V, W is positive: gold
assert abs(np.linalg.det(np.array([V, V, W]).T)) < 1e-9


class F26(Base3D):
    """S9.2 Properties, free from the determinant: the normal reversing through the parallelogram as V and W trade names."""

    def construct(self):
        self.set_camera_orientation(phi=68 * DEGREES, theta=-60 * DEGREES)
        u = 1.15
        ax = ThreeDAxes(x_range=[-0.5, 2.5, 1], y_range=[-0.5, 2.2, 1], z_range=[-2.6, 2.8, 1], x_length=3 * u, y_length=2.7 * u,
                        z_length=5.4 * u, axis_config={"stroke_color": AXIS, "stroke_width": 1.6, "include_ticks": False, "include_tip": False})
        ax.shift(-ax.c2p(0, 0, 0))
        self.ax_to(ax, (2.6, -0.35))
        ax.set_stroke(opacity=0.5)
        self.add(ax)
        c = lambda v: ax.c2p(*v)
        o = c((0, 0, 0))
        sc = u   # scene units per axis unit (directions only)

        def arrow(v, color):
            return Arrow3D(o, c(v), color=color, thickness=0.018, height=0.24, base_radius=0.075)
        va, wa = arrow(V, BLUE), arrow(W, BLUE)
        par = Polygon(o, c(V), c(V + W), c(W)).set_stroke(SLATE, 1.5).set_fill(SLATE, 0.22)
        vl = self.fix(X("V", size=36, color=BLUE).move_to(self.proj(c(V)) + np.array([0.3, -0.2, 0])))
        wl = self.fix(X("W", size=36, color=BLUE).move_to(self.proj(c(W)) + np.array([0.3, 0.15, 0])))
        ex = self.fix(note("for example").move_to([5.3, -1.5, 0]))
        self.at("0.52s")
        self.play(Create(va), Create(wa), FadeIn(par), FadeIn(vl), FadeIn(wl), FadeIn(ex), run_time=0.6)

        # s1: V x W, perpendicular to both
        na = arrow(NV, TEAL)
        nl = self.fix(X(r"V \times W", size=36, color=TEAL).move_to(self.proj(c(NV)) + np.array([0.75, 0.05, 0])))
        self.at("2.24s")
        self.play(Create(na), FadeIn(nl), run_time=0.55)
        m1 = ral(o, V, NV, s=0.3)
        m2 = ral(o, W, NV, s=0.3)
        self.at("3.60s")
        self.play(Create(m1), run_time=0.4)
        self.at("4.48s")
        self.play(Create(m2), run_time=0.4)
        x0 = -6.4
        e1 = X(r"V \cdot (V \times W) =", r"\det[", r"V", r"\ ", r"V", r"\ W]", size=38, color=INK)
        e1.move_to([0, 2.1, 0]).align_to([x0, 0, 0], LEFT)
        self.fix(e1)
        self.at("6.64s")
        self.play(FadeIn(e1), run_time=0.5)
        self.at("9.52s")
        self.play(e1[2].animate.set_color(RED), e1[4].animate.set_color(RED), run_time=0.4)
        z = self.fix(X("= 0", size=38, color=INK).next_to(e1, RIGHT, buff=0.15))
        self.at("10.92s")
        self.play(FadeIn(z), run_time=0.4)

        # s2: swap the names; the normal passes through 0 to the other side
        pv, pw = vl.get_center().copy(), wl.get_center().copy()
        self.at("11.76s")
        self.play(vl.animate.move_to(pw), wl.animate.move_to(pv), m1.animate.set_stroke(opacity=0), m2.animate.set_stroke(opacity=0),
                  run_time=0.7)
        nb = arrow(-NV, TEAL)
        nlb = self.fix(X(r"W \times V", size=36, color=TEAL).move_to(self.proj(c(-NV)) + np.array([-0.95, 0.1, 0])))
        self.at("14.56s")
        self.play(na.animate.scale(0.01, about_point=o), FadeOut(nl), run_time=0.45, rate_func=rate_functions.ease_in_sine)
        self.remove(na)
        self.play(GrowFromPoint(nb, o), FadeIn(nlb), run_time=0.55, rate_func=rate_functions.ease_out_sine)
        e2 = self.fix(X(r"W \times V = -\,V \times W", size=38, color=INK).move_to([0, 1.15, 0]).align_to([x0, 0, 0], LEFT))
        self.at("17.04s")
        self.play(FadeIn(e2), run_time=0.45)

        # s3: back again, then the tetrahedron on U, V, W
        self.at("19.04s")
        self.play(vl.animate.move_to(pv), wl.animate.move_to(pw), nb.animate.scale(0.01, about_point=o), FadeOut(nlb), run_time=0.22)
        self.remove(nb)
        self.play(na.animate.scale(100, about_point=o), FadeIn(nl), run_time=0.22)
        e3 = self.fix(X(r"\tfrac16\,U \cdot (V \times W)", size=40, color=GOLD).move_to([0, 0.1, 0]).align_to([x0, 0, 0], LEFT))
        self.at("19.52s")
        self.play(FadeIn(e3), run_time=0.45)
        ua = arrow(Uv, BLUE)
        ul = self.fix(X("U", size=36, color=BLUE).move_to(self.proj(c(Uv)) + np.array([-0.3, 0.15, 0])))
        self.at("20.16s")
        self.play(Create(ua), FadeIn(ul), run_time=0.5)
        P = [c(Uv), c(V), c(W)]
        tet = VGroup(*[Polygon(*t).set_stroke(GOLD, 1.5).set_fill(GOLD, 0.3) for t in ([o, P[0], P[1]], [o, P[1], P[2]],
                                                                                      [o, P[2], P[0]], P)])
        self.at("23.36s")
        self.play(FadeIn(tet), par.animate.set_fill(opacity=0.08), run_time=0.6)
        sv = self.fix(T("signed volume", size=26, color=GOLD).next_to(e3, DOWN, buff=0.3).align_to(e3, LEFT))
        self.at("25.60s")
        self.play(FadeIn(sv), run_time=0.45)
        self.finish()
