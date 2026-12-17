import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

PHI, THETA = 65, -50
# (sqrt2, sqrt2, 3) in cylindrical coordinates
r_, t_ = math.hypot(math.sqrt(2), math.sqrt(2)), math.atan2(math.sqrt(2), math.sqrt(2))
assert abs(r_ - 2) < 1e-12 and abs(t_ - PI / 4) < 1e-12
# the half ring: y >= 0, 1 <= x^2 + y^2 <= 4, 3 <= z <= 4 matches 1 <= r <= 2, 0 <= theta <= pi
for r, t in ((1.0, 0.0), (1.5, 1.0), (2.0, PI)):
    x, y = r * math.cos(t), r * math.sin(t)
    assert y >= -1e-12 and 1 - 1e-12 <= x * x + y * y <= 4 + 1e-12


class F31(Base3D):
    """S10.2 Cylindrical: a box becomes a ring. A polar floor plan extruded up the z axis."""

    def fixed(self, *ms):
        self.add_fixed_in_frame_mobjects(*ms)
        self.remove(*ms)

    def oriented(self, *ms):
        self.add_fixed_orientation_mobjects(*ms)
        self.remove(*ms)

    def wedge(self, a, b, z=0.0, n=6):
        P = self.P
        pts = [P(2 * math.cos(t), 2 * math.sin(t), z) for t in np.linspace(a, b, n)]
        pts += [P(math.cos(t), math.sin(t), z) for t in np.linspace(b, a, n)]
        return Polygon(*pts).set_stroke(BLUE, 1, opacity=0.5).set_fill(BLUE, 0.45)

    def solid(self, a, b, color=BLUE):
        P = self.P
        res = (12, 1)
        g = VGroup()
        for rr in (2, 1):
            g.add(Surface(lambda u, v, rr=rr: P(rr * math.cos(u), rr * math.sin(u), v), u_range=[a, b], v_range=[3, 4], resolution=res))
        for zz in (3, 4):
            g.add(Surface(lambda u, v, zz=zz: P(v * math.cos(u), v * math.sin(u), zz), u_range=[a, b], v_range=[1, 2], resolution=res))
        for t in (a, b):
            g.add(Polygon(P(math.cos(t), math.sin(t), 3), P(2 * math.cos(t), 2 * math.sin(t), 3),
                          P(2 * math.cos(t), 2 * math.sin(t), 4), P(math.cos(t), math.sin(t), 4)))
        for m in g:
            m.set_fill(color, 0.5)
            m.set_stroke(color, 0.8, opacity=0.8)
        return g

    def sketch(self, w):
        """The (r, theta, z) box, drawn flat: theta across (width w), z up, r in depth."""
        o = np.array([-4.95, 0.0, 0])
        h, d = 1.0, np.array([0.55, 0.42, 0])
        A, B, C, D = o, o + w * RIGHT, o + w * RIGHT + h * UP, o + h * UP
        edges = VGroup(Polygon(A, B, C, D), Line(D, D + d), Line(C, C + d), Line(B, B + d),
                       Line(D + d, C + d), Line(C + d, B + d)).set_stroke(TEAL, 3)
        face = Polygon(A, B, C, D).set_stroke(width=0).set_fill(TEAL, 0.15)
        tt = X(r"0 \le \theta \le " + ("2\\pi" if w > 2 else r"\pi"), color=TEAL, size=30).next_to(Line(A, B), DOWN, buff=0.12)
        zt = X(r"3 \le z \le 4", color=TEAL, size=30).next_to(Line(B, C), RIGHT, buff=0.15).shift(0.1 * DOWN)
        zt.next_to(Line(A, D), LEFT, buff=0.12)
        rt = X(r"1 \le r \le 2", color=TEAL, size=30).next_to(Line(C + d, B + d), RIGHT, buff=0.12)
        g = VGroup(face, edges, tt, zt, rt)
        return g

    def construct(self):
        self.set_camera_orientation(phi=PHI * DEGREES, theta=THETA * DEGREES)
        u = 0.85
        ax = ThreeDAxes(x_range=[-2.7, 2.7, 1], y_range=[-2.7, 2.7, 1], z_range=[0, 4.8, 1], x_length=5.4 * u, y_length=5.4 * u,
                        z_length=4.8 * u, axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False, "include_tip": False})
        ax.shift(-ax.c2p(0, 0, 0) + world_offset(PHI, THETA, 2.1, -1.75))
        self.P = P = ax.c2p
        labs = [X("x", color=DIM, size=30).move_to(P(3.0, 0, 0)), X("y", color=DIM, size=30).move_to(P(0, 3.0, 0)),
                X("z", color=DIM, size=30).move_to(P(0, 0, 5.1))]
        self.oriented(*labs)
        self.at("0.96s")
        self.play(FadeIn(ax), *[FadeIn(l) for l in labs], run_time=0.6)
        grid = VGroup(*[ParametricFunction(lambda t, r=r: P(r * math.cos(t), r * math.sin(t), 0), t_range=[0, TAU, TAU / 48])
                        for r in (1, 2)],
                      *[Line(P(0, 0, 0), P(2.4 * math.cos(a), 2.4 * math.sin(a), 0)) for a in np.arange(0, TAU, PI / 6)])
        grid.set_stroke(SLATE, 1.5, opacity=0.6)
        self.at("2.64s")
        self.play(Create(grid), run_time=0.9)
        riser = Line(P(0, 0, 0), P(0, 0, 4.6)).set_stroke(BLUE, 5)
        self.at("4.88s")
        self.play(Create(riser), run_time=0.5)

        # s1: the point (sqrt2, sqrt2, 3)
        s2 = math.sqrt(2)
        pt = Dot3D(P(s2, s2, 3), radius=0.07, color=INK)
        drop = DashedLine(P(s2, s2, 3), P(s2, s2, 0), dash_length=0.08).set_stroke(SLATE, 2)
        foot = Dot3D(P(s2, s2, 0), radius=0.05, color=SLATE)
        self.at("6.96s")
        self.play(FadeIn(pt), Create(drop), FadeIn(foot), riser.animate.set_stroke(opacity=0.35), run_time=0.5)
        rad = Line(P(0, 0, 0), P(s2, s2, 0)).set_stroke(TEAL, 5)
        rl = X("2", color=TEAL, size=32).move_to(P(0.45, 1.35, 0))
        self.oriented(rl)
        self.at("9.84s")
        self.play(Create(rad), FadeIn(rl), run_time=0.4)
        arc = ParametricFunction(lambda t: P(0.75 * math.cos(t), 0.75 * math.sin(t), 0), t_range=[0, PI / 4, PI / 40]).set_stroke(TEAL, 4)
        al = X(r"\tfrac{\pi}{4}", color=TEAL, size=32).move_to(P(1.15, 0.28, 0))
        self.oriented(al)
        self.at("10.96s")
        self.play(Create(arc), FadeIn(al), run_time=0.4)
        up = Line(P(s2, s2, 0), P(s2, s2, 3)).set_stroke(AMBER, 5)
        hl = X("3", color=AMBER, size=32).move_to(P(s2, s2, 1.5) + world_offset(PHI, THETA, 0.25, 0))
        self.oriented(hl)
        cy = X(r"(r, \theta, z) = (2, \tfrac{\pi}{4}, 3)", color=INK, size=40).move_to([-3.6, 2.5, 0])
        self.fixed(cy)
        self.at("12.80s")
        self.play(Create(up), FadeIn(hl), Write(cy), run_time=0.7)

        # s2: a box in (r, theta, z), the floor plan, lifted and extruded
        self.at("s2")
        self.play(FadeOut(VGroup(pt, drop, foot, rad, rl, arc, al, up, hl, cy)), riser.animate.set_stroke(opacity=0), run_time=0.35)
        sk = self.sketch(1.4)
        self.fixed(sk)
        self.at("14.40s")
        self.play(FadeIn(sk), run_time=0.6)
        edges = VGroup(*[Line(P(math.cos(t), math.sin(t), 0), P(2 * math.cos(t), 2 * math.sin(t), 0)) for t in (0, PI)]).set_stroke(BLUE, 5)
        self.at("17.60s")
        self.play(Create(edges), run_time=0.5)
        n = 12
        plan = VGroup(*[self.wedge(PI * i / n, PI * (i + 1) / n) for i in range(n)])
        self.at("19.36s")
        self.play(LaggedStart(*[FadeIn(w) for w in plan], lag_ratio=0.15), run_time=1.2)
        lift = P(0, 0, 3) - P(0, 0, 0)
        self.at("21.28s")
        self.play(VGroup(plan, edges).animate.shift(lift), run_time=0.45)
        sol = self.solid(0, PI)
        flat = sol.copy().stretch(0.002, 2, about_point=P(0, 0, 3))
        self.remove(plan, edges)
        self.add(flat)
        self.at("21.84s")
        self.play(ReplacementTransform(flat, sol), run_time=0.6)
        c1 = T("half of a thick ring", size=28, color=BLUE).move_to([3.7, -2.95, 0])
        self.fixed(c1)
        self.at("23.68s")
        self.play(FadeIn(c1), run_time=0.5)

        # s3: in x, y, z
        de = X(r"y \ge 0,\ \ 1 \le ", r"x^2", r" + ", r"y^2", r" \le 4,\ \ 3 \le z \le 4", color=INK, size=38)
        de[1].set_color(AMBER)
        de[3].set_color(AMBER)
        de.move_to([-3.2, -2.55, 0])
        self.fixed(de)
        self.at("28.48s")
        self.play(Write(de), run_time=0.8)

        # s4: theta runs to 2 pi; the ring closes
        sk2 = self.sketch(2.8)
        self.fixed(sk2)
        self.at("30.20s")
        self.play(Transform(sk[0], sk2[0]), Transform(sk[1], sk2[1]), FadeOut(sk[2]), FadeIn(sk2[2]),
                  Transform(sk[3], sk2[3]), Transform(sk[4], sk2[4]), run_time=0.6)
        other = DashedVMobject(self.wedge(PI, TAU, n=24).set_fill(opacity=0), num_dashes=60, dashed_ratio=0.5).set_stroke(BLUE, 2.5, opacity=0.9)
        self.at("31.56s")
        self.play(Create(other), run_time=0.6)
        sol2 = self.solid(PI, TAU)
        flat2 = sol2.copy().stretch(0.002, 2, about_point=P(0, 0, 3))
        self.at("32.84s")
        self.play(ReplacementTransform(other, flat2), run_time=0.45)
        self.play(ReplacementTransform(flat2, sol2), run_time=0.55)
        c2 = T("a curved region is just a box", size=28, color=TEAL).move_to(c1)
        self.fixed(c2)
        self.at("37.00s")
        self.play(FadeOut(c1), FadeIn(c2), sk[0].animate.set_fill(TEAL, 0.45),
                  VGroup(sol, sol2).animate.set_fill(TEAL, 0.55).set_stroke(TEAL), run_time=0.6)
        self.finish()
