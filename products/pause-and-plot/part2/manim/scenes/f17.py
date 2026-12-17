import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import f16


class F17(Base):
    """S9.2 W: factor out, split and regroup. The t's gathered out of every term; the sum unzipped into two."""

    def construct(self):
        L = f16.layout()
        tk, q = L["tk"], L["q"]
        rest = VGroup(L["l"], L["fixed"], L["tests"], L["tnote"])
        self.add(tk, q, rest)
        st = strip(mixed("Show that ", r"$\ell(U) = c_1u_1 + \cdots + c_nu_n$", " is linear: ",
                         r"$\text{(a) } \ell(tU) = t\,\ell(U),\ \ \text{(b) } \ell(U + V) = \ell(U) + \ell(V)$",
                         size=22, color=PAPER))
        ha = T("(a)", size=26, color=DIM).move_to([-6.3, 1.7, 0], aligned_edge=LEFT)
        hb = T("(b)", size=26, color=DIM).move_to([-6.3, -0.15, 0], aligned_edge=LEFT)
        self.play(to_strip(q, st), FadeOut(rest), tk.glow(4), run_time=0.75)
        self.at("0.80s")
        self.play(FadeIn(ha), FadeIn(hb), run_time=0.4)

        X0 = -5.6
        a1 = X(r"\ell(tU) =", "c_1(", "t", "u_1)", "+", "c_2(", "t", "u_2)", r"+ \cdots +", "c_n(", "t", "u_n)",
               size=38, color=INK)
        for i in (2, 6, 10):
            a1[i].set_color(AMBER)
        a1.move_to([X0, 1.7, 0], aligned_edge=LEFT)
        self.at("3.04s")
        self.play(Write(a1), run_time=1.0)
        a2 = X("=", "t", r"\,(c_1u_1 + \cdots + c_nu_n)", "=", "t", r"\,\ell(U)", size=38, color=INK)
        a2[1].set_color(AMBER); a2[4].set_color(AMBER)
        a2.next_to(a1, DOWN, buff=0.32).align_to(a1[1], LEFT).shift(0.5 * LEFT)
        ts = [a1[i].copy() for i in (2, 6, 10)]
        self.add(*ts)
        self.at("4.32s")
        self.play(LaggedStart(*[t.animate.move_to(a2[1]) for t in ts], lag_ratio=0.08),
                  a1[2].animate.set_opacity(0.3), a1[6].animate.set_opacity(0.3), a1[10].animate.set_opacity(0.3),
                  run_time=self.fit(0.9, "5.44s"))
        self.remove(*ts)
        self.add(a2[1])
        ok1 = check(color=SLATE).next_to(a2, RIGHT, buff=0.35)
        self.at("5.44s")
        self.play(FadeIn(a2[0]), FadeIn(a2[2:]), Create(ok1), run_time=0.6)

        # (b): split each bracket, regroup
        b1 = X(r"\ell(U + V) =", "c_1(", "u_1", "+", "v_1", ")", r"+ \cdots +", "c_n(", "u_n", "+", "v_n", ")",
               size=38, color=INK)
        for i in (2, 8):
            b1[i].set_color(BLUE)
        for i in (4, 10):
            b1[i].set_color(LILAC)
        b1.move_to([X0, -0.15, 0], aligned_edge=LEFT)
        self.at("6.96s")
        self.play(Write(b1), run_time=0.8)
        up = X("c_1", "u_1", r"+ \cdots +", "c_n", "u_n", size=38, color=INK)
        dn = X("c_1", "v_1", r"+ \cdots +", "c_n", "v_n", size=38, color=INK)
        up[1].set_color(BLUE); up[4].set_color(BLUE)
        dn[1].set_color(LILAC); dn[4].set_color(LILAC)
        mid = VGroup(*b1[1:]).get_center()
        up.move_to(mid + 0.55 * UP)
        dn.move_to(mid + 0.6 * DOWN)
        cs = lambda k: b1[k][:2]   # 'c_1' without the bracket
        self.at("7.84s")
        self.play(LaggedStart(
            AnimationGroup(TransformFromCopy(b1[1][0:2], up[0]), TransformFromCopy(b1[1][0:2], dn[0]),
                           b1[2].animate.move_to(up[1]), b1[4].animate.move_to(dn[1])),
            AnimationGroup(TransformFromCopy(b1[6], up[2]), TransformFromCopy(b1[6], dn[2])),
            AnimationGroup(TransformFromCopy(b1[7][0:2], up[3]), TransformFromCopy(b1[7][0:2], dn[3]),
                           b1[8].animate.move_to(up[4]), b1[10].animate.move_to(dn[4])), lag_ratio=0.3),
            FadeOut(VGroup(b1[1], b1[3], b1[5], b1[6], b1[7], b1[9], b1[11])), run_time=1.2)
        self.remove(b1[2], b1[4], b1[8], b1[10])
        self.add(up[1], up[4], dn[1], dn[4])
        b2 = X(r"(c_1u_1 + \cdots + c_nu_n)", "+", r"(c_1v_1 + \cdots + c_nv_n)", "=", r"\ell(U) + \ell(V)",
               size=33, color=INK)
        b2.next_to(b1[0], RIGHT, buff=0.15)
        ok2 = check(color=SLATE).next_to(b2, RIGHT, buff=0.3)
        self.at("9.52s")
        self.play(ReplacementTransform(up, b2[0]), ReplacementTransform(dn, b2[2]), FadeIn(b2[1]), FadeIn(b2[3:]),
                  Create(ok2), run_time=0.9)

        # s3
        self.at("10.88s")
        self.play(ok1.animate.set_stroke(GREEN), ok2.animate.set_stroke(GREEN), run_time=0.4)
        ans = mixed("every ", r"$c_1u_1 + \cdots + c_nu_n$", " is linear", size=26, color=INK, tex_size=36)
        ans.move_to([-2.0, -1.35, 0])
        self.at("13.68s")
        self.play(FadeIn(ans), Create(answer_box(ans)[0]), run_time=0.7)
        self.at("s4")
        self.play(rise(banner("So the linear functions on ℝⁿ are exactly the combinations of the entries.")))
        self.finish()
