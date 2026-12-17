import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
from f03 import question, line_pic, C_EST, DIR, NRM, ANG


class F04(Base):
    """S2.2 W: step out the unit. The unit bracket copied end to end along a ruler; cU on the half-tick."""

    def construct(self):
        box, pic, tag, head, prompt = question()
        self.add(box, *[pic[k] for k in ("line", "d0", "dU", "dmU", "dC", "l0", "lU", "lmU", "lC")], tag, head, prompt)
        O, L = np.array([-4.3, -0.7, 0]), 1.5
        new = line_pic(O, L, lo=-1.45, hi=4.4)
        pt = new["pt"]
        dk = dock("A")
        anim, strip = shrink(box, [tag, head, prompt],
                             "$-U$, $0$, $U$ and $cU$ lie on one line, with $c > 0$. Estimate $c$ with a ruler.")
        self.at("0.52s")
        self.play(anim, *[ReplacementTransform(pic[k], new[k]) for k in ("line", "d0", "dU", "dmU", "dC", "l0", "lU", "lmU", "lC")],
                  FadeIn(dk), run_time=0.8)
        self.play(glow(dk, "vectors"), run_time=0.4)

        # s1: the ruler slides in along the line and its 0 settles under the point 0
        band = lambda k, off: O + k * L * DIR + off * NRM
        def at_ruler(k0):
            body = Polygon(band(-1.3 + k0, -0.12), band(4.3 + k0, -0.12), band(4.3 + k0, -0.64), band(-1.3 + k0, -0.64))
            body.set_stroke(AMBER, 2).set_fill(AMBER, 0.08)
            t0 = Line(band(k0, -0.12), band(k0, -0.38)).set_stroke(AMBER, 3)
            n0 = N("0", size=20, color=AMBER).move_to(band(k0, -0.52))
            return VGroup(body, t0, n0)
        ruler = at_ruler(-0.6)
        ruler.shift(-3.0 * L * DIR).set_opacity(0)
        self.at("2.08s")
        self.play(ruler.animate.shift(3.0 * L * DIR).set_opacity(1), run_time=1.0)
        ruler[0].set_fill(AMBER, 0.08)
        self.at("4.64s")
        self.play(ruler.animate.shift(0.6 * L * DIR), run_time=0.6)

        # s2: the unit bracket, 0 to U
        def bracket(a, b, color=TEAL, off=-0.25, w=4):
            m = VGroup(Line(band(a, off), band(b, off)),
                       Line(band(a, off + 0.1), band(a, off - 0.1)), Line(band(b, off + 0.1), band(b, off - 0.1)))
            return m.set_stroke(color, w)
        b0 = bracket(0, 1)
        self.at("6.16s")
        self.play(Create(b0), run_time=0.7)
        unit = T("1 unit", size=22, color=TEAL).move_to(band(0.5, -0.95))
        self.at("8.16s")
        self.play(FadeIn(unit), run_time=0.4)

        # s3: step it out: one, two, three, four
        def tick(k, n=None, h=0.26):
            t = Line(band(k, -0.12), band(k, -0.12 - h)).set_stroke(AMBER, 3)
            if n is None:
                return t
            return VGroup(t, N(str(n), size=20, color=AMBER).move_to(band(k, -0.52)))
        copies = []
        for k, key in zip(range(1, 5), ["11.04s", "11.84s", "12.56s", "13.28s"]):
            self.at(key)
            self.sfx("tick", 0, gain=-14)
            if k == 1:
                self.play(FadeIn(tick(1, 1)), Indicate(b0, color=TEAL, scale_factor=1.05), run_time=0.45)
            else:
                c = bracket(k - 1, k)
                copies.append(c)
                self.play(TransformFromCopy(b0, c), FadeIn(tick(k, k)), run_time=0.5)

        # s4: cU sits halfway between 3 and 4
        half = tick(C_EST, h=0.18)
        hb = bracket(3, C_EST, color=AMBER, w=6)
        drop = DashedLine(pt(C_EST) + 0.05 * NRM, band(C_EST, -0.12), dash_length=0.05).set_stroke(AMBER, 2)
        self.at("15.12s")
        self.play(Create(half), Create(drop), Create(hb), run_time=0.6)
        ans = answer(r"c \approx 3.5", size=46).move_to([4.75, 0.95, 0])
        self.at("19.00s")
        self.play(FadeIn(ans, scale=0.9), run_time=0.5)

        # s5: the check: minus U is one unit on the other side
        bm = bracket(-1, 0, color=SLATE)
        bm_d = DashedVMobject(bm[0], num_dashes=8).set_stroke(SLATE, 4)
        bmg = VGroup(bm_d, bm[1], bm[2])
        ok = check(s=0.26).move_to(band(-0.5, -0.95) + 0.05 * LEFT)
        okn = note("the unit is right", size=20).next_to(ok, DOWN, buff=0.1).align_to(ok, LEFT).shift(0.3 * LEFT)
        self.at("20.80s")
        self.play(TransformFromCopy(b0, bmg), run_time=0.6)
        self.play(Create(ok), FadeIn(okn), run_time=0.4)

        # s6: the takeaway; c is a ratio of two lengths
        bn = banner("cU sits on U's line, c times as far from 0, so c is a ratio of two lengths.")
        self.at("s6")
        self.play(rise(bn), run_time=0.6)
        cx, y_num = 0.9, -1.55
        num = Line(band(0, -0.25), band(C_EST, -0.25)).set_stroke(TEAL, 5)
        den = Line(band(0, -0.25), band(1, -0.25)).set_stroke(TEAL, 5)
        num_t = Line([cx - C_EST * L / 2, y_num, 0], [cx + C_EST * L / 2, y_num, 0]).set_stroke(TEAL, 5)
        rule = Line([cx - C_EST * L / 2 - 0.1, y_num - 0.22, 0], [cx + C_EST * L / 2 + 0.1, y_num - 0.22, 0]).set_stroke(INK, 2)
        den_t = Line([cx - L / 2, y_num - 0.44, 0], [cx + L / 2, y_num - 0.44, 0]).set_stroke(TEAL, 5)
        eq = X("=", "3.5", size=44, color=INK).next_to(rule, RIGHT, buff=0.3)
        lab_n = X(r"\|cU\|", size=30, color=TEAL).next_to(num_t, LEFT, buff=0.2)
        lab_d = X(r"\|U\|", size=30, color=TEAL).next_to(den_t, LEFT, buff=0.2)
        self.at("29.28s")
        self.play(TransformFromCopy(num, num_t), TransformFromCopy(den, den_t), Create(rule), run_time=0.7)
        self.play(FadeIn(eq), FadeIn(lab_n), FadeIn(lab_d), run_time=self.fit(0.4, self.tm["duration"]))
        self.finish()
