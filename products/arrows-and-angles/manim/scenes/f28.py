import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

V1 = np.array([0.0, 0.0, 1.0])
W2 = np.array([1.6, 0.6, 0.0])                     # for example: in the disc, longer than 1
D3 = np.cross(V1, W2)
D3 = D3 / np.linalg.norm(D3)
W3 = 2.3 * D3                                       # for example: on the line, longer than 1
assert abs(np.dot(V1, W2)) < 1e-12 and abs(np.dot(V1, W3)) < 1e-12 and abs(np.dot(W2, W3)) < 1e-12
assert np.linalg.norm(W2) > 1 and np.linalg.norm(W3) > 1


class F28(Base3D):
    """S8.2 There are always more: the room for the next vector shrinks from a plane to a line."""

    def construct(self):
        self.set_camera_orientation(phi=70 * DEGREES, theta=-40 * DEGREES, zoom=1.0)
        l1 = mixed("fewer than ", "$n$", " vectors in ", r"$\mathbb{R}^n$", ":", size=26, color=INK)
        l2 = mixed("some nonzero vector ", r"$\perp$", " all of them", size=26, color=INK)
        l2.next_to(l1, DOWN, buff=0.18).align_to(l1, LEFT)
        txt = VGroup(l1, l2)
        rc = card(txt, pad=0.25).move_to([-2.9, 2.2, 0])
        self.add_fixed_in_frame_mobjects(rc)
        self.remove(rc)
        self.at("3.20s")
        self.play(FadeIn(rc), run_time=0.6)
        self.at("8.48s")
        self.play(l2[1].animate.set_color(TEAL).scale(1.3), run_time=0.5)

        # s1: a fixed camera (set at t = 0, never moved)
        u = 1.9
        org = np.array([1.8, 0.8, -1.9])          # where the 3-D origin sits
        P = lambda v: org + u * np.asarray(v, dtype=float)
        ax = ThreeDAxes(x_range=[-2, 2, 1], y_range=[-2, 2, 1], z_range=[-0.5, 1.8, 1], x_length=4 * u, y_length=4 * u,
                        z_length=2.3 * u, axis_config={"stroke_color": HAIR, "stroke_width": 1.6, "include_ticks": False,
                                                       "include_tip": False})
        ax.shift(org - ax.c2p(0, 0, 0))

        def a3(v, color=BLUE):
            return Arrow3D(P([0, 0, 0]), P(v), color=color, thickness=0.022, height=0.26, base_radius=0.08)

        def lab(tex, v, off, color=BLUE):
            m = X(tex, color=color, size=36).move_to(P(v) + off)
            self.add_fixed_orientation_mobjects(m)
            self.remove(m)
            return m

        def tick(v):
            return Dot3D(P(v), radius=0.07, color=TEAL)

        self.at("s1")
        self.play(Create(ax), run_time=0.8)
        a1 = a3(V1)
        t1 = tick(V1)
        n1 = lab("V_1", V1, 0.35 * RIGHT + 0.15 * OUT)
        self.at("11.92s")
        self.play(Create(a1), FadeIn(t1), FadeIn(n1), run_time=0.8)
        # s2: everything perpendicular to V1
        disc = Circle(radius=1.6 * u).set_stroke(TEAL, 1.5, opacity=0.7).set_fill(TEAL, 0.14).move_to(P([0, 0, 0]))
        c1 = mixed("everything ", r"$\perp V_1$", size=24, color=TEAL).move_to([4.2, 1.3, 0])
        fe = note("for example", size=20).move_to([4.2, 0.85, 0])
        self.add_fixed_in_frame_mobjects(c1, fe)
        self.remove(c1, fe)
        self.at("13.12s")
        self.play(FadeIn(disc), FadeIn(c1), run_time=0.6)
        a2 = a3(W2)
        wd = W2 / np.linalg.norm(W2)
        ra = VMobject().set_points_as_corners([P(0.22 * V1), P(0.22 * V1 + 0.22 * wd), P(0.22 * wd)]).set_stroke(TEAL, 3)
        self.at("13.76s")
        self.play(Create(a2), Create(ra), FadeIn(fe), run_time=self.fit(0.9, "s3"))
        # s3: the disc narrows to a line
        nrm = np.cross(D3, V1) * 0.035
        line = Polygon(P(-1.6 * D3 - nrm), P(1.6 * D3 - nrm), P(1.6 * D3 + nrm), P(-1.6 * D3 + nrm))
        line.set_stroke(TEAL, 3, opacity=0.9).set_fill(TEAL, 0.5)
        c2 = mixed("everything ", r"$\perp$", " both", size=24, color=TEAL).move_to(c1)
        self.add_fixed_in_frame_mobjects(c2)
        self.remove(c2)
        self.at("15.28s")
        self.play(Transform(disc, line), FadeOut(c1), FadeIn(c2), FadeOut(ra), run_time=1.0)
        a3_ = a3(W3)
        self.at("16.64s")
        self.play(Create(a3_), run_time=0.8)
        # Shrink to a Unit (callback to S3.3)
        u2, u3 = W2 / np.linalg.norm(W2), D3
        b2, b3 = a3(u2), a3(u3)
        m2 = lab("V_2", u2, 0.3 * OUT + 0.3 * RIGHT + 0.2 * DOWN)
        m3 = lab("V_3", u3, 0.35 * OUT + 0.3 * LEFT)
        self.at("18.48s")
        self.play(Transform(a2, b2), Transform(a3_, b3), FadeIn(m2), FadeIn(m3),
                  FadeIn(tick(u2)), FadeIn(tick(u3)), FadeOut(fe), run_time=1.1)
        on = T("orthonormal set", size=28, color=GREEN).move_to([4.2, 0.8, 0])
        self.add_fixed_in_frame_mobjects(on)
        self.remove(on)
        self.at("22.24s")
        self.play(FadeIn(on, shift=0.1 * UP), run_time=self.fit(0.5, 22.8))
        self.finish()
