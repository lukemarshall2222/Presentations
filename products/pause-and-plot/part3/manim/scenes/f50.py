import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F50(Base):
    """S25.1 Twenty answers. Twenty answer tiles filling a 4 x 5 grid; the title with the ring as its logo."""

    def construct(self):
        def style(n):
            if n <= 5:
                return GOLD, 0.3
            if n <= 8:
                return GOLD, 0.0
            if n <= 13:
                return LILAC, 0.25
            return TEAL, 0.22

        tiles = VGroup()
        for n in range(1, 21):
            c, op = style(n)
            b = RoundedRectangle(corner_radius=0.12, width=1.55, height=0.95).set_stroke(c, 2.5).set_fill(c, op)
            t = VGroup(N(str(n), size=28, color=INK), check(s=0.24)).arrange(RIGHT, buff=0.18)
            tiles.add(VGroup(b, t.move_to(b)))
        tiles.arrange_in_grid(rows=4, cols=5, buff=(0.3, 0.25)).move_to([0, 0.05, 0])
        self.at("0.72s")
        self.play(LaggedStart(*[FadeIn(t, scale=0.85) for t in tiles], lag_ratio=0.05 / 0.06), run_time=1.3)
        t8 = tiles[7]
        fe = note("for example", size=22).next_to(tiles, DOWN, buff=0.15)
        self.at("2.08s")
        self.play(t8.animate.shift(0.18 * UP).scale(1.08), FadeIn(fe), run_time=0.4)
        back = RoundedRectangle(corner_radius=0.12, width=t8[0].width, height=t8[0].height).set_stroke(AMBER, 2.5).set_fill(BG, 1).move_to(t8)
        v = ValueTracker(1.0)
        rg = ring_mob(v, c=t8.get_center(), r=0.3, w=5, digits=False)
        self.at("3.20s")
        self.play(t8.animate.stretch(0.02, 0), run_time=0.2)
        back.stretch(0.02, 0)
        rg.stretch(0.02, 0)
        self.remove(t8)
        self.add(back, rg)
        self.play(back.animate.stretch(50, 0), rg.animate.stretch(50, 0), run_time=0.2)
        four = N("4", size=24, color=AMBER).move_to(back)
        self.at("3.88s")
        self.play(FadeIn(four), run_time=0.3)
        title = VGroup(T("Pause and Plot", size=60, color=INK, weight=BOLD), T("Volumes and Matrices", size=36, color=PAPER))
        title.arrange(DOWN, buff=0.25, aligned_edge=LEFT)
        title.move_to([0.65, 0.1, 0])
        logo = ring_mob(ValueTracker(1.0), c=title.get_left() + np.array([-1.1, 0, 0]), r=0.55, w=9, digits=False)
        self.at("4.96s")
        self.play(FadeOut(VGroup(*[t for t in tiles if t is not t8], back, rg, four, fe)), run_time=0.5)
        self.play(FadeIn(logo), Write(title), run_time=1.1)
        self.finish()
