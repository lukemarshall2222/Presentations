import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
from f22 import p7_head

# the push: with h^k = -p(a)/c, p(a + eps h) = p(a)(1 - eps^k) + higher terms, so |p| < m for small eps
_rng = np.random.default_rng(7)
for _ in range(50):
    coef = _rng.normal(size=4) + 1j * _rng.normal(size=4)
    pa, c1 = coef[0], coef[1]
    h = (-pa / c1)
    eps = 1e-3
    val = pa + c1 * eps * h + coef[2] * (eps * h) ** 2 + coef[3] * (eps * h) ** 3
    assert abs(val) < abs(pa)


class F23(Base):
    """S10.5 W4: (f)-(g) push down. One small step from a, and the value lands under the floor m;
    the landscape as a slice (callback)."""

    def construct(self):
        st, stones = p7_head(range(5))
        dk = cpx_dock()
        self.add(st, stones, dk)
        # the supposed landscape, sliced through a (illustration)
        fl_y, a_x, mh = -1.1, 3.7, 0.95
        floor = Line([1.3, fl_y, 0], [6.3, fl_y, 0]).set_stroke(AXIS, 2.2)
        bowl = FunctionGraph(lambda x: fl_y + mh + 0.36 * (x - a_x) ** 2, x_range=[a_x - 2.2, a_x + 2.2]).set_stroke(AMBER, 4)
        mline = DashedLine([1.3, fl_y + mh, 0], [6.3, fl_y + mh, 0], dash_length=0.1).set_stroke(AMBER, 2)
        mlab = X("m > 0", size=28, color=AMBER).next_to([6.3, fl_y + mh, 0], UP, buff=0.08).shift(0.45 * LEFT)
        ad = dot([a_x, fl_y, 0], color=AMBER, r=0.07)
        al = X("a", size=28, color=AMBER).next_to(ad, LEFT, buff=0.1).shift(0.2 * DOWN)
        bd = dot([a_x, fl_y + mh, 0], color=AMBER, r=0.07)
        stem = DashedLine([a_x, fl_y, 0], [a_x, fl_y + mh, 0], dash_length=0.06).set_stroke(DIM, 1.5)
        ill = VGroup(note("illustration: the landscape we are supposing,", size=17), note("if p had no root", size=17)).arrange(DOWN, buff=0.04)
        ill.move_to([3.8, 2.05, 0])
        land = VGroup(floor, bowl, mline, mlab, ad, al, bd, stem)
        self.add(land, ill)
        x0 = QX + 0.2
        S = 30
        L1 = X(r"p(z) = p(a) + c_1", r"(z-a)", r" + \dots + c_n", r"(z-a)^n", size=S, color=INK).move_to([x0, 1.95, 0], aligned_edge=LEFT)
        r1 = reason("put z = a + (z − a) and expand").next_to(L1, DOWN, buff=0.08).align_to(L1, LEFT).shift(0.3 * RIGHT)
        self.at("1.44s")
        self.play(FadeIn(L1), FadeIn(r1), glow(dk, 2), run_time=0.6)
        self.at("2.16s")
        self.play(Succession(*[Indicate(L1[i], color=AMBER, scale_factor=1.1) for i in (1, 3)]), stones.fill(5), run_time=1.2)

        # s2: the first term after the constant; pick h with c h^k = -p(a)
        L2 = X(r"p(z) = p(a) +", r"c\,(z-a)^k", r" + \dots", size=S, color=INK).move_to([x0, 1.0, 0], aligned_edge=LEFT)
        bxk = SurroundingRectangle(L2[1], color=AMBER, buff=0.06, corner_radius=0.06, stroke_width=2.5)
        r2 = mixed(r"$c \ne 0$", "; the dots are higher powers of ", "$z - a$", size=19, color=DIM, slant=ITALIC, tex_size=28)
        r2.next_to(L2, DOWN, buff=0.08).align_to(L2, LEFT).shift(0.3 * RIGHT)
        self.at("7.60s")
        self.play(FadeIn(L2), Create(bxk), FadeIn(r2), run_time=0.8)
        self.at("10.24s")
        self.play(stones.glow(1), run_time=0.5)
        L3a = X(r"h^k = -\dfrac{p(a)}{c}", size=S, color=INK).move_to([x0, 0.1, 0], aligned_edge=LEFT)
        self.at("11.28s")
        self.play(FadeIn(L3a), run_time=0.6)
        L3b = X(r"c\,h^k = -p(a)", size=S, color=INK).next_to(L3a, RIGHT, buff=0.6)
        self.at("14.00s")
        self.play(FadeIn(L3b), run_time=0.5)

        # s3: one small step from a, in the direction h
        tip = np.array([a_x + 0.75, fl_y, 0])
        arr = Arrow([a_x, fl_y, 0], tip, buff=0, color=AMBER, stroke_width=5, tip_length=0.16, max_tip_length_to_length_ratio=0.3)
        self.at("17.12s")
        self.play(GrowArrow(arr), run_time=0.5)
        el = X(r"\varepsilon", size=28, color=AMBER).next_to(arr, UP, buff=0.08).shift(0.1 * RIGHT)
        hl = X("h", size=26, color=AMBER).next_to(tip, RIGHT, buff=0.06)
        self.at("18.08s")
        self.play(FadeIn(el), FadeIn(hl), run_time=0.4)
        L4 = X(r"p(a+\varepsilon h) =", r" p(a) +", r" c\,h^k", r"\varepsilon^k", r" + \dots", size=S, color=INK).move_to([x0, -0.75, 0], aligned_edge=LEFT)
        self.at("20.00s")
        self.play(FadeIn(L4), run_time=0.7)
        L4b = X(r"p(a+\varepsilon h) =", r" p(a)(1 - \varepsilon^k)", r" + \dots", size=S, color=INK).move_to(L4, aligned_edge=LEFT)
        mid = X(r"-p(a)", size=S, color=AMBER).move_to(L4[2])
        self.at("21.12s")
        self.play(Transform(L4[2], mid), run_time=0.5)
        self.play(ReplacementTransform(L4[0], L4b[0]), ReplacementTransform(VGroup(L4[1], L4[2], L4[3]), L4b[1]),
                  ReplacementTransform(L4[4], L4b[2]), run_time=self.fit(0.9, "24.64s"))
        hp = T("higher powers of ε", size=17, color=DIM, slant=ITALIC).next_to(L4b, RIGHT, buff=0.25)
        self.at("24.64s")
        self.play(L4b[2].animate.set_color(DIM), FadeIn(hp), run_time=0.5)

        # s4: smaller than m
        L5 = X(r"|p(a+\varepsilon h)| \le m(1 - \varepsilon^k) + \dots < m", size=S, color=INK).move_to([x0, -1.5, 0], aligned_edge=LEFT)
        low = np.array([tip[0], fl_y + mh - 0.38, 0])
        rd = dot(low, color=RED, r=0.08)
        dip = CubicBezier(np.array([a_x, fl_y + mh, 0]), np.array([a_x + 0.3, fl_y + mh - 0.05, 0]), low + np.array([-0.3, 0, 0]), low).set_stroke(RED, 3)
        x_ = cross().next_to(rd, RIGHT, buff=0.18)
        xl = mixed("below ", "$m$", size=18, color=RED).next_to(x_, RIGHT, buff=0.1)
        nts = note("not to scale", size=16).next_to(xl, DOWN, buff=0.1).align_to(xl, RIGHT)
        self.at("25.92s")
        self.play(FadeIn(L5), FadeIn(rd, shift=0.8 * DOWN), Create(dip), FadeIn(nts), run_time=0.8)
        self.at("28.16s")
        self.play(Create(x_), FadeIn(xl), run_time=0.5)

        # s5: the only way out: m = 0
        mz = X("m = 0", size=28, color=GREEN).move_to(mlab).shift(mh * DOWN)
        self.at("31.28s")
        self.play(FadeOut(VGroup(rd, dip, nts, x_, xl, arr, el, hl)), ReplacementTransform(mlab, mz),
                  VGroup(bowl, mline, bd).animate.shift(mh * DOWN), FadeOut(stem), run_time=self.fit(1.2, "32.96s"))
        ans = T("p has a root", size=26, color=GREEN, weight=BOLD).next_to(L5, RIGHT, buff=0.55)
        abox = answer_box(ans, buff=0.12)
        self.at("32.96s")
        self.play(FadeIn(ans), Create(abox), stones.fill(6), run_time=0.6)
        # s6: the takeaway
        bn = banner("A polynomial's size can always be pushed lower unless it's already zero,", "so its lowest point is a root.", size=19)
        self.at("33.84s")
        self.play(FadeOut(stones), FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
