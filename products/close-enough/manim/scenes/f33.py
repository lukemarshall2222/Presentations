import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

PHI, THETA = 70, -60
H = 2.2                                     # cone drawn up to height H
# on z = sqrt(x^2 + y^2) every point makes 45 degrees with the z-axis: phi = pi/4
for x, y in ((1.0, 0.0), (0.3, -1.2), (-2.0, 0.7)):
    z = math.hypot(x, y)
    assert abs(math.acos(z / math.sqrt(x * x + y * y + z * z)) - PI / 4) < 1e-12
# in the plane y = 0 it is z = |x|
assert all(abs(math.hypot(x, 0) - abs(x)) < 1e-12 for x in (-1.5, 0.4))


class F33(Base):
    """S10.4 Your turn: the cone. A slicing plane, then one generator swung round to rebuild the cone.
    Drawn through a fixed orthographic copy of the 3-D camera so the countdown ring stays a flat overlay."""

    def construct(self):
        P = view(phi=PHI, theta=THETA, s=0.95, o=[-2.25, -1.3, 0])
        O = P(0, 0, 0)
        axes = VGroup(Line(P(-1.0, 0, 0), P(2.7, 0, 0)), Line(P(0, -1.0, 0), P(0, 2.7, 0)), Line(O, P(0, 0, 3.2))).set_stroke(AXIS, 2)
        alab = VGroup(X("x", color=DIM, size=28).move_to(P(3.0, 0, 0)), X("y", color=DIM, size=28).move_to(P(0, 3.0, 0)),
                      X("z", color=DIM, size=28).move_to(P(0, 0, 3.45)))

        def gen(t, color=AMBER, w=2.2, op=0.85):
            return Line(O, P(H * math.cos(t), H * math.sin(t), H)).set_stroke(color, w, opacity=op)
        NG = 16
        gens = VGroup(*[gen(TAU * k / NG) for k in range(NG)])
        rims = VGroup(*[ParametricFunction(lambda t, h=h: P(h * math.cos(t), h * math.sin(t), h), t_range=[0, TAU, TAU / 64])
                        for h in (1.1, H)]).set_stroke(AMBER, 2.5, opacity=0.9)
        cone = VGroup(gens, rims)
        self.at("0.32s")
        self.play(FadeIn(axes), FadeIn(alab), Create(cone), run_time=0.7)
        eq = X(r"z = \sqrt{x^2 + y^2}", color=AMBER, size=44).move_to([-4.3, 2.45, 0])
        self.at("1.04s")
        self.play(Write(eq), run_time=0.8)
        qn = mixed("What is this cone in spherical coordinates?", size=28, color=INK)
        qc = card(qn, pad=0.24).move_to([-2.9, -2.75, 0])
        self.at("6.24s")
        self.play(FadeIn(qc), run_time=0.6)

        # s1: the pause beat
        ring = self.ring()
        self.at("8.24s")
        self.play(FadeIn(ring), run_time=0.4)
        self.countdown()

        # s2: slice with the plane y = 0
        R = 2.7
        corners = [(-R, 0, 0), (R, 0, 0), (R, 0, 2.9), (-R, 0, 2.9)]
        pln = Polygon(*[P(*c) for c in corners]).set_stroke(TEAL, 2, opacity=0.8).set_fill(TEAL, 0.14)
        off = P(0, -2.2, 0) - P(0, 0, 0)
        pln.shift(off)
        self.at("s2")
        self.play(FadeOut(ring), FadeOut(qc), FadeIn(pln), run_time=0.4)
        self.play(pln.animate.shift(-off), run_time=self.fit(0.45, "13.63s"))
        cut = VGroup(Line(O, P(H, 0, H)), Line(O, P(-H, 0, H))).set_stroke(AMBER, 5)
        self.at("13.63s")
        self.play(cone.animate.set_stroke(opacity=0.14), FadeIn(cut), run_time=0.6)
        zx = X(r"z = |x|", color=AMBER, size=44).move_to([3.7, 1.35, 0])
        self.at("17.39s")
        self.play(Write(zx), run_time=0.6)

        def arc45(t, r=0.8):
            return ParametricFunction(lambda s: P(r * math.sin(s) * math.cos(t), r * math.sin(s) * math.sin(t), r * math.cos(s)),
                                      t_range=[0, PI / 4, PI / 80])
        arcs = VGroup(arc45(0), arc45(PI)).set_stroke(TEAL, 4)
        dl = VGroup(N("45°", size=22, color=TEAL).move_to(P(0.62, 0, 1.25)), N("45°", size=22, color=TEAL).move_to(P(-0.62, 0, 1.25)))
        self.at("20.27s")
        self.play(Create(arcs), FadeIn(dl), run_time=0.6)
        others = VGroup(*[arc45(t) for t in (-PI / 3, PI / 3, 2 * PI / 3, 4 * PI / 3)]).set_stroke(TEAL, 5)
        self.at("25.07s")
        self.play(LaggedStart(*[ShowPassingFlash(a, time_width=1.2) for a in others], lag_ratio=0.3), run_time=self.fit(1.0, "s3"))

        # s3: phi = pi/4, rho and theta free
        ph = VGroup(X(r"\varphi = \tfrac{\pi}{4}", color=TEAL, size=46), check(s=0.32)).arrange(RIGHT, buff=0.2).move_to([3.7, 0.25, 0])
        self.at("27.75s")
        self.play(Write(ph[0]), Create(ph[1]), FadeOut(pln), FadeOut(arcs), FadeOut(dl), run_time=0.7)
        t0 = -PI / 3
        g1 = gen(t0, color=TEAL, w=5, op=1)
        free = mixed(r"$\rho$", " and ", r"$\theta$", " free", size=26, color=TEAL, tex_size=38).next_to(ph, DOWN, buff=0.3)
        self.at("30.03s")
        self.play(GrowFromPoint(g1, O), FadeIn(free), run_time=0.35)
        self.at("30.43s")

        def swing(m, a):
            t = t0 + a * TAU
            m.put_start_and_end_on(O, P(H * math.cos(t), H * math.sin(t), H))
        order = sorted(range(NG), key=lambda k: (TAU * k / NG - t0) % TAU)
        self.play(UpdateFromAlphaFunc(g1, swing),
                  LaggedStart(*[gens[k].animate.set_stroke(opacity=0.85) for k in order], lag_ratio=0.5),
                  rims.animate.set_stroke(opacity=0.9), FadeOut(cut), run_time=1.4, rate_func=linear)

        # s4: the upper half of a shell
        self.at("s4")
        self.play(FadeOut(cone), FadeOut(g1), run_time=0.3)
        outer = wire_sphere(P, 3, n_lat=4, n_lon=10, pieces=24, color=BLUE, width=2, opacity=0.75, upper=True)
        self.at("32.23s")
        self.play(Create(outer), run_time=0.8)
        inner = VGroup(*[DashedVMobject(m, num_dashes=3, dashed_ratio=0.5) for m in
                         wire_sphere(P, 1, n_lat=3, n_lon=8, pieces=16, color=LILAC, width=2, opacity=0.9, upper=True)])
        lo = T("left out", size=24, color=LILAC).move_to(P(0, 0, 1.0) + np.array([1.55, 0.05, 0]))
        lo.move_to([-2.25, -1.95, 0])
        self.at("33.07s")
        self.play(Create(inner), FadeIn(lo), run_time=0.6)
        r1 = X(r"1 < \rho \le 3", color=BLUE, size=44).move_to([3.7, -1.3, 0])
        self.at("35.63s")
        self.play(Write(r1), run_time=0.6)
        r2 = X(r"0 \le \varphi \le \tfrac{\pi}{2}", color=BLUE, size=44).next_to(r1, DOWN, buff=0.3)
        self.at("37.71s")
        self.play(Write(r2), run_time=0.6)
        self.finish()
