import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F22(Base):
    """S11.1 Toolkit: matrices. The images of the unit vectors stand up as the columns of a matrix (Linear Machine, born)."""

    def construct(self):
        old = tk_vol().mini()
        self.add(old)
        tk = tk_mat()
        tk.move_to([-SAFE_X + tk.width / 2, 0.15, 0])
        R = TK_MAT
        self.at("1.28s")
        self.play(FadeOut(old, shift=0.6 * UP), FadeIn(tk.box), FadeIn(tk.ttl), run_time=0.7)
        mc = Machine(label="F", w=2.3, h=1.3).move_to([4.55, 1.1, 0])
        self.at("3.12s")
        self.play(FadeIn(mc), run_time=0.6)

        def chip(tex, color=BLUE):
            m = X(tex, size=30, color=color)
            b = RoundedRectangle(corner_radius=0.1, width=0.8, height=1.1).set_stroke(color, 2).set_fill(color, 0.12)
            return VGroup(b, m.move_to(b))

        fe = note("n = 2, for example", size=24).move_to([4.55, 2.05, 0])
        e1 = X("E_1", size=34, color=BLUE).next_to(mc.slots[0], LEFT, buff=0.6)
        e2 = X("E_2", size=34, color=BLUE).next_to(mc.slots[0], LEFT, buff=0.6)
        c1 = chip(r"m_{11}\\m_{21}").move_to([3.95, -0.7, 0])
        c2 = chip(r"m_{12}\\m_{22}").move_to([5.15, -0.7, 0])
        l1 = X("M_1 = F(E_1)", size=28, color=BLUE).next_to(c1, DOWN, buff=0.15).shift(0.35 * LEFT)
        l2 = X("M_2 = F(E_2)", size=28, color=BLUE).next_to(c2, DOWN, buff=0.15).shift(0.35 * RIGHT)
        self.add(e1, e2)
        e2.shift(0.9 * LEFT)
        self.remove(e1, e2)
        self.at("5.52s")
        self.play(FadeIn(fe), LaggedStart(AnimationGroup(FadeIn(e1), e1.animate.move_to(mc.slot_pt()).set_opacity(0)),
                                          AnimationGroup(FadeIn(e2), e2.animate.move_to(mc.slot_pt()).set_opacity(0)), lag_ratio=0.5),
                  run_time=0.6)
        self.play(LaggedStart(FadeIn(VGroup(c1, l1), shift=0.6 * DOWN), FadeIn(VGroup(c2, l2), shift=0.6 * DOWN), lag_ratio=0.5),
                  tk.build_row(R["cols"], 0.6), run_time=0.6)
        # s2: side by side in brackets
        mx = VGroup(c1.copy(), c2.copy()).arrange(RIGHT, buff=0.08).move_to([3.95, -0.9, 0])
        lb = X(r"\Big[", size=80, color=SLATE).next_to(mx, LEFT, buff=0.05)
        rb = X(r"\Big]", size=80, color=SLATE).next_to(mx, RIGHT, buff=0.05)
        mlab = X("M =", size=34, color=LILAC).next_to(lb, LEFT, buff=0.12)
        self.at("8.56s")
        self.play(ReplacementTransform(c1, mx[0]), ReplacementTransform(c2, mx[1]), FadeOut(l1), FadeOut(l2), FadeIn(lb), FadeIn(rb),
                  FadeIn(mlab), tk.build_row(R["mv"], 0.6), run_time=0.7)
        mv = VGroup(X(r"\text{row}_1 \cdot V", size=28, color=INK), X(r"\text{row}_2 \cdot V", size=28, color=INK)).arrange(DOWN, buff=0.32)
        mvb = VGroup(X(r"\Big[", size=80, color=SLATE), X(r"\Big]", size=80, color=SLATE))
        mvl = X("MV =", size=34, color=INK)
        mvg = VGroup(mvl, mvb[0], mv, mvb[1]).arrange(RIGHT, buff=0.08).move_to([5.0, -2.15, 0])
        mvg.shift((mx.get_center()[0] + 1.35 - mvg.get_center()[0]) * RIGHT)
        band = lambda i: Rectangle(width=mx.width + 0.1, height=0.42).set_stroke(width=0).set_fill(LILAC, 0.3).move_to(
            [mx.get_center()[0], mx.get_center()[1] + (0.23 if i == 0 else -0.23), 0])
        b1 = band(0)
        self.at("11.68s")
        self.play(FadeIn(b1), FadeIn(mvl), FadeIn(mvb), FadeIn(mv[0]), run_time=0.5)
        b2 = band(1)
        self.at("12.40s")
        self.play(ReplacementTransform(b1, b2), FadeIn(mv[1]), run_time=0.5)
        self.at("15.60s")
        self.play(tk.build_row(R["prod"], 0.7), FadeOut(b2))
        self.at("17.84s")
        self.play(tk.build_row(R["fact"], 0.8))
        tg = tag("the square-matrix fact", color=AMBER, size=24).next_to(tk.box, DOWN, buff=0.12).align_to(tk.box, LEFT)
        self.at("24.88s")
        self.play(FadeIn(tg, shift=0.2 * UP), run_time=0.5)
        self.at("26.00s")
        self.play(tk.build_row(R["det"], 0.7))
        self.at("30.40s")
        self.play(FadeOut(VGroup(mc, mx, lb, rb, mlab, mvg, fe, tg)), tk.to_corner(0.6), run_time=0.6)
        self.finish()
