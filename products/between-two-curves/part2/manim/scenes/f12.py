"""F12 · Between 2^n and n^n (S4.2). Device: ten columns of factors under a ceiling and over a half-height floor.
Ends with n! clicking onto the growth rail."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

lg = math.log2
F10 = math.factorial(10)
# the outline's numbers: 2^10 = 1,024 < 10! = 3,628,800 < 10^10; lg 10! ~ 21.8, 10 lg 10 ~ 33.2, 5 lg 5 ~ 11.6
assert 2 ** 10 == 1024 < F10 == 3_628_800 < 10 ** 10
assert (f"{lg(F10):.1f}", f"{10 * lg(10):.1f}", f"{5 * lg(5):.1f}") == ("21.8", "33.2", "11.6")
assert lg(2 ** 10) == 10 and abs(lg(10 ** 10) - 10 * lg(10)) < 1e-9
# the columns: every factor from 3 on is above 2; only the last reaches n = 10; factors 6..10 are all >= n/2 = 5
assert [k for k in range(1, 11) if k > 2] == list(range(3, 11)) and [k for k in range(1, 11) if k >= 10] == [10]
assert all(k >= 5 for k in range(6, 11)) and 5 * lg(5) <= lg(F10) <= 10 * lg(10)

X0, W, GAP = -6.0, 0.42, 0.12     # first column's centre, column width, gap
Y0, U = -2.7, 0.355               # floor, height per unit
RX = 0.4                          # readouts' left edge


def cx(k):
    return X0 + (k - 1) * (W + GAP)


def col(k, h, color=BLUE, fill=0.85, stroke=0):
    r = Rectangle(width=W, height=h * U).set_stroke(color, stroke).set_fill(color, fill)
    return r.move_to([cx(k), Y0, 0], aligned_edge=DOWN)


class F12(Base):
    def construct(self):
        rail = GrowthRail("F12")
        self.add(rail)

        # ---- the ten factors of 10!
        cols = VGroup(*[col(k, k) for k in range(1, 11)])
        nums = VGroup(*[N(str(k), size=20, color=DIM).next_to([cx(k), Y0, 0], DOWN, buff=0.12) for k in range(1, 11)])
        floor = Line([cx(1) - 0.4, Y0, 0], [cx(10) + 0.4, Y0, 0]).set_stroke(AXIS, 2.4)
        self.at("w:where")
        self.play(Create(floor), LaggedStart(*[GrowFromEdge(c, DOWN) for c in cols], lag_ratio=0.12), FadeIn(nums),
                  run_time=1.3)

        # ---- s1 · above 2 from the third factor on: omega(2^n); only the last reaches n: o(n^n)
        def level(h, tex):
            ln = DashedLine([cx(1) - 0.4, Y0 + h * U, 0], [cx(10) + 0.4, Y0 + h * U, 0], dash_length=0.12,
                            dashed_ratio=0.55).set_stroke(TEAL, 3)
            return ln, X(tex, color=TEAL, size=32).next_to(ln, RIGHT, buff=0.15)

        two, two_l = level(2, "2^n")
        top, top_l = level(10, "n^n")
        om = X(r"n! = \omega(2^n)", color=AMBER, size=40).move_to([-6.3, 2.55, 0], aligned_edge=LEFT)
        lo = X(r"n! = o(n^n)", color=AMBER, size=40).next_to(om, RIGHT, buff=0.7)
        self.at("w:two to the n")
        self.play(Create(two), FadeIn(two_l), *[cols[k - 1].animate.set_fill(GREEN, 0.85) for k in range(3, 11)],
                  Write(om), run_time=0.8)
        self.at("w:n to the n")
        self.play(Create(top), FadeIn(top_l), *[cols[k - 1].animate.set_fill(BLUE, 0.85) for k in range(3, 11)],
                  Write(lo), run_time=0.8)
        self.play(Indicate(cols[9], color=TEAL, scale_factor=1.12), run_time=self.fit(0.6, "s2"))

        # ---- s2 · at ten: 1,024, about 3.6 million, ten billion
        rds = [X(r"2^{10} = 1{,}024", size=38), X(r"10! = 3{,}628{,}800", size=38),
               X(r"10^{10} = 10{,}000{,}000{,}000", size=38)]
        for r, y in zip(rds, (1.45, 0.75, 0.05)):
            r.move_to([RX, y, 0], aligned_edge=LEFT)
        rds[1].set_color(BLUE)
        for r, w in zip(rds, ("w:a thousand", "w:three point six", "w:ten billion")):
            self.at(w)
            self.play(FadeIn(r, shift=0.15 * LEFT), run_time=0.5)

        # ---- s3 · take logs: 10, ~21.8, ~33.2; lg(n!) = Theta(n lg n)
        lgs = [X(r"\lg 2^{10} = 10", size=38), X(r"\lg 10! \approx 21.8", color=BLUE, size=38),
               X(r"\lg 10^{10} \approx 33.2", size=38)]
        for a, b in zip(rds, lgs):
            b.move_to(a, aligned_edge=LEFT)
        self.at("w:take logs")
        self.play(*[ReplacementTransform(a, b) for a, b in zip(rds, lgs)], run_time=0.8)
        th = X(r"\lg(n!) = \Theta(n \lg n)", color=AMBER, size=40).move_to([RX, 2.55, 0], aligned_edge=LEFT)
        self.at("w:n log n")
        self.play(Write(th), run_time=0.8)

        # ---- s4 · ceiling: ghosts of height 10 behind all ten; floor: ghosts of height 5 under 6..10
        ghosts = VGroup(*[col(k, 10, TEAL, 0.06, 2.2) for k in range(1, 11)])
        for g in ghosts:
            g.set_z_index(1)              # outlines in front: the columns show through
        up = X(r"\lg(n!) \le n\lg n \approx 33.2", size=36).move_to([RX, -0.85, 0], aligned_edge=LEFT)
        self.at("w:ceiling")
        self.play(LaggedStart(*[GrowFromEdge(g, DOWN) for g in ghosts], lag_ratio=0.06), FadeIn(up, shift=0.1 * LEFT),
                  run_time=0.9)
        dn = X(r"\lg(n!) \ge \tfrac{n}{2}\lg\tfrac{n}{2} \approx 11.6", size=36).move_to([RX, -1.6, 0],
                                                                                        aligned_edge=LEFT)
        half = VGroup(*[col(k, 5, TEAL, 0.18, 3).set_z_index(1) for k in range(6, 11)])
        self.at("w:floor")
        self.play(*[Transform(ghosts[k - 1], half[k - 6]) for k in range(6, 11)],
                  *[FadeOut(ghosts[k - 1]) for k in range(1, 6)],
                  *[cols[k - 1].animate.set_fill(BLUE, 0.25) for k in range(1, 6)],
                  *[nums[k - 1].animate.set_opacity(0.35) for k in range(1, 6)],
                  FadeIn(dn, shift=0.1 * LEFT), run_time=0.8)

        brk = X(r"11.6", r"\le", r"21.8", r"\le", r"33.2", size=40).move_to([RX, -2.45, 0], aligned_edge=LEFT)
        brk[2].set_color(BLUE)
        self.at("w:about")
        self.play(FadeIn(brk, shift=0.1 * UP), rail.slide_in(0.5), run_time=0.5)
        self.play(rail.click(*RAIL_PLACED["F12"]), run_time=self.fit(0.7, self.tm["duration"] + 0.25))
        if self.room(self.tm["duration"] + 0.25) >= 0.8:
            self.play(rail.slide_out(0.6))
        self.finish()
