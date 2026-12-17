import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

PHI, THETA = 68, -55
RHO, PH, TH = 2.5, math.radians(50), math.radians(60)     # the target point (for example)
TIP = np.array([RHO * math.sin(PH) * math.cos(TH), RHO * math.sin(PH) * math.sin(TH), RHO * math.cos(PH)])
assert abs(np.linalg.norm(TIP) - RHO) < 1e-12
assert abs(math.acos(TIP[2] / RHO) - PH) < 1e-12 and abs(math.atan2(TIP[1], TIP[0]) - TH) < 1e-12
# x^2 + y^2 + z^2 = rho^2 for the sphere of radius 3
for ph, th in ((0.3, 1.0), (2.0, 4.0)):
    p = 3 * np.array([math.sin(ph) * math.cos(th), math.sin(ph) * math.sin(th), math.cos(ph)])
    assert abs(math.sqrt(p @ p) - 3) < 1e-12


class F32(Base3D):
    """S10.3 Spherical coordinates: a crane placing a point (extend the boom, lower it, swing it)."""

    def fixed(self, *ms):
        self.add_fixed_in_frame_mobjects(*ms)
        self.remove(*ms)

    def oriented(self, *ms):
        self.add_fixed_orientation_mobjects(*ms)
        self.remove(*ms)

    def construct(self):
        self.set_camera_orientation(phi=PHI * DEGREES, theta=THETA * DEGREES)
        u = 0.72
        ax = ThreeDAxes(x_range=[-3.4, 3.4, 1], y_range=[-3.4, 3.4, 1], z_range=[-3.4, 3.4, 1], x_length=6.8 * u, y_length=6.8 * u,
                        z_length=6.8 * u, axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False, "include_tip": False})
        ax.shift(-ax.c2p(0, 0, 0) + world_offset(PHI, THETA, -0.9, -0.55))
        P = ax.c2p
        O = P(0, 0, 0)
        labs = [X("x", color=DIM, size=30).move_to(P(3.7, 0, 0)), X("y", color=DIM, size=30).move_to(P(0, 3.7, 0)),
                X("z", color=DIM, size=30).move_to(P(0, 0, 3.7))]
        self.oriented(*labs)
        self.at("0.56s")
        self.play(FadeIn(ax), *[FadeIn(l) for l in labs], run_time=0.5)
        target = Dot3D(P(*TIP), radius=0.08, color=AMBER)
        q = X("P\\,?", color=AMBER, size=34).move_to(P(*TIP) + world_offset(PHI, THETA, 0.35, 0.25))
        self.oriented(q)
        fe = note("for example").move_to([-1.2, 2.75, 0])
        self.fixed(fe)
        self.at("1.96s")
        self.play(FadeIn(target, scale=2), FadeIn(q), FadeIn(fe), run_time=0.4)

        # three empty dials, fixed in frame
        def dial(name, x):
            c = np.array([x, 2.45, 0])
            ring = Circle(radius=0.36).move_to(c).set_stroke(HAIR, 6)
            lab = X(name, color=TEAL, size=34).next_to(ring, LEFT, buff=0.14)
            return VGroup(ring, lab), c
        dials, centers = [], []
        for name, x in ((r"\rho", -5.6), (r"\varphi", -4.1), (r"\theta", -2.6)):
            d, c = dial(name, x)
            dials.append(d)
            centers.append(c)
        self.fixed(*dials)
        self.at("3.04s")
        self.play(*[FadeIn(d) for d in dials], run_time=0.5)

        def fill(i, frac, val):
            c = centers[i]
            arc = Arc(radius=0.36, start_angle=PI / 2, angle=-frac * TAU, arc_center=c).set_stroke(TEAL, 6)
            v = N(val, size=22, color=INK).move_to(c)
            self.fixed(arc, v)
            return arc, v

        # s1: extend the boom (rho)
        boom = Line(O, P(0, 0, RHO)).set_stroke(TEAL, 6)
        a0, v0 = fill(0, RHO / 3, "2.5")
        self.at("4.48s")
        self.play(GrowFromPoint(boom, O), Create(a0), FadeIn(v0), run_time=0.8)
        rl = X(r"\rho", color=TEAL, size=32).move_to(P(0, 0, RHO / 2) + world_offset(PHI, THETA, -0.25, 0))
        self.oriented(rl)
        self.play(FadeIn(rl), run_time=0.3)

        # s2: lower it (phi)
        a1, v1 = fill(1, 50 / 180, "50°")
        self.at("7.20s")
        self.play(Rotate(boom, angle=PH, axis=UP, about_point=O), rl.animate.move_to(P(RHO / 2 * math.sin(PH), 0, RHO / 2 * math.cos(PH)) + world_offset(PHI, THETA, 0.05, 0.25)),
                  Create(a1), FadeIn(v1), run_time=1.0)
        parc = ParametricFunction(lambda s: P(0.8 * math.sin(s), 0, 0.8 * math.cos(s)), t_range=[0, PH, PH / 20]).set_stroke(TEAL, 4)
        pl = X(r"\varphi", color=TEAL, size=30).move_to(P(1.1 * math.sin(PH / 2), 0, 1.1 * math.cos(PH / 2)))
        self.oriented(pl)
        self.play(Create(parc), FadeIn(pl), run_time=0.45)
        for key, ang in (("10.80s", 0.0), ("11.36s", PI)):
            g = DashedLine(O, P(0, 0, RHO * math.cos(ang)), dash_length=0.1).set_stroke(TEAL, 4, opacity=0.8)
            self.at(key)
            self.play(FadeIn(g), run_time=0.15)
            self.play(FadeOut(g), run_time=0.3)

        # s3: swing it (theta)
        shadow = Line(O, P(RHO * math.sin(PH), 0, 0)).set_stroke(SLATE, 4, opacity=0.8)
        drop = DashedLine(P(RHO * math.sin(PH), 0, RHO * math.cos(PH)), P(RHO * math.sin(PH), 0, 0), dash_length=0.08).set_stroke(SLATE, 2)
        a2, v2 = fill(2, 60 / 360, "60°")
        self.add(shadow, drop)
        self.at("12.40s")
        self.play(Rotate(VGroup(boom, parc, shadow, drop), angle=TH, axis=OUT, about_point=O),
                  FadeOut(rl), FadeOut(pl), Create(a2), FadeIn(v2), run_time=1.3)
        tarc = ParametricFunction(lambda s: P(0.85 * math.cos(s), 0.85 * math.sin(s), 0), t_range=[0, TH, TH / 20]).set_stroke(TEAL, 4)
        tl = X(r"\theta", color=TEAL, size=30).move_to(P(1.2 * math.cos(TH / 2), 1.2 * math.sin(TH / 2), 0))
        self.oriented(tl)
        tt = mixed("the same ", r"$\theta$", " as polar", size=24, color=TEAL, tex_size=34).move_to([-4.1, 1.55, 0])
        self.fixed(tt)
        self.at("14.24s")
        self.play(Create(tarc), FadeIn(tl), FadeIn(tt), FadeOut(q), run_time=0.6)

        # s4: the formulas, one per line, fixed in frame
        fx = X(r"x = \rho\sin\varphi\cos\theta", color=INK, size=40).move_to([4.2, 1.2, 0])
        fy = X(r"y = \rho\sin\varphi\sin\theta", color=INK, size=40).next_to(fx, DOWN, buff=0.3, aligned_edge=LEFT)
        fz = X(r"z = \rho\cos\varphi", color=INK, size=40).next_to(fy, DOWN, buff=0.3, aligned_edge=LEFT)
        self.fixed(fx, fy, fz)
        self.at("16.16s")
        self.play(Write(fx), run_time=0.7)
        sl = X(r"\rho\sin\varphi", color=AMBER, size=30).move_to(P(RHO * math.sin(PH) * 0.5 * math.cos(TH), RHO * math.sin(PH) * 0.5 * math.sin(TH), 0)
                                                                  + world_offset(PHI, THETA, 0.95, -0.3))
        self.oriented(sl)
        self.at("17.36s")
        self.play(shadow.animate.set_stroke(AMBER, 6, opacity=1), FadeIn(sl), run_time=0.5)
        self.at("19.68s")
        self.play(Write(fy), run_time=0.7)
        hgt = Line(P(*(TIP * np.array([1, 1, 0]))), P(*TIP)).set_stroke(AMBER, 6)
        self.at("23.04s")
        self.play(Write(fz), FadeOut(drop), Create(hgt), run_time=0.7)

        # s5: the sphere rho = 3
        sph = wire_sphere(P, 3, n_lat=5, n_lon=8, pieces=16, color=BLUE, width=1.6, opacity=0.55)
        self.at("25.84s")
        self.play(Create(sph), run_time=1.4)
        sq = X(r"\sqrt{x^2 + y^2 + z^2} = 3", color=BLUE, size=42).move_to([4.1, -1.9, 0])
        self.fixed(sq)
        self.at("28.24s")
        self.play(Write(sq), run_time=0.8)
        r3 = X(r"\rho = 3", color=BLUE, size=48).move_to(sq)
        self.fixed(r3)
        self.at("31.12s")
        self.play(FadeOut(sq, shift=0.2 * UP), FadeIn(r3, shift=0.2 * UP), run_time=0.5)
        self.finish()
