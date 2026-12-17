import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

assert crease_f(2, 0) == 1 and crease_f(0, 2) == -1 and abs(crease_f(1, 1)) < 1e-12


class F01(Base3D):
    """S0.1 Walk in from three directions: three walkers on the crease, each on a level path."""

    def construct(self):
        self.set_camera_orientation(phi=62 * DEGREES, theta=-50 * DEGREES, zoom=1.0)
        ax = ThreeDAxes(x_range=[-2.4, 2.4, 1], y_range=[-2.4, 2.4, 1], z_range=[-1.4, 1.4, 1],
                        x_length=7.0, y_length=7.0, z_length=2.0,
                        axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False, "include_tip": False})
        ax.shift(-ax.c2p(0, 0, 0) + np.array([-1.0, 0.2, -0.35]))
        cr = crease_surface(ax, r1=2.2, rings=(0.6, 0.9, 1.2, 1.5, 1.8, 2.2))
        rings, spokes, hole = cr
        xl = X("x", color=DIM, size=34).move_to(ax.c2p(2.75, 0, 0))
        yl = X("y", color=DIM, size=34).move_to(ax.c2p(0, 2.75, 0))
        self.add_fixed_orientation_mobjects(xl, yl)
        self.remove(xl, yl)
        self.add(ax)
        self.at("0.64s")
        self.play(LaggedStart(*[Create(m) for m in list(spokes) + list(rings)], lag_ratio=0.03),
                  FadeIn(xl), FadeIn(yl), run_time=0.75)
        self.at("1.44s")
        self.play(Create(hole), run_time=0.5)

        # the readout, fixed in frame
        def readout(v):
            g = X("f", "=", v, color=AMBER, size=56)
            g.move_to([4.9, 1.2, 0])
            return g
        cap = T("height along the walk", size=24, color=DIM).move_to([4.9, 0.45, 0])
        r1 = readout("1")
        self.add_fixed_in_frame_mobjects(r1, cap)
        self.remove(r1, cap)

        def walk(x0, y0, color=BLUE):
            r0 = 0.3
            rr = math.hypot(x0, y0)
            z = crease_f(x0, y0)
            a = ax.c2p(x0, y0, z)
            b = ax.c2p(x0 * r0 / rr, y0 * r0 / rr, z)
            path = Line(a, b)
            w = Dot3D(a, radius=0.13, color=color)
            trail = DashedLine(a, b, dash_length=0.1, dashed_ratio=0.5).set_stroke(BLUE, 5)
            return w, path, trail

        # s1: along the x-axis, height 1
        w1, p1, t1 = walk(2.2, 0)
        self.at("s1")
        self.play(FadeIn(w1, scale=0.5), FadeIn(r1), FadeIn(cap), run_time=0.35)
        self.play(MoveAlongPath(w1, p1), Create(t1), run_time=self.fit(3.2, "6.88s"), rate_func=linear)
        for k in ("6.88s", "7.60s", "8.16s", "8.77s"):
            self.at(k)
            self.play(Indicate(r1, color=INK, scale_factor=1.15), run_time=0.45)

        # s2: along the y-axis, height -1
        w2, p2, t2 = walk(0, 2.2)
        self.at("10.36s")
        self.play(FadeIn(w2, scale=0.5), run_time=0.3)
        self.play(MoveAlongPath(w2, p2), Create(t2), run_time=self.fit(1.8, "12.48s"), rate_func=linear)
        r2 = readout("-1")
        self.add_fixed_in_frame_mobjects(r2)
        self.remove(r2)
        self.at("12.48s")
        self.play(ReplacementTransform(r1, r2), run_time=0.4)

        # s3: along the diagonal, height 0
        d = 2.2 / math.sqrt(2)
        w3, p3, t3 = walk(d, d)
        self.at("14.08s")
        self.play(FadeIn(w3, scale=0.5), run_time=0.3)
        self.play(MoveAlongPath(w3, p3), Create(t3), run_time=self.fit(1.2, "15.64s"), rate_func=linear)
        r3 = readout("0")
        self.add_fixed_in_frame_mobjects(r3)
        self.remove(r3)
        self.at("15.64s")
        self.play(ReplacementTransform(r2, r3), run_time=0.4)
        self.finish()
