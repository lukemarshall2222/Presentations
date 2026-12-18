"""F18 · Keep the leading term (S6.1). Device: a share bar that one term takes over (first use; recalled in S7.1)."""
import sys
from fractions import Fraction
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

ROW_Y = 2.35                   # the three abstraction cards
F_X, F1_Y, F2_Y = -1.6, 1.15, -0.45
CAP_Y = 0.32
BAR_L, BAR_R, BAR_Y = -4.6, 6.0, -1.75
THETA_X = 3.4


def worst(n):
    """The worst case with every line costing 1: (3/2)n^2 + (7/2)n - 4, and its leading term."""
    return Fraction(3, 2) * n * n + Fraction(7, 2) * n - 4, Fraction(3, 2) * n * n


def readout(lead, total, pct):
    g = VGroup(N(f"{lead:,}", size=26, color=AMBER), T("of", size=24, color=DIM), N(f"{total:,}", size=26, color=PAPER),
               T(pct, size=24, color=TEAL))
    g.arrange(RIGHT, buff=0.2, aligned_edge=DOWN)
    g[3].shift(0.35 * RIGHT)
    return g.move_to([(BAR_L + BAR_R) / 2, BAR_Y - 0.72, 0])


class F18(Base):
    def construct(self):
        # every cost 1: the worst case at n = 6 is 71 steps (S5.3); the leading term's share at 10, 100, 1000
        assert worst(6)[0] == 71
        data = []
        for n, pct in ((10, "≈ 83%"), (100, "≈ 98%"), (1000, "> 99.7%")):
            total, lead = worst(n)
            assert total.denominator == 1 and lead.denominator == 1
            data.append((n, int(lead), int(total), pct, float(lead / total)))
        assert [(d[1], d[2]) for d in data] == [(150, 181), (15000, 15346), (1500000, 1503496)]
        assert round(100 * data[0][4]) == 83 and round(100 * data[1][4]) == 98 and data[2][4] > 0.997

        # simplified twice: real costs -> c_i -> a, b, c, joined by straight arrows
        cards = VGroup(card(T("real costs", size=28, color=INK), pad=0.22),
                       card(X(r"c_i", color=INK, size=44), pad=0.22),
                       card(X(r"a,\ b,\ c", color=INK, size=44), pad=0.22))
        for c in cards:
            c[0].stretch_to_fit_height(0.82)
        cards.arrange(RIGHT, buff=1.3).move_to([0, ROW_Y, 0])
        arrows = VGroup(*[Arrow(cards[k].get_right(), cards[k + 1].get_left(), buff=0.15, stroke_width=3,
                                max_tip_length_to_length_ratio=0.25).set_color(SLATE) for k in range(2)])
        self.at("w:simplified")
        self.play(LaggedStart(FadeIn(cards[0]), GrowArrow(arrows[0]), FadeIn(cards[1]), GrowArrow(arrows[1]),
                              FadeIn(cards[2]), lag_ratio=0.35), run_time=1.1)

        # a, b and c: the first two dim as the third lights
        self.at("w:a")
        self.play(cards[0].animate.set_opacity(0.35), cards[1].animate.set_opacity(0.35), arrows.animate.set_opacity(0.35),
                  cards[2][0].animate.set_stroke(INK, 2.6).set_fill(SLATE, 0.3), run_time=0.5)

        # s1 · rate of growth: an^2 + bn + c; leading term: an^2 boxed amber, the rest dims
        quad = X(r"an^2", r"+ bn + c", size=50).move_to([F_X, F1_Y, 0])
        self.at("w:rate")
        self.play(Write(quad), run_time=0.8)
        lead_box = boxed(quad[0], color=AMBER, buff=0.12)
        self.at("w:leading")
        self.play(Create(lead_box), quad[1].animate.set_color(DIM), run_time=0.5)

        # s2 · every line costs 1 (for example); minus four: the worst case written out
        cap = T("for example: every line costs 1", size=24, color=DIM, slant=ITALIC).move_to([F_X, CAP_Y, 0])
        self.at("w:costs")
        self.play(FadeIn(cap), run_time=0.4)
        wc = X(r"\tfrac{3}{2}", r"n^2", r"+ \tfrac{7}{2}n - 4", size=46).move_to([F_X, F2_Y, 0])
        self.at("w:minus")
        self.play(Write(wc), run_time=self.fit(0.6, "w:four"))

        # the share bar: amber for the leading term, slate for the rest (empty until n is chosen)
        bar = ShareBar(width=BAR_R - BAR_L, share=0.0).move_to([(BAR_L + BAR_R) / 2, BAR_Y, 0])
        lab_a = X(r"\tfrac{3}{2}", r"n^2", color=AMBER, size=40)
        lab_a.move_to([BAR_L + 0.1 + lab_a.width / 2, BAR_Y + 0.62, 0])
        lab_r = X(r"\tfrac{7}{2}n - 4", color=SLATE, size=36)
        lab_r.move_to([BAR_R - lab_r.width / 2, BAR_Y + 0.6, 0])
        nread = N("n = 10", size=26, color=TEAL)
        nread.move_to([BAR_L - 0.25 - nread.width / 2, BAR_Y, 0])
        self.at("w:four")
        self.play(FadeIn(bar), FadeIn(lab_a), FadeIn(lab_r), run_time=0.6)

        # s3 · ten keys, a hundred, a thousand: the amber part takes 83 %, 98 %, 99.8 % of the bar
        ro = None
        for word, (n, lead, total, pct, f) in zip(("ten", "hundred", "thousand"), data):
            new_ro = readout(lead, total, pct)
            new_n = N(f"n = {n:,}", size=26, color=TEAL)
            new_n.move_to([BAR_L - 0.25 - new_n.width / 2, BAR_Y, 0])
            self.at("w:" + word)
            if ro is None:
                self.play(*bar.set_share(f), FadeIn(new_n), FadeIn(new_ro), run_time=0.5)
            else:
                self.play(*bar.set_share(f), ReplacementTransform(nread, new_n), FadeOut(ro), FadeIn(new_ro), run_time=0.5)
            nread, ro = new_n, new_ro
        assert abs(bar.share - 1500000 / 1503496) < 1e-12

        # s4 · drop its constant: the 3/2 lifts off the amber label; n squared: the label reads n^2
        self.at("w:constant")
        self.play(lab_a[0].animate.shift(0.45 * UP).set_opacity(0), run_time=0.5)
        self.at("w:n squared")
        self.play(lab_a[1].animate.align_to(lab_a[0], LEFT), run_time=0.4)

        # theta of n squared: written and boxed amber, glossed once as "grows like"
        th = X(r"\Theta(n^2)", color=AMBER, size=56).move_to([THETA_X, F1_Y, 0])
        th_box = boxed(th, color=AMBER, buff=0.16)
        gloss = mixed("$\\Theta,$", " used informally: grows like", size=22, color=DIM, slant=ITALIC)
        gloss.next_to(th_box, DOWN, buff=0.2)
        self.at("w:theta")
        self.play(Write(th), Create(th_box), FadeIn(gloss), run_time=0.6)
        self.finish()
