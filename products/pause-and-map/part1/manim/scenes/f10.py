import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

rng = np.random.default_rng(7)


def toolkit_B():
    r0 = X(r"\{X : f(X) = c\}", size=36, color=INK)
    empt = VGroup(card(X(r"\varnothing", size=30, color=RED), pad=0.06, color=RED, r=0.08),
                  mixed("e.g. ", "$x^2 + y^2 = -1$", size=24, color=DIM, tex_size=32)).arrange(RIGHT, buff=0.2)
    r1 = T("domain: wherever the formula makes sense", size=24, color=INK)
    i1 = mixed("e.g. ", r"$1/(x^2 + y^2)$", ": every point but the origin", size=24, color=DIM, tex_size=32)
    r2 = X(r"\|X\| = r", size=36, color=INK)
    r2[0][0:3].set_color(TEAL)
    i2 = T("two points, a circle, a sphere", size=24, color=DIM)
    r3 = T("floor to graph: lift each level set to height c", size=24, color=INK)
    i3 = T("and they sketch the graph", size=24, color=DIM)
    return Toolkit("B", [r0, r1, r2, r3], [empt, i1, i2, i3], width=7.6)


class F10(Base):
    """S5.1 Toolkit: level sets. Points at one distance, multiplying with the dimension."""

    def construct(self):
        tk = toolkit_B()
        for r in tk.rows:
            r[1:].set_opacity(0)
        chip = self.chip
        self.at("0.56s")
        self.play(ReplacementTransform(chip.box, tk.box), FadeOut(chip.lab), ReplacementTransform(chip.dots, VGroup(*[r[0] for r in tk.rows])),
                  FadeIn(tk.head[1]), run_time=0.7)
        for r in tk.rows:
            r[1:].set_opacity(1)
            self.remove(*r[1:])
        self.at("2.44s")
        self.play(Write(tk.formula(0)), run_time=0.7)
        self.at("7.28s")
        self.play(FadeIn(tk.inst(0), shift=0.1 * DOWN), run_time=0.5)
        self.at("8.72s")
        self.play(FadeIn(tk.formula(1)), run_time=0.5)
        self.play(FadeIn(tk.inst(1)), run_time=0.5)

        # s3: points at one distance
        self.at("13.68s")
        self.play(Write(tk.formula(2)), run_time=0.5)
        cen = np.array([4.3, 0.1, 0])
        R = 1.35
        line = Line(cen + 1.9 * LEFT, cen + 1.9 * RIGHT).set_stroke(AXIS, 2.5)
        o = Dot(cen, radius=0.06, color=PAPER)
        rad = Line(cen, cen + R * RIGHT).set_stroke(TEAL, 4)
        rl = X("r", size=34, color=TEAL).next_to(rad, UP, buff=0.08)
        self.play(Create(line), FadeIn(o), Create(rad), FadeIn(rl), run_time=self.fit(0.6, "15.12s"))
        two = VGroup(Dot(cen + R * RIGHT, radius=0.08, color=BLUE), Dot(cen + R * LEFT, radius=0.08, color=BLUE))
        self.at("15.12s")
        self.play(FadeIn(two[0], shift=0.3 * DOWN), FadeIn(two[1], shift=0.3 * DOWN), FadeIn(tk.inst(2)), run_time=0.4)
        vline = Line(cen + 2.0 * DOWN, cen + 2.0 * UP).set_stroke(AXIS, 2.5)
        ring_pts = VGroup(*[Dot(cen + R * np.array([math.cos(a), math.sin(a), 0]), radius=0.07, color=BLUE)
                            for a in np.linspace(0, TAU, 24, endpoint=False) if not (abs(math.sin(a)) < 1e-9)])
        circ = Circle(radius=R, arc_center=cen).set_stroke(BLUE, 2, opacity=0.6)
        self.at("16.80s")
        self.play(Create(vline), LaggedStart(*[FadeIn(p, scale=0.5) for p in ring_pts], lag_ratio=0.05), run_time=0.6)
        self.play(Create(circ), run_time=self.fit(0.4, "18.32s"))
        # the circle tips into an equator, points scatter over a sphere
        eqtr = Ellipse(width=2 * R, height=0.55 * R, arc_center=cen).set_stroke(BLUE, 2, opacity=0.6)
        sph = []
        for _ in range(60):
            v = rng.normal(size=3)
            v /= np.linalg.norm(v)
            if v[1] > 0.95:
                continue
            # oblique view: tip y toward the viewer
            p = np.array([v[0], v[2] * 0.96 + v[1] * 0.27, 0])
            sph.append(Dot(cen + R * p, radius=0.05, color=BLUE).set_opacity(0.55 + 0.45 * (v[1] < 0)))
        sph = VGroup(*sph)
        on_eq = VGroup(*[Dot(cen + R * np.array([math.cos(a), 0.275 * math.sin(a), 0]), radius=0.07, color=BLUE)
                         for a in np.linspace(0, TAU, 24, endpoint=False) if abs(math.sin(a)) > 1e-9])
        self.at("18.32s")
        self.play(Transform(circ, eqtr), Transform(ring_pts, on_eq), FadeOut(vline), FadeOut(line),
                  FadeIn(Circle(radius=R, arc_center=cen).set_stroke(BLUE, 2, opacity=0.6)), run_time=0.6)
        self.play(LaggedStart(*[FadeIn(p, scale=0.4) for p in sph], lag_ratio=0.02), run_time=self.fit(0.8, "s4"))

        # s4: floor to graph
        self.at("s4")
        self.play(FadeOut(VGroup(two, ring_pts, circ, sph, o, rad, rl, *[m for m in self.mobjects if isinstance(m, Circle)])),
                  run_time=0.5)
        fc = np.array([4.4, -1.3, 0])
        floor = Polygon(fc + np.array([-2.2, -0.6, 0]), fc + np.array([1.4, -0.6, 0]), fc + np.array([2.2, 0.6, 0]),
                        fc + np.array([-1.4, 0.6, 0])).set_stroke(SLATE, 1.5).set_fill(SLATE, 0.1)
        lev = Ellipse(width=2.2, height=0.62, arc_center=fc).set_stroke(AMBER, 4)
        self.at("21.56s")
        self.play(Write(tk.formula(3)), FadeIn(floor), Create(lev), run_time=0.6)
        hgt = 1.6
        lifted = lev.copy().shift(hgt * UP)
        stalks = VGroup(*[DashedLine(fc + np.array([1.1 * math.cos(a), 0.31 * math.sin(a), 0]),
                                     fc + np.array([1.1 * math.cos(a), 0.31 * math.sin(a), 0]) + hgt * UP, dash_length=0.08)
                          .set_stroke(DIM, 1.6) for a in (0.3, 1.9, 3.5, 5.0)])
        cl = X("c", size=32, color=AMBER).next_to(lifted, RIGHT, buff=0.15)
        self.at("22.24s")
        self.play(TransformFromCopy(lev, lifted), Create(stalks), FadeIn(cl), run_time=0.8)
        # a faint cup through it: the graph's outline (a paraboloid, sketched)
        cup = ParametricFunction(lambda s: fc + np.array([s, 0.9 * s * s / 1.21 * hgt / 0.9 * 0.85 + 0.1, 0]), t_range=[-1.6, 1.6])
        cup = ParametricFunction(lambda s: fc + np.array([s, hgt * (s / 1.1) ** 2, 0]), t_range=[-1.55, 1.55]).set_stroke(PAPER, 2, opacity=0.5)
        rim = Ellipse(width=3.1, height=0.87, arc_center=fc + hgt * (1.55 / 1.1) ** 2 * UP).set_stroke(PAPER, 2, opacity=0.5)
        self.at("24.24s")
        self.play(Create(cup), Create(rim), FadeIn(tk.inst(3)), run_time=0.8)

        # s5: into the corner
        newchip, anim = tk.to_chip()
        self.at("25.60s")
        self.play(anim, FadeOut(VGroup(floor, lev, lifted, stalks, cl, cup, rim)), run_time=0.7)
        self.finish()
