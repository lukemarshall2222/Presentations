"""F10 · Your turn: the same function (S3.3, Problem 3-2(e); pause beat). Device: two trails of lilac steps that end
on 27."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

lg = math.log2
# the outline's numbers: c = 3, n = 8: lg 8 = 3, 3^{lg 8} = 3^3 = 27, 8^{lg 3} = 2^{3 lg 3} = 3^3 = 27
assert lg(8) == 3 and 3 ** lg(8) == 27 and abs(8 ** lg(3) - 27) < 1e-9 and abs(2 ** (3 * lg(3)) - 27) < 1e-9
# n^{lg c} = c^{lg n} for every c > 1 and n >= 1: the same function, so O, Omega, Theta hold and o, omega don't
assert all(abs(n ** lg(c) / c ** lg(n) - 1) < 1e-9 for c in (1.5, 3, 10, 77) for n in (1, 2, 8, 1000, 10 ** 6))
LAMPS = ["O", "o", r"\Omega", r"\omega", r"\Theta"]
HOLDS = {"O", r"\Omega", r"\Theta"}

XL, XR, XM = -3.2, 2.2, -0.5      # the two functions' x, and the middle


def step(tex, x, y, color=INK):
    """A lilac step plate carrying one line of a trail."""
    t = X(tex, color=color, size=38)
    plate = RoundedRectangle(corner_radius=0.12, width=t.width + 0.44, height=t.height + 0.24)
    plate.set_stroke(LILAC, 2).set_fill(interpolate_color(ManimColor(BG), ManimColor(LILAC), 0.12), 1)
    g = VGroup(plate, t.move_to(plate)).move_to([x, y, 0])
    g.text = t
    return g


def link(a, b):
    return Arrow(a.get_bottom(), b.get_top(), buff=0.05, color=LILAC, stroke_width=3.5,
                 max_tip_length_to_length_ratio=0.35)


class F10(Base):
    def construct(self):
        # ---- the two functions, the empty answer row and the question card
        f1 = X(r"n^{\lg c}", color=BLUE, size=64).move_to([XL, 2.2, 0])
        f2 = X(r"c^{\lg n}", color=BLUE, size=64).move_to([XR, 2.2, 0])
        self.at("w:n to the power")
        self.play(Write(f1), run_time=self.fit(1.2, "w:with"))
        self.at("w:log n")
        self.play(Write(f2), run_time=0.7)

        cells = VGroup()
        for i, s in enumerate(LAMPS):
            box = RoundedRectangle(corner_radius=0.12, width=0.82, height=0.72).set_stroke(SLATE, 2).set_fill(GRID, 1)
            box.move_to([-0.9 + i * 1.08, -2.3, 0])
            cells.add(VGroup(box, X(s, color=DIM, size=40).move_to(box)))
        qc = question_card("Which hold?")
        self.at("w:theta")
        self.play(LaggedStart(*[FadeIn(c, shift=0.1 * UP) for c in cells], lag_ratio=0.12), FadeIn(qc), run_time=0.7)

        # ---- s1 · pause: only the ring moves
        ring = self.ring()
        self.at("w:turn")
        self.play(FadeIn(ring), run_time=0.4)
        self.countdown()

        # ---- s2 · they're the same function: a log rule
        eq = X("=", color=AMBER, size=64).move_to([XM, 2.2, 0])
        self.at("s2")
        self.play(FadeOut(ring), run_time=0.3)
        self.at("w:same function")
        self.play(FadeIn(eq, scale=0.6), run_time=0.5)
        rule = X(r"a^{\log_b c} = c^{\log_b a}", size=38).move_to([XM, 1.3, 0])
        self.at("w:c to the log a")
        self.play(Write(rule), run_time=0.8)

        # ---- s3 · c = 3, n = 8: two trails of steps, each ending on 27
        tag = X(r"c = 3,\ n = 8", color=TEAL, size=36).move_to([XM, 0.45, 0])
        L0, R0 = step(r"8^{\lg 3}", XL, 0.45, BLUE), step(r"3^{\lg 8}", XR, 0.45, BLUE)
        self.at("w:n equals eight")
        self.play(FadeIn(tag), FadeIn(L0, shift=0.15 * DOWN), FadeIn(R0, shift=0.15 * DOWN), run_time=0.7)

        R1, R2 = step(r"\lg 8 = 3", XR, -0.45), step(r"3^3 = 27", XR, -1.35)
        L1, L2 = step(r"= 2^{3\lg 3}", XL, -0.45), step(r"= 3^3 = 27", XL, -1.35)
        self.at("w:log of eight")
        self.play(GrowArrow(link(R0, R1)), FadeIn(R1, shift=0.1 * DOWN), run_time=0.5)
        self.at("w:twenty-seven")
        self.play(GrowArrow(link(R1, R2)), FadeIn(R2, shift=0.1 * DOWN), run_time=0.5)
        self.at("w:eight to the log")
        self.play(GrowArrow(link(L0, L1)), FadeIn(L1, shift=0.1 * DOWN), run_time=0.5)
        self.at("w:twenty-seven too")
        self.play(GrowArrow(link(L1, L2)), FadeIn(L2, shift=0.1 * DOWN), run_time=0.5)

        # the two 27s slide together into one
        twl, twr = L2.text[0][-2:], R2.text[0][-2:]
        one = X("27", color=AMBER, size=46).move_to([XM, -1.35, 0])
        cl, cr = twl.copy(), twr.copy()
        self.play(Transform(cl, one.copy()), Transform(cr, one.copy()), run_time=self.fit(0.7, "s4"))
        self.remove(cl, cr)
        self.add(one)

        # ---- s4 · O, Omega and Theta hold; o and omega don't
        def verdict(names, ok):
            anims = []
            for (box, lab), s in zip(cells, LAMPS):
                if s in names:
                    c = GREEN if ok else RED
                    anims += [box.animate.set_stroke(c, 3).set_fill(interpolate_color(ManimColor(BG), ManimColor(c), 0.3), 1),
                              lab.animate.set_color(c)]
                    mark = (check(s=0.26) if ok else cross(s=0.22)).next_to(box, DOWN, buff=0.12)
                    anims.append(Create(mark))
            return anims

        self.at("w:theta hold")
        self.play(*verdict(HOLDS, True), run_time=0.6)
        self.at("w:don't")
        self.play(*verdict(set(LAMPS) - HOLDS, False), run_time=self.fit(0.6, self.tm["duration"] + 0.25))
        self.finish()
