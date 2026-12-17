import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *
from f18 import setup18, SL, KP, PF, PG, RINGS


class F19(Base):
    """S9.2 W: one length is constant, the other falls off. The ruler measures the arrows;
    arrows of equal length light up together."""

    def construct(self):
        c = card_p7()
        parts = setup18()
        self.add(c, *parts)
        dy = 0.5
        tparts = setup18(dy)
        self.play(c.to_strip(), *[Transform(a, b) for a, b in zip(parts, tparts)], run_time=0.6)
        pf, pg, fF, fG, capF, capG, ru, chF, chG = parts
        xr = 2.0
        top = c.strip_bottom - 0.2
        f1 = X(r"\|F(X)\|", "=", r"\frac{\|X\|}{\|X\|}", "=", "1", size=32, color=INK).move_to([xr, top - 0.6, 0], aligned_edge=LEFT)
        self.at("1.04s")
        self.play(Write(f1), run_time=0.8)
        # the ruler measures F's arrows
        rc = ru[0].copy()
        bar = Line(ORIGIN, SL * RIGHT).set_stroke(TEAL, 6)
        rd = N("1", size=24, color=TEAL)
        picks = [fF[i] for i in (3, 12, 20)]
        self.at("4.16s")
        for i, a in enumerate(picks):
            b = bar.copy().put_start_and_end_on(a.get_start(), a.get_end())
            r_ = rd.copy().next_to(b, UP, buff=0.05)
            self.play(FadeIn(b), FadeIn(r_), run_time=0.25)
            self.play(FadeOut(b), FadeOut(r_), run_time=0.2)
        cen = pf[0].get_center()
        self.at("7.20s")
        self.play(fF.animate.set_color(AMBER), Indicate(pf[1], color=RED, scale_factor=1.6), run_time=0.6)
        f1c = mixed("$f = 1$", ": everywhere but 0", size=24, color=AMBER).next_to(f1, DOWN, buff=0.22).align_to(f1, LEFT)
        self.play(FadeIn(f1c), run_time=self.fit(0.4, "9.92s"))
        strike = Line(chF[1].get_left(), chF[1].get_right()).set_stroke(RED, 4)
        f2n = mixed("$f = 2$", ": nowhere", size=24, color=RED).next_to(f1c, DOWN, buff=0.12).align_to(f1, LEFT)
        self.at("9.92s")
        self.play(Create(strike), FadeIn(f2n), run_time=0.4)
        # s2: g
        g1 = X(r"g", "=", r"\frac{\|X\|}{\|X\|^3}", "=", r"\frac{1}{\|X\|^2}", size=32, color=INK).next_to(f2n, DOWN, buff=0.18).align_to(f1, LEFT)
        self.at("12.08s")
        self.play(Write(g1), run_time=0.8)
        # s3: G's arrows sorted by length
        gc = pg[0].get_center()
        circs = VGroup()
        for (r, n), key in zip(RINGS[::-1], ("16.00s", "16.48s", "17.12s")):
            idx = [i for i, rr in enumerate(fG.radii) if abs(rr - r) < 1e-9]
            ci = Circle(radius=KP * r, arc_center=gc).set_stroke(AMBER, 2.5)
            circs.add(ci)
            self.at(key)
            self.play(*[fG[i].animate.set_color(AMBER) for i in idx], Create(ci), run_time=0.4)
        tg = VGroup(*[X(t, size=26, color=AMBER).move_to(gc + KP * r * np.array([math.cos(-0.5), math.sin(-0.5), 0]) + 0.22 * np.array([math.cos(-0.5), math.sin(-0.5), 0]))
                      for r, t in ((1.0, "1"), (2 ** -0.5, r"1/\sqrt2"), (0.5, r"\tfrac12"))])
        tg[1].shift(0.12 * DOWN + 0.1 * RIGHT)
        ans = VGroup(mixed("spheres of radius ", r"$1,\ 1/\sqrt2,\ \tfrac12$", size=24, color=INK),
                     note("drawn in the plane as circles", size=22)).arrange(DOWN, buff=0.06, aligned_edge=LEFT)
        ans.next_to(g1, DOWN, buff=0.22).align_to(f1, LEFT)
        bx = answer_box(ans, buff=0.14)
        dn = VGroup()
        self.at("18.40s")
        self.play(FadeIn(ans), run_time=0.5)
        self.play(Create(bx), FadeIn(dn), run_time=0.35)
        self.sfx("pop", -0.35, gain=-14)
        bn = banner("F only points; G points, and weakens with the square of the distance.")
        self.at("22.08s")
        self.play(FadeIn(bn, shift=0.2 * UP), FadeOut(chF), FadeOut(chG), FadeOut(strike), run_time=0.6)
        self.finish()
