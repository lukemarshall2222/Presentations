import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

# the values the arrows bring (along the axes and the diagonals)
VALS = {0: 1, 90: -1, 180: 1, 270: -1, 45: 0, 135: 0, 225: 0, 315: 0}
for a, v in VALS.items():
    t = math.radians(a)
    assert abs(crease_f(math.cos(t), math.sin(t)) - v) < 1e-12


class F02(Base):
    """S0.2 What goes at the centre? Candidate values thrown back; the fan of approach (first use)."""

    def construct(self):
        # the crease from S0.1, small at the left (an orthographic copy of its camera)
        V = view(62, -50, s=0.62, o=[-3.6, 0.55, 0])
        P = lambda x, y, z: V(1.333 * x, 1.333 * y, 0.643 * z)
        rings, spokes, hole = crease_surface(P, r1=2.2, rings=(0.6, 0.9, 1.2, 1.5, 1.8, 2.2), width=1.3, opacity=0.6)
        axes = VGroup(Line(P(-2.4, 0, 0), P(2.4, 0, 0)), Line(P(0, -2.4, 0), P(0, 2.4, 0))).set_stroke(AXIS, 1.6)

        def trail(x0, y0):
            z = crease_f(x0, y0)
            rr = math.hypot(x0, y0)
            return DashedLine(P(x0, y0, z), P(0.3 * x0 / rr, 0.3 * y0 / rr, z), dash_length=0.06).set_stroke(BLUE, 3)
        d = 2.2 / math.sqrt(2)
        tx, ty, td = trail(2.2, 0), trail(0, 2.2), trail(d, d)
        ends = VGroup(*[Dot(t.get_end(), radius=0.06, color=BLUE) for t in (tx, ty, td)])
        crease = VGroup(axes, spokes, rings, hole, tx, ty, td, ends)
        self.add(crease)
        hc = V(0, 0, 0)
        q = T("?", size=48, color=INK, weight=BOLD).move_to(hc + 1.2 * UP)
        self.at("1.76s")
        self.play(FadeIn(q, shift=0.2 * DOWN), run_time=0.4)

        # s1: candidate chips dropped in and thrown back
        def chip(v):
            t = X(v, color=AMBER, size=40)
            box = RoundedRectangle(corner_radius=0.12, width=0.85, height=0.62).set_stroke(AMBER, 2).set_fill(GRID, 1)
            return VGroup(box, t.move_to(box))
        home = [hc + np.array([-1.3, 2.1, 0]), hc + np.array([0, 2.1, 0]), hc + np.array([1.3, 2.1, 0])]
        rejects = [("1", "2.72s", (ty, td)), ("0", "3.52s", (tx, ty)), ("-1", "4.32s", (tx, td))]
        q.generate_target()
        chips, xs = [], []
        for i, (v, key, bad) in enumerate(rejects):
            c = chip(v).move_to(home[i])
            self.at(key)
            self.add(c)
            drop = hc + 0.35 * UP - home[i]
            x = cross(s=0.22).next_to(c, RIGHT, buff=0.06)
            self.play(c.animate(rate_func=there_and_back).shift(drop),
                      *[Indicate(b, color=RED, scale_factor=1.0, rate_func=there_and_back) for b in bad],
                      run_time=0.53)
            self.play(Create(x), run_time=0.13)
            chips.append(c)
            xs.append(x)
        row = VGroup(*[VGroup(c, x) for c, x in zip(chips, xs)])
        self.at("6.00s")
        self.play(row.animate.arrange(RIGHT, buff=0.35).move_to(hc + 1.85 * DOWN).fade(0.55), run_time=0.6)

        # s2: the fan of approach (recalled in S11.2)
        cx = np.array([3.6, 0.35, 0])
        lead = mixed("one variable: ", "two directions", size=24, color=DIM).move_to(cx + 2.4 * UP)
        nl = NumberLine(x_range=[-2, 2, 1], length=4.6, include_ticks=False, include_tip=False).set_stroke(AXIS, 2.5)
        nl.move_to(cx)
        pt = Dot(cx, radius=0.09, color=INK)
        self.at("7.20s")
        self.play(Create(nl), FadeIn(pt), FadeIn(lead), run_time=0.6)
        a1 = vec(cx + 2.2 * LEFT, cx + 0.16 * LEFT, color=BLUE, width=5)
        a2 = vec(cx + 2.2 * RIGHT, cx + 0.16 * RIGHT, color=BLUE, width=5)
        self.at("9.36s")
        self.play(GrowArrow(a1), GrowArrow(a2), run_time=0.6)
        lead2 = mixed("two variables: ", "infinitely many", size=24, color=DIM).move_to(lead)
        disc = Circle(radius=1.6).set_stroke(BLUE, 1.6, opacity=0.6).set_fill(BLUE, 0.08).move_to(cx)
        self.at("11.76s")
        self.play(FadeOut(VGroup(nl, a1, a2)), FadeIn(disc), ReplacementTransform(lead, lead2), run_time=0.6)
        fan = VGroup()
        for k in range(24):
            t = TAU * k / 24
            u = np.array([math.cos(t), math.sin(t), 0])
            fan.add(vec(cx + 1.55 * u, cx + 0.16 * u, color=BLUE, width=3.5, tip=0.16))
        self.at("13.16s")
        self.play(LaggedStart(*[GrowArrow(a) for a in fan], lag_ratio=0.06), run_time=1.6)
        labs = VGroup()
        for adeg, v in VALS.items():
            t = math.radians(adeg)
            u = np.array([math.cos(t), math.sin(t), 0])
            labs.add(X(str(v), color=AMBER, size=34).move_to(cx + 1.9 * u))
        lit = VGroup(*[fan[k] for k in range(0, 24, 3)])
        self.at("15.28s")
        self.play(lit.animate.set_color(AMBER), LaggedStart(*[FadeIn(l, scale=0.6) for l in labs], lag_ratio=0.08),
                  run_time=0.8)

        # s3: the subject
        self.at("s3")
        panels = VGroup(crease, q, row, disc, fan, labs, lead2, pt)
        self.play(panels.animate.fade(0.72), run_time=0.5)
        lines = [T("functions with several inputs", size=32, color=INK),
                 T("how to picture them", size=32, color=INK),
                 T("what it means to be continuous", size=32, color=INK)]
        for i, l in enumerate(lines):
            l.move_to([0, -1.98 - 0.55 * i, 0])
        bg = BackgroundRectangle(VGroup(*lines), color=BG, fill_opacity=0.85, buff=0.2)
        for l, key in zip(lines, ("17.68s", "19.92s", "22.56s")):
            self.at(key)
            if key == "17.68s":
                self.add(bg)
            self.play(Write(l), run_time=0.8 if key != "22.56s" else 0.9)
        self.finish()
