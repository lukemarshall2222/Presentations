import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *


def xy_plane(centre=(3.6, -0.3), unit=1.05):
    p = plane((-2, 2), (-2, 2), unit=unit, center=[*centre, 0])
    hole = Circle(radius=0.09).set_stroke(RED, 3).set_fill(BG, 1).move_to(p.c2p(0, 0)).set_z_index(5)
    xl = X("x", size=30, color=PAPER).next_to(p.c2p(2, 0), UR, buff=0.06)
    yl = X("y", size=30, color=PAPER).next_to(p.c2p(0, 2), UR, buff=0.06)
    xax = DashedLine(p.c2p(-2, 0), p.c2p(2, 0), dash_length=0.12).set_stroke(RED, 3)
    return p, hole, VGroup(xl, yl), xax


class F20(Base):
    """S10.1 Q: lines through a missing point. The plane with its forbidden line struck out."""

    def construct(self):
        c = card_p8()
        L = c.lines
        self.play(FadeIn(c.box, shift=0.4 * RIGHT), FadeIn(L[0], shift=0.4 * RIGHT), FadeIn(L[1], shift=0.4 * RIGHT), run_time=0.6)
        p, hole, labs, xax = xy_plane()
        hl = note("(0, 0) left out", size=24).set_color(RED).next_to(hole, UL, buff=0.12)
        self.at("6.00s")
        self.play(FadeIn(p), FadeIn(labs), FadeIn(hole, scale=2), FadeIn(hl), run_time=0.6)
        self.at("7.12s")
        self.play(FadeIn(L[2]), run_time=0.4)
        xl = note("y = 0, not looked at", size=24).set_color(RED).next_to(p.c2p(-2, 0), DR, buff=0.12).shift(0.05 * DOWN)
        self.at("9.00s")
        self.play(Create(xax), FadeIn(xl), FadeIn(L[3]), run_time=0.6)
        self.at("11.92s")
        self.play(FadeIn(L[4]), run_time=0.5)
        fr = L[0][1]
        top_t = X(r"\div y^2", size=26, color=AMBER).next_to(fr, RIGHT, buff=0.15).align_to(fr, UP)
        bot_t = X(r"\div y^2", size=26, color=AMBER).next_to(fr, RIGHT, buff=0.15).align_to(fr, DOWN)
        self.at("12.72s")
        self.play(FadeIn(top_t, shift=0.1 * LEFT), FadeIn(bot_t, shift=0.1 * LEFT), run_time=0.4)
        self.at("14.40s")
        self.play(Indicate(top_t, color=AMBER, scale_factor=1.3), Indicate(bot_t, color=AMBER, scale_factor=1.3), run_time=0.6)
        ring = self.ring()
        self.at("15.76s")
        self.play(FadeIn(ring), run_time=0.35)
        self.countdown()
        self.finish()
