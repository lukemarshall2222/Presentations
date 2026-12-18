"""F01 · The race (S0.1). Device: the race clock."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *


class F01(Base):
    def construct(self):
        # the dock and the cabinets, plates blank
        a, b = cabinets(y=-0.45, gap=9.4, scale=1.0)
        dock = Line([-SAFE_X, a.body.get_bottom()[1], 0], [SAFE_X, a.body.get_bottom()[1], 0]).set_stroke(HAIR, 3)
        self.play(Create(dock), run_time=self.fit(0.4, "w:computers"))
        self.at("w:computers")
        self.play(FadeIn(a, shift=0.4 * DOWN), FadeIn(b, shift=0.4 * DOWN), run_time=0.7)

        # a pallet of number cells, 10^7, splits into two and slides into each hatch
        self.at("w:ten million")
        def pallet():
            cells = VGroup(*[RoundedRectangle(corner_radius=0.04, width=0.36, height=0.36)
                             .set_stroke(BLUE, 1.6).set_fill(BLUE, 0.14) for _ in range(12)]).arrange_in_grid(3, 4, buff=0.05)
            board = RoundedRectangle(corner_radius=0.06, width=cells.width + 0.24, height=cells.height + 0.42)
            board.set_stroke(KRAFT, 2).set_fill(KRAFT, 0.18)
            cells.move_to(board).shift(0.08 * UP)
            tag = X(r"10^7", color=INK, size=22).next_to(cells, DOWN, buff=0.04)
            return VGroup(board, cells, tag)
        p = pallet().move_to([0, 1.4, 0])
        self.play(FadeIn(p, shift=0.3 * DOWN), run_time=0.45)
        p2 = p.copy()
        self.add(p2)
        self.play(p.animate.scale(0.5).move_to(a.hatch.get_center() + 0.55 * UP),
                  p2.animate.scale(0.5).move_to(b.hatch.get_center() + 0.55 * UP), run_time=0.8)
        self.play(p.animate.scale(0.2).move_to(a.hatch).set_opacity(0),
                  p2.animate.scale(0.2).move_to(b.hatch).set_opacity(0), run_time=0.35)
        self.remove(p, p2)

        # s1 · A's plate, lamps and card
        self.at("w:thousand")
        pa = a.plate_label(r"10^{10}")
        self.play(Write(pa), a.lamps_on(), run_time=0.8)
        self.at("w:craftiest")
        ca = a.make_card("hand-tuned\nmachine code", size=18)
        self.play(FadeOut(a.door), FadeIn(ca, shift=0.9 * DOWN), run_time=0.6)

        # s2 · B's plate, lamp, card and the chipped gear
        self.at("w:slow")
        pb = b.plate_label(r"10^{7}")
        self.play(Write(pb), b.lamps_on(), run_time=0.8)
        self.at("w:average")
        cb = b.make_card("high-level language", size=18)
        self.play(FadeOut(b.door), FadeIn(cb, shift=0.9 * DOWN), run_time=0.6)
        self.at("w:poor compiler")
        gear = self.gear().scale(0.32).next_to(b.body, LEFT, buff=0.3).align_to(b.plate, UP)
        self.play(SpinInFromNothing(gear), run_time=0.6)
        gl = T("poor compiler", size=15, color=DIM).next_to(gear, DOWN, buff=0.08)
        clock = RaceClock(r=2.0).move_to([0, 0.15, 0])
        self.play(FadeIn(gl), FadeIn(clock, scale=0.9), run_time=self.fit(0.6, "s3"))

        # s3 · the race clock
        self.at("w:finishes")
        self.play(clock.sweep("B", 19.4, run_time=0.9))
        rb = N("19.4 min", size=24, color=TEAL).next_to(b.letter, RIGHT, buff=0.3)
        ok = check(s=0.26).next_to(rb, RIGHT, buff=0.12)
        self.play(b.lamps[0].animate.set_fill(GREEN, 1).set_stroke(GREEN), FadeIn(rb), Create(ok), run_time=0.45)
        self.at("w:takes")
        ra = N("", size=24, color=SLATE)
        stop = self.key_time("w:half") + 0.35
        self.play(clock.sweep("A", 5.56 * 60, run_time=stop - self.now, rate_func=linear))
        ra = N("5.56 h", size=24, color=PAPER).next_to(a.letter, LEFT, buff=0.3)
        self.play(FadeIn(ra, shift=0.15 * UP), clock.hands["A"].animate.set_stroke(RED), run_time=0.4)
        self.finish()

    def gear(self, teeth=10):
        pts = []
        for k in range(teeth * 2):
            r = 1.0 if k % 2 == 0 else 0.78
            if k == 4:
                r = 0.84                     # the chipped tooth
            a0 = TAU * k / (teeth * 2)
            a1 = TAU * (k + 1) / (teeth * 2)
            pts += [[r * math.cos(a0), r * math.sin(a0), 0], [r * math.cos(a1), r * math.sin(a1), 0]]
        g = Polygon(*pts).set_stroke(SLATE, 3).set_fill(GRID, 1)
        return VGroup(g, Circle(radius=0.28).set_stroke(SLATE, 3).set_fill(BG, 1))
