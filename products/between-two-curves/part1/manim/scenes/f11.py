"""F11 · Insertion sort, between n and n² (S2.4). Device: a cloud of input dots, one column per n, held between a
straight floor and a curved ceiling (illustration)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# an illustrative cost model: time = n + (number of inversions). Sorted input has none (best case n);
# reversed input has n(n-1)/2 (worst case n^2/2 + n/2). Each column shows a few of the possible inputs.
NS = range(1, 11)


def best(n):
    return n


def worst(n):
    return n + n * (n - 1) // 2


def floor_(x):           # c n, just under the best case
    return 0.8 * x


def ceil_(x):            # a parabola over every input
    return 0.5 * x * x + x


def small_sq(x):         # c n^2 with a small c: the floor Omega(n^2) would need
    return 0.15 * x * x


def column(n, k=7):
    hi = worst(n) - best(n)
    ks = sorted({round(hi * q / (k - 1)) for q in range(k)})
    return [best(n) + v for v in ks]


assert all(floor_(n) < best(n) and worst(n) < ceil_(n) for n in NS)
assert all(floor_(n) <= t <= ceil_(n) for n in NS for t in column(n))
assert [n for n in NS if best(n) < small_sq(n)] == [7, 8, 9, 10]      # the sorted inputs fall under c n^2 from 7 on
assert all(worst(n) >= 0.5 * n * n for n in NS)                         # the worst case is Omega(n^2)

ORIGIN_AT = np.array([-5.7, -2.45, 0])


class F11(Base):
    def construct(self):
        ax = fn_axes((0, 10), (0, 60), 9.6, 5.0, numbers=False, y_label=r"\text{time}")
        ax.shift(ORIGIN_AT - ax.c2p(0, 0))
        ill = note("illustration").next_to(ax.c2p(10, 0), DOWN, buff=0.25)
        self.at("w:omega")
        self.play(FadeIn(ax), FadeIn(ill), run_time=0.6)

        R = 0.055
        bot = VGroup(*[Dot(ax.c2p(n, best(n)), radius=R, color=BLUE).set_z_index(4) for n in NS])
        self.at("w:best-case")
        self.play(LaggedStart(*[FadeIn(d, scale=1.6) for d in bot], lag_ratio=0.12), run_time=0.7)

        # s1 · the floor c n under the best case
        fl = fplot(ax, floor_, color=TEAL).set_z_index(2)
        fl_lbl = X(r"\Omega(n)", color=TEAL, size=34).next_to(fl.get_end(), RIGHT, buff=0.12)
        self.at("w:omega")
        self.play(Create(fl), FadeIn(fl_lbl), run_time=0.8)

        # s2 · the ceiling, then every input lands between the two walls
        ce = fplot(ax, ceil_, color=TEAL).set_z_index(2)
        ce_lbl = X(r"O(n^2)", color=TEAL, size=34).next_to(ce.get_end(), RIGHT, buff=0.12)
        self.at("w:o")
        self.play(Create(ce), FadeIn(ce_lbl), run_time=0.8)
        cols = VGroup()
        for n in NS:
            cols.add(VGroup(*[Dot(ax.c2p(n, t), radius=R, color=BLUE).set_z_index(4) for t in column(n)[1:]]))
        self.at("w:between")
        self.play(LaggedStart(*[FadeIn(c, shift=0.1 * UP) for c in cols], lag_ratio=0.15), run_time=1.2)

        # s3 · both tight; not Omega(n^2): sorted input (the bottom dots) falls under c n^2
        def flash(curve):
            return ShowPassingFlash(curve.copy().set_stroke(INK, 7).set_z_index(5), time_width=0.6)
        self.at("w:tight")
        self.play(flash(fl), flash(ce), run_time=0.7)
        dash = fplot(ax, small_sq, color=RED, width=3, dashed=True).set_z_index(3)
        d_lbl = X(r"\Omega(n^2)", color=RED, size=34).next_to(dash.solid.get_end(), RIGHT, buff=0.12)
        assert d_lbl.get_bottom()[1] > fl_lbl.get_top()[1] + 0.02
        self.at("w:not")
        self.play(Create(dash), FadeIn(d_lbl), run_time=0.7)
        self.at("w:sorted")
        self.play(LaggedStart(*[d.animate.set_color(AMBER).scale(1.35) for d in bot], lag_ratio=0.1), run_time=0.7)
        no = cross(s=0.24).next_to(d_lbl, RIGHT, buff=0.22)
        under = VGroup(*[bot[n - 1] for n in NS if best(n) < small_sq(n)])
        self.at("w:linear")
        self.play(Create(no), *[Indicate(d, color=AMBER, scale_factor=1.8) for d in under], run_time=0.6)

        # s4 · the worst case: the top dot of each column, joined, hugs the ceiling
        tops = VGroup(*[c[-1] if len(c) else bot[0] for c in cols])
        rings = VGroup(*[Circle(radius=R + 0.035).set_stroke(RED, 2.4).move_to(d).set_z_index(5) for d in tops])
        wl = VMobject().set_points_as_corners([ax.c2p(n, worst(n)) for n in NS]).set_stroke(RED, 2).set_z_index(3)
        self.at("w:worst")
        self.play(LaggedStart(*[Create(r) for r in rings], lag_ratio=0.08), Create(wl), run_time=0.8)
        wlab = VGroup(T("worst case", size=24, color=RED), X(r"\Omega(n^2)", color=AMBER, size=34), check(s=0.26))
        wlab.arrange(RIGHT, buff=0.18).move_to(ax.c2p(4.6, 41))
        lead = Line(wlab.get_right() + 0.1 * RIGHT + 0.05 * DOWN, ax.c2p(7.6, 0.5 * 7.6 ** 2 + 0.5 * 7.6 + 1.5))
        lead.set_stroke(RED, 1.4)
        assert wlab.get_left()[0] > ax.y_axis.get_right()[0] + 0.3
        self.at("w:squared")
        self.play(FadeIn(wlab[:2]), Create(lead), run_time=0.5)
        self.play(Create(wlab[2]), run_time=0.3)

        one = Circle(radius=0.2).set_stroke(INK, 2.4).move_to(tops[-1]).set_z_index(6)
        one_lbl = T("one input", size=22, color=INK).next_to(one, RIGHT, buff=0.15).shift(0.32 * DOWN)
        assert one_lbl.get_top()[1] < ce_lbl.get_bottom()[1] and one_lbl.get_right()[0] < SAFE_X
        self.at("w:one particular")
        self.play(Create(one), FadeIn(one_lbl), run_time=0.5)
        self.finish()
