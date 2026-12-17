import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

s1 = lambda r: math.exp(-r)
s2 = lambda r: (1 - r) * r * math.exp(-r)
d3z = lambda r: 2 * r * r * math.exp(-r)
assert f"{math.log(1 / 0.3):.2f}" == "1.20" and f"{math.log(1 / 0.1):.2f}" == "2.30"
assert abs(d3z(2) - 8 * math.exp(-2)) < 1e-12 and f"{d3z(2):.2f}" == "1.08"
_rs = np.linspace(0, 7, 7001)
assert min(s2(r) for r in _rs) > -0.4 and max(d3z(r) for r in _rs) < 1.2 and abs(s2(1)) < 1e-15


class F16(Base):
    """S8.2 W1: (a)-(c) the size. A level line on the graph, and beside it the sphere it cuts out, in a slice."""

    def construct(self):
        st = strip("Problem 6: ", r"$s_1 = e^{-\rho},\ s_2 = (1-\rho)\rho e^{-\rho},\ d_3 = (3\cos^2\varphi - 1)\rho^2e^{-\rho}$")
        dk = sph_dock()
        ax = Axes(x_range=[0, 7, 1], y_range=[-0.4, 1.2, 0.4], x_length=4.6, y_length=3.5,
                  axis_config={"stroke_color": AXIS, "stroke_width": 2.2, "include_tip": False, "tick_size": 0.05},
                  ).move_to([1.05, 0.15, 0])
        nums = VGroup(*[N(str(v), size=16, color=PAPER).next_to(ax.c2p(v, 0), DOWN, buff=0.12) for v in (1, 2, 4, 6)],
                      *[N(t, size=16, color=PAPER).next_to(ax.c2p(0, v), LEFT, buff=0.1) for v, t in ((1, "1"), (-0.4, "-0.4"), (0.4, "0.4"))])
        rl = X(r"\rho", size=30, color=PAPER).next_to(ax.c2p(7, 0), RIGHT, buff=0.1)
        self.add(st, dk, ax, nums, rl)
        x0 = QX + 0.2
        c1 = ax.plot(s1, x_range=[0, 7], color=AMBER).set_stroke(width=4)
        c1l = X(r"s_1 = e^{-\rho}", size=30, color=AMBER).move_to(ax.c2p(1.9, 0.62))
        self.at("0.00s")
        self.play(Create(c1), FadeIn(c1l), glow(dk, 2), run_time=1.2)
        top = dot(ax.c2p(0, 1), color=AMBER, r=0.08)
        self.at("1.52s")
        self.play(FadeIn(top, scale=2.5), run_time=0.4)
        ansa = mixed("(a) ", r"$\max s_1 = 1$", ", at the origin", size=22, color=INK).move_to([x0, 1.75, 0], aligned_edge=LEFT)
        self.at("3.44s")
        self.play(FadeIn(ansa), run_time=0.6)

        # s2: a level line, and the sphere it cuts out (in a slice)
        cv = ValueTracker(0.3)
        lvl = DashedLine(ax.c2p(0, 0.3), ax.c2p(7, 0.3), dash_length=0.1).set_stroke(AMBER, 2.5)
        lvll = X("c = 0.3", size=26, color=AMBER).next_to(ax.c2p(7, 0.3), UP, buff=0.08).shift(0.5 * LEFT)
        r03 = math.log(1 / 0.3)
        drop = DashedLine(ax.c2p(r03, 0.3), ax.c2p(r03, 0), dash_length=0.06).set_stroke(TEAL, 2)
        dl = X(r"\rho \approx 1.20", size=26, color=TEAL).next_to(ax.c2p(r03, 0), DOWN, buff=0.38)
        fe = note("for example").next_to(lvll, UP, buff=0.05)
        self.at("5.04s")
        self.play(Create(lvl), FadeIn(lvll), FadeIn(fe), Create(drop), FadeIn(dl), run_time=0.8)
        SC = np.array([5.25, 0.25, 0])
        su = 0.56
        od = dot(SC, color=INK, r=0.06)
        circ = Circle(radius=r03 * su, arc_center=SC).set_stroke(TEAL, 3.5)
        sl = note("slice through the origin").move_to(SC + np.array([0, -1.62, 0]))
        self.at("6.16s")
        self.play(FadeIn(od), Create(circ), FadeIn(sl), run_time=0.7)
        lnf = X(r"\rho = \ln(1/c)", size=36, color=INK).move_to([x0 + 0.3, 1.05, 0], aligned_edge=LEFT)
        self.at("7.92s")
        self.play(Write(lnf), run_time=self.fit(0.8, "8.88s"))
        r01 = math.log(1 / 0.1)
        lvll2 = X("c = 0.1", size=26, color=AMBER).next_to(ax.c2p(7, 0.1), UP, buff=0.08).shift(0.5 * LEFT)
        dl2 = X(r"\rho \approx 2.30", size=26, color=TEAL).next_to(ax.c2p(r01, 0), DOWN, buff=0.38)
        self.at("8.88s")
        self.play(lvl.animate.shift(ax.c2p(0, 0.1) - ax.c2p(0, 0.3)), Transform(lvll, lvll2), fe.animate.next_to(lvll2, UP, buff=0.05),
                  Transform(drop, DashedLine(ax.c2p(r01, 0.1), ax.c2p(r01, 0), dash_length=0.06).set_stroke(TEAL, 2)),
                  Transform(dl, dl2), Transform(circ, Circle(radius=r01 * su, arc_center=SC).set_stroke(TEAL, 3.5)),
                  run_time=self.fit(0.9, "s3"))

        # s3: s2 is zero on the unit sphere
        c2 = ax.plot(s2, x_range=[0, 7], color=TEAL).set_stroke(width=4)
        f2 = X(r"s_2 = ", r"(1-\rho)", r"\,\rho\, e^{-\rho}", size=34, color=TEAL).move_to([x0 + 0.3, 0.2, 0], aligned_edge=LEFT)
        self.at("10.08s")
        self.play(FadeOut(VGroup(lvl, lvll, fe, drop, dl)), Create(c2), FadeIn(f2), glow(dk, 2, on=False), run_time=self.fit(0.6, "10.72s", margin=0))
        z1 = dot(ax.c2p(1, 0), color=TEAL, r=0.08)
        self.at("10.72s")
        self.play(FadeIn(z1, scale=2.5), run_time=0.4)
        uc = DashedVMobject(Circle(radius=su, arc_center=SC), num_dashes=24).set_stroke(TEAL, 3.5)
        ucl = X(r"\rho = 1", size=28, color=TEAL).move_to(SC + np.array([0, su + 0.25, 0]))
        self.at("11.36s")
        self.play(ReplacementTransform(circ, uc), FadeIn(ucl), run_time=0.7)
        ansb = mixed("(b) ", "$s_2$", ", on the sphere ", r"$\rho = 1$", size=22, color=INK).move_to([x0, -0.55, 0], aligned_edge=LEFT)
        self.at("12.64s")
        self.play(f2[1].animate.set_color(AMBER), FadeIn(ansb), run_time=0.6)

        # s4: far out, all three go to zero
        c3 = ax.plot(d3z, x_range=[0, 7], color=LILAC).set_stroke(width=4)
        c3l = X(r"2\rho^2e^{-\rho}", size=28, color=LILAC).move_to(ax.c2p(3.6, 1.12))
        c3n = mixed("$d_3$", " on the ", "$z$", "-axis", size=20, color=LILAC, tex_size=30).next_to(c3l, RIGHT, buff=0.15)
        self.at("15.48s")
        self.play(Create(c3), FadeIn(c3l), FadeIn(c3n), run_time=1.0)
        arrs = VGroup(*[Arrow(ax.c2p(5.2, y), ax.c2p(6.6, 0.02 * s), buff=0, color=col, stroke_width=3, tip_length=0.14)
                        for y, s, col in ((0.55, 1, LILAC), (0.3, 1, AMBER), (-0.25, -1, TEAL))])
        to0 = X(r"\to 0", size=30, color=INK).next_to(ax.c2p(7, 0), UP, buff=0.35)
        self.at("17.40s")
        self.play(LaggedStart(*[GrowArrow(a) for a in arrs], lag_ratio=0.2), FadeIn(to0), run_time=0.8)
        gn = mixed(r"$e^{-\rho}$", " beats any power of ", r"$\rho$", size=20, color=DIM, slant=ITALIC, tex_size=30)
        ansc = mixed("(c) all three ", r"$\to 0$", size=22, color=INK).move_to([x0, -1.35, 0], aligned_edge=LEFT)
        gn.next_to(ansc, DOWN, buff=0.12).align_to(ansc, LEFT)
        self.at("18.36s")
        self.play(FadeIn(ansc), FadeIn(gn), run_time=0.6)
        self.finish()
