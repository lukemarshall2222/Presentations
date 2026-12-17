import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def chip(tex, color=BLUE, w=0.66, h=0.9, size=28):
    m = X(tex, size=size, color=color)
    b = RoundedRectangle(corner_radius=0.1, width=w, height=h).set_stroke(color, 2).set_fill(color, 0.12)
    return VGroup(b, m.move_to(b))


class F26(Base):
    """S13.2 W: factor out, split and regroup. Scale factors gathered to the front; coefficients split onto two shelves."""

    def construct(self):
        self.add(strip("Show: ", r"$F(V) = v_1M_1 + \dots + v_nM_n$", " is linear"))
        tk = tk_mat().mini()
        self.add(tk)
        mc = Machine(label="F", w=2.8, h=1.5).move_to([4.4, 0.55, 0])
        chips = VGroup(*[chip(f"M_{k}") for k in (1, 2, 3)]).arrange(RIGHT, buff=0.1).next_to(mc, DOWN, buff=0.2)
        self.add(mc, chips)
        p1 = tag("scale", color=SLATE, size=26).move_to([3.95, -1.75, 0])
        p2 = tag("add", color=SLATE, size=26).move_to([5.25, -1.75, 0])
        self.at("0.80s")
        self.play(FadeIn(p1), FadeIn(p2), tk.glow(TK_MAT["cols"]), run_time=0.5)
        x0 = -6.4
        s1 = X("F(cV) =", "(", "c", "v_1)M_1 + (", "c", "v_2)M_2 + \\dots + (", "c", "v_n)M_n", size=36, color=INK)
        for i in (2, 4, 6):
            s1[i].set_color(AMBER)
        s1.move_to([x0 + s1.width / 2, 1.75, 0])
        self.at("2.32s")
        self.play(Write(s1), run_time=0.9)
        s1b = X("=", "c", r"\,F(V)", size=36, color=INK)
        s1b[1].set_color(AMBER)
        s1b.next_to(s1, DOWN, buff=0.3).align_to(s1, LEFT).shift(1.6 * RIGHT)
        cs = [s1[i].copy() for i in (2, 4, 6)]
        self.at("3.60s")
        self.play(*[c.animate.move_to(s1b[1]) for c in cs], FadeIn(s1b[0]), FadeIn(s1b[2]),
                  *[s1[i].animate.set_opacity(0.3) for i in (2, 4, 6)], run_time=0.8)
        self.remove(*cs)
        self.add(s1b[1])
        self.at("4.56s")
        self.play(p1[0].animate.set_stroke(GREEN), p1[1].animate.set_color(GREEN), FadeIn(check(s=0.26).next_to(p1, UP, buff=0.08)), run_time=0.4)
        # s2: split each coefficient
        a1 = X("F(V+W) =", "(v_1+w_1)M_1", "+ \\dots +", "(v_n+w_n)M_n", size=36, color=INK)
        a1.move_to([x0 + a1.width / 2, 0.2, 0])
        self.at("5.60s")
        self.play(Write(a1), run_time=0.9)
        up = X("v_1M_1", "+ \\dots +", "v_nM_n", size=36, color=BLUE)
        lo = X("w_1M_1", "+ \\dots +", "w_nM_n", size=36, color=BLUE2)
        up.move_to(a1[1:].get_center() + 0.7 * UP + 0.4 * RIGHT)
        lo.move_to(a1[1:].get_center() + 0.7 * DOWN + 0.4 * RIGHT)
        self.at("6.96s")
        self.play(TransformFromCopy(a1[1], up[0]), TransformFromCopy(a1[1], lo[0]), TransformFromCopy(a1[3], up[2]),
                  TransformFromCopy(a1[3], lo[2]), FadeIn(up[1]), FadeIn(lo[1]), a1[1:].animate.set_opacity(0.3), run_time=0.9)
        # s3: regroup
        res = X("=", "(", "v_1M_1 + \\dots + v_nM_n", ")", "+", "(", "w_1M_1 + \\dots + w_nM_n", ")", size=36, color=INK)
        res.next_to(a1, DOWN, buff=0.95).align_to(a1[1], LEFT).shift(0.55 * LEFT)
        res[2].set_color(BLUE); res[6].set_color(BLUE2)
        self.at("8.80s")
        self.play(ReplacementTransform(up, res[2]), ReplacementTransform(lo, res[6]), FadeIn(VGroup(res[0], res[1], res[3], res[4], res[5], res[7])),
                  run_time=0.9)
        b1 = Brace(res[1:4], DOWN, buff=0.06, color=DIM)
        t1 = X("F(V)", size=32, color=BLUE).next_to(b1, DOWN, buff=0.06)
        self.at("9.92s")
        self.play(GrowFromCenter(b1), FadeIn(t1), run_time=0.5)
        b2 = Brace(res[5:8], DOWN, buff=0.06, color=DIM)
        t2 = X("F(W)", size=32, color=BLUE2).next_to(b2, DOWN, buff=0.06)
        self.at("11.20s")
        self.play(GrowFromCenter(b2), FadeIn(t2), p2[0].animate.set_stroke(GREEN), p2[1].animate.set_color(GREEN), FadeIn(check(s=0.26).next_to(p2, UP, buff=0.08)), run_time=0.5)
        # s4: the machine opens
        inside = X(r"M = [\,M_1\ M_2\ \cdots\ M_n\,]", size=26, color=LILAC).move_to(mc.body)
        inside.scale_to_fit_width(min(inside.width, mc.body.width - 0.45))
        mvq = X("F(V) = MV", size=28, color=LILAC).next_to(inside, DOWN, buff=0.1)
        self.at("14.24s")
        self.play(mc.label.animate.set_opacity(0), mc.body.animate.set_fill(BG, 1), FadeIn(inside), run_time=0.6)
        self.play(FadeIn(mvq.move_to(mc.body.get_center() + 0.35 * DOWN)), inside.animate.shift(0.25 * UP), run_time=0.4)
        self.at("16.96s")
        self.play(LaggedStart(*[Indicate(c, color=AMBER, scale_factor=1.15) for c in chips], lag_ratio=0.3), run_time=1.2)
        bn = banner("Every matrix gives a linear function, and every linear function is a matrix.")
        self.at("18.48s")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
