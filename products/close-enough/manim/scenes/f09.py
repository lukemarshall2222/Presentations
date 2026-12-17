import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

PHI, THETA = 65, -45


def dome(x, y):
    """The illustration dome (for example): a smooth hill over the floor."""
    return 2.0 + 3.5 * math.exp(-(x * x + y * y) / 2.2)


class F09(Base3D):
    """S3.1 The graph: a surface over the floor. A pin-art bed: pins rise and their heads become the surface."""

    def construct(self):
        self.set_camera_orientation(phi=PHI * DEGREES, theta=THETA * DEGREES)
        off = world_offset(PHI, THETA, 2.0, -0.55)
        ax = ThreeDAxes(x_range=[-2, 2, 1], y_range=[-2, 2, 1], z_range=[0, 8, 1], x_length=4.4, y_length=4.4,
                        z_length=3.4, axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False,
                                                   "include_tip": False})
        ax.shift(-ax.c2p(0, 0, 0) + off)
        P = ax.c2p

        # a one-variable graph at the left (for example), fixed in frame
        ga = Axes(x_range=[0, 4, 1], y_range=[0, 3, 1], x_length=3.0, y_length=2.0, tips=False,
                  axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False})
        ga.move_to([-4.3, 0.9, 0])
        gc = ga.plot(lambda x: 1 + 0.9 * math.sin(1.3 * x) + 0.25 * x, x_range=[0, 4]).set_stroke(AMBER, 4)
        gn = note("one input: a curve (for example)").next_to(ga, DOWN, buff=0.15)
        self.add_fixed_in_frame_mobjects(ga, gc, gn)
        self.remove(ga, gc, gn)
        self.at("2.80s")
        self.play(Create(ga), Create(gc), FadeIn(gn), run_time=0.8)
        st = X(r"\{(x, y, f(x, y))\}", color=INK, size=44).move_to([-4.2, -1.6, 0])
        self.add_fixed_in_frame_mobjects(st)
        self.remove(st)
        self.at("5.36s")
        g1 = VGroup(ga, gc, gn)
        self.play(g1.animate.scale(0.7).move_to([-4.6, 1.9, 0]), Write(st), run_time=0.9)

        # the floor and a point on it
        floor = VGroup(*[Line(P(-2, v, 0), P(2, v, 0)) for v in np.linspace(-2, 2, 9)],
                       *[Line(P(v, -2, 0), P(v, 2, 0)) for v in np.linspace(-2, 2, 9)]).set_stroke(GRID, 1.6)
        floor.set_stroke(HAIR, 1.6)
        self.at("6.48s")
        self.play(Create(floor), Create(ax), run_time=0.3)
        x0, y0 = 1.0, -0.5
        pd = Dot3D(P(x0, y0, 0), radius=0.08, color=BLUE)
        pl = X("(x, y)", color=BLUE, size=32).move_to(P(x0, y0, 0) + world_offset(PHI, THETA, 0.55, -0.3))
        self.add_fixed_orientation_mobjects(pl)
        self.remove(pl)
        self.at("6.80s")
        self.play(FadeIn(pd), FadeIn(pl), run_time=0.4)

        # s1: lift it
        h = dome(x0, y0)
        pin = Line(P(x0, y0, 0), P(x0, y0, h)).set_stroke(TEAL, 3)
        head = Dot3D(P(x0, y0, h), radius=0.09, color=AMBER)
        self.at("s1")
        self.play(Create(pin), FadeIn(head), run_time=0.8)
        hl = X("(x, y, f(x, y))", color=AMBER, size=32).move_to(P(x0, y0, h) + world_offset(PHI, THETA, 1.25, 0.15))
        self.add_fixed_orientation_mobjects(hl)
        self.remove(hl)
        self.at("10.32s")
        self.play(FadeIn(hl), run_time=0.4)

        # s2: the bed of pins
        vals = np.linspace(-2, 2, 9)
        pins, heads = VGroup(), VGroup()
        order = []
        for x in vals:
            for y in vals:
                z = dome(x, y)
                pins.add(Line(P(x, y, 0), P(x, y, z)).set_stroke(TEAL, 1.6, opacity=0.8))
                heads.add(Dot3D(P(x, y, z), radius=0.045, color=AMBER, resolution=(4, 4)))
                order.append(x * x + y * y)
        idx = np.argsort(order, kind="stable")
        self.at("12.56s")
        self.play(FadeOut(VGroup(pin, head)), FadeOut(hl), FadeOut(pl), FadeOut(pd), run_time=0.2)
        self.play(LaggedStart(*[AnimationGroup(Create(pins[i]), FadeIn(heads[i])) for i in idx], lag_ratio=0.02),
                  run_time=self.fit(2.0, "14.96s"))

        def mesh(fz, color=AMBER, op=0.85):
            lines = VGroup()
            for x in vals:
                lines.add(ParametricFunction(lambda t, x=x: P(x, t, fz(x, t)), t_range=[-2, 2, 0.1]))
            for y in vals:
                lines.add(ParametricFunction(lambda t, y=y: P(t, y, fz(t, y)), t_range=[-2, 2, 0.1]))
            return lines.set_stroke(color, 1.8, opacity=op)
        m = mesh(dome)
        self.at("14.96s")
        self.play(Create(m), run_time=0.5)
        fe = note("for example").move_to([4.4, -2.85, 0])
        self.add_fixed_in_frame_mobjects(fe)
        self.remove(fe)
        self.at("15.52s")
        self.play(FadeOut(pins), FadeOut(heads), FadeIn(fe), run_time=0.7)

        # s3: the constant function 7
        flat = mesh(lambda x, y: 7.0)
        t7 = X("7", color=AMBER, size=34).move_to(P(0, 0, 7) + world_offset(PHI, THETA, -2.7, 0.0))
        tick = Line(P(0, 0, 7), P(0, 0, 7) + world_offset(PHI, THETA, -0.18, 0)).set_stroke(AMBER, 3)
        zl = Line(P(0, 0, 0), P(0, 0, 8)).set_stroke(AXIS, 2)
        self.add_fixed_orientation_mobjects(t7)
        self.remove(t7)
        self.at("18.40s")
        self.play(Transform(m, flat), FadeOut(fe), run_time=1.2)
        self.play(FadeIn(t7), Create(tick), run_time=self.fit(0.4, "20.40s"))
        f7 = X("f(x, y) = 7", color=INK, size=42).move_to([-4.2, -0.6, 0])
        cap = T("a flat sheet at height 7", size=26, color=DIM).next_to(f7, DOWN, buff=0.18)
        self.add_fixed_in_frame_mobjects(f7, cap)
        self.remove(f7, cap)
        self.at("20.40s")
        self.play(FadeIn(f7), FadeIn(cap), st.animate.move_to([-4.2, 0.45, 0]), run_time=0.6)
        self.finish()
