"""F21 · Between two curves (S6.1, the outro). Device: the band read once more, with the five relation pairs and the
restless strip beside it (callbacks to S1.3, S4.3 and S4.4); the bar (callback to S0.1)."""
import sys
from fractions import Fraction as Fr
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

# the band, unchanged from S1.3: 1/2 n^2 - 3n between n^2/14 and n^2/2 from n0 = 7
assert Fr(1, 2) - Fr(3, 7) == Fr(1, 14)
assert all(Sandwich.lo(n) <= Sandwich.fn(n) <= Sandwich.hi(n) for n in range(7, 2001))
assert Sandwich.fn(6) < Sandwich.lo(6)
# the bar, unchanged from S0.1 (n = 10): 200 : 30 : 1
assert LeadBar.terms(10) == (200, 30, 1)

START = np.array([-2.7, -0.8, 0])        # the axes' origin on screen, then slid to the left half
SLIDE = 3.3 * LEFT


class F21(Base):
    def construct(self):
        sw = Sandwich(x_length=5.4, y_length=3.6)
        sw.shift(START - sw.ax.c2p(0, 0))
        ax = sw.ax
        self.at("w:say")
        self.play(FadeIn(ax), run_time=0.6)
        fl = X(r"f(n) = \tfrac12 n^2 - 3n", color=BLUE, size=34).move_to(ax.c2p(7.7, 185), aligned_edge=LEFT)
        self.at("w:trap")
        self.play(Create(sw.f), FadeIn(fl), run_time=1.0)

        # s1 · between two multiples of g from n0 on; the ceiling, the floor, and the gap that grows
        self.at("w:two multiples")
        self.play(Create(sw.upper), Create(sw.lower), run_time=0.8)
        band, grow = sw.reveal(run_time=0.9)
        self.at("w:n nought")
        self.play(Succession(sw.ms.plant(run_time=0.6), grow), run_time=1.5)

        o_t = X("O", color=AMBER, size=40).next_to(ax.c2p(13.5, Sandwich.hi(13.5)), UL, buff=0.12)
        self.at("w:ceiling")
        self.play(ShowPassingFlash(sw.upper.copy().set_stroke(INK, 8).set_z_index(4), time_width=0.5),
                  FadeIn(o_t, scale=0.8), run_time=0.7)
        w_t = X(r"\Omega", color=AMBER, size=40).move_to(ax.c2p(17.3, 46)).set_z_index(4)
        self.at("w:floor")
        self.play(ShowPassingFlash(sw.lower.copy().set_stroke(INK, 8).set_z_index(4), time_width=0.5),
                  FadeIn(w_t, scale=0.8), run_time=0.7)
        top, bot = ax.c2p(20, Sandwich.hi(20)), ax.c2p(20, Sandwich.lo(20))
        flare = VGroup(Arrow(top, top + np.array([0.6, 0.32, 0]), buff=0, color=TEAL, stroke_width=4, tip_length=0.16,
                             max_tip_length_to_length_ratio=0.4),
                       Arrow(bot, bot + np.array([0.6, -0.32, 0]), buff=0, color=TEAL, stroke_width=4, tip_length=0.16,
                             max_tip_length_to_length_ratio=0.4))
        ow_t = X(r"o,\ \omega", color=AMBER, size=36).move_to((top + bot) / 2 + 0.7 * RIGHT)
        self.at("w:without")
        self.play(LaggedStart(*[GrowArrow(a) for a in flare], lag_ratio=0.2), FadeIn(ow_t), run_time=0.7)

        # s2 · the figure slides left; the five relation pairs from S4.3 light in turn; the strip from S4.4
        rows = relation_rows(size=40, buff=0.3).move_to([3.7, 1.2, 0])
        for r in rows:
            r.sym.set_color(SLATE)
            r.rel.set_color(SLATE)
            r.arrow.set_color(HAIR)
        figure = VGroup(ax, sw.f, sw.upper, sw.lower, sw.ms, band, fl, o_t, w_t, flare, ow_t)
        self.at("w:behave")
        self.play(LaggedStart(figure.animate.shift(SLIDE), FadeIn(rows, shift=0.2 * LEFT), lag_ratio=0.6),
                  run_time=self.fit(0.8, "w:at most"))
        for key, r in zip(("w:at most", "w:at least", "w:equal", "w:strictly less", "w:strictly more"), rows):
            self.at(key)
            self.play(r.sym.animate.set_color(AMBER), r.rel.animate.set_color(AMBER), r.arrow.animate.set_color(LILAC),
                      run_time=0.45)
        st = ExponentStrip(n_max=60, w=4.0, h=1.2, dot_r=0.042, tag=False)
        st.shift(np.array([3.6, -1.55, 0]) - st.frame.get_center())
        self.at("w:some pairs")
        # fade the strip's parts, not st itself: a FadeIn of the whole group would also catch the new dots
        self.play(FadeIn(VGroup(st.frame, st.mid, st.ylabels)), st.drop_dots(range(1, 61), run_time=1.0), run_time=1.0)
        q = X("?", color=RED, size=64).next_to(st.frame, RIGHT, buff=0.3)
        self.at("w:compared")
        self.play(FadeIn(q, scale=0.7), run_time=0.4)

        # s3 · constants and lower-order terms fall away (the bar from S0.1); what's left is the shape
        bar = LeadBar(n=10, width=3.2, height=0.3)
        bar.move_to([-6.3 + 1.6, -2.2, 0])
        self.at("w:constants")
        self.play(FadeIn(bar, shift=0.15 * UP), run_time=0.5)
        self.at("w:fall")
        self.play(bar.drop_slivers(run_time=1.0))
        title = T("Between Two Curves", size=44, color=INK).move_to([ax.c2p(10, 0)[0], -2.88, 0])
        self.at("w:between")
        self.play(Write(title), run_time=0.9)
        self.finish()
