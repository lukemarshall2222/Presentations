import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc

U = 2.6                                   # scene units per unit
O = np.array([1.3, -1.3, 0])              # the origin of the triangle's plane
PX, PY = 0.0001, 0.9998
assert PX >= 0 and PY >= 0 and PX + PY <= 1 and abs((PX + PY) - 0.9999) < 1e-12


def P(x, y):
    return O + U * np.array([x, y, 0])


def tri_axes():
    ax = VGroup(Line(P(-0.12, 0), P(1.18, 0)), Line(P(0, -0.12), P(0, 1.18))).set_stroke(AXIS, 2.2)
    ticks = VGroup(X("0", color=DIM, size=26).next_to(P(0, 0), DL, buff=0.06),
                   X("1", color=DIM, size=26).next_to(P(1, 0), DOWN, buff=0.1),
                   X("1", color=DIM, size=26).next_to(P(0, 1), LEFT, buff=0.1),
                   X("x", color=DIM, size=28).next_to(P(1.18, 0), RIGHT, buff=0.08),
                   X("y", color=DIM, size=28).next_to(P(0, 1.18), UP, buff=0.08))
    return VGroup(ax, ticks)


def triangle():
    fill = Polygon(P(0, 0), P(1, 0), P(0, 1)).set_stroke(width=0).set_fill(BLUE, 0.28)
    edges = Polygon(P(0, 0), P(1, 0), P(0, 1)).set_stroke(BLUE, 3).set_fill(opacity=0)
    return fill, edges


class F14(Base):
    """S7.1 Q: inside the triangle, barely. Three half-planes, and only their overlap stays; the point typed as it is read."""

    def construct(self):
        cd = qc.q5()
        pt = cd.parts["pt"]
        pt.set_opacity(0)
        self.at(0)
        ax = tri_axes()
        self.play(FadeIn(cd, shift=0.6 * RIGHT), FadeIn(ax), run_time=0.6)

        lo, hi = -0.12, 1.18
        h1 = Polygon(P(0, lo), P(hi, lo), P(hi, hi), P(0, hi)).set_stroke(width=0).set_fill(BLUE, 0.13)
        h2 = Polygon(P(lo, 0), P(hi, 0), P(hi, hi), P(lo, hi)).set_stroke(width=0).set_fill(BLUE, 0.13)
        h3 = Polygon(P(lo, lo), P(hi, lo), P(hi, 1 - hi), P(1 - hi, hi), P(lo, hi)).set_stroke(width=0).set_fill(BLUE, 0.13)
        self.at("3.84s")
        self.play(FadeIn(h1), run_time=0.4)
        self.at("4.32s")
        self.play(FadeIn(h2), run_time=0.4)
        self.at("6.32s")
        self.play(FadeIn(h3), run_time=0.5)
        fill, edges = triangle()
        Tl = X("T", color=BLUE, size=36).move_to(P(0.3, 0.3))
        self.at("7.92s")
        self.play(FadeOut(VGroup(h1, h2, h3)), FadeIn(fill), Create(edges), FadeIn(Tl), run_time=0.8)

        # the coordinates type into the card as they are read
        first, second = pt[:8], pt[8:]
        self.at("11.44s")
        first.set_opacity(1)
        self.play(LaggedStart(*[FadeIn(c) for c in first], lag_ratio=1.0), run_time=self.fit(1.92, "14.20s"))
        self.at("14.20s")
        second.set_opacity(1)
        self.play(LaggedStart(*[FadeIn(c) for c in second], lag_ratio=1.0), run_time=1.72)

        # the point at its true position: at this scale it sits on the corner
        d = dot(P(PX, PY), INK, 0.08)
        q = T("?", size=28, color=DIM).next_to(d, RIGHT, buff=0.15)
        self.at("16.84s")
        self.play(FadeIn(d, scale=2), FadeIn(q), run_time=0.5)

        ring = self.ring()
        self.at("s1")
        self.play(FadeIn(ring), run_time=0.3)
        self.countdown()
        self.finish()
