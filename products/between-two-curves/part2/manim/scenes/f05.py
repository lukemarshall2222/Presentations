"""F05 · Polynomials against n to the k (S2.1). Device: a lever on a k track past a post at d, lighting five lamps.
Ends with the growth rail's debut: n, n^2, n^3."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *


def p(n):
    return 4 * n ** 3 - 2 * n + 7


# the outline's numbers: p(100) = 3,999,807; p/n^4 ~ 0.04, p/n^3 ~ 4, p/n^2 ~ 400
assert p(100) == 3_999_807
RATIO = {4: p(100) / 100 ** 4, 3: p(100) / 100 ** 3, 2: p(100) / 100 ** 2}
assert round(RATIO[4], 2) == 0.04 and round(RATIO[3]) == 4 and round(RATIO[2]) == 400
LAMPS = ["O", "o", r"\Theta", r"\Omega", r"\omega"]
# which relations hold between p(n) (degree 3) and n^k
HOLDS = {4: {"O", "o"}, 3: {"O", r"\Theta", r"\Omega"}, 2: {r"\Omega", r"\omega"}}

TY = -1.28                         # the track's height


def kx(k):
    return -3.8 + (k - 1) * 1.5


class F05(Base):
    def construct(self):
        # ---- the polynomial of degree d, and Theta(n^d)
        dfn = X(r"p(n) = \sum_{i=0}^{d} a_i n^i,", r"\ a_d \ne 0", color=INK, size=42)
        dfn.move_to([-6.3, 2.45, 0], aligned_edge=LEFT)
        self.at("w:degree d")
        self.play(Write(dfn), run_time=1.0)
        self.at("w:nonzero")
        self.play(Indicate(dfn[1], color=AMBER, scale_factor=1.12), run_time=0.6)
        th = X(r"a_d > 0 \Rightarrow p(n) = \Theta(n^d)", color=AMBER, size=42)
        th.next_to(dfn, DOWN, buff=0.32, aligned_edge=LEFT)
        self.at("w:positive")
        self.play(Write(th), run_time=0.9)

        # ---- s2 · the example, the k track with its post at d = 3, the lever and the five lamps
        ex = X(r"4n^3 - 2n + 7", color=BLUE, size=44).move_to([2.6, 2.45, 0])
        exn = note("for example").next_to(ex, DOWN, buff=0.12)
        self.at("w:four n cubed")
        self.play(Write(ex), FadeIn(exn), run_time=0.8)

        track = Line([kx(1) - 0.5, TY, 0], [kx(5) + 0.5, TY, 0]).set_stroke(SLATE, 4)
        marks = VGroup(*[Line([kx(k), TY - 0.1, 0], [kx(k), TY + 0.1, 0]) for k in range(1, 6)]).set_stroke(SLATE, 3)
        knum = VGroup(*[X(f"k = {k}" if k == 1 else str(k), color=DIM, size=30).next_to([kx(k), TY - 0.12, 0], DOWN, buff=0.12)
                        for k in range(1, 6)])
        knum[0].shift(0.25 * LEFT)
        post = Rectangle(width=0.16, height=0.62).set_stroke(width=0).set_fill(TEAL, 1)
        post.next_to([kx(3), TY, 0], DOWN, buff=0)
        post.shift(0.0 * DOWN)
        knum[2].next_to(post, RIGHT, buff=0.1).shift(0.08 * UP)
        dlab = X("d = 3", color=TEAL, size=32).next_to(post, DOWN, buff=0.1)
        board = RoundedRectangle(corner_radius=0.16, width=6.0, height=1.05).set_stroke(HAIR, 1.6).set_fill(GRID, 0.6)
        board.move_to([-0.8, 0.42, 0])
        lamps = VGroup()
        for i, s in enumerate(LAMPS):
            c = Circle(radius=0.36).set_stroke(SLATE, 2).set_fill(BG, 1)
            c.move_to([board.get_left()[0] + 0.7 + i * 1.15, 0.42, 0])
            lamps.add(VGroup(c, X(s, color=DIM, size=40).move_to(c)))
        lamps.s = LAMPS

        def lever_at(k):
            stem = Line([0, 0, 0], [0, 0.95, 0]).set_stroke(LILAC, 6)
            knob = Circle(radius=0.15).set_stroke(LILAC, 3).set_fill(LILAC, 1).move_to([0, 0.95, 0])
            foot = RoundedRectangle(corner_radius=0.05, width=0.4, height=0.16).set_stroke(LILAC, 2).set_fill(LILAC, 0.5)
            return VGroup(stem, knob, foot).shift([kx(k), TY, 0])

        lever = lever_at(1)
        self.at("w:n to the k")
        self.play(FadeIn(board), FadeIn(lamps), Create(track), Create(marks), FadeIn(knum), FadeIn(post), FadeIn(dlab),
                  FadeIn(lever, shift=0.2 * DOWN), run_time=0.8)

        def slide(k):
            return lever.animate.move_to(lever_at(k))

        def light(k):
            anims = []
            for lamp, s in zip(lamps, LAMPS):
                on = s in HOLDS[k]
                anims += [lamp[0].animate.set_stroke(GREEN if on else SLATE, 3 if on else 2)
                          .set_fill(interpolate_color(ManimColor(BG), ManimColor(GREEN), 0.28) if on else BG, 1),
                          lamp[1].animate.set_color(GREEN if on else DIM)]
            return anims

        def readout(k):
            v = {4: "0.04", 3: "4", 2: "400"}[k]
            return X(rf"\frac{{p(100)}}{{100^{k}}} \approx {v}", color=TEAL, size=42).move_to([2.55, -2.45, 0],
                                                                                              aligned_edge=LEFT)

        self.at("w:k equal to four")
        self.play(slide(4), run_time=0.7)
        rd = readout(4)
        self.at("w:zero point zero four")
        self.play(FadeIn(rd, shift=0.15 * UP), run_time=0.5)
        self.at("w:little o")
        self.play(*light(4), run_time=0.5)

        # ---- s3 · k = 3: on the post, Theta; k = 2: little omega
        self.at("w:k equal to three")
        self.play(slide(3), run_time=0.7)
        self.at("w:about four")
        r3 = readout(3)
        self.play(ReplacementTransform(rd, r3), run_time=0.5)
        rd = r3
        self.at("w:theta")
        self.play(*light(3), run_time=0.5)
        self.at("w:k equal to two")
        self.play(slide(2), run_time=0.7)
        self.at("w:four hundred")
        r2 = readout(2)
        self.play(ReplacementTransform(rd, r2), run_time=0.5)
        rd = r2
        self.at("w:little omega")
        self.play(*light(2), run_time=0.5)

        # ---- s4 · polynomially bounded: O(n^k) for some k; the growth rail's debut
        bar = RoundedRectangle(corner_radius=0.08, width=kx(5) - kx(1) + 1.0, height=0.14).set_stroke(width=0)
        bar.set_fill(TEAL, 0.85).move_to([(kx(1) + kx(5)) / 2, TY + 0.42, 0])
        blab = mixed("$O(n^k)$", " for some ", "$k$", size=28, color=TEAL).next_to(bar, UP, buff=0.12)
        self.at("w:polynomially")
        self.play(FadeOut(lever), GrowFromEdge(bar, LEFT), FadeIn(blab), run_time=0.8)

        rail = GrowthRail("F05")
        self.add(rail)
        self.at("w:some constant")
        self.play(rail.slide_in(0.5))
        self.play(rail.click(*RAIL_PLACED["F05"]), run_time=self.fit(1.2, self.tm["duration"] + 0.25))
        self.finish()
