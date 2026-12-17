import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *


class F39(Base):
    """S19.1 Sixteen answers. The sixteen tiles return green with a tick, each gets its ring back; the title."""

    def construct(self):
        def gtile(n):
            t = tile(n, side=0.86, color=GREEN, num_color=INK, size=24)
            t[0].set_fill("#1d2a24", 1)
            t[1].shift(0.12 * UP)
            ok = check(s=0.2).move_to(t[0].get_center() + 0.2 * DOWN)
            return VGroup(t, ok)
        tiles = VGroup(*[gtile(i + 1) for i in range(16)]).arrange_in_grid(rows=4, cols=4, buff=0.22)
        tiles.move_to([-3.3, -0.2, 0])
        self.at("0.16s")
        self.play(LaggedStart(*[FadeIn(t, scale=0.8) for t in tiles], lag_ratio=0.06), run_time=1.2)
        rings = VGroup(*[Circle(radius=0.5).set_stroke(AMBER, 2.5).set_fill(opacity=0).move_to(t) for t in tiles])
        cap = note("its four seconds", size=22, color=AMBER).next_to(tiles, DOWN, buff=0.3)
        self.at("3.28s")
        self.play(LaggedStart(*[Create(r) for r in rings], lag_ratio=0.1), FadeIn(cap), run_time=1.4)

        # s2: the grid dims; the title card with the ring as its logo
        c = np.array([3.2, 1.0, 0])
        track = Circle(radius=0.7).set_stroke(HAIR, 10).move_to(c)
        four = N("4", size=40, color=AMBER).move_to(c)
        arc0 = Arc(radius=0.7, start_angle=PI / 2, angle=0.3 * TAU, arc_center=c).set_stroke(AMBER, 10)
        t1 = T("Pause and Plot", size=50, color=INK, weight=BOLD).move_to(c + 1.45 * DOWN)
        t2 = T("In the Plane", size=32, color=SLATE).next_to(t1, DOWN, buff=0.2)
        self.at("4.96s")
        veil = Rectangle(width=5.6, height=5.6).set_stroke(width=0).set_fill(BG, 0.72).move_to(tiles)
        self.play(FadeIn(veil), FadeIn(VGroup(track, arc0, four, t1, t2), shift=0.2 * UP),
                  run_time=0.6)
        arc = Arc(radius=0.7, start_angle=PI / 2, angle=TAU - 1e-3, arc_center=c).set_stroke(AMBER, 10)
        self.at("6.56s")
        self.play(ReplacementTransform(arc0, arc), run_time=0.5)
        self.finish()
