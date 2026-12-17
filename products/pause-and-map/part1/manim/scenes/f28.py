import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *

RXc = 2.55                 # the cell rows' centre
RUX = 5.85                 # the ruler
RTOP, RSTEP = 2.0, 0.8     # 10^0 at RTOP, one step per power of ten


def ry(k):
    """Height of 10^-k on the ruler."""
    return RTOP - RSTEP * k


def row(name, sub, y, color):
    c = Cells([f"${sub}_{i}$" for i in range(1, 5)], size=24, color=color, w=0.66, h=0.56, gap=0.08)
    c.move_to([RXc, y, 0])
    lab = named(name, c, color=color, size=36)
    return VGroup(lab, c)


class F28(Base):
    """S14.1 Q: the error is the square of the step. A logarithmic ruler with the two tolerances on it."""

    def construct(self):
        c = card_p11()
        self.play(FadeIn(c, shift=0.4 * RIGHT), run_time=0.6)
        rx = row("X", "x", 1.85, BLUE)
        r4 = note("ℝ⁴: no picture, just four numbers").next_to(rx, UP, buff=0.18).align_to(rx, LEFT)
        self.at("4.48s")
        self.play(FadeIn(rx, shift=0.2 * LEFT), FadeIn(r4), run_time=0.6)
        ra = row("A", "a", -0.05, AMBER)
        self.at("7.04s")
        self.play(FadeIn(ra, shift=0.2 * LEFT), run_time=0.6)
        ru = row("U", "u", 0.9, TEAL)
        st = VGroup(X("= X - A", size=28, color=TEAL), note("the step")).arrange(DOWN, buff=0.04, aligned_edge=LEFT)
        st.next_to(ru, RIGHT, buff=0.2)
        self.at("14.32s")
        self.play(FadeIn(ru, shift=0.5 * RIGHT), FadeIn(st), run_time=0.6)

        # the device: a logarithmic ruler, 1 down to 10^-5
        bar = Line([RUX, ry(0), 0], [RUX, ry(5), 0]).set_stroke(PAPER, 3)
        ticks = VGroup(*[Line([RUX - 0.1, ry(k), 0], [RUX + 0.1, ry(k), 0]).set_stroke(PAPER, 2.5) for k in range(6)])
        tl = VGroup(N("1", size=22, color=PAPER).next_to([RUX + 0.1, ry(0), 0], RIGHT, buff=0.1),
                    *[X(f"10^{{-{k}}}", size=26, color=PAPER).next_to([RUX + 0.1, ry(k), 0], RIGHT, buff=0.08) for k in range(1, 6)])
        self.at("18.68s")
        self.play(Create(bar), Create(ticks), FadeIn(tl), run_time=0.6)
        am = Triangle().scale(0.12).rotate(-PI / 2).set_stroke(width=0).set_fill(AMBER, 1).next_to([RUX - 0.1, ry(4), 0], LEFT, buff=0.02)
        aml = X("f - g", size=30, color=AMBER).next_to(am, DOWN, buff=0.12).shift(0.35 * LEFT)
        self.at("19.52s")
        self.play(FadeIn(am, shift=0.3 * DOWN), FadeIn(aml), run_time=0.4)
        bm = Triangle().scale(0.12).rotate(-PI / 2).set_stroke(width=0).set_fill(BLUE, 1).next_to([RUX - 0.1, ry(2), 0], LEFT, buff=0.02)
        bml = X(r"\|U\|", size=30, color=BLUE).next_to(bm, LEFT, buff=0.12).shift(0.2 * DOWN)
        arr = DashedLine(bm.get_left() + 0.05 * DOWN + 0.1 * LEFT, am.get_left() + 0.05 * UP + 0.1 * LEFT, dash_length=0.08)
        arr = ArcBetweenPoints(bm.get_bottom() + 0.05 * DOWN + 0.15 * LEFT, am.get_top() + 0.05 * UP + 0.15 * LEFT, angle=PI / 2.4)
        arr = DashedVMobject(arr, num_dashes=12).set_stroke(DIM, 2.5)
        tip = Triangle().scale(0.08).set_stroke(width=0).set_fill(DIM, 1).rotate(PI).move_to(am.get_top() + 0.12 * UP + 0.15 * LEFT)
        q = X("?", size=34, color=AMBER).next_to(arr, LEFT, buff=0.1)
        self.at("21.76s")
        self.play(FadeIn(bm, shift=0.3 * DOWN), FadeIn(bml), run_time=0.4)
        self.play(Create(arr), FadeIn(tip), FadeIn(q), run_time=self.fit(0.6, "s1"))
        ring = self.ring()
        self.at("s1")
        self.play(FadeIn(ring), run_time=0.35)
        self.countdown()
        self.finish()
