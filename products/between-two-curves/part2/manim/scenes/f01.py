"""F01 · A ceiling, a floor, or both (S0.1). Device: a clamp whose two jaws ride n^2 and 2n^2 from n0 = 6."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *


def f(n):
    return n * n + 6 * n


def lo(n):
    return n * n


def hi(n):
    return 2 * n * n


# the outline's numbers: n0 = 6 is the least n with n^2 <= n^2 + 6n <= 2n^2 from there on; 72 at n = 6; 400, 520, 800 at 20
assert all(lo(n) <= f(n) <= hi(n) for n in range(6, 2000)) and f(5) > hi(5)
assert f(6) == hi(6) == 72 and (lo(20), f(20), hi(20)) == (400, 520, 800)


class F01(Base):
    def construct(self):
        # ---- the opening question: n^10 or 2^n?
        a = X(r"n^{10}", color=BLUE, size=96)
        q = X("?", color=AMBER, size=96)
        b = X(r"2^n", color=BLUE, size=96)
        pair = VGroup(a, q, b).arrange(RIGHT, buff=0.6).move_to([0, 0.9, 0])
        b.align_to(a, DOWN)
        self.at("w:n to the tenth")
        self.play(Write(a), run_time=0.6)
        self.at("w:two to the n")
        self.play(FadeIn(q, scale=0.6), Write(b), run_time=0.6)
        t1 = slate_tag("constant factors: ignored", size=26).move_to([0, -0.6, 0])
        t2 = slate_tag("small n: ignored", size=26).move_to([0, -1.3, 0])
        self.at("w:constant factors")
        self.play(FadeIn(t1, shift=0.2 * DOWN), run_time=0.5)
        self.at("w:small inputs")
        self.play(FadeIn(t2, shift=0.2 * DOWN), run_time=0.5)

        # ---- s1 · the pair and tags go to the top-left; axes, the curve, the milestone, the two multiples
        self.at("s1")
        tgt = VGroup(pair.copy().scale(0.46), t1.copy().scale(0.77), t2.copy().scale(0.77)).arrange(RIGHT, buff=0.3)
        tgt.move_to([-SAFE_X + tgt.width / 2 + 0.05, 2.62, 0])
        self.play(pair.animate.scale(0.46).move_to(tgt[0]), run_time=0.5)
        self.play(t1.animate.scale(0.77).move_to(tgt[1]), t2.animate.scale(0.77).move_to(tgt[2]),
                  run_time=self.fit(0.5, "w:six n"))

        ax = plot_axes((0, 20, 5), (0, 800, 200), 6.3, 3.9, origin=(0, 0), center=[-5.1, -2.45, 0])
        blue = curve(ax, f, (0, 20), color=BLUE, width=4.5)
        bl = X(r"n^2 + 6n", color=BLUE, size=34).next_to(ax.c2p(20, f(20)), RIGHT, buff=0.34)
        ex = note("for example").next_to(bl, RIGHT, buff=0.22).align_to(bl, DOWN)
        self.at("w:six n")
        self.play(FadeIn(ax), run_time=0.5)
        self.play(Create(blue), FadeIn(bl), FadeIn(ex), run_time=self.fit(1.0, "w:six on"))

        stone = Milestone(6)
        self.at("w:six on")
        self.play(stone.plant(ax, 6, run_time=0.8))

        dlo = curve(ax, lo, (0, 20), color=TEAL, dashed=True)
        llo = X(r"n^2", color=TEAL, size=34).next_to(ax.c2p(20, lo(20)), RIGHT, buff=0.34)
        self.at("w:between")
        self.play(Create(dlo), FadeIn(llo), run_time=0.8)

        dhi = curve(ax, hi, (0, 20), color=TEAL, dashed=True)
        lhi = X(r"2n^2", color=TEAL, size=34).next_to(ax.c2p(20, hi(20)), RIGHT, buff=0.34)
        meet = dot(ax.c2p(6, 72), color=PAPER, r=0.07)
        m72 = N("72", size=22, color=PAPER).next_to(meet, UL, buff=0.1)
        self.at("w:two n squared")
        self.play(Create(dhi), FadeIn(lhi), run_time=0.7)
        self.play(FadeIn(meet, scale=0.5), FadeIn(m72), run_time=0.4)

        # ---- s2 · the clamp sets at n0 = 6, its jaws on the two multiples, and rides to n = 20
        clamp = Clamp(ax, lower=lo, upper=hi, x=6)
        self.at("w:theta")
        self.play(FadeIn(clamp, scale=0.8), run_time=0.5)

        c2 = X(r"c_2 = 2", color=TEAL, size=30).next_to(lhi, DOWN, buff=0.16).align_to(lhi, LEFT)
        c1 = X(r"c_1 = 1", color=TEAL, size=30).next_to(llo, DOWN, buff=0.16).align_to(llo, LEFT)
        self.at("w:constant multiples")
        self.play(FadeIn(c2, shift=0.15 * LEFT), FadeIn(c1, shift=0.15 * LEFT),
                  Indicate(clamp, color=TEAL, scale_factor=1.25), run_time=0.7)

        self.at("w:n nought")
        self.play(clamp.ride(20, run_time=1.1))
        # the throat never touches the blue curve to the right of n0
        assert all(lo(n) < f(n) < hi(n) for n in [6 + k * 0.05 for k in range(1, 281)])

        x0 = 2.45
        thl = X(r"n^2 + 6n = \Theta(n^2)", color=AMBER, size=34)
        thl.move_to([x0, 2.8, 0], aligned_edge=LEFT)
        rd = VGroup(N("400", size=30, color=TEAL), X(r"\le", color=PAPER, size=36), N("520", size=30, color=BLUE),
                    X(r"\le", color=PAPER, size=36), N("800", size=30, color=TEAL)).arrange(RIGHT, buff=0.18)
        rd.move_to([4.55, -1.45, 0])
        rdn = note("at n = 20").next_to(rd, DOWN, buff=0.16)
        self.play(FadeIn(rd), FadeIn(rdn), Write(thl), run_time=self.fit(0.7, "w:upper"))

        # ---- s3 · upper jaw alone: a ceiling, O
        self.at("w:upper")
        self.play(clamp.drop("lower"), c1.animate.set_opacity(0.3), run_time=0.7)
        self.at("w:ceiling")
        self.play(Indicate(clamp.upper, color=TEAL, scale_factor=1.15), run_time=0.6)
        ol = X(r"n^2 + 6n = O(n^2)", color=AMBER, size=34).next_to(thl, DOWN, buff=0.22).align_to(thl, LEFT)
        on = note("a ceiling").next_to(ol, RIGHT, buff=0.66).align_to(ol, DOWN)
        self.at("w:that's")
        self.play(Write(ol), FadeIn(on), run_time=0.6)

        # ---- s4 · lower jaw alone: a floor, Omega; three checks
        self.at("w:lower")
        self.play(clamp.drop("upper"), clamp.seat("lower"), c2.animate.set_opacity(0.3), c1.animate.set_opacity(1),
                  run_time=0.7)
        self.at("w:floor")
        self.play(Indicate(clamp.lower, color=TEAL, scale_factor=1.15), run_time=0.5)
        wl = X(r"n^2 + 6n = \Omega(n^2)", color=AMBER, size=34).next_to(ol, DOWN, buff=0.22).align_to(thl, LEFT)
        wn = note("a floor").next_to(wl, RIGHT, buff=0.66).align_to(wl, DOWN)
        self.at("w:that's")
        self.play(Write(wl), FadeIn(wn), run_time=0.5)
        ticks = [check(s=0.3).next_to(m, RIGHT, buff=0.2) for m in (thl, ol, wl)]
        self.play(LaggedStart(*[Create(t) for t in ticks], lag_ratio=0.4), run_time=self.fit(0.9, self.tm["duration"] + 0.25))
        self.finish()
