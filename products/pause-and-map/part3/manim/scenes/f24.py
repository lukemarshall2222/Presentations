import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F24(Base):
    """S11.1 Seven answers. The seven tiles from S0-1 (callback), filled with their answers; the quick count (callback);
    the title under the ring."""

    def construct(self):
        tiles = Tiles7()
        for k in range(3):
            tiles.box(k).set_stroke(BLUE, 3)
        for k in range(3, 6):
            tiles.box(k).set_stroke(TEAL, 3)
        tiles.box(6).set_stroke(LILAC, 3)
        ring, v = ring_parts(TILE_C, radius=0.8, width=10, digit_size=40)
        track, arc, num = ring
        self.at("s1")
        self.play(FadeIn(tiles), Create(track), run_time=self.fit(0.3, "0.48s", margin=0))

        def in_tile(k, m, dy=-0.05):
            return m.move_to(tiles.box(k).get_center() + np.array([0, dy, 0]))
        ans = []
        ans.append(in_tile(0, X(r"0 < \theta < \pi", size=26, color=INK)))
        ans.append(in_tile(1, VGroup(X(r"r < 1", size=24, color=INK), X(r"0 < \theta < \tfrac{\pi}{2}", size=24, color=INK)).arrange(DOWN, buff=0.04)))
        ell = Ellipse(width=0.9, height=0.62).set_stroke(AMBER, 2.5)
        foc = Dot(ell.get_center() + 0.225 * RIGHT, radius=0.05, color=AMBER)
        ans.append(in_tile(2, VGroup(ell, foc)))
        ans.append(in_tile(3, VGroup(T("i–b · ii–c", size=17, color=INK), T("iii–a · iv–d", size=17, color=INK)).arrange(DOWN, buff=0.05)))
        t5 = VGroup(X(r"\cos(\varphi_2-\varphi_1)", size=22, color=INK), X(r"-\ \dots", size=22, color=INK)).arrange(DOWN, buff=0.12, aligned_edge=LEFT)
        ans.append(in_tile(4, t5, dy=-0.1))
        for k, a in enumerate(ans):
            assert a.width <= tiles.box(k).width - 0.3, f"tile {k + 1} answer too wide"
        L = 0.38
        cone = VGroup(Polygon(ORIGIN, [-L * 0.82, L, 0], [L * 0.82, L, 0]), Polygon(ORIGIN, [-L * 0.82, -L, 0], [L * 0.82, -L, 0]))
        cone.set_stroke(AMBER, 2).set_fill(AMBER, 0.25)
        ans.append(in_tile(5, cone))
        ans.append(in_tile(6, X("p(z) = 0", size=26, color=INK)))
        oks = [check(s=0.2).move_to(tiles.box(k).get_corner(UR) + np.array([-0.2, -0.18, 0])) for k in range(7)]
        self.at("0.48s")
        self.play(LaggedStart(*[AnimationGroup(FadeIn(a, scale=0.8), Create(o)) for a, o in zip(ans, oks)], lag_ratio=0.12),
                  run_time=1.0)
        # s2: go back to its four seconds
        t3 = VGroup(tiles[2], ans[2], oks[2])
        fe = note("for example", size=16).next_to(tiles.box(2), DOWN, buff=0.06)
        self.at("3.20s")
        self.play(t3.animate.shift(0.15 * UP), FadeIn(fe), run_time=0.4)
        self.at("3.68s")
        self.add(arc, num)
        self.play(v.animate.set_value(0), run_time=1.6, rate_func=linear)
        self.remove(arc, num)
        title = VGroup(T("Pause and Map", size=28, color=INK, weight=BOLD), T("Round Coordinates", size=20, color=SLATE)).arrange(DOWN, buff=0.08)
        title.next_to(track, DOWN, buff=0.14)
        self.at("6.24s")
        self.play(FadeIn(title, shift=0.1 * UP), run_time=0.6)
        self.finish()
