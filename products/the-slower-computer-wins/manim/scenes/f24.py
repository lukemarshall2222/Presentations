"""F24 · Parallelism (S5.6). Device: a chip warming to red that splits into cores to cool; a task tree forking onto them."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *


def knight(h=0.5, color=LILAC):
    """A small chess-knight silhouette."""
    pts = [(-0.34, -0.5), (0.38, -0.5), (0.38, -0.36), (0.26, -0.3), (0.3, 0.02), (0.34, 0.26), (0.24, 0.42),
           (0.08, 0.5), (0.0, 0.62), (-0.08, 0.5), (-0.2, 0.42), (-0.36, 0.2), (-0.46, 0.0), (-0.4, -0.08),
           (-0.26, -0.02), (-0.1, 0.06), (-0.2, -0.16), (-0.3, -0.34)]
    p = Polygon(*[[x, y, 0] for x, y in pts]).set_stroke(color, 2.4).set_fill(color, 0.35)
    base = RoundedRectangle(corner_radius=0.04, width=0.86, height=0.14).set_stroke(color, 2.4).set_fill(color, 0.35)
    base.next_to(p, DOWN, buff=0.0)
    eye = Dot([0.02, 0.32, 0], radius=0.035, color=BG)
    return VGroup(p, base, eye).scale_to_fit_height(h)


class F24(Base):
    def construct(self):
        # ---- the chip and the clock-speed curve
        cx, cy = -3.3, -0.3
        die_col = ValueTracker(0.0)          # 0 slate, 1 amber, 2 red
        body = RoundedRectangle(corner_radius=0.1, width=2.5, height=2.5).set_stroke(SLATE, 2.4).set_fill(BG, 1)
        pins = VGroup()
        for k in range(6):
            off = -1.0 + 0.4 * k
            for d in (UP, DOWN, LEFT, RIGHT):
                along = RIGHT if d[1] != 0 else UP
                p = Line(ORIGIN, d * 0.22).set_stroke(SLATE, 3)
                p.move_to(d * 1.36 + along * off)
                pins.add(p)
        chip = VGroup(pins, body).move_to([cx, cy, 0])

        def die_color():
            v = die_col.get_value()
            return interpolate_color(ManimColor(GRID), ManimColor(AMBER), v) if v <= 1 else interpolate_color(ManimColor(AMBER), ManimColor(RED), v - 1)
        die = always_redraw(lambda: RoundedRectangle(corner_radius=0.06, width=2.0, height=2.0)
                            .set_stroke(SLATE, 1.6).set_fill(die_color(), 0.9 if die_col.get_value() > 0.02 else 1)
                            .move_to(body))
        chip_lbl = T("one processor", size=22, color=DIM).next_to(body, DOWN, buff=0.38)

        # chart (illustration, no axis values)
        o = np.array([0.9, -2.3, 0])
        xax = Arrow(o, o + RIGHT * 5.5, buff=0, stroke_width=2.6, tip_length=0.18, color=AXIS)
        yax = Arrow(o, o + UP * 4.9, buff=0, stroke_width=2.6, tip_length=0.18, color=AXIS)
        xl = T("years", size=22, color=DIM).next_to(xax, DOWN, buff=0.12).align_to(xax, RIGHT)
        yl = T("clock speed", size=22, color=TEAL).next_to(yax.get_end(), RIGHT, buff=0.15)
        ill = note("illustration").next_to(xax, DOWN, buff=0.12).align_to(xax, LEFT)
        chart = VGroup(xax, yax, xl, yl, ill)
        ceil_y = 0.95

        def pt(t):
            lin = -2.1 + 5.2 * t
            k = 0.13
            y = ceil_y - k * math.log1p(math.exp((ceil_y - lin) / k))
            return np.array([1.05 + 5.0 * t, y, 0])
        curve1 = ParametricFunction(pt, t_range=[0, 0.46]).set_stroke(TEAL, 5)
        curve2 = ParametricFunction(pt, t_range=[0.46, 1.0]).set_stroke(TEAL, 5)
        ceiling = DashedLine(o + UP * (ceil_y - o[1]) + RIGHT * 0.05, o + UP * (ceil_y - o[1]) + RIGHT * 5.3,
                             dash_length=0.14).set_stroke(RED, 3)
        ceil_lbl = T("too hot", size=22, color=RED).next_to(ceiling, UP, buff=0.12).align_to(ceiling, RIGHT)

        self.at("w:clock")
        self.play(FadeIn(chip), FadeIn(die), FadeIn(chip_lbl), FadeIn(chart), run_time=0.6)
        self.play(Create(curve1), run_time=self.fit(2.2, "s1"))

        # ---- s1 · power density: the die warms, heat rises, the curve hits the ceiling
        def heat_line(x):
            l = FunctionGraph(lambda y: 0.09 * math.sin(4.2 * y), x_range=[0, 1.0]).rotate(PI / 2)
            return l.set_stroke(RED, 3.2).move_to([cx + x, cy + 1.95, 0])
        heat = VGroup(*[heat_line(x) for x in (-0.7, 0.0, 0.7)])
        self.at("w:power density")
        self.play(die_col.animate.set_value(1.0), run_time=1.3, rate_func=linear)
        self.play(die_col.animate.set_value(2.0), LaggedStart(*[FadeIn(h, shift=0.35 * UP) for h in heat], lag_ratio=0.3),
                  run_time=1.5)
        self.at("w:beyond")
        self.play(Create(ceiling), FadeIn(ceil_lbl), run_time=0.7)
        self.at("w:melting")
        self.play(Create(curve2), heat.animate.shift(0.25 * UP).set_stroke(width=4.5), run_time=self.fit(0.95, "s2"))

        # ---- s2 · the chip splits into four cores and cools
        self.at("s2")
        gone = VGroup(chart, curve1, curve2, ceiling, ceil_lbl, heat, chip_lbl)
        target = np.array([0.0, -1.55, 0])
        self.play(FadeOut(gone), chip.animate.move_to(target), run_time=self.fit(1.1, "w:several"))
        die.clear_updaters()
        die.set_fill(RED, 0.9)
        self.at("w:several")
        cores = VGroup()
        for dx, dy in ((-1, 1), (1, 1), (-1, -1), (1, -1)):
            c = RoundedRectangle(corner_radius=0.06, width=0.95, height=0.95).set_stroke(SLATE, 1.6).set_fill(RED, 0.9)
            c.move_to(target + np.array([dx * 0.525, dy * 0.525, 0]))
            c.dir = np.array([dx, dy, 0])
            cores.add(c)
        self.add(cores)
        self.remove(die)
        self.play(*[c.animate.shift(c.dir * 0.07).set_fill(GRID, 1).set_stroke(SLATE, 2) for c in cores],
                  run_time=1.2)
        core_lbls = VGroup(*[T("core", size=20, color=PAPER).move_to(c).shift(0.12 * DOWN) for c in cores])
        self.play(FadeIn(core_lbls), run_time=0.5)
        self.at("w:computers")
        cap1 = VGroup(T("several computers", size=26, color=INK), T("on one chip", size=26, color=INK)) \
            .arrange(DOWN, buff=0.12).move_to([3.9, -1.55, 0])
        self.play(FadeIn(cap1, shift=0.2 * LEFT), run_time=0.6)
        self.at("w:parallel")
        lamps = VGroup(*[Circle(radius=0.08).set_stroke(SLATE, 1.6).set_fill(HAIR, 1)
                         .move_to(c.get_corner(UR) + np.array([-0.17, -0.17, 0])) for c in cores])
        cap2 = T("a parallel computer", size=26, color=TEAL).move_to([-3.9, -1.55, 0])
        self.play(LaggedStart(*[GrowFromCenter(l) for l in lamps], lag_ratio=0.15), FadeIn(cap2, shift=0.2 * RIGHT),
                  run_time=0.8)

        # ---- s3 · a task tree forks onto the cores
        def node(p, r=0.17):
            return Circle(radius=r).set_stroke(LILAC, 2.6).set_fill(LILAC, 0.3).move_to(p)
        root_p = np.array([0, 2.45, 0])
        mid_p = [np.array([x, 1.55, 0]) for x in (-1.5, 1.5)]
        leaf_p = [np.array([x, 0.65, 0]) for x in (-2.25, -0.75, 0.75, 2.25)]
        root = node(root_p, 0.2)
        mids = VGroup(*[node(p) for p in mid_p])
        leaves = VGroup(*[node(p, 0.14) for p in leaf_p])
        e1 = VGroup(*[Line(root_p, p).set_stroke(LILAC, 2.4) for p in mid_p])
        e2 = VGroup(*[Line(mid_p[i // 2], leaf_p[i]).set_stroke(LILAC, 2.4) for i in range(4)])
        for e in (*e1, *e2):
            e.put_start_and_end_on(e.get_start(), e.get_end())
        order = [2, 0, 1, 3]   # leaf i drops onto core order[i] (cores: UL, UR, LL, LR); no crossings
        ends = [cores[2].get_left() + LEFT * 0.02, cores[0].get_top() + UP * 0.02,
                cores[1].get_top() + UP * 0.02, cores[3].get_right() + RIGHT * 0.02]
        drops = VGroup(*[DashedLine(leaf_p[i] + DOWN * 0.14, ends[i], dash_length=0.1)
                         .set_stroke(LILAC, 2) for i in range(4)])
        tokens = VGroup(*[Square(0.2).set_stroke(LILAC, 2).set_fill(LILAC, 0.8).move_to(leaf_p[i]) for i in range(4)])
        self.at("w:parallelism")
        self.play(FadeOut(cap1), FadeOut(cap2), GrowFromCenter(root), run_time=0.4)
        self.play(Create(e1), GrowFromCenter(mids[0]), GrowFromCenter(mids[1]), run_time=0.5)
        self.play(Create(e2), *[GrowFromCenter(l) for l in leaves], run_time=0.5)
        self.play(Create(drops), run_time=self.fit(0.6, "w:one"))
        self.at("w:one")
        self.play(*[tokens[i].animate.move_to(cores[order[i]].get_corner(UL) + np.array([0.21, -0.21, 0])).scale(0.8)
                    for i in range(4)], FadeOut(drops),
                  run_time=self.fit(0.8, "w:multithreaded"))
        self.at("w:multithreaded")
        mt = T("multithreaded algorithm", size=26, color=LILAC).move_to([-4.2, 1.55, 0])
        self.play(*[l.animate.set_fill(AMBER, 1).set_stroke(AMBER) for l in lamps], FadeIn(mt), run_time=0.6)

        self.at("w:chess")
        kn = knight(0.55).next_to(root, RIGHT, buff=0.3)
        kl = T("championship chess program", size=24, color=INK).next_to(kn, RIGHT, buff=0.2)
        self.play(FadeIn(kn, shift=0.2 * UP), FadeIn(kl), run_time=0.7)
        self.finish()
