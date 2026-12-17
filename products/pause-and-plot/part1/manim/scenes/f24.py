import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from f23 import question, Pic, F_AT


class F24(Base):
    """S11.2 W: scale by -1. Showpiece: Homotopy. The input is scaled through the origin to its mirror image;
    its output bar follows, through 0 to -100."""

    def construct(self):
        Q = question()
        p0 = Q["pic"]
        self.add(Q["box"], p0.axis, p0.ticks, p0.arrow, p0.bar, p0.barl, Q["tag"], Q["spot"], Q["q"], Q["l1"])
        p = Pic([-2.6, -0.4, 0], 4.6, 0.017)
        spot = Circle(radius=0.1).set_stroke(AMBER, 3).move_to(p.x(0.5))
        moves = [ReplacementTransform(a, b) for a, b in ((p0.axis, p.axis), (p0.ticks, p.ticks), (p0.arrow, p.arrow), (p0.bar, p.bar),
                                                         (p0.barl, p.barl), (Q["spot"], spot))]
        self.open_work("0.16s", Q["box"], [Q["tag"], Q["q"], Q["l1"]], r"$f$ is linear and $f(-0.5, 0) = 100$. Find $f(0.5, 0)$.",
                       "A", "linear functions", moves=moves)
        RX = 1.6
        e1 = X("(0.5, 0)", "=", "-1", r"\cdot(-0.5, 0)", size=40, color=INK).move_to([RX, 1.45, 0], aligned_edge=LEFT)
        e1[2].set_color(AMBER)
        self.at("1.92s")
        self.play(Write(e1), run_time=0.8)
        e2 = X("f(0.5, 0)", "=", "-1", r"\cdot f(-0.5, 0)", size=40, color=INK).move_to([RX, 0.65, 0], aligned_edge=LEFT)
        e2[2].set_color(AMBER)
        self.at("5.52s")
        self.play(Write(e2), run_time=0.6)

        # Homotopy, the video's only one: s = 1 - 2t for both
        x0, y0 = p.O[0], p.O[1]
        xc = p.bar.get_center()[0]

        def h_arrow(x, y, z, t):
            s = 1 - 2 * t
            return np.array([x0 + (x - x0) * s, y, z])

        def h_bar(x, y, z, t):
            s = 1 - 2 * t
            return np.array([x0 + (xc - x0) * s + (x - xc), y0 + (y - y0) * s, z])
        self.at("6.16s")
        self.play(Homotopy(h_arrow, p.arrow), Homotopy(h_bar, p.bar), FadeOut(p.barl, rate_func=squish_rate_func(smooth, 0, 0.35)),
                  run_time=1.9, rate_func=smooth)
        assert abs(p.bar.get_bottom()[1] - (y0 + F_AT(0.5) * p.sy)) < 1e-6
        assert abs(p.arrow.get_end()[0] - p.x(0.5)[0]) < 0.05
        nl = X("-100", size=34, color=LILAC).next_to(p.bar, RIGHT, buff=0.15).shift(0.2 * DOWN)
        self.at("9.28s")
        self.play(FadeIn(nl), run_time=0.35)
        box = answer(X("f(0.5, 0) = -100", size=44, color=INK)).move_to([RX, -0.55, 0], aligned_edge=LEFT)
        self.at("9.80s")
        self.play(FadeIn(box, scale=0.95), run_time=0.5)
        bn = banner("Scaling the input scales the output, even when the scale is −1.")
        self.at("s3")
        self.play(rise(bn), run_time=0.6)
        self.finish()
