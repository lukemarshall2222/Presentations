import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F11(Base):
    """S2.5 Linear functions: decided by two numbers. The Linear Machine's debut:
    what comes out for the axis vectors is written on its side, and that decides everything."""

    def construct(self):
        # Appendix A 6: p + q = 5, q - p = -1  =>  p = 3, q = 2
        p_, q_ = 3, 2
        assert p_ + q_ == 5 and q_ - p_ == -1
        assert p_ * 1 + q_ * 1 == 5 and p_ * -1 + q_ * 1 == -1

        m = Machine(w=3.4, h=2.3).move_to([-2.15, -0.35, 0])
        self.at("0.36s")
        self.play(FadeIn(m, shift=0.2 * UP), run_time=0.8)

        # sample input (for example): a small arrow goes in, one number comes out
        a = vec([-6.4, -0.35, 0], [-5.4, 0.05, 0], color=BLUE, width=5)
        out = Cells(["7"], size=26)
        out.move_to(m.out_pt() + np.array([0.75, 0, 0]))
        fe = note("for example").next_to(out, DOWN, buff=0.12)
        self.at("2.24s")
        self.play(FadeIn(a), run_time=0.3)
        self.play(a.animate.scale(0.5).move_to(m.slot_pt()).set_opacity(0), run_time=0.6)
        self.play(FadeIn(out, shift=0.5 * DOWN + 0.2 * RIGHT), FadeIn(fe), run_time=0.5)

        r1 = X(r"\ell(c", "U", r")", "=", "c", r"\,\ell(", "U", ")", color=INK, size=40)
        r1[1].set_color(BLUE); r1[6].set_color(BLUE); r1[4].set_color(AMBER)
        r1.move_to([-2.4, 2.35, 0])
        r2 = X(r"\ell(", "U", "+", "V", ")", "=", r"\ell(", "U", r")", "+", r"\ell(", "V", ")", color=INK, size=40)
        for i in (1, 3, 7, 11):
            r2[i].set_color(BLUE)
        r2.move_to([-2.4, 1.55, 0])
        for mob in (r1, r2):
            for part in mob:
                if part.get_color() == ManimColor(INK):
                    pass
        self.at("4.72s")
        self.play(Write(r1), run_time=0.5)
        self.at("5.44s")
        self.play(Write(r2), run_time=0.7)

        # s1: feed the axis vectors, write p and q on the side
        self.at("s1")
        self.play(FadeOut(out), FadeOut(fe), run_time=0.4)
        e1 = X("E_1", "=", "(1, 0)", size=36, color=INK); e1[0].set_color(BLUE)
        e1.move_to([-5.35, 0.75, 0])
        e2 = X("E_2", "=", "(0, 1)", size=36, color=INK); e2[0].set_color(BLUE)
        e2.move_to([-5.35, 0.75, 0])
        s1 = X("E_1", r"\mapsto", "p", size=38, color=INK); s1[0].set_color(BLUE); s1[2].set_color(AMBER)
        s2 = X("E_2", r"\mapsto", "q", size=38, color=INK); s2[0].set_color(BLUE); s2[2].set_color(AMBER)
        s1.move_to(m.body.get_center() + np.array([0.25, 0.3, 0]))
        s2.move_to(m.body.get_center() + np.array([0.25, -0.45, 0]))
        s2.align_to(s1, LEFT)
        self.at("7.52s")
        self.play(FadeIn(e1, shift=0.2 * RIGHT), run_time=0.5)
        self.play(e1.animate.scale(0.4).move_to(m.slot_pt()).set_opacity(0), run_time=0.7)
        pout = X("p", color=AMBER, size=40).move_to(m.out_pt() + 0.5 * RIGHT)
        self.at("9.84s")
        self.play(FadeIn(pout, shift=0.3 * RIGHT), run_time=0.25)
        self.play(ReplacementTransform(pout, s1[2]), FadeIn(s1[:2]), run_time=0.35)
        self.at("10.48s")
        self.play(FadeIn(e2, shift=0.2 * RIGHT), run_time=0.25)
        self.play(e2.animate.scale(0.4).move_to(m.slot_pt()).set_opacity(0), FadeIn(s2), run_time=0.5)

        # s2: any (x, y) splits into x E1 + y E2; linearity gives px + qy
        inp = X("(x, y)", color=BLUE, size=40).move_to([-5.45, -0.35, 0])
        split = X("x", "E_1", "+", "y", "E_2", size=38, color=INK)
        split[1].set_color(BLUE); split[4].set_color(BLUE); split[0].set_color(AMBER); split[3].set_color(AMBER)
        split.move_to([-5.45, -0.35, 0])
        self.at("12.24s")
        self.play(FadeIn(inp, shift=0.3 * RIGHT), run_time=0.35)
        self.play(FadeTransform(inp, split), run_time=0.5)
        d1 = X(r"\ell(", "x", "E_1", "+", "y", "E_2", ")", "=", "x", r"\,\ell(E_1)", "+", "y", r"\,\ell(E_2)",
               size=38, color=INK)
        for i in (1, 4, 8, 11):
            d1[i].set_color(AMBER)
        d1.move_to([3.4, 2.35, 0])
        d2 = X("=", "p", "x", "+", "q", "y", size=38, color=INK)
        d2[1].set_color(AMBER); d2[4].set_color(AMBER)
        d2.next_to(d1[7], DOWN, buff=0.45, aligned_edge=LEFT)
        self.at("13.20s")
        self.play(Write(d1), run_time=1.0)
        self.at("14.32s")
        self.play(TransformFromCopy(s1[2], d2[1]), TransformFromCopy(s2[2], d2[4]),
                  FadeIn(VGroup(d2[0], d2[2], d2[3], d2[5])), run_time=0.8)

        # s3: two numbers decide it
        self.at("16.64s")
        self.play(Indicate(s1[2], color=AMBER, scale_factor=1.5), Indicate(s2[2], color=AMBER, scale_factor=1.5),
                  run_time=0.9)
        res = mixed("linear exactly when ", r"$\ell(x, y) = px + qy$", size=26, color=INK)
        res[1][0][5].set_color(AMBER); res[1][0][8].set_color(AMBER)
        rc = card(res, pad=0.25, color=LILAC)
        rc.move_to([3.4, 0.15, 0])
        self.at("20.40s")
        self.play(FadeIn(rc, shift=0.15 * UP), run_time=0.7)

        # s4: two values pin down p and q
        self.at("s4")
        self.play(FadeOut(d1), FadeOut(d2), FadeOut(split), run_time=0.5)
        v1 = X(r"\ell(1, 1) = 5", size=38, color=INK).move_to([1.85, 2.35, 0])
        v2 = X(r"\ell(-1, 1) = -1", size=38, color=INK).move_to([5.0, 2.35, 0])
        w1 = X("p", "+", "q", "=", "5", size=38, color=INK).move_to([1.85, 1.5, 0])
        w2 = X("q", "-", "p", "=", "-1", size=38, color=INK).move_to([5.0, 1.5, 0])
        for w in (w1, w2):
            w[0].set_color(AMBER); w[2].set_color(AMBER)
        self.at("24.56s")
        self.play(Write(v1), run_time=0.8)
        self.at("26.40s")
        self.play(Write(v2), run_time=0.9)
        self.at("29.12s")
        self.play(Write(w1), run_time=0.8)
        self.at("31.16s")
        self.play(Write(w2), run_time=0.8)
        three = X("3", color=AMBER, size=38).move_to(s1[2])
        two = X("2", color=AMBER, size=38).move_to(s2[2])
        fin = X(r"\ell(x, y)", "=", "3", "x", "+", "2", "y", size=44, color=INK)
        fin[2].set_color(AMBER); fin[5].set_color(AMBER)
        fin.move_to([3.4, -1.35, 0])
        self.at("34.56s")
        self.play(ReplacementTransform(s1[2], three), ReplacementTransform(s2[2], two), run_time=0.6)
        self.play(Write(fin), run_time=0.9)
        self.finish()
