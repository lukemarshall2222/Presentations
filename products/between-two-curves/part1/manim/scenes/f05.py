"""F05 · Sandwiching a real function (S1.3). Device and showpiece: the band between n²/14 and n²/2, filled from
n₀ = 7 with Axes.plot + get_area."""
import sys
from fractions import Fraction as Fr
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# the numbers on screen, checked
assert Fr(1, 2) - Fr(3, 7) == Fr(1, 14)
assert Sandwich.fn(7) == 3.5 == 7 * 7 / 14
assert all(Sandwich.lo(n) <= Sandwich.fn(n) <= Sandwich.hi(n) for n in range(7, 2001))
assert Sandwich.fn(6) < Sandwich.lo(6)                                    # 7 is the least n0 for c1 = 1/14
assert all(Sandwich.fn(n) < 0 for n in range(1, 6)) and Sandwich.fn(6) == 0
assert all(n * n / 10 <= Sandwich.fn(n) <= n * n for n in range(8, 2001))   # the 'for example' pair
GHOST_LO, GHOST_HI = 0.035, 0.65                                          # the ghosts before c1, c2 are chosen
assert all(GHOST_LO * n * n < Sandwich.fn(n) < GHOST_HI * n * n for n in range(10, 21))

ORIGIN_AT = np.array([-1.9, -2.14, 0])      # screen point of (n, y) = (0, 0)


class F05(Base):
    def construct(self):
        sw = Sandwich(x_length=7.4, y_length=4.7)
        sw.shift(ORIGIN_AT - sw.ax.c2p(0, 0))
        ax = sw.ax
        self.at("w:sandwich")
        self.play(FadeIn(ax), run_time=0.7)

        fl = X(r"f(n) = \tfrac12 n^2 - 3n", color=BLUE, size=38).move_to([-4.45, 2.5, 0])
        self.at("w:one half")
        self.play(Write(fl), run_time=0.8)
        self.at("w:minus")
        self.play(Create(sw.f), run_time=1.2)
        ask = X(r"\Theta(n^2)", r"\,?", color=AMBER, size=46).move_to([4.2, 2.78, 0])
        self.at("w:n squared")
        self.play(Write(ask), run_time=0.6)

        # s1 · ghost bounds below and above; divide through by n^2
        g_lo = fplot(ax, lambda n: GHOST_LO * n * n, color=TEAL, dashed=True).set_z_index(2)
        g_hi = fplot(ax, lambda n: GHOST_HI * n * n, color=TEAL, dashed=True).set_z_index(2)
        l_lo = tag_at(ax, 20, GHOST_LO * 400, r"c_1 n^2", size=34).shift(0.14 * UP)
        l_hi = X(r"c_2 n^2", color=TEAL, size=34).next_to(g_hi.solid.get_end(), RIGHT, buff=0.12)
        self.at("w:below")
        self.play(Create(g_lo), FadeIn(l_lo), run_time=0.7)
        self.at("w:above")
        self.play(Create(g_hi), FadeIn(l_hi), run_time=0.7)

        ineq = X(r"c_1 n^2", r"\le", r"\tfrac12 n^2 - 3n", r"\le", r"c_2 n^2", size=36)
        div = X(r"c_1", r"\le", r"\tfrac12 - \tfrac3n", r"\le", r"c_2", size=40)
        for m in (ineq, div):
            m[0].set_color(TEAL)
            m[2].set_color(BLUE)
            m[4].set_color(TEAL)
        ineq.move_to([-4.45, 1.55, 0])
        div.move_to([-4.45, 1.55, 0])
        self.at("w:divide")
        self.play(Write(ineq), run_time=0.8)
        self.at("w:by")
        self.play(rewrite(ineq, div, 0.8))

        # s2 · the middle term
        mid_box = boxed(div[2], color=BLUE, buff=0.12)
        self.at("w:three")
        self.play(Create(mid_box), run_time=0.5)

        # s3 · never above 1/2: c2 = 1/2 works for every n
        upper_lbl = tag_at(ax, 20, 200, r"\tfrac12 n^2", size=40)
        c2 = X(r"c_2 = \frac12", color=TEAL, size=40).move_to([-5.0, 0.45, 0])
        self.at("w:one half")
        self.play(ReplacementTransform(g_hi, sw.upper), ReplacementTransform(l_hi, upper_lbl), Write(c2), run_time=0.9)
        ok2 = check().next_to(c2, RIGHT, buff=0.3)
        self.at("w:every")
        self.play(Create(ok2), run_time=0.4)

        # s4 · from n = 7 on, at least 1/14: c1 = 1/14 works from there
        self.at("w:seven")
        self.play(sw.ms.plant())
        lower_lbl = tag_at(ax, 20, Sandwich.lo(20), r"\tfrac1{14} n^2", size=40)
        c1 = X(r"c_1 = \frac1{14}", color=TEAL, size=40).move_to([-4.92, -0.75, 0])
        self.at("w:one fourteenth")
        self.play(ReplacementTransform(g_lo, sw.lower), ReplacementTransform(l_lo, lower_lbl), Write(c1), run_time=0.9)
        touch = Dot(ax.c2p(7, 3.5), radius=0.075, color=INK).set_z_index(5)
        val = N("3.5", size=22, color=PAPER).move_to(ax.c2p(7, 3.5) + np.array([-0.55, 0.62, 0])).set_z_index(5)
        lead = Line(val.get_bottom() + 0.06 * DOWN + 0.05 * RIGHT, touch.get_center()).set_stroke(PAPER, 1.4)
        lead.set_z_index(5)
        self.at("w:so")
        self.play(FadeIn(touch, scale=1.6), FadeIn(val), Create(lead), run_time=0.5)
        ok1 = check().next_to(c1, RIGHT, buff=0.3)
        self.at("w:from there")
        self.play(Create(ok1), run_time=0.4)

        # s5 · before n0, not checked; from n0, trapped for good (the showpiece)
        a, b = ax.c2p(0, -10), ax.c2p(7, 200)
        red = Rectangle(width=b[0] - a[0], height=b[1] - a[1]).set_stroke(width=0).set_fill(RED, 0.1)
        red.move_to((a + b) / 2)
        before = T("before n₀:\nnot checked", size=20, color=RED).move_to([(a[0] + b[0]) / 2 - 0.05, 1.55, 0])
        self.at("w:n nought")
        self.play(FadeIn(red), FadeIn(before), run_time=0.6)

        band, grow = sw.reveal(run_time=1.1)
        y_mid = (Sandwich.hi(20) + Sandwich.lo(20)) / 2 - 25
        onward = Arrow(ax.c2p(20, y_mid), ax.c2p(20, y_mid) + 0.75 * RIGHT, buff=0, color=TEAL, stroke_width=5,
                       tip_length=0.18, max_tip_length_to_length_ratio=0.5)
        self.at("w:trapped")
        self.play(Succession(grow, GrowArrow(onward, run_time=0.35)))

        # other constants work too (for example), then the answer
        ex_lo = fplot(ax, lambda n: n * n / 10, (8, 20), color=TEAL, width=2.4, dashed=True).set_z_index(2)
        ex_hi = fplot(ax, lambda n: n * n, color=TEAL, width=2.4, dashed=True).set_z_index(2)
        ex_lbl = VGroup(X(r"\tfrac1{10} n^2,\ n^2", color=TEAL, size=36), note("for example"))
        ex_lbl.arrange(DOWN, buff=0.08).next_to(ax.c2p(14.14, 200), LEFT, buff=0.6).shift(0.12 * DOWN)
        pair = VGroup(ex_lo, ex_hi, ex_lbl)
        self.at("w:other")
        self.play(FadeIn(pair), run_time=0.4)
        self.at("w:matters")
        self.play(FadeOut(pair), run_time=0.4)
        done = check().next_to(ask[0], RIGHT, buff=0.25)
        self.at("w:exist")
        self.play(FadeOut(ask[1]), Create(done), run_time=0.6)
        self.finish()
