import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from fractions import Fraction as Fr


class F09(Base):
    """S2.3 Pause: when are these dependent? A track where the unknown tip must lie,
    crossed by the other vector's line."""

    def construct(self):
        k = Fr(-1, 3)
        assert k * 3 == -1 and (k * 1, k * 3) == (Fr(-1, 3), -1)
        cx = -3.6
        q = mixed("For which ", "$k$", " are ", "$(k, -1)$", " and ", "$(1, 3)$", " dependent?", size=22, color=INK)
        qc = card(q, pad=0.22).move_to([-6.45, -2.75, 0], aligned_edge=LEFT)
        self.at("1.12s")
        self.play(FadeIn(qc, shift=0.15 * UP), run_time=0.6)

        p = plane((-2, 2), (-2, 4), unit=0.85, center=[1.6, -1.05, 0])
        track = DashedLine(p.c2p(-2, -1), p.c2p(2, -1), dash_length=0.12).set_stroke(AMBER, 4)
        tl = X("(k,", "-1", ")", size=32, color=AMBER)
        tt = T("ends somewhere on this line", size=20, color=AMBER)
        tlab = VGroup(tl, tt).arrange(RIGHT, buff=0.15).next_to(p.c2p(-2, -1), LEFT, buff=0.2)
        tl[1].set_color(AMBER)
        self.at("2.64s")
        self.play(FadeIn(p), Create(track), FadeIn(tlab), run_time=0.8)
        a13 = pvec(p, (1, 3), width=6)
        al = X("(1,", "3", ")", size=34, color=BLUE).next_to(a13.get_end(), RIGHT, buff=0.12)
        self.at("4.88s")
        self.play(GrowArrow(a13), FadeIn(al), run_time=0.7)

        # s1: your turn; the ring empties over the gap and nothing else moves
        ring = self.ring()
        self.at("6.80s")
        self.play(FadeIn(ring), run_time=0.35)
        self.countdown()

        # s2: the answer
        self.at("s2")
        self.play(FadeOut(ring), run_time=0.3)
        line = DashedLine(p.c2p(-2 / 3, -2), p.c2p(4 / 3, 4), dash_length=0.1).set_stroke(BLUE, 2.5, opacity=0.7)
        self.at("12.99s")
        self.play(Create(line), run_time=0.8)
        self.at("15.39s")
        self.play(al[1].animate.set_color(AMBER), run_time=0.4)
        self.at("16.11s")
        self.play(Indicate(tl[1], color=AMBER, scale_factor=1.4), run_time=0.5)
        eq = X(r"-\tfrac13", "(1, 3)", "=", r"(-\tfrac13, -1)", size=44, color=PAPER)
        eq[0].set_color(AMBER); eq[1].set_color(BLUE)
        eq.move_to([cx, 1.6, 0])
        hit = Dot(p.c2p(-1 / 3, -1), radius=0.1, color=AMBER)
        self.at("17.31s")
        self.play(Write(eq), FadeIn(hit, scale=2.5), run_time=0.9)
        self.sfx("pop", -0.5, gain=-14)
        ak = pvec(p, (-1 / 3, -1), width=6)
        ans = X("k", "=", r"-\tfrac13", size=52, color=INK)
        ans[0].set_color(AMBER); ans[2].set_color(AMBER)
        ans.move_to([cx, 0.35, 0])
        self.at("20.35s")
        self.play(GrowArrow(ak), Write(ans), run_time=0.7)
        ok = check().next_to(ans, RIGHT, buff=0.35)
        self.at("21.63s")
        self.play(Create(ok), run_time=0.4)
        self.finish()
