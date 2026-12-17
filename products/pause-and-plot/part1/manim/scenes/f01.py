import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *


class F01(Base):
    """S0.1 How this works. Sixteen tiles; tile 1 unfolds into the four-step strip; a 1-second demo ring."""

    def construct(self):
        tiles = VGroup(*[tile(i + 1) for i in range(16)]).arrange_in_grid(rows=2, cols=8, buff=0.16)
        tiles.move_to([0, 0.45, 0])
        title = T("Pause and Plot", size=56, color=INK, weight=BOLD).move_to([0, 2.35, 0])
        sub = T("In the Plane", size=34, color=SLATE).move_to([0, 1.6, 0])
        self.at("0.16s")
        self.play(LaggedStart(*[FadeIn(t, shift=0.15 * UP) for t in tiles], lag_ratio=0.06), run_time=1.3)
        self.at("1.60s")
        self.play(Write(title), run_time=0.6)
        self.at("2.32s")
        self.play(FadeIn(sub, shift=0.15 * UP), run_time=0.5)

        # s1: tile 1 lifts and widens into a strip of four stations
        W, H, gap = 2.45, 1.55, 0.72
        xs = [(-1.5 * (W + gap)) + i * (W + gap) for i in range(4)]
        y = -1.45
        st = VGroup(*[RoundedRectangle(corner_radius=0.16, width=W, height=H).set_stroke(SLATE, 1.8).set_fill(GRID, 1)
                      .move_to([x, y, 0]) for x in xs])
        arrows = VGroup(*[Arrow([xs[i] + W / 2 + 0.05, y, 0], [xs[i + 1] - W / 2 - 0.05, y, 0], buff=0, color=SLATE,
                                stroke_width=4, max_tip_length_to_length_ratio=0.4, tip_length=0.18) for i in range(3)])
        strip = VGroup(st, arrows)
        self.at("3.52s")
        self.play(ReplacementTransform(tiles[0].copy(), strip), tiles.animate.set_opacity(0.3), run_time=0.8)
        nums = VGroup(*[N(str(i + 1), size=20, color=DIM).move_to(st[i].get_corner(UL) + np.array([0.22, -0.2, 0]))
                        for i in range(4)])
        self.add(nums)
        q = T("the question", size=24, color=INK).move_to(st[0])
        self.at("4.80s")
        self.play(FadeIn(q), run_time=0.4)
        c = st[1].get_center() + 0.22 * UP
        r_track = Circle(radius=0.3).set_stroke(HAIR, 5).move_to(c)
        v = ValueTracker(1.0)
        r_arc = always_redraw(lambda: Arc(radius=0.3, start_angle=PI / 2, angle=max(v.get_value(), 1e-4) * TAU,
                                          arc_center=c).set_stroke(AMBER, 5))
        r_num = always_redraw(lambda: N(str(max(1, math.ceil(4 * v.get_value() - 1e-6))), size=20, color=AMBER).move_to(c))
        fours = T("4 s", size=22, color=AMBER).next_to(r_track, RIGHT, buff=0.18)
        self.at("6.28s")
        self.play(FadeIn(VGroup(r_track, r_arc, r_num, fours)), run_time=0.4)
        cap = T("quiet: try it", size=22, color=INK).move_to(st[1].get_center() + 0.45 * DOWN)
        self.at("7.04s")
        self.play(FadeIn(cap), run_time=0.4)

        # s2: one quick demo count, 4 -> 1 in 1.0 s
        demo = note("demo: the real one takes 4 s", size=20).next_to(st[1], DOWN, buff=0.18)
        self.at("8.92s")
        for k in range(4):
            self.sfx("tick", 0.25 * k, gain=-16)
        self.play(v.animate.set_value(0.25), FadeIn(demo), run_time=1.0, rate_func=linear)
        r_arc.clear_updaters(); r_num.clear_updaters()
        a = T("the answer", size=24, color=INK).move_to(st[2])
        w = T("in plain words", size=24, color=INK).move_to(st[3])
        self.at("11.68s")
        self.play(FadeIn(a), FadeIn(w), run_time=0.5)
        self.finish()
