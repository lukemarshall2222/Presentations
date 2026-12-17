import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

# V x W from the toolkit formula, and its two defining properties, on random integers
rng = np.random.default_rng(34)
for _ in range(50):
    U, V, W = rng.integers(-5, 6, (3, 3))
    c = np.array([V[1] * W[2] - V[2] * W[1], V[2] * W[0] - V[0] * W[2], V[0] * W[1] - V[1] * W[0]])
    assert (c == np.cross(V, W)).all() and c @ V == 0 and c @ W == 0
    d = U[0] * (V[1] * W[2] - V[2] * W[1]) - U[1] * (V[0] * W[2] - V[2] * W[0]) + U[2] * (V[0] * W[1] - V[1] * W[0])
    assert d == U @ c == round(np.linalg.det(np.array([U, V, W]).T))


class F34(Base):
    """S17.1 Toolkit: lines, planes and the cross product. One 3-D sketch that collects each row's picture."""

    def construct(self):
        old = tk_mat().mini()
        self.add(old)
        tk = tk_geo()
        tk.move_to([-SAFE_X + tk.width / 2, 0.05, 0])
        R = TK_GEO
        o = np.array([3.3, -1.0, 0])      # sketch origin (screen)
        P = lambda q: o + obl(q, s=1.2)
        axes = VGroup(*[Line(P((0, 0, 0)), P(e)).set_stroke(HAIR, 2) for e in ((2.3, 0, 0), (0, 3.0, 0), (0, 0, 2.6))])
        alab = VGroup(X("x", size=26, color=DIM).next_to(P((2.3, 0, 0)), DOWN, buff=0.08),
                      X("y", size=26, color=DIM).next_to(P((0, 3.0, 0)), RIGHT, buff=0.08),
                      X("z", size=26, color=DIM).next_to(P((0, 0, 2.6)), LEFT, buff=0.08))
        ill = note("illustration", size=22).move_to([5.5, -2.55, 0])
        self.at("2.40s")
        self.play(FadeOut(old, shift=0.6 * UP), FadeIn(tk.box), FadeIn(tk.ttl), FadeIn(axes), FadeIn(alab), FadeIn(ill), run_time=0.7)
        # s1: plane through U with normal N
        U = np.array([0.5, 0.6, 0.8])
        a, b = np.array([1.9, 0, 0]), np.array([0, 2.2, 0])
        patch = Polygon(P(U - 0.3 * a - 0.2 * b), P(U + 0.7 * a - 0.2 * b), P(U + 0.7 * a + 0.8 * b), P(U - 0.3 * a + 0.8 * b))
        patch.set_stroke(SLATE, 1.5).set_fill(SLATE, 0.25)
        ud = dot(P(U), color=PAPER, r=0.07)
        ul = X("U", size=28, color=PAPER).next_to(ud, DL, buff=0.04)
        nv = vec(P(U), P(U + np.array([0, 0, 1.3])), color=TEAL, width=5, tip=0.18)
        nl = X("N", size=28, color=TEAL).next_to(nv.get_end(), LEFT, buff=0.08)
        self.at("5.28s")
        self.play(tk.build_row(R["plane"], 0.6), FadeIn(patch), FadeIn(ud), FadeIn(ul), GrowArrow(nv), FadeIn(nl), run_time=0.7)
        v1 = vec(P(U), P(U + 0.6 * a), color=BLUE, width=5, tip=0.18)
        v2 = vec(P(U), P(U + 0.65 * b), color=BLUE, width=5, tip=0.18)
        l1 = X("V_1", size=28, color=BLUE).next_to(v1.get_end(), DOWN, buff=0.08)
        l2 = X("V_2", size=28, color=BLUE).next_to(v2.get_end(), RIGHT, buff=0.08)
        self.at("7.52s")
        self.play(GrowArrow(v1), GrowArrow(v2), FadeIn(l1), FadeIn(l2), run_time=0.6)
        # s2, s3: the cross product
        self.at("11.64s")
        self.play(tk.build_row(R["cross_def"], 0.6), run_time=0.6)
        self.at("18.00s")
        self.play(tk.build_row(R["cross"], 0.6), run_time=0.6)
        lv = X("V", size=28, color=BLUE).move_to(l1)
        lw = X("W", size=28, color=BLUE).move_to(l2)
        cv = vec(P(U), P(U + np.array([0, 0, 1.6])), color=AMBER, width=5, tip=0.18)
        cl = X(r"V\times W", size=28, color=AMBER).next_to(cv.get_end(), RIGHT, buff=0.1)
        q = 0.16
        m1 = VMobject().set_points_as_corners([P(U + np.array([0, 0, q])), P(U + np.array([q, 0, q])), P(U + np.array([q, 0, 0]))]).set_stroke(AMBER, 2)
        m2 = VMobject().set_points_as_corners([P(U + np.array([0, 0, q])), P(U + np.array([0, 2 * q, q])), P(U + np.array([0, 2 * q, 0]))]).set_stroke(AMBER, 2)
        self.at("19.20s")
        self.play(FadeOut(VGroup(nv, nl)), Transform(l1, lv), Transform(l2, lw), run_time=0.4)
        self.play(GrowArrow(cv), FadeIn(cl), Create(m1), Create(m2), run_time=0.8)
        rv = DashedLine(P(U), P(U - np.array([0, 0, 1.6])), dash_length=0.08).set_stroke(RED, 4)
        rv.add_tip(tip_length=0.18)
        rv.get_tip().set_color(RED)
        rl = X(r"W\times V", size=28, color=RED).next_to(rv.get_end(), RIGHT, buff=0.1)
        self.at("22.00s")
        self.play(tk.build_row(R["swap"], 0.5), Create(rv), FadeIn(rl), run_time=0.6)
        # s4: expansion
        self.at("24.48s")
        self.play(tk.build_row(R["expand"], 0.6), tk.build_row(R["expand2"], 0.6), run_time=0.7)
        # s5: flux
        par = Polygon(P(U), P(U + 0.6 * a), P(U + 0.6 * a + 0.65 * b), P(U + 0.65 * b)).set_stroke(BLUE, 2).set_fill(BLUE, 0.25)
        flows = VGroup(*[vec(P(U + f * a + g * b + np.array([-0.25, 0, -0.5])), P(U + f * a + g * b + np.array([0.25, 0, 0.5])),
                             color=BLUE2, width=4, tip=0.14) for f, g in ((0.15, 0.2), (0.35, 0.45), (0.5, 0.15))])
        self.at("29.40s")
        self.play(tk.build_row(R["flux"], 0.5), FadeOut(VGroup(rv, rl)), FadeIn(par), run_time=0.5)
        self.play(LaggedStart(*[FadeIn(f, shift=0.25 * UP) for f in flows], lag_ratio=0.3), run_time=self.fit(0.9, "33.04s"))
        sketch = VGroup(axes, alab, ill, patch, ud, ul, v1, v2, l1, l2, cv, cl, m1, m2, par, flows)
        self.at("33.04s")
        self.play(tk.to_corner(0.65), FadeOut(sketch), run_time=0.65)
        self.finish()
