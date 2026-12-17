import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

E1, E2, E3 = np.eye(3)
U, V, W = E1, E2, E3
A, B = V - U, W - U
NN = np.cross(A, B)
assert tuple(A) == (-1, 1, 0) and tuple(B) == (-1, 0, 1) and tuple(NN) == (1, 1, 1)
assert all(abs(NN @ (p - U)) < 1e-12 for p in (E1, E2, E3))      # x + y + z = 1 through all three


class F29(Base3D):
    """S9.5 A plane through three points: the triangle through the three points growing into the whole plane."""

    def construct(self):
        self.set_camera_orientation(phi=70 * DEGREES, theta=90 * DEGREES)
        u = 2.1
        ax = ThreeDAxes(x_range=[0, 1.7, 1], y_range=[0, 1.7, 1], z_range=[0, 1.6, 1], x_length=1.7 * u, y_length=1.7 * u,
                        z_length=1.6 * u, axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False, "include_tip": False})
        ax.shift(-ax.c2p(0, 0, 0))
        self.ax_to(ax, (2.9, -0.45), at=(0.4, 0.4, 0.4))
        c = lambda v: ax.c2p(*v)
        o = c((0, 0, 0))
        axl = [self.fix(X(s, size=32, color=DIM).move_to(self.proj(c(p)) + d)) for s, p, d in
               (("x", (1.75, 0, 0), np.array([0.0, -0.25, 0])), ("y", (0, 1.75, 0), np.array([0.25, 0, 0])),
                ("z", (0, 0, 1.65), np.array([0, 0.25, 0])))]
        self.at("1.68s")
        self.play(Create(ax), *[FadeIn(l) for l in axl], run_time=0.6)
        pts = [Dot3D(c(p), radius=0.08, color=BLUE) for p in (U, V, W)]
        offs = [np.array([-0.35, -0.3, 0]), np.array([0.35, -0.25, 0]), np.array([-0.35, 0.1, 0])]
        labs = [self.fix(X(s, size=36, color=BLUE).move_to(self.proj(c(p)) + d)) for s, p, d in zip("UVW", (U, V, W), offs)]
        self.at("2.40s")
        self.play(LaggedStart(*[AnimationGroup(FadeIn(d, scale=2), FadeIn(l)) for d, l in zip(pts, labs)], lag_ratio=0.3),
                  run_time=0.8)

        # s1: two edges and their cross product
        ea = Arrow3D(c(U), c(V), color=LBLUE, thickness=0.016, height=0.2, base_radius=0.065)
        eb = Arrow3D(c(U), c(W), color=LBLUE, thickness=0.016, height=0.2, base_radius=0.065)
        self.at("4.08s")
        self.play(Create(ea), Create(eb), run_time=0.55)
        ca = self.fix(X(r"(-1, 1, 0)", size=32, color=LBLUE).move_to(self.proj(c((U + V) / 2)) + np.array([0.25, -0.4, 0])))
        cb = self.fix(X(r"(-1, 0, 1)", size=32, color=LBLUE).move_to(self.proj(c((U + W) / 2)) + np.array([1.0, 0.05, 0])))
        self.at("5.20s")
        self.play(FadeIn(ca), FadeIn(cb), run_time=0.45)
        na = Arrow3D(c(U), c(U + NN), color=TEAL, thickness=0.02, height=0.25, base_radius=0.08)
        m1 = ral(c(U), A, NN, s=0.22)
        m2 = ral(c(U), B, NN, s=0.22)
        self.at("6.08s")
        self.play(Create(na), Create(m1), Create(m2), run_time=0.6)
        nl = X(r"N = (1,", r"\,1,", r"\,1)", size=36, color=TEAL)
        nl.move_to(self.proj(c(U + NN)) + np.array([-0.2, 0.45, 0]))
        self.fix(nl)
        for k, key in enumerate(("8.00s", "8.64s", "9.08s")):
            self.at(key)
            self.play(FadeIn(nl[k]), run_time=0.3)

        # s2: a point and a normal give the plane
        self.at("10.00s")
        self.play(Indicate(pts[0], color=AMBER, scale_factor=1.6), run_time=0.6)
        self.at("10.72s")
        self.play(Indicate(na, color=AMBER, scale_factor=1.15), run_time=0.6)
        x0 = -6.4
        eq = self.fix(X(r"N \cdot (X - U) = 0", size=42, color=INK).move_to([0, 1.6, 0]).align_to([x0, 0, 0], LEFT))
        self.at("11.52s")
        self.play(Write(eq), run_time=0.6)
        g = (E1 + E2 + E3) / 3
        tri = Polygon(*[c(p) for p in (E1, E2, E3)]).set_stroke(GOLD, 2.5).set_fill(GOLD, 0.4)
        big = Polygon(*[c(g + 1.5 * (p - g)) for p in (E1, E2, E3)]).set_stroke(GOLD, 1, opacity=0.5).set_fill(GOLD, 0.1)
        self.at("12.56s")
        self.play(FadeIn(tri), run_time=0.45)
        self.play(GrowFromPoint(big, c(g)), run_time=self.fit(0.9, "14.56s"))
        e2 = X(r"x + y + z", r"= 1", size=48, color=GOLD).next_to(eq, DOWN, buff=0.45).align_to(eq, LEFT)
        self.fix(e2)
        self.at("14.56s")
        self.play(FadeIn(e2[0], shift=0.2 * DOWN), run_time=0.45)
        self.at("16.32s")
        self.play(FadeIn(e2[1]), run_time=0.4)
        self.finish()
