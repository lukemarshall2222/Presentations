import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F01(Base):
    """S0.1 Numbers that come in groups: lists that grow one cell per measurement,
    hanging from a pinned globe and a gas box."""

    def construct(self):
        rng = np.random.default_rng(7)
        # globe
        gc = np.array([-4.3, 1.25, 0])
        R = 1.2
        globe = VGroup(
            Circle(radius=R).set_stroke(SLATE, 2.5),
            Ellipse(width=2 * R, height=0.5).set_stroke(SLATE, 1.6),
            Ellipse(width=0.9, height=2 * R).set_stroke(SLATE, 1.6),
            Ellipse(width=1.75, height=2 * R).set_stroke(SLATE, 1.6),
        ).move_to(gc)
        spot = gc + np.array([0.45, 0.55, 0])
        pin = VGroup(
            Line(ORIGIN, 0.42 * UP).set_stroke(INK, 2.5),
            Circle(radius=0.13).set_fill(BLUE, 1).set_stroke(INK, 1.5).move_to(0.5 * UP),
        ).shift(spot)
        lab = ["latitude", "longitude", "altitude"]
        grow = Cells([T(s, size=21, color=PAPER) for s in lab], w=1.75, h=0.58)
        grow.move_to([-6.45 + grow.width / 2, -0.6, 0])
        for c in grow:
            c[1].set_opacity(0)
        string = Line(pin[1].get_center(), grow[0][0].get_top()).set_stroke(HAIR, 1.6)
        string.add_updater(lambda m: m.put_start_and_end_on(pin[1].get_bottom(), grow[0][0].get_top() + 0.001 * UP))

        self.at("1.60s")
        self.play(Create(globe), run_time=0.9)
        self.at("s1")
        self.add(string)
        string.set_opacity(0)
        self.play(FadeIn(pin, shift=0.6 * DOWN), FadeIn(grow[0][0]), FadeIn(grow[1][0]),
                  string.animate.set_opacity(1), run_time=0.8)
        self.at("3.68s")
        self.play(grow[0][1].animate.set_opacity(1), run_time=0.5)
        self.at("4.64s")
        self.play(grow[1][1].animate.set_opacity(1), run_time=0.5)
        # s2: lift off the ground
        self.at("s2")
        stalk = DashedLine(spot, spot + 0.75 * UP, dash_length=0.08).set_stroke(INK, 2)
        self.play(pin.animate.shift(0.75 * UP), Create(stalk), run_time=1.0)
        self.at("8.88s")
        grow[2][1].set_opacity(1)
        self.play(GrowFromEdge(grow[2], LEFT), run_time=0.6)

        # s3: a gas in a box
        bc = np.array([3.9, 1.25, 0])
        box = Rectangle(width=2.8, height=2.2).set_stroke(SLATE, 2.5).move_to(bc)
        glab = ["density", "temperature", "share of gas A", "share of gas B"]
        gas = Cells([T(s, size=20, color=PAPER) for s in glab], w=2.05, h=0.58)
        gas.move_to([6.45 - gas.width / 2, -2.35, 0])
        for c in gas:
            c[1].set_opacity(0)
        self.at("s3")
        self.play(Create(box), FadeIn(gas[0][0]), FadeIn(gas[1][0]), run_time=0.7)
        pts = [bc + np.array([rng.uniform(-1.2, 1.2), rng.uniform(-0.9, 0.9), 0]) for _ in range(40)]
        dots = VGroup(*[Dot(p, radius=0.055, color=PAPER) for p in pts])
        self.at("10.96s")
        self.play(LaggedStart(*[FadeIn(d) for d in dots], lag_ratio=0.02), run_time=0.5)
        steps = [rng.uniform(-0.12, 0.12, 2) for _ in dots]
        self.play(LaggedStart(*[d.animate.shift([s[0], s[1], 0]) for d, s in zip(dots, steps)], lag_ratio=0.02),
                  run_time=0.8)
        self.at("12.56s")
        self.play(gas[0][1].animate.set_opacity(1), run_time=0.5)
        self.at("13.60s")
        self.play(gas[1][1].animate.set_opacity(1), run_time=0.5)
        # s4: a mixture
        self.at("15.24s")
        self.play(*[d.animate.set_color(AMBER).set_opacity(0.75) for d in dots[::2]], run_time=0.6)
        self.at("16.64s")
        gas[2][1].set_opacity(1)
        gas[3][1].set_opacity(1)
        fe = note("for example").next_to(VGroup(gas[2], gas[3]), DOWN, buff=0.14)
        self.play(GrowFromEdge(gas[2], LEFT), run_time=0.45)
        self.play(GrowFromEdge(gas[3], LEFT), FadeIn(fe), run_time=0.45)
        lone = VGroup(RoundedRectangle(corner_radius=0.1, width=1.75, height=0.58).set_stroke(SLATE, 1.6).set_fill(GRID, 1),
                      T("one number", size=20, color=PAPER))
        lone[1].move_to(lone[0])
        lone.move_to([2.7, -0.6, 0])
        self.at("19.84s")
        self.play(FadeIn(lone, scale=0.9), run_time=0.4)
        self.play(lone.animate.set_opacity(0.3), run_time=0.5)
        self.at("21.52s")
        cap = T("a list of numbers", size=28, color=INK).move_to([0.6, -1.5, 0])
        self.play(FadeIn(grow.brackets()), FadeIn(gas.brackets()), FadeOut(lone), FadeIn(cap), run_time=0.6)
        self.finish()
