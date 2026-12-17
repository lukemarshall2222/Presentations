import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F01(Base):
    """S0.1 How this works: the seven tiles on a circle; the four steps as the four quarters of the ring,
    with a quick demo count."""

    def construct(self):
        title = T("Pause and Map", size=40, color=INK, weight=BOLD).move_to([0, 3.3, 0])
        sub = T("Round Coordinates", size=24, color=SLATE).next_to(title, DOWN, buff=0.12)
        tiles = Tiles7()
        self.at("0.24s")
        self.play(Write(title), FadeIn(sub), LaggedStart(*[FadeIn(t, scale=0.85) for t in tiles], lag_ratio=0.12),
                  run_time=self.fit(1.1, "1.44s"))
        self.at("1.44s")
        self.play(*[tiles.box(k).animate.set_stroke(BLUE, 3) for k in range(3)], run_time=0.5)
        self.at("2.92s")
        self.play(*[tiles.box(k).animate.set_stroke(TEAL, 3) for k in range(3, 6)], run_time=0.5)
        self.at("6.00s")
        self.play(tiles.box(6).animate.set_stroke(LILAC, 3), run_time=0.5)
        pz = X("p(z) = 0", color=LILAC, size=30).move_to(tiles.box(6).get_center() + 0.08 * DOWN)
        self.at("7.20s")
        self.play(Write(pz), run_time=self.fit(0.6, "s1"))

        # s1: the ring, large, in the circle's middle; its four quarters are the four steps
        c = TILE_C
        R = 0.8
        ring, v = ring_parts(c, radius=R, width=10, digit_size=40)
        track, arc, num = ring
        self.at("s1")
        self.play(VGroup(tiles, pz).animate.set_opacity(0.3), Create(track), run_time=0.7)
        lq = T("the question", size=20, color=INK).move_to(c + np.array([0, R + 0.42, 0]))
        lt = T("4 s to try", size=20, color=AMBER)
        lt.move_to(c + np.array([R + 0.3 + lt.width / 2, 0.42, 0]))
        la = T("the answer", size=20, color=INK).move_to(c + np.array([0, -R - 0.42, 0]))
        lw = T("in plain words", size=20, color=INK)
        lw.move_to(c + np.array([-R - 0.3 - lw.width / 2, 0.42, 0]))
        self.at("9.20s")
        self.play(FadeIn(lq, shift=0.1 * DOWN), run_time=0.5)
        # on "four": the right quarter's label, and the quick demo count (4, 3, 2, 1 in 1.6 s, no ticks)
        self.at("10.92s")
        self.add(arc, num)
        self.play(FadeIn(lt, shift=0.1 * LEFT, rate_func=lambda t: smooth(min(1.0, 4 * t))),
                  v.animate(rate_func=linear).set_value(0), run_time=1.6)
        self.remove(arc, num)

        # s2: pause, then the answer and the words; an arrow once round through the four labels
        bars = VGroup(*[RoundedRectangle(corner_radius=0.05, width=0.16, height=0.62) for _ in range(2)]).arrange(RIGHT, buff=0.16)
        bars.set_stroke(width=0).set_fill(AMBER, 1).move_to(c)
        self.at("13.56s")
        self.play(FadeIn(bars, scale=0.7), run_time=0.5)
        self.at("15.72s")
        self.play(FadeIn(la, shift=0.1 * UP), FadeIn(lw, shift=0.1 * RIGHT), run_time=0.6)
        Ra = R + 0.2
        arcs = VGroup()
        for k in range(4):
            a0 = PI / 2 - k * PI / 2 - 0.2
            a1 = a0 - PI / 2 + 0.4
            arcs.add(Arc(radius=Ra, start_angle=a0, angle=a1 - a0, arc_center=c).set_stroke(SLATE, 2.2)
                     .add_tip(tip_length=0.14, tip_width=0.14))
        self.at("16.64s")
        self.play(Succession(*[Create(a, rate_func=linear) for a in arcs]), run_time=0.6)
        self.finish()
