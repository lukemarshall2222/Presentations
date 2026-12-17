import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *

COUNTS = [2, 3, 2, 3, 4, 2, 5]


def p1_header_chips(card):
    c1 = X(r"f(X) = C\cdot X", size=34, color=LILAC)
    c2 = X(r"F(X) = CX", size=34, color=LILAC)
    k1 = card_(c1)
    k2 = card_(c2)
    k1.move_to([card.box.get_left()[0] + k1.width / 2, card.box.get_top()[1] + 0.42, 0])
    k2.next_to(k1, RIGHT, buff=0.3)
    return k1, k2


def card_(m):
    return card(m, pad=0.12, color=LILAC, fill=GRID, r=0.12, stroke=1.6)


def count_chips(card):
    out = VGroup()
    for k, n in enumerate(COUNTS):
        ln = card.lines[k + 1]
        b = RoundedRectangle(corner_radius=0.08, width=0.46, height=0.42).set_stroke(BLUE, 1.8).set_fill(GRID, 1)
        t = N(str(n), size=24, color=BLUE).move_to(b)
        g = VGroup(b, t).move_to([card.box.get_left()[0] - 0.42, ln.get_center()[1], 0])
        out.add(g)
    return out


def p1_end_state():
    """Card, header chips and count chips as F03 leaves them."""
    c = card_p1()
    for k in range(7):
        c.lines[k + 1][2].set_color(BLUE)
    k1, k2 = p1_header_chips(c)
    cc = count_chips(c)
    return c, VGroup(k1, k2), cc


class F03(Base):
    """S2.1 Q: seven functions as matrices. Every function's inputs counted onto a chip."""

    def construct(self):
        c = card_p1()
        L = c.lines
        self.play(FadeIn(VGroup(c.box, L[0]), shift=0.5 * RIGHT), run_time=0.6)
        self.at("2.12s")
        self.play(LaggedStart(*[Write(L[k]) for k in range(1, 8)], lag_ratio=0.15), run_time=1.6)
        k1, k2 = p1_header_chips(c)
        self.at("5.28s")
        self.play(FadeIn(k1, shift=0.15 * DOWN), run_time=0.45)
        self.at("8.08s")
        self.play(FadeIn(k2, shift=0.15 * DOWN), run_time=0.45)
        self.at("10.64s")
        self.play(FadeIn(L[8]), run_time=0.4)
        cc = count_chips(c)
        self.at("11.36s")
        self.play(LaggedStart(*[AnimationGroup(L[k + 1][2].animate.set_color(BLUE), FadeIn(cc[k], shift=0.25 * DOWN))
                                for k in range(7)], lag_ratio=0.3), run_time=0.9)
        ring = self.ring()
        self.at("14.48s")
        self.play(FadeIn(ring), run_time=0.35)
        self.countdown()
        self.finish()
