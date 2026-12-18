"""F07 · The number e (S2.3). Device: two columns of markers climbing to a line at e, one per route."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# the outline's numbers: partial sums of e^1 (from 1 + 1) and (1 + 1/n)^n at n = 1, 10, 1000
SUMS = []
_s, _f = 1.0, 1
for _k in range(1, 7):
    _f *= _k
    _s += 1 / _f
    SUMS.append(_s)
assert [round(v, 3) for v in SUMS] == [2.0, 2.5, 2.667, 2.708, 2.717, 2.718]
ROUTE = {n: (1 + 1 / n) ** n for n in (1, 10, 100, 1000)}
assert [round(ROUTE[n], 3) for n in (1, 10, 100, 1000)] == [2.0, 2.594, 2.705, 2.717]
ROUTE_LABS = {1: "2", 10: "2.594", 1000: "2.717"}
assert all(f"{ROUTE[n]:.3f}".rstrip("0").rstrip(".") == t for n, t in ROUTE_LABS.items())
assert f"{math.e:.5f}" == "2.71828"
# e^x >= 1 + x everywhere; 1 + x <= e^x <= 1 + x + x^2 on [-1, 1]
assert all(1 + x <= math.exp(x) <= 1 + x + x * x for x in [i / 100 - 1 for i in range(201)])

YB, YE = -2.3, 1.45                 # where the value 2 and the value e sit
K = (YE - YB) / (math.e - 2)


def vy(v):
    return YB + (v - 2) * K


SUM_LABS = ["2", "2.5", "2.667", "2.708", "2.717", "2.718"]
assert all(f"{v:.3f}".rstrip("0").rstrip(".") == t for v, t in zip(SUMS, SUM_LABS))
# label heights: at their markers, except the top four, fanned out (with leaders) so they never touch
LAB_Y = [vy(SUMS[0]), vy(SUMS[1]), vy(SUMS[2]) - 0.3, vy(SUMS[3]) - 0.12, YE + 0.2, YE + 0.55]
assert all(b - a >= 0.3 for a, b in zip(LAB_Y, LAB_Y[1:]))


class F07(Base):
    def construct(self):
        L0, R0 = -1.9, 0.8          # the columns' x before they slide right at s2
        SHIFT = 3.5

        def track(x):
            return Line([x, YB - 0.28, 0], [x, YE + 0.3, 0]).set_stroke(SLATE, 3, opacity=0.6)

        def marker(x, v):
            return RoundedRectangle(corner_radius=0.03, width=0.56, height=0.075).set_stroke(width=0) \
                .set_fill(BLUE, 1).move_to([x, vy(v), 0])

        cols = VGroup(track(L0), track(R0))
        eline = DashedLine([L0 - 0.4, YE, 0], [R0 + 0.4, YE, 0], dash_length=0.12, dashed_ratio=0.55)
        eline.set_stroke(AMBER, 3)
        elab = X(r"e = 2.71828\ldots", color=AMBER, size=34).move_to([(L0 + R0) / 2, YE + 0.36, 0])
        self.at("w:one base")
        self.play(FadeIn(cols), run_time=0.6)
        self.at("w:two point seven one eight")
        self.play(Create(eline), FadeIn(elab), run_time=0.8)

        # ---- s1 · the series; the left column climbs through its partial sums at x = 1
        series = X(r"e^x = 1 + x + \tfrac{x^2}{2!} + \tfrac{x^3}{3!} + \cdots", size=40)
        series.move_to([-6.3, 2.5, 0], aligned_edge=LEFT)
        self.at("w:one plus x")
        self.play(Write(series), run_time=1.4)
        lhead = mixed("sums at ", "$x = 1$", size=22, color=DIM).move_to([L0, YB - 0.62, 0])
        self.at("w:at x equals")
        self.play(FadeIn(lhead), run_time=0.5)

        left = VGroup()            # markers, labels and leaders, so the whole column slides at s2

        def set_sum(i):
            m = marker(L0, SUMS[i])
            lab = N(SUM_LABS[i], size=24, color=PAPER)
            lab.move_to([L0 - 0.95, LAB_Y[i], 0], aligned_edge=RIGHT)
            lead = Line([L0 - 0.88, LAB_Y[i], 0], [L0 - 0.3, vy(SUMS[i]), 0]).set_stroke(DIM, 1.4)
            left.add(m, lab, lead)
            return [GrowFromCenter(m), FadeIn(lab, shift=0.1 * RIGHT), Create(lead)]

        for i, (word, nxt) in enumerate([("w:two", "w:two point five"), ("w:two point five", "w:two point six"),
                                         ("w:two point six", "w:two point seven oh")]):
            self.at(word)
            self.play(*set_sum(i), run_time=self.fit(0.45, nxt))
        self.at("w:two point seven oh")
        self.play(*set_sum(3), run_time=0.45)
        self.play(LaggedStart(AnimationGroup(*set_sum(4)), AnimationGroup(*set_sum(5)), lag_ratio=0.5),
                  run_time=self.fit(0.7, "s2"))

        # ---- s2 · the columns slide right; a small plot on [-1, 1]: 1 + x below e^x, then 1 + x + x^2 above it
        ax = plot_axes((-1, 1, 1), (0, 3, 1), 3.6, 3.0, origin=(0, 0), center=[-4.0, -1.45, 0], x_label="x",
                       y_nums=[2, 3])
        self.at("s2")
        self.play(VGroup(cols, eline, elab, lhead, left).animate.shift(SHIFT * RIGHT), FadeIn(ax), run_time=0.8)
        L, R = L0 + SHIFT, R0 + SHIFT

        line = curve(ax, lambda x: 1 + x, (-1, 1), color=TEAL)
        ex = curve(ax, math.exp, (-1, 1), color=BLUE)
        par = curve(ax, lambda x: 1 + x + x * x, (-1, 1), color=TEAL)
        ll = X("1 + x", color=TEAL, size=30).next_to(ax.c2p(1, 2), RIGHT, buff=0.2)
        le = X("e^x", color=BLUE, size=30).next_to(ax.c2p(1, math.e), RIGHT, buff=0.2).shift(0.1 * DOWN)
        lp = X("1 + x + x^2", color=TEAL, size=30).next_to(ax.c2p(1, 3), RIGHT, buff=0.2).shift(0.08 * UP)
        self.at("w:one plus x")
        self.play(Create(line), Create(ex), FadeIn(ll), FadeIn(le), run_time=1.0)
        self.at("w:x squared")
        self.play(Create(par), FadeIn(lp), run_time=0.8)

        # ---- s3 · e^x = 1 + x + Theta(x^2), as x goes to zero
        near = X(r"e^x = 1 + x + \Theta(x^2)", color=AMBER, size=36).move_to([ax.c2p(0, 0)[0], -2.3, 0])
        self.at("w:theta")
        self.play(Write(near), run_time=0.8)
        arr = Arrow([0, 0, 0], [0.9, 0, 0], buff=0, color=TEAL, stroke_width=4, max_tip_length_to_length_ratio=0.3)
        to0 = VGroup(X("x", color=TEAL, size=32), arr, X("0", color=TEAL, size=32)).arrange(RIGHT, buff=0.12)
        to0.next_to(near, DOWN, buff=0.2)
        self.at("w:going")
        self.play(FadeIn(to0[0]), FadeIn(to0[2]), GrowArrow(arr), run_time=0.6)

        # ---- s4 · another route: (1 + 1/n)^n climbs the right column
        lim = X(r"\lim_{n\to\infty}(1 + x/n)^n = e^x", size=36).move_to([0.75, 2.45, 0], aligned_edge=LEFT)
        x1 = slate_tag("$x = 1$", size=22, color=TEAL).next_to(lim, RIGHT, buff=0.3)
        rhead = X(r"(1 + 1/n)^n", color=INK, size=30).move_to([R, YB - 0.62, 0])

        def set_route(n, rt):
            m = marker(R, ROUTE[n])
            v = N(ROUTE_LABS[n], size=24, color=PAPER).next_to(m, RIGHT, buff=0.3)
            nt = note(f"n = {fmt(n)}")
            if n == 1:                   # at the bottom, beside the value (the column's header is below it)
                nt.next_to(v, RIGHT, buff=0.15)
            else:
                nt.next_to(v, DOWN, buff=0.08, aligned_edge=LEFT)
            lab = VGroup(v, nt)
            assert lab.get_right()[0] < SAFE_X
            return [GrowFromCenter(m), FadeIn(lab, shift=0.1 * LEFT)]

        self.at("w:another route")
        self.play(Write(lim), FadeIn(x1), FadeIn(rhead), run_time=0.9)
        self.play(*set_route(1, 0.45), run_time=self.fit(0.45, "w:one over n"))
        box = boxed(rhead, color=TEAL, buff=0.1)
        self.at("w:one over n")
        self.play(Create(box), run_time=0.5)
        self.at("w:ten")
        self.play(*set_route(10, 0.45), run_time=0.45)
        self.at("w:a thousand")
        self.play(*set_route(1000, 0.45), run_time=0.45)
        self.finish()
