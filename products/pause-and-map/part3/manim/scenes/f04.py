import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
from f03 import p1_card, p1_map

# y = r sin(theta) > 0 with r >= 0  <=>  r > 0 and 0 < theta < pi
for th in np.linspace(0.01, TAU - 0.01, 200):
    assert (math.sin(th) > 0) == (0 < th < PI)


def square_point(m, a):
    """Where the ray at angle a leaves the square [-m, m]^2 (in plane units)."""
    c, s = math.cos(a), math.sin(a)
    t = min(m / abs(c) if abs(c) > 1e-9 else 1e9, m / abs(s) if abs(s) > 1e-9 else 1e9)
    return t * c, t * s


class F04(Base):
    """S2.2 W: a strip of height pi. Showpiece: a ValueTracker driving an always_redraw pair (the video's only one):
    one angle turns a ray in the x-y panel and lifts a level line in the r-theta panel; only sin > 0 paints."""

    def construct(self):
        cm = p1_map()
        m = cm.xy_max
        half = Polygon(cm.xy(-m, 0), cm.xy(m, 0), cm.xy(m, m), cm.xy(-m, m)).set_stroke(width=0).set_fill(BLUE, 0.22)
        edge = DashedLine(cm.xy(-m, 0), cm.xy(m, 0), dash_length=0.12).set_stroke(BLUE, 3.5)
        card_ = p1_card()
        self.add(cm, half, edge, card_)
        st = strip("Problem 1: which region of the ", r"$r, \theta$", " plane maps onto ", "$y > 0$", "?")
        dock = polar_dock()
        x0 = QX + 0.15
        l1 = X(r"y = r\sin\theta > 0", size=40, color=INK).move_to([x0, 1.7, 0], aligned_edge=LEFT)
        self.at("s1")
        self.play(to_strip(card_, st), FadeIn(dock), Write(l1), half.animate.set_fill(BLUE, 0.1), run_time=0.9)
        a1 = X("r > 0", size=40, color=INK)
        a2 = T("and", size=24, color=DIM)
        a3 = X(r"\sin\theta > 0", size=40, color=INK)
        row = VGroup(a1, a2, a3).arrange(RIGHT, buff=0.3).move_to([x0, 0.85, 0], aligned_edge=LEFT)
        self.at("3.04s")
        self.play(FadeIn(a1, shift=0.1 * DOWN), run_time=0.5)
        self.at("4.24s")
        self.play(FadeIn(a2), FadeIn(a3, shift=0.1 * DOWN), run_time=0.5)

        # s2: the showpiece. theta is a tracker; the ray and the level line are rebuilt every frame.
        th = ValueTracker(0.0)
        O = cm.xy(0, 0)

        def sector():
            a = min(th.get_value(), PI)
            pts = [O, cm.xy(*square_point(m, 0))]
            for c_ang in (PI / 4, 3 * PI / 4):
                if a > c_ang:
                    pts.append(cm.xy(*square_point(m, c_ang)))
            pts.append(cm.xy(*square_point(m, max(a, 1e-3))))
            return Polygon(*pts).set_stroke(width=0).set_fill(BLUE, 0.22)

        def band():
            a = max(min(th.get_value(), PI), 1e-3)
            return cm.rt_rect(0, cm.r_max, 0, a, color=BLUE, fill=0.28, stroke=0)

        def ray():
            a = th.get_value()
            end = cm.xy(*square_point(m, a))
            if a <= PI + 1e-6:
                return Line(O, end).set_stroke(BLUE, 5)
            return DashedLine(O, end, dash_length=0.12).set_stroke(RED, 4)

        def level():
            a = th.get_value()
            if a <= PI + 1e-6:
                return Line(cm.rt(0, a), cm.rt(cm.r_max, a)).set_stroke(BLUE, 5)
            return DashedLine(cm.rt(0, a), cm.rt(cm.r_max, a), dash_length=0.12).set_stroke(RED, 4)

        sec_m, band_m = always_redraw(sector), always_redraw(band)
        ray_m, lev_m = always_redraw(ray), always_redraw(level)
        self.at("s2")
        self.add(sec_m, band_m, ray_m, lev_m)
        self.play(FadeIn(ray_m), FadeIn(lev_m), run_time=0.4)
        self.at("6.56s")
        self.play(th.animate.set_value(PI), run_time=1.1, rate_func=linear)
        self.play(th.animate.set_value(TAU), run_time=0.9, rate_func=linear)
        for mo in (sec_m, band_m, ray_m, lev_m):
            mo.clear_updaters()
        self.play(FadeOut(ray_m), FadeOut(lev_m), run_time=0.4)
        l3 = X(r"0 < \theta < \pi", size=40, color=INK).move_to([x0, 0.0, 0], aligned_edge=LEFT)
        self.play(Write(l3), run_time=self.fit(0.6, "10.56s"))

        # the strip's edges (left out), its height, and its run off to the right
        e0 = DashedLine(cm.rt(0, 0), cm.rt(cm.r_max, 0), dash_length=0.1).set_stroke(BLUE, 3.5)
        e1 = DashedLine(cm.rt(0, PI), cm.rt(cm.r_max, PI), dash_length=0.1).set_stroke(BLUE, 3.5)
        e2 = DashedLine(cm.rt(0, 0), cm.rt(0, PI), dash_length=0.1).set_stroke(BLUE, 3.5)
        self.at("10.56s")
        self.play(Create(e0), Create(e1), Create(e2), run_time=0.4)
        br = Brace(Line(cm.rt(cm.r_max, 0), cm.rt(cm.r_max, PI)), RIGHT, buff=0.08).set_color(TEAL)
        brl = mixed("height ", r"$\pi$", size=20, color=TEAL).next_to(br, RIGHT, buff=0.1)
        self.at("10.96s")
        self.play(GrowFromCenter(br), FadeIn(brl), run_time=0.6)
        run = Arrow(cm.rt(1.0, 1.12 * PI), cm.rt(cm.r_max + 0.5, 1.12 * PI), buff=0, color=BLUE, stroke_width=4,
                    tip_length=0.2, max_tip_length_to_length_ratio=0.3)
        runl = X(r"r \to \infty", size=28, color=BLUE).next_to(run, UP, buff=0.08)
        ans = X(r"r > 0,\ \ 0 < \theta < \pi", size=42, color=INK).move_to([x0 + 0.15, -1.05, 0], aligned_edge=LEFT)
        abox = answer_box(ans)
        self.at("13.04s")
        self.play(GrowArrow(run), FadeIn(runl), FadeIn(ans), Create(abox), run_time=self.fit(0.8, "s3"))
        self.play(run.animate.set_opacity(0.45), runl.animate.set_opacity(0.6), run_time=self.fit(0.2, "s3", margin=0))

        # s3: vertical lines become half circles, horizontal lines become rays
        vline = Line(cm.rt(1.5, 0), cm.rt(1.5, PI)).set_stroke(BLUE, 5)
        self.at("14.32s")
        self.play(Create(vline), glow(dock, 1), run_time=0.6)
        hc = Arc(radius=1.5 * cm.xy_unit, start_angle=0, angle=PI, arc_center=O).set_stroke(BLUE, 5)
        self.at("16.08s")
        self.play(TransformFromCopy(vline, hc), run_time=0.8)
        hline = Line(cm.rt(0, PI / 4), cm.rt(cm.r_max, PI / 4)).set_stroke(AMBER, 5)
        self.at("17.44s")
        self.play(Create(hline), run_time=0.6)
        rayq = Line(O, cm.xy(*square_point(m, PI / 4))).set_stroke(AMBER, 5)
        self.at("18.64s")
        self.play(TransformFromCopy(hline, rayq), glow(dock, 1, on=False), glow(dock, 2), run_time=self.fit(0.7, "s4"))

        # s4: the takeaway
        bn = banner("A half-plane is a rectangle in polar coordinates, just an infinitely long one.", size=20)
        self.at("19.68s")
        self.play(FadeIn(bn, shift=0.2 * UP), glow(dock, 2, on=False), run_time=0.6)
        self.at("23.20s")
        self.play(Indicate(VGroup(run, runl), color=BLUE, scale_factor=1.12), run_time=0.8)
        self.finish()
