"""F32 · Your turn: the smallest n (S8.1). Device: two columns of stacked chips, rebuilt for each n."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

BASE_Y = -2.45        # the table the chips stack on
CHIP_H = 0.105        # one chip = a thousand steps
CHIP_W = 1.15
XB, XR = -0.2, 2.2    # blue column (100 n^2), red column (2^n)
TOP_Y = 2.0          # the ghost column is cut off here


class F32(Base):
    def construct(self):
        hb = X(r"100n^2", color=BLUE, size=52).move_to([XB, 2.45, 0])
        hr = X(r"2^n", color=RED, size=52).move_to([XR, 2.45, 0]).align_to(hb, DOWN)
        self.at("w:hundred")
        self.play(Write(hb), run_time=0.8)
        self.at("w:two")
        self.play(Write(hr), run_time=0.6)

        self.at("w:faster")
        q = mixed("Smallest n with ", r"$100n^2 < 2^n$", "?", size=30, color=INK)
        qc = card(q, pad=0.24, color=SLATE)
        qc.move_to([-SAFE_X + qc.width / 2 + 0.1, -2.55, 0])
        self.play(FadeIn(qc, shift=0.2 * UP), run_time=self.fit(0.6, "s1"))

        # s1 · the pause
        self.at("s1")
        ring = self.ring()
        self.play(FadeIn(ring), run_time=0.5)
        self.countdown()

        # s2 · n = 14: the table, then the two columns, one chip per thousand steps
        self.at("w:fourteen")
        table = Line([XB - 0.75, BASE_Y, 0], [XR + 1.2, BASE_Y, 0]).set_stroke(SLATE, 3)
        nlab = X(r"n = 14", color=INK, size=52).move_to([-4.3, 0.3, 0])
        unit = note("one chip = 1,000 steps").next_to(table, DOWN, buff=0.14)
        self.play(FadeOut(ring), FadeOut(qc, run_time=0.35), Create(table), Write(nlab), FadeIn(unit), run_time=0.7)
        self.at("w:nineteen")
        colb = self.column(19600, BLUE, XB)
        rb = N("19,600", size=28, color=BLUE).next_to(colb, LEFT, buff=0.25).align_to(colb, UP)
        self.play(LaggedStart(*[FadeIn(c, shift=0.4 * DOWN) for c in colb], lag_ratio=0.12, run_time=1.4),
                  FadeIn(rb, run_time=1.4))
        self.at("w:sixteen")
        colr = self.column(16384, RED, XR)
        rr = N("16,384", size=28, color=RED).next_to(colr, RIGHT, buff=0.25).align_to(colr, UP)
        self.play(LaggedStart(*[FadeIn(c, shift=0.4 * DOWN) for c in colr], lag_ratio=0.12, run_time=1.4),
                  FadeIn(rr, run_time=1.4))
        self.at("w:slower")
        x1 = cross(s=0.42).next_to(colb, UP, buff=0.22)
        self.play(Create(x1), run_time=0.4)

        # s3 · n = 15: blue grows a little, red doubles and overtakes
        self.at("w:fifteen")
        self.play(FadeOut(x1), Transform(nlab, X(r"n = 15", color=INK, size=52).move_to(nlab)), run_time=0.5)
        self.at("w:twenty-two")
        colb2 = self.column(22500, BLUE, XB)
        rb2 = N("22,500", size=28, color=BLUE).next_to(colb2, LEFT, buff=0.25).align_to(colb2, UP)
        extra = colb2[len(colb):]
        colb_top = colb2[len(colb) - 1]
        self.play(Transform(colb[-1], colb_top),
                  LaggedStart(*[FadeIn(c, shift=0.4 * DOWN) for c in extra], lag_ratio=0.2),
                  Transform(rb, rb2), run_time=0.8)
        self.at("w:thirty-two")
        colr2 = self.column(32768, RED, XR)
        rr2 = N("32,768", size=28, color=RED).next_to(colr2, RIGHT, buff=0.25).align_to(colr2, UP)
        extra_r = colr2[len(colr):]
        self.play(Transform(colr[-1], colr2[len(colr) - 1]),
                  LaggedStart(*[FadeIn(c, shift=0.4 * DOWN) for c in extra_r], lag_ratio=0.06),
                  Transform(rr, rr2), run_time=1.3)

        # a ghost of n = 16 flickers behind: the red column doubles again, past the top
        self.at("w:stays")
        ghost = self.column(65536, RED, XR, cap=TOP_Y).set_opacity(0.0)
        gl = N("n = 16: 65,536", size=24, color=RED).set_opacity(0.0)
        gl.next_to(ghost, RIGHT, buff=0.25).align_to(ghost, UP)
        self.bring_to_back(ghost)
        self.play(ghost.animate(rate_func=there_and_back).set_fill(opacity=0.12).set_stroke(opacity=0.45),
                  gl.animate(rate_func=there_and_back).set_opacity(0.8), run_time=1.6)
        self.remove(ghost, gl)

        self.at("w:fifteen#2")
        ok = check(s=0.42).next_to(colb, UP, buff=0.2).shift(0.12 * UP)
        box = boxed(nlab, color=AMBER)
        self.play(Create(ok), nlab.animate.set_color(AMBER), Create(box), run_time=self.fit(0.8, self.tm["duration"], margin=0.0))
        self.finish()

    def column(self, steps, col, x, cap=None):
        """A stack of chips, one per thousand steps; the last chip is partial."""
        full, part = divmod(steps, 1000)
        chips = VGroup()
        y = BASE_Y
        heights = [CHIP_H] * full + ([CHIP_H * part / 1000] if part else [])
        for h in heights:
            if cap is not None and y + h > cap:
                break
            r = RoundedRectangle(corner_radius=min(0.03, h / 2.2), width=CHIP_W, height=h * 0.86)
            r.set_stroke(col, 1.4).set_fill(col, 0.32)
            r.move_to([x, y + h / 2, 0])
            chips.add(r)
            y += h
        return chips
