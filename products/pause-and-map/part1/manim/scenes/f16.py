import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *

K = 0.62
RA = [0.5 ** 0.5, 1, 2 ** 0.5]          # (a) radius sqrt c at c = 1/2, 1, 2
RB = [0.5, 1, 2]                          # (b) radius c
RC = [2 ** 0.5, 1, 0.5 ** 0.5]            # (c) radius 1/sqrt c at c = 1/2, 1, 2
assert all(abs(r * r - c) < 1e-12 for r, c in zip(RA, (0.5, 1, 2)))
assert all(abs(1 / (r * r) - c) < 1e-12 for r, c in zip(RC, (0.5, 1, 2)))
XS = [-4.3, 0.0, 4.3]
YC = -0.5


def nest(cx, radii):
    g = VGroup()
    for i, r in enumerate(sorted(radii)):
        op = 0.55 + 0.2 * i
        circ = Circle(radius=K * r, arc_center=[cx, YC, 0]).set_stroke(SLATE, 2.5, opacity=op)
        eq = DashedVMobject(Ellipse(width=2 * K * r, height=0.55 * K * r, arc_center=[cx, YC, 0]), num_dashes=22)
        eq.set_stroke(SLATE, 1.5, opacity=op * 0.8)
        g.add(VGroup(circ, eq))
    return g


def tags(cx, cs, rs, color=AMBER):
    a = X(r"c:\ " + r",\ ".join(cs), size=30, color=color)
    b = X(r"r:\ " + r",\ ".join(rs), size=30, color=TEAL)
    g = VGroup(a, b).arrange(DOWN, buff=0.14, aligned_edge=LEFT)
    g.move_to([cx, -2.17, 0])
    return g


def grow_arrow(cx, rin, rout, inward=False):
    a = 3 * PI / 4 if inward else PI / 4
    d = np.array([math.cos(a), math.sin(a), 0])
    p, q = np.array([cx, YC, 0]) + K * rin * d, np.array([cx, YC, 0]) + K * rout * d
    if inward:
        p, q = q, p
    return Arrow(p, q, buff=0, color=AMBER, stroke_width=4, tip_length=0.16)


class F16(Base):
    """S8.2 W: (a)-(c), nested spheres. The third nest is a copy of the first with its c-tags reversed."""

    def construct(self):
        c = card_p6()
        self.add(c)
        self.play(c.to_strip(keep=[0, 1, 2, 3], lit=[1, 2]), run_time=0.6)
        na, nb = nest(XS[0], RA), nest(XS[1], RB)
        self.at("1.20s")
        self.play(LaggedStart(Create(na), Create(nb), lag_ratio=0.3), run_time=0.9)
        fy = YC + K * 2 + 0.3
        fa = X(r"\|X\|^2 = c", size=34, color=INK).move_to([XS[0], fy, 0])
        self.at("3.12s")
        self.play(FadeIn(fa), run_time=0.4)
        ta = tags(XS[0], [r"\tfrac12", "1", "2"], [r"1/\sqrt2", "1", r"\sqrt2"])
        ga = grow_arrow(XS[0], RA[0], RA[2] + 0.35)
        gal = T("c grows", size=24, color=AMBER).next_to(ga.get_end(), UR, buff=0.05)
        self.at("5.84s")
        self.play(FadeIn(ta), GrowArrow(ga), FadeIn(gal), run_time=0.6)
        fb = X(r"\|X\| = c", size=34, color=INK).move_to([XS[1], fy, 0])
        tb = tags(XS[1], [r"\tfrac12", "1", "2"], [r"\tfrac12", "1", "2"])
        gb = grow_arrow(XS[1], RB[0], RB[2] + 0.2)
        self.at("8.56s")
        self.play(FadeIn(fb), FadeIn(tb), GrowArrow(gb), run_time=0.6)
        nc = nest(XS[2], RC)
        fc = X(r"\frac{1}{\|X\|^2} = c", size=34, color=INK).move_to([XS[2], fy + 0.05, 0])
        self.at("10.24s")
        self.play(TransformFromCopy(na, nc), FadeIn(fc), run_time=0.9)
        tc = tags(XS[2], ["2", "1", r"\tfrac12"], [r"1/\sqrt2", "1", r"\sqrt2"])
        self.at("13.68s")
        self.play(FadeIn(tc), run_time=0.5)
        gc = grow_arrow(XS[2], RC[2] - 0.15, RC[0] + 0.35, inward=True)
        gcl = T("larger c, smaller sphere", size=24, color=AMBER).move_to([XS[2], YC - K * RC[0] - 0.22, 0])
        gcl.shift(min(0, SAFE_X - gcl.get_right()[0]) * RIGHT)
        self.at("15.52s")
        self.play(GrowArrow(gc), FadeIn(gcl), run_time=0.6)
        self.finish()
