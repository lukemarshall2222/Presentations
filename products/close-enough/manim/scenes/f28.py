import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def h(u):
    # f(X(t)) along the curve, t = a + u (b - a) (illustration): rises from below the level to above it
    return 0.12 + 0.76 * u + 0.1 * math.sin(TAU * u)


LEVEL = 0.5
assert h(0) < LEVEL < h(1)
assert all(0.76 + 0.2 * PI * math.cos(TAU * u) > 0 for u in np.linspace(0, 1, 101))      # rises throughout
lo_, hi_ = 0.0, 1.0
for _ in range(60):
    m = (lo_ + hi_) / 2
    lo_, hi_ = (m, hi_) if h(m) < LEVEL else (lo_, m)
U1 = (lo_ + hi_) / 2
assert abs(h(U1) - LEVEL) < 1e-9


class F28(Base):
    """S8.3 Bonus: the Intermediate Value Theorem. The bridged lobes recalled; the curve unrolled into a graph."""

    def construct(self):
        LC = np.array([-3.6, 0.35, 0])
        lb = lobes(c=LC, r=1.1, d=1.75, h=0.3)
        self.at("1.68s")
        self.play(DrawBorderThenFill(lb), run_time=0.8)
        A = LC + np.array([-2.15, -0.35, 0])
        B = LC + np.array([1.95, 0.4, 0])
        Ad, Bd = dot(A, INK, 0.08), dot(B, INK, 0.08)
        Al = X("A", color=INK, size=34).next_to(Ad, UL, buff=0.04)
        Bl = X("B", color=INK, size=34).next_to(Bd, UR, buff=0.04)
        self.at("3.68s")
        self.play(FadeIn(Ad, scale=2), FadeIn(Al), run_time=0.35)
        self.at("4.24s")
        self.play(FadeIn(Bd, scale=2), FadeIn(Bl), run_time=0.35)
        ta = X("f(A) < y", color=BLUE, size=34).move_to(LC + np.array([-1.75, -1.6, 0]))
        self.at("5.84s")
        self.play(FadeIn(ta, shift=0.15 * UP), run_time=0.45)
        tb = X("f(B) > y", color=AMBER, size=34).move_to(LC + np.array([1.75, 1.55, 0]))
        ill = note("illustration").move_to(LC + np.array([0, -2.35, 0]))
        self.at("8.56s")
        self.play(FadeIn(tb, shift=0.15 * DOWN), FadeIn(ill), run_time=0.45)

        # s1: a curve X(t) from A to B inside the set
        curve = VMobject().set_points_smoothly([A, LC + np.array([-1.5, 0.55, 0]), LC + np.array([-0.6, -0.05, 0]),
                                                LC + np.array([0.6, 0.1, 0]), LC + np.array([1.3, -0.55, 0]), B])
        curve.set_stroke(TEAL, 4)
        cl = X("X(t)", color=TEAL, size=32).move_to(LC + np.array([-0.05, 0.62, 0]))
        self.at("11.28s")
        self.play(Create(curve), FadeIn(cl), run_time=0.9)
        self.add(Ad, Bd)

        # s2: the curve lifts off and straightens onto a t-axis
        O = np.array([0.9, -1.7, 0])
        L = 5.0
        H = 3.4
        axis = Line(O, O + L * RIGHT).set_stroke(TEAL, 4)
        yax = Line(O, O + (H + 0.3) * UP).set_stroke(AXIS, 2)
        al = X("a", color=TEAL, size=32).next_to(O, DOWN, buff=0.12)
        bl = X("b", color=TEAL, size=32).next_to(O + L * RIGHT, DOWN, buff=0.12)
        tl = X("t", color=DIM, size=30).next_to(O + L * RIGHT, RIGHT, buff=0.12)
        self.at("13.76s")
        self.play(ReplacementTransform(curve.copy(), axis), run_time=1.2)
        self.play(FadeIn(yax), FadeIn(al), FadeIn(bl), FadeIn(tl), run_time=self.fit(0.3, "15.36s"))
        g = ParametricFunction(lambda u: O + np.array([L * u, H * h(u), 0]), t_range=[0, 1, 0.01]).set_stroke(AMBER, 4)
        gl = X("f(X(t))", color=AMBER, size=32).next_to(g.get_end(), UP, buff=0.12).shift(0.3 * LEFT)
        self.at("15.36s")
        self.play(Create(g), FadeIn(gl), run_time=1.4)
        lv = DashedLine(O + H * LEVEL * UP + 0.15 * LEFT, O + H * LEVEL * UP + (L + 0.15) * RIGHT, dash_length=0.12).set_stroke(AMBER, 2.5)
        yl = X("y", color=AMBER, size=34).next_to(lv, LEFT, buff=0.12)
        cp = O + np.array([L * U1, H * LEVEL, 0])
        cd = dot(cp, INK, 0.09)
        drop = DashedLine(cp, O + L * U1 * RIGHT, dash_length=0.08).set_stroke(SLATE, 2)
        t1 = X("t_1", color=INK, size=32).next_to(O + L * U1 * RIGHT, DOWN, buff=0.12)
        self.at("18.52s")
        self.play(Create(lv), FadeIn(yl), run_time=0.5)
        self.play(FadeIn(cd, scale=2), Create(drop), FadeIn(t1), run_time=self.fit(0.4, "s3"))

        # s3: back onto the curve in the set
        Xp = curve.point_from_proportion(U1)
        xd = dot(Xp, INK, 0.09)
        self.at("20.80s")
        self.play(ReplacementTransform(cd.copy(), xd, path_arc=0.6), run_time=0.9)
        tag = VGroup(X("f = y", color=GREEN, size=34), check(s=0.28)).arrange(RIGHT, buff=0.12)
        tag = VGroup(bg_rect(tag, buff=0.05, opacity=0.85), tag).next_to(xd, DOWN, buff=0.42)
        self.at("22.32s")
        self.play(FadeIn(tag), xd.animate.set_color(GREEN), run_time=0.4)
        self.finish()
