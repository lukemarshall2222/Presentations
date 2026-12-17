import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F22(Base):
    """S7.1 Curves and connected sets: a walker who must stay on land; the bridged lobes (first use)."""

    def construct(self):
        f = X(r"X(t),\ t \in [a, b]", color=INK, size=44).move_to([-4.3, 2.35, 0])
        self.at("2.96s")
        self.play(Write(f), run_time=0.8)
        ct = T("continuous", size=24, color=GREEN).next_to(f, DOWN, buff=0.15)
        self.at("4.80s")
        self.play(FadeIn(ct), run_time=0.4)
        iv = NumberLine(x_range=[0, 1, 1], length=2.6, include_tip=False, stroke_width=3, color=BLUE, tick_size=0.08)
        iv.move_to([-4.3, 1.0, 0])
        ivl = VGroup(X("a", color=BLUE, size=30).next_to(iv.n2p(0), DOWN, buff=0.1), X("b", color=BLUE, size=30).next_to(iv.n2p(1), DOWN, buff=0.1))
        self.at("7.44s")
        self.play(Create(iv), FadeIn(ivl), run_time=0.6)

        # s1: an elliptical helix in a small oblique inset, and a loop
        o = np.array([-0.2, -0.05, 0])
        s = 0.42
        axs = iso_axes(s=s, o=o, lx=3.5, ly=4.0, lz=7.4, size=24)
        hel = ParametricFunction(lambda t: iso(2 * math.cos(t), 3 * math.sin(t), t * 0.55, s=s, o=o), t_range=[0, 4 * PI, 0.05])
        hel.set_stroke(AMBER, 3)
        hl = X(r"(2\cos t,\ 3\sin t,\ t)", color=AMBER, size=30).move_to(o + np.array([0.5, -1.0, 0]))
        self.at("8.72s")
        self.play(FadeIn(axs), Create(hel), FadeIn(hl), run_time=1.0)
        lc = np.array([4.5, 1.2, 0])
        loop = VMobject().set_points_smoothly([lc + np.array(v) for v in
                                               [(-1.1, 0, 0), (-0.5, 0.75, 0), (0.6, 0.6, 0), (1.1, -0.1, 0), (0.3, -0.7, 0), (-0.6, -0.55, 0), (-1.1, 0, 0)]])
        loop.set_stroke(AMBER, 3)
        lfe = note("for example").next_to(loop, UP, buff=0.1)
        ll = X("X(a) = X(b)", color=AMBER, size=32).next_to(loop, DOWN, buff=0.15)
        blip = Dot(lc + np.array([-1.1, 0, 0]), radius=0.08, color=INK)
        self.at("12.96s")
        self.play(Create(loop), FadeIn(lfe), run_time=0.6)
        self.play(Flash(blip, color=INK, line_length=0.15, flash_radius=0.2), FadeIn(blip), FadeIn(ll), run_time=self.fit(0.45, "s2"))

        # s2: the bridged lobes, and a walker who stays on land
        lb = lobes(c=[-3.3, -1.85, 0])
        self.at("15.08s")
        self.play(DrawBorderThenFill(lb), run_time=0.7)
        P = np.array([-4.9, -1.75, 0])
        Q = np.array([-1.65, -2.05, 0])
        Pd, Qd = dot(P, INK, 0.07), dot(Q, INK, 0.07)
        Pl = X("P", color=INK, size=30).next_to(Pd, UL, buff=0.03)
        Ql = X("Q", color=INK, size=30).next_to(Qd, UR, buff=0.03)
        self.at("16.08s")
        self.play(FadeIn(VGroup(Pd, Qd, Pl, Ql)), run_time=0.4)
        path = VMobject().set_points_smoothly([P, P + np.array([0.5, 0.4, 0]), np.array([-3.3, -1.85, 0]), Q + np.array([-0.5, 0.3, 0]), Q])
        path.set_stroke(INK, 3)
        self.at("17.28s")
        self.play(Create(path), run_time=1.2)
        k = check().next_to(lb, UP, buff=0.1).shift(1.2 * RIGHT)
        self.at("18.96s")
        self.play(Create(k), run_time=0.3)
        cn = T("connected", size=26, color=BLUE).next_to(lb, UP, buff=0.12).shift(0.2 * LEFT)
        self.at("22.92s")
        self.play(FadeIn(cn), run_time=0.5)

        # s3: two islands
        i1 = Ellipse(width=1.9, height=1.4).set_stroke(BLUE, 2.5).set_fill(BLUE, 0.25).move_to([2.3, -1.85, 0])
        i2 = Ellipse(width=1.7, height=1.5).set_stroke(BLUE, 2.5).set_fill(BLUE, 0.25).move_to([5.1, -1.85, 0])
        P2, Q2 = np.array([1.9, -1.8, 0]), np.array([5.3, -1.9, 0])
        P2d, Q2d = dot(P2, INK, 0.07), dot(Q2, INK, 0.07)
        P2l = X("P", color=INK, size=30).next_to(P2d, UL, buff=0.03)
        Q2l = X("Q", color=INK, size=30).next_to(Q2d, UR, buff=0.03)
        edge = i1.get_right()[0]
        on = Line(P2, np.array([edge, -1.8, 0])).set_stroke(INK, 3)
        off = DashedLine(np.array([edge, -1.8, 0]), np.array([edge + 1.0, -1.8, 0]), dash_length=0.08).set_stroke(RED, 3)
        self.at("24.40s")
        self.play(FadeIn(VGroup(i1, i2, P2d, Q2d, P2l, Q2l)), run_time=0.4)
        self.play(Create(on), run_time=0.25)
        self.play(Create(off), run_time=self.fit(0.35, "25.44s"))
        x = cross(s=0.28).move_to(np.array([edge + 1.25, -1.8, 0]))
        nc = T("not connected", size=26, color=RED).next_to(VGroup(i1, i2), UP, buff=0.12)
        self.at("25.44s")
        self.play(Create(x), FadeIn(nc), run_time=0.4)
        self.finish()
