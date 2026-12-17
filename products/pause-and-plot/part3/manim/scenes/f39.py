import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from scenes.f37 import tray

P16 = [("(a) ", "$(0, 0, 0)$"), ("(b) ", "$(0, 5, 1)$"), ("(c) ", "$(-1, 2, 0)$"), ("(d) ", "$cX$", ", if X is"),
       ("(e) ", "$X + Y$", ", if X and Y are")]


def floor_and_plane(o, s=1.0):
    """An oblique floor with a tilted plane patch through 0 (illustration)."""
    o = np.array(o, dtype=float)
    P = lambda q: o + obl(q, s)
    fl = Polygon(P((-1.6, -1.6, 0)), P((1.6, -1.6, 0)), P((1.6, 1.6, 0)), P((-1.6, 1.6, 0))).set_stroke(HAIR, 1.5).set_fill(GRID, 0.0)
    # the plane 20x + 10y - 50z = 0, i.e. z = (2x + y)/5
    zf = lambda x, y: (2 * x + y) / 5
    pts = [(-1.5, -1.5), (1.5, -1.5), (1.5, 1.5), (-1.5, 1.5)]
    pp = Polygon(*[P((x, y, zf(x, y))) for x, y in pts]).set_stroke(BLUE, 2.5).set_fill(BLUE, 0.22)
    z0 = dot(P((0, 0, 0)), color=PAPER, r=0.07)
    return VGroup(fl, pp, z0)


class F39(Base):
    """S20.1 Q: points on a plane through 0. Problem 15's line lifted one dimension (callback)."""

    def construct(self):
        card = qcard("Points on a plane through 0")
        self.play(slide_in(card), run_time=0.6)
        c = np.array([3.4, -0.9, 0])
        g = plane((-3, 3), (-3, 3), unit=0.42, center=c)
        ln = Line(g.c2p(-1.5, 3), g.c2p(1.5, -3)).set_stroke(BLUE, 4)
        mini = VGroup(g, ln)
        self.at("1.84s")
        self.play(FadeIn(mini), run_time=0.5)
        fp = floor_and_plane(c + np.array([-0.3, -0.3, 0]), s=1.05)
        ill = note("illustration", size=22).next_to(fp, DOWN, buff=0.1)
        self.at("3.04s")
        self.play(ReplacementTransform(mini, fp), FadeIn(ill), run_time=0.55)
        eq = X(r"20x_1 + 10x_2 - 50x_3 = 0", size=40, color=BLUE).move_to([-2.2, 1.35, 0])
        self.at("3.60s")
        self.play(Write(eq), run_time=0.7)
        tr = tray(P16, h=0.56)
        tr.move_to([-5.9 + tr.width / 2, -0.95, 0])
        self.at("4.80s")
        self.play(LaggedStart(*[FadeIn(t, shift=0.15 * RIGHT) for t in tr], lag_ratio=0.12), run_time=0.7)
        self.pause_beat("s1")
        self.finish()
