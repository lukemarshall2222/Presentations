import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

rng = np.random.default_rng(3)
N_, M_, Xv = rng.integers(-4, 5, (3, 2)), rng.integers(-4, 5, (2, 4)), rng.integers(-4, 5, 4)
assert (N_ @ (M_ @ Xv) == (N_ @ M_) @ Xv).all()
assert all((N_ @ M_[:, j] == (N_ @ M_)[:, j]).all() for j in range(4))


class F30(Base):
    """S15.2 W: it comes down to one column. A route map with two roads from X to one destination (Linear Machine, callback)."""

    def construct(self):
        self.add(strip("Show: ", r"$N(MX) = (NM)X$"))
        tk = tk_mat().mini()
        self.add(tk)
        yU, yL = -1.0, -2.25
        xs, xe = -5.9, 5.9
        Xd = VGroup(Circle(radius=0.3).set_stroke(BLUE, 2.5).set_fill(BLUE, 0.15), X("X", size=34, color=BLUE)).move_to([xs, (yU + yL) / 2, 0])
        dest = Dot([xe, (yU + yL) / 2, 0], radius=0.14, color=INK)
        self.at("0.32s")
        self.play(FadeIn(Xd), FadeIn(dest), run_time=0.5)

        def road(y):
            a = Xd.get_right(); b = dest.get_left()
            return VMobject().set_points_as_corners([a, [a[0] + 0.5, y, 0], [b[0] - 0.5, y, 0], b]).set_stroke(SLATE, 2.5)

        def mini_m(label, x, y, w=1.15):
            mc = Machine(label=label, w=w, h=0.62)
            mc.label.scale(0.7).move_to(mc.body)
            return mc.move_to([x, y, 0])

        rU, rL = road(yU), road(yL)
        mM, mN = mini_m("M", -2.2, yU), mini_m("N", 1.6, yU)
        mNM = mini_m("NM", -0.3, yL, w=1.4)
        self.at("1.68s")
        self.play(Create(rU), FadeIn(mM), run_time=0.6)
        self.at("2.56s")
        self.play(FadeIn(mN), run_time=0.4)
        self.at("4.64s")
        self.play(Create(rL), FadeIn(mNM), tk.glow(TK_MAT["prod"]), run_time=0.6)
        x0 = -6.4
        S = 32
        L = lambda tex, y: X(tex, size=S, color=INK).move_to([x0 + X(tex, size=S).width / 2, y, 0])
        w1 = L(r"MX = x_1\,\mathrm{col}_1 M + \dots + x_n\,\mathrm{col}_n M", 1.85)
        self.at("6.64s")
        self.play(Write(w1), run_time=0.9)
        toks = VGroup(*[VGroup(RoundedRectangle(corner_radius=0.06, width=0.46, height=0.5).set_stroke(BLUE, 1.5).set_fill(BLUE, 0.2),
                               X(f"x_{i}", size=26, color=AMBER).shift(0.0 * UP)) for i in (1, 2, 3)])
        for t in toks:
            t[1].move_to(t[0])
        toks.arrange(RIGHT, buff=0.06).move_to([mM.get_right()[0] + 0.95, yU + 0.42, 0])
        self.at("9.92s")
        self.play(LaggedStart(*[FadeIn(t, shift=0.5 * RIGHT) for t in toks], lag_ratio=0.25), run_time=0.7)
        w2 = L(r"N(MX) = x_1\,N(\mathrm{col}_1 M) + \dots + x_n\,N(\mathrm{col}_n M)", 1.2)
        self.at("11.84s")
        self.play(Write(w2), run_time=1.0)
        self.at("15.76s")
        self.play(LaggedStart(*[t.animate.move_to([mN.get_right()[0] + 0.45 + 0.52 * i, yU + 0.42, 0]).set_stroke(LILAC)
                                for i, t in enumerate(toks)], lag_ratio=0.25), run_time=1.0)
        w3 = L(r"(NM)X = x_1\,\mathrm{col}_1(NM) + \dots + x_n\,\mathrm{col}_n(NM)", 0.55)
        self.at("17.44s")
        self.play(Write(w3), run_time=1.0)
        toksL = toks.copy().move_to([mNM.get_right()[0] + 0.95, yL + 0.42, 0])
        self.at("20.64s")
        self.play(LaggedStart(*[FadeIn(t, shift=0.5 * RIGHT) for t in toksL], lag_ratio=0.2), run_time=0.7)
        fact = X(r"\mathrm{col}_j(NM) = N(\mathrm{col}_j M)", size=38, color=AMBER).move_to([-3.4, -0.25, 0])
        fb = SurroundingRectangle(fact, buff=0.14, corner_radius=0.08).set_stroke(AMBER, 3)
        self.at("23.12s")
        self.play(Indicate(w2, color=AMBER, scale_factor=1.02), Indicate(w3, color=AMBER, scale_factor=1.02), run_time=0.6)
        self.play(FadeIn(fact), Create(fb), toks.animate.move_to(dest.get_center() + 0.35 * UP),
                  toksL.animate.move_to(dest.get_center() + 0.35 * UP), run_time=0.8)
        self.play(Flash(dest, color=INK, flash_radius=0.3), run_time=self.fit(0.5, "28.72s"))
        w5 = X(r"\big(N\,\mathrm{col}_j M\big)_i = n_{i1}m_{1j} + \dots + n_{ik}m_{kj} = (NM)_{ij}", size=S, color=INK)
        w5.next_to(fb, RIGHT, buff=0.4)
        if w5.get_right()[0] > 6.4:
            w5.next_to(fb, DOWN, buff=0.12).align_to(fb, LEFT)
        w5 = X(r"\big(N\,\mathrm{col}_j M\big)_i = n_{i1}m_{1j} + \dots + n_{ik}m_{kj} = (NM)_{ij}", size=S, color=INK)
        w5.move_to([0.0 + w5.width / 2 - 0.4, -0.25, 0])
        fact.generate_target()
        self.at("28.72s")
        self.play(VGroup(fact, fb).animate.scale(0.85).move_to([-4.55, -0.25, 0]), run_time=0.4)
        w5.next_to(VGroup(fact, fb), RIGHT, buff=0.3)
        self.play(Write(w5), run_time=1.0)
        ck = check().next_to(w5, UP, buff=0.1).align_to(w5, RIGHT)
        self.at("32.24s")
        self.play(Create(ck), run_time=0.4)
        bn = banner("Matrix multiplication is defined so that it composes linear functions: first M, then N.")
        self.at("33.12s")
        self.play(FadeIn(bn, shift=0.2 * UP), FadeOut(VGroup(rL, mNM, toksL)), run_time=0.6)
        self.finish()
