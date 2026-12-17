import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

V1, V2 = np.array([0, 1, 1]), np.array([-3, 0, 0])
for s_ in range(-3, 4):
    for t_ in range(-3, 4):
        P = s_ * V1 + t_ * V2
        assert tuple(P) == (-3 * t_, s_, s_) and -3 * P[1] + 3 * P[2] == 0


class F42(Base3D):
    """S21.2 W: multiply and add. A plane ruled out of copies of a line (fixed 3-D camera)."""

    def construct(self):
        self.set_camera_orientation(phi=65 * DEGREES, theta=-50 * DEGREES)
        st = strip("Write in coordinates: ", "$U + sV_1$", ", ", "$U + tV_2$", ", ", "$U + sV_1 + tV_2$")
        tk = tk_geo().mini()
        self.add_fixed(st, tk)
        ax = self.axes3((-3.5, 3.5), (-1.7, 2), (-1.7, 2), u=0.62)
        ax.shift(self.screen_vec(3.5, -0.75))
        o = ax.c2p(0, 0, 0)
        od = Dot3D(o, radius=0.07, color=PAPER)
        a1 = self.arrow3(o, ax.c2p(*V1), BLUE)
        a2 = self.arrow3(o, ax.c2p(*V2), BLUE)
        self.add(ax, od, a1, a2)
        l1 = X("V_1", size=32, color=BLUE).move_to(ax.c2p(*V1) + self.screen_vec(0.35, 0.2))
        l2 = X("V_2", size=32, color=BLUE).move_to(ax.c2p(*V2) + self.screen_vec(-0.1, 0.35))
        self.add_fixed_orientation_mobjects(l1, l2)
        x0 = -6.4
        g1 = X(r"U = 0,\quad V_1 = (0, 1, 1),\quad V_2 = (-3, 0, 0)", size=32, color=PAPER)
        g1.move_to([x0 + g1.width / 2, 1.85, 0])
        self.fix(g1)
        self.at("0.96s")
        self.play(Indicate(od, color=AMBER, scale_factor=2.0), FadeIn(g1), run_time=0.6)
        c1 = self.flabel(X("(0, 1, 1)", size=26, color=BLUE).move_to(ax.c2p(*V1) + self.screen_vec(1.25, 0.2)))
        self.at("3.20s")
        self.play(Indicate(a1, color=BLUE2, scale_factor=1.0), FadeIn(c1), run_time=0.5)
        c2 = self.flabel(X("(-3, 0, 0)", size=26, color=BLUE).move_to(ax.c2p(*V2) + self.screen_vec(-0.1, -0.4)))
        self.at("5.52s")
        self.play(Indicate(a2, color=BLUE2, scale_factor=1.0), FadeIn(c2), run_time=0.5)
        w0 = X(r"X(s,t) = 0 + s\,(0,1,1) + t\,(-3,0,0)", size=32, color=INK)
        w0.move_to([x0 + w0.width / 2, 1.15, 0])
        self.fix(w0)
        self.at("8.08s")
        self.play(Write(w0), tk.glow(TK_GEO["plane"]), run_time=0.9)
        S = 32
        def row(lab, tex, y, ans):
            l = X(lab, size=S, color=INK)
            a = X(ans, size=S, color=GREEN)
            g = VGroup(l, a).arrange(RIGHT, buff=0.15)
            g.move_to([x0 + g.width / 2, y, 0])
            return l, a
        la, aa = row(r"\text{(a)}\ \ X(s) =", None, 0.3, "(0, s, s)")
        lb, ab = row(r"\text{(b)}\ \ X(t) =", None, -0.45, "(-3t, 0, 0)")
        lc, ac = row(r"\text{(c)}\ \ X(s,t) =", None, -1.2, "(-3t,\\ s,\\ s)")
        self.fix(la, aa, lb, ab, lc, ac)
        # s1: the V1 line, from its middle
        L1 = VGroup(Line(o, ax.c2p(*(1.8 * V1))), Line(o, ax.c2p(*(-1.6 * V1)))).set_stroke(BLUE2, 3)
        self.at("10.00s")
        self.play(FadeIn(la), Create(L1[0]), Create(L1[1]), run_time=0.8)
        self.at("11.92s")
        self.play(FadeIn(aa), run_time=0.4)
        L2 = VGroup(Line(o, ax.c2p(*(1.1 * V2))), Line(o, ax.c2p(*(-1.1 * V2)))).set_stroke(BLUE2, 3)
        self.at("12.64s")
        self.play(FadeIn(lb), Create(L2[0]), Create(L2[1]), run_time=0.8)
        self.at("15.36s")
        self.play(FadeIn(ab), run_time=0.4)
        # s3: copies of the V1 line laid along the V2 line
        ts = [-0.8, -0.53, -0.27, 0.27, 0.53, 0.8]
        copies = VGroup(*[Line(ax.c2p(*(t * V2 - 1.6 * V1)), ax.c2p(*(t * V2 + 1.8 * V1))).set_stroke(BLUE2, 2) for t in ts])
        corners = [ax.c2p(*(t * V2 + s * V1)) for t, s in ((-0.8, -1.6), (0.8, -1.6), (0.8, 1.8), (-0.8, 1.8))]
        patch = Polygon(*corners).set_stroke(BLUE, 1.5).set_fill(BLUE, 0.2)
        self.at("16.32s")
        self.play(FadeIn(lc), FadeOut(c1), FadeOut(c2), LaggedStart(*[TransformFromCopy(L1, c) for c in copies], lag_ratio=0.2), run_time=1.6)
        self.play(FadeIn(patch), run_time=self.fit(0.6, "18.88s"))
        self.at("18.88s")
        self.play(FadeIn(ac), run_time=0.4)
        # s4: problem 14 (b)
        cb = X(r"-3y + 3z = 0", size=32, color=TEAL)
        cbn = note("problem 14 (b)", size=22)
        grp = VGroup(cb, cbn).arrange(DOWN, buff=0.06, aligned_edge=LEFT).move_to([x0 + 0.2, -2.05, 0], aligned_edge=LEFT)
        self.fix(grp)
        self.at("21.28s")
        self.play(FadeIn(grp, shift=0.3 * RIGHT), run_time=0.5)
        self.at("23.44s")
        self.play(ac[0][5].animate.set_color(AMBER).scale(1.25), ac[0][7].animate.set_color(AMBER).scale(1.25), run_time=0.4)
        ck = check(s=0.3).next_to(ac, RIGHT, buff=0.25)
        self.fix(ck)
        self.at("24.32s")
        self.play(Create(ck), run_time=0.4)
        bn = banner("One plane, described two ways: as all combinations, or as the solutions of one equation.")
        self.fix(bn)
        self.at("s5")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
