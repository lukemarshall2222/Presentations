"""F28 · There is always a crossover (S7.2). Device: the crossover that won't go away as c1 shrinks.
Showpiece: ValueTracker + always_redraw (c1 drives the blue curve, the marker, the shaded region and the readout)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *


def first_win(c1):
    """Smallest integer n >= 3 at which merge sort (n lg n) is strictly faster than c1 n^2."""
    n = 3
    while c1 * n <= math.log2(n):
        n += 1
    return n


# precomputed table: v = log2(1/c1) in steps of 0.01 -> integer crossover (never a float on screen)
TABLE = {round(k / 100, 2): first_win(2 ** (-k / 100)) for k in range(90, 611)}
assert TABLE[1.0] == 5 and TABLE[3.0] == 44 and TABLE[6.0] == 589


class F28(Base):
    def construct(self):
        ax = Axes(x_range=[0, 700, 100], y_range=[0, 8000, 2000], x_length=10.4, y_length=4.6,
                  axis_config={"color": AXIS, "include_tip": False, "stroke_width": 2.6})
        ax.move_to([0.35, -0.6, 0])
        xl = VGroup(*[N(str(v), size=20, color=DIM).next_to(ax.c2p(v, 0), DOWN, buff=0.14) for v in range(100, 701, 100)])
        yl = VGroup(*[N(f"{v:,}", size=20, color=DIM).next_to(ax.c2p(0, v), LEFT, buff=0.14) for v in range(2000, 8001, 2000)])
        xname = T("n", size=24, color=DIM, slant=ITALIC).next_to(ax.x_axis.get_end(), UP, buff=0.12)
        yname = T("time", size=22, color=DIM).rotate(PI / 2).next_to(yl, LEFT, buff=0.15)
        ill = note("illustration, merge sort constant = 1").move_to([-2.6, 2.2, 0])

        v = ValueTracker(1.0)                       # log2(1/c1): 1, 3, 6  ->  c1 = 1/2, 1/8, 1/64

        def c1():
            return 2 ** (-v.get_value())

        def nx():
            return TABLE[min(max(round(v.get_value(), 2), 0.9), 6.1)]

        def blue_curve():
            c = c1()
            top = min(700, math.sqrt(8000 / c))
            return ax.plot(lambda n: c * n * n, x_range=[0, top, top / 120], use_smoothing=False).set_stroke(BLUE, 4.5)
        amber = ax.plot(lambda n: n * math.log2(n), x_range=[1, 700, 700 / 120], use_smoothing=False).set_stroke(AMBER, 4.5)

        def area():
            return ax.get_area(amber, x_range=[nx(), 700], color=AMBER, opacity=0.18).set_stroke(width=0)

        def marker():
            n = nx()
            ln = DashedLine(ax.c2p(n, 0), ax.c2p(n, 8000), dash_length=0.1).set_stroke(TEAL, 2.6)
            d = Dot(ax.c2p(n, n * math.log2(n)), radius=0.09, color=TEAL)
            return VGroup(ln, d)

        def readout():
            n = nx()
            t = VGroup(T("crossover", size=24, color=TEAL), N(f"n = {n}", size=26, color=TEAL)).arrange(RIGHT, buff=0.15)
            x = ax.c2p(n, 0)[0]
            right_edge = ax.c2p(700, 0)[0]
            if x + 0.15 + t.width <= right_edge:
                t.move_to([x + 0.15 + t.width / 2, ax.c2p(0, 7600)[1], 0])
            else:
                t.move_to([x - 0.15 - t.width / 2, ax.c2p(0, 7600)[1], 0])
            return VGroup(bg_rect(t, buff=0.08, opacity=0.85), t)

        def c1_label():
            k = round(2 ** v.get_value())
            g = VGroup(X("c_1 =", color=BLUE, size=40), N(f"1/{k}", size=30, color=BLUE)).arrange(RIGHT, buff=0.15)
            g[1].align_to(g[0], DOWN)
            return g.move_to([-2.6, 2.65, 0])

        legend = VGroup(
            VGroup(Line(ORIGIN, RIGHT * 0.5).set_stroke(BLUE, 4.5), T("insertion sort", size=22, color=INK),
                   X("c_1 n^2", color=BLUE, size=32)).arrange(RIGHT, buff=0.15),
            VGroup(Line(ORIGIN, RIGHT * 0.5).set_stroke(AMBER, 4.5), T("merge sort", size=22, color=INK),
                   X(r"n \lg n", color=AMBER, size=32)).arrange(RIGHT, buff=0.15),
        ).arrange(DOWN, buff=0.18, aligned_edge=LEFT).move_to([3.9, 2.55, 0])

        self.at("w:small")
        self.play(Create(ax), FadeIn(xl), FadeIn(yl), FadeIn(xname), FadeIn(yname), FadeIn(ill), run_time=0.8)
        blue = always_redraw(blue_curve)
        self.at("w:insertion")
        b0 = blue_curve()
        self.play(Create(b0), FadeIn(legend[0]), run_time=1.0)
        self.remove(b0)
        self.add(blue)
        lab = always_redraw(c1_label)
        self.play(FadeIn(lab), run_time=0.4)
        self.at("w:merge")
        self.play(Create(amber), FadeIn(legend[1]), run_time=1.0)

        self.at("w:constant")
        reg = always_redraw(area)
        mk = always_redraw(marker)
        ro = always_redraw(readout)
        faster = VGroup(T("merge sort", size=22, color=AMBER), T("faster", size=22, color=AMBER)) \
            .arrange(DOWN, buff=0.08).move_to(ax.c2p(648, 1500))
        self.add(reg)
        self.bring_to_front(amber, blue)
        self.play(FadeIn(reg), FadeIn(mk), FadeIn(ro), FadeIn(faster), run_time=self.fit(0.9, "s1"))

        # ---- s1, s2 · c1 shrinks, the crossover moves out, a dim trail stays
        def trail():
            n = nx()
            d = Dot(ax.c2p(n, n * math.log2(n)), radius=0.07, color=DIM)
            t = N(str(n), size=20, color=DIM).next_to(d, DOWN + RIGHT * 0.3, buff=0.06)
            return VGroup(d, t)
        self.at("w:small")
        self.add(trail())
        self.play(v.animate.set_value(3.0), run_time=1.2)
        self.at("w:further")
        self.add(trail())
        self.play(v.animate.set_value(6.0), run_time=self.fit(1.2, "w:always"))

        # ---- s3 · the marker pulses; the region beyond it brightens
        self.at("w:always")
        n = nx()
        self.play(Flash(ax.c2p(n, n * math.log2(n)), color=TEAL, line_length=0.25, flash_radius=0.25),
                  Indicate(mk, color=TEAL, scale_factor=1.15), run_time=0.7)
        for m in (blue, reg, mk, ro, lab):
            m.clear_updaters()
        self.at("w:wins")
        cap = VGroup(T("beyond the crossover:", size=26, color=AMBER),
                     T("merge sort, every time", size=26, color=AMBER)).arrange(DOWN, buff=0.12).move_to(ax.c2p(160, 5200))
        self.play(reg.animate.set_fill(AMBER, 0.42), FadeIn(cap), run_time=0.8)
        self.finish()
