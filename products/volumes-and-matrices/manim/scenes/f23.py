import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

from fractions import Fraction as Fr
U = np.array([1, 2, 3]); Nv = np.array([2, 6, -3])
assert Nv @ U == 5 and np.linalg.norm(Nv) == 7
# z = -5/3 + (2/3) x + 2 y
assert Fr(-5, 3) + Fr(2, 3) * 1 + 2 * 2 == 3
A = np.array([3, 0, 2]); assert A @ Nv == 0
B = np.cross(Nv, A); assert B @ Nv == 0 and B @ A == 0
a, b, n = A / np.linalg.norm(A), B / np.linalg.norm(B), Nv / 7


class F23(Base3D):
    """S8.2 A plane from a point and a normal: a probe circling on the plane, X - U staying square to N."""

    def construct(self):
        self.set_camera_orientation(phi=70 * DEGREES, theta=55 * DEGREES)
        u = 1.2
        ax = ThreeDAxes(x_range=[0, 3.5, 1], y_range=[0, 3.5, 1], z_range=[0, 4.2, 1], x_length=3.5 * u, y_length=3.5 * u,
                        z_length=4.2 * u, axis_config={"stroke_color": AXIS, "stroke_width": 1.6, "include_ticks": False, "include_tip": False})
        ax.shift(-ax.c2p(0, 0, 0))
        self.ax_to(ax, (2.6, -0.3), at=tuple(U))
        ax.set_stroke(opacity=0.5)
        c = lambda v: ax.c2p(*v)
        self.add(ax)
        R = 1.6
        patch = Polygon(*[c(U + R * (sa * a + sb * b)) for sa, sb in ((-1, -1), (1, -1), (1, 1), (-1, 1))])
        patch.set_stroke(SLATE, 1.5).set_fill(SLATE, 0.18)
        self.at("1.52s")
        self.play(FadeIn(patch), run_time=0.5)
        ud = Dot3D(c(U), radius=0.07, color=BLUE)
        ul = self.fix(X("U", size=36, color=BLUE).move_to(self.proj(c(U)) + np.array([-0.35, -0.2, 0])))
        self.at("3.44s")
        self.play(FadeIn(ud, scale=2), FadeIn(ul), run_time=0.4)
        na = Arrow3D(c(U), c(U + n), color=TEAL, thickness=0.02, height=0.25, base_radius=0.08)
        nl = self.fix(X("N", size=36, color=TEAL).move_to(self.proj(c(U + n)) + np.array([0.3, 0.1, 0])))
        self.at("4.24s")
        self.play(Create(na), FadeIn(nl), run_time=0.5)
        l1 = Line(c(U - 1.4 * a), c(U + 1.4 * a)).set_stroke(SLATE, 2)
        l2 = Line(c(U - 1.4 * b), c(U + 1.4 * b)).set_stroke(SLATE, 2)
        m1 = ral(c(U), a, n, s=0.25)
        m2 = ral(c(U), b, n, s=0.25)
        self.at("5.28s")
        self.play(Create(l1), Create(l2), Create(m1), Create(m2), run_time=0.6)

        # s1: a probe X circling on the plane
        r = 1.0
        loop = ParametricFunction(lambda s: c(U + r * (math.cos(s) * a + math.sin(s) * b)), t_range=[0, TAU])
        X_ = Dot3D(c(U + r * a), radius=0.07, color=AMBER)
        xu = Line(c(U), c(U + r * a)).set_stroke(AMBER, 4)
        mk = ral(c(U), a, n, s=0.25).set_stroke(TEAL, 3)

        def upd_xu(m):
            m.put_start_and_end_on(c(U), X_.get_center())

        def upd_mk(m):
            d = X_.get_center() - c(U)
            m.become(ral(c(U), d, c(U + n) - c(U), s=0.25).set_stroke(TEAL, 3))
        xl = self.fix(X("X", size=34, color=AMBER).move_to(self.proj(c(U + r * a)) + np.array([0.3, -0.1, 0])))
        self.at("7.60s")
        self.play(FadeIn(X_), Create(xu), FadeIn(xl), FadeOut(VGroup(m1, m2, l1, l2)), FadeIn(mk), run_time=0.4)
        xu.add_updater(upd_xu)
        mk.add_updater(upd_mk)
        self.play(MoveAlongPath(X_, loop), xl.animate.set_opacity(0), run_time=2.6, rate_func=linear)
        xu.clear_updaters(); mk.clear_updaters()
        eq0 = self.fix(X(r"N \cdot (X - U) = 0", size=42, color=INK).move_to([-3.8, 2.5, 0]).align_to([-6.4, 0, 0], LEFT))
        self.at("10.80s")
        self.play(FadeIn(eq0), run_time=0.45)

        # s2: numbers
        ul2 = self.fix(X("U = (1, 2, 3)", size=34, color=BLUE).move_to(ul).shift(0.7 * LEFT))
        self.at("12.80s")
        self.play(FadeOut(ul), FadeIn(ul2), FadeOut(VGroup(X_, xu)), run_time=0.45)
        nl2 = self.fix(VGroup(X("N = (2, 6, -3)", size=34, color=TEAL), note("drawn at 1/7", size=20))
                       .arrange(DOWN, buff=0.06).move_to(nl).shift(0.9 * RIGHT + 0.3 * UP))
        self.at("15.68s")
        self.play(FadeOut(nl), FadeIn(nl2), run_time=0.45)
        e = X(r"2(x - 1)", r"+\,6(y - 2)", r"-\,3(z - 3)", r"= 0", size=40, color=INK)
        e.next_to(eq0, DOWN, buff=0.45).align_to(eq0, LEFT)
        self.fix(e)
        for key, part in zip(["18.32s", "20.24s", "22.64s", "24.92s"], e):
            self.at(key)
            self.play(FadeIn(part, shift=0.1 * DOWN), run_time=0.35)

        # s3: solved for z
        e2 = self.fix(X(r"2x + 6y - 3z = 5", size=40, color=INK).next_to(e, DOWN, buff=0.35).align_to(e, LEFT))
        self.at("26.08s")
        self.play(FadeIn(e2, shift=0.15 * DOWN), run_time=0.5)
        z = X(r"z = -\tfrac53", r"+\,\tfrac23 x", r"+\,2y", size=42, color=GOLD).next_to(e2, DOWN, buff=0.4).align_to(e, LEFT)
        self.fix(z)
        for key, part in zip(["27.52s", "28.96s", "30.40s"], z):
            self.at(key)
            self.play(FadeIn(part, shift=0.1 * DOWN), run_time=0.4)
        hyp = self.fix(mixed("in ", r"$\mathbb{R}^n$", ": a hyperplane", size=26, color=DIM).next_to(z, DOWN, buff=0.4).align_to(e, LEFT))
        self.at("34.68s")
        self.play(FadeIn(hyp), run_time=0.45)
        self.finish()
