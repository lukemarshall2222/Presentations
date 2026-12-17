import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

# the picture's example vectors (Appendix A.1)
U, W, V = np.array([1.6, 0.4]), np.array([0.8, 0.9]), np.array([0.6, 1.6])
det = lambda a, b: a[0] * b[1] - a[1] * b[0]
assert abs(det(U, V) - 2.32) < 1e-9 and abs(det(W, V) - 0.74) < 1e-9 and abs(det(U + W, V) - 3.06) < 1e-9
assert det(U, W) > 0


class F04(Base):
    """S2.2 W: multiply out and regroup (showpiece: TransformMatchingTex)."""

    def construct(self):
        self.add(strip("Show: the 2 × 2 determinant is linear in each column"))
        tk = tk_det().mini()
        self.add(tk)
        x0 = -6.4
        L = lambda m, y: m.move_to([x0 + m.width / 2, y, 0])
        l1 = L(X(r"\det[U\ V] = u_1v_2 - u_2v_1", size=40, color=INK), 1.75)
        self.at("0.72s")
        self.play(Write(l1), tk.glow(TK_DET["two"]), run_time=0.8)
        # s1: the U + W column
        l2 = X(r"\det[U+W,\ V] =", "(", "u_1", "+", "w_1", ")", "v_2", "-", "(", "u_2", "+", "w_2", ")", "v_1", size=40, color=INK)
        for i in (2, 9):
            l2[i].set_color(BLUE)
        for i in (4, 11):
            l2[i].set_color(BLUE2)
        L(l2, 0.95)
        self.at("2.08s")
        self.play(Write(l2), run_time=1.2)
        self.at("4.72s")
        self.play(Indicate(VGroup(*l2[1:6]), color=AMBER, scale_factor=1.06),
                  Indicate(VGroup(*l2[8:13]), color=AMBER, scale_factor=1.06), run_time=0.7)

        def terms(*parts):
            m = X(*parts, size=40, color=INK)
            for k, p in enumerate(parts):
                if p.startswith("u_"):
                    m[k][0:2].set_color(BLUE)
                elif p.startswith("w_"):
                    m[k][0:2].set_color(BLUE2)
            return m

        l3 = terms("=", "u_1v_2", "+", "w_1v_2", "-", "u_2v_1", "-", "w_2v_1")
        l3.next_to(l2[0], DOWN, buff=0.38, aligned_edge=RIGHT).align_to(l2[0], RIGHT)
        l3.shift((l2[0].get_right()[0] + 0.2 - l3[0].get_left()[0]) * RIGHT)
        self.at("5.60s")
        self.play(TransformFromCopy(VGroup(*l2[1:]), VGroup(*l3[1:])), FadeIn(l3[0]), run_time=0.95)
        l4 = terms("=", "(", "u_1v_2", "-", "u_2v_1", ")", "+", "(", "w_1v_2", "-", "w_2v_1", ")")
        l4.shift(l3[0].get_center() - l4[0].get_center())
        self.at("6.64s")
        self.play(TransformMatchingTex(l3, l4, path_arc=-PI / 2), run_time=1.0)
        b1 = Brace(VGroup(*l4[1:6]), DOWN, buff=0.08, color=DIM)
        b2 = Brace(VGroup(*l4[7:12]), DOWN, buff=0.08, color=DIM)
        t1 = X(r"\det[U\ V]", size=34, color=GOLD).next_to(b1, DOWN, buff=0.08)
        t2 = X(r"\det[W\ V]", size=34, color=GOLD2).next_to(b2, DOWN, buff=0.08)
        ck1 = check().next_to(l4, RIGHT, buff=0.3)
        self.at("8.64s")
        self.play(GrowFromCenter(b1), GrowFromCenter(b2), FadeIn(t1), FadeIn(t2), Create(ck1), run_time=0.7)
        # s3: the second column
        l5 = L(X(r"\det[U,\ V+W] = \det[U\ V] + \det[U\ W]", size=40, color=INK), -1.08)
        self.at("10.16s")
        self.play(Write(l5), run_time=1.0)
        ck2 = check().next_to(l5, RIGHT, buff=0.3)
        self.at("11.44s")
        self.play(Create(ck2), run_time=0.4)
        # s4: a scale factor comes out
        l6 = X("(", "c", r"u_1)v_2 - (", "c", r"u_2)v_1", size=40, color=INK)
        l6[1].set_color(AMBER); l6[3].set_color(AMBER)
        L(l6, -1.95)
        self.at("12.56s")
        self.play(Write(l6), run_time=0.9)
        l7 = X("=", "c", r"\,(u_1v_2 - u_2v_1)", size=40, color=INK)
        l7[1].set_color(AMBER)
        l7.next_to(l6, RIGHT, buff=0.25)
        self.at("14.00s")
        c2 = l6[3].copy()
        self.play(ReplacementTransform(l6[1].copy(), l7[1]), c2.animate.move_to(l7[1]),
                  FadeIn(l7[0]), FadeIn(l7[2]), l6[1].animate.set_opacity(0.3), l6[3].animate.set_opacity(0.3), run_time=0.65)
        self.remove(c2)
        ck3 = check().next_to(l7, RIGHT, buff=0.25)
        self.at("14.72s")
        self.play(Create(ck3), run_time=0.4)
        # s5: the picture
        work = VGroup(l1, l2, l4, b1, b2, t1, t2, ck1, l5, ck2, l6, l7, ck3)
        sc = 1.08
        o = np.array([1.15, -2.35, 0])
        P = lambda q: o + sc * np.array([q[0], q[1], 0])
        axes = VGroup(Line(P((-0.2, 0)), P((3.6, 0))), Line(P((0, -0.2)), P((0, 3.0)))).set_stroke(AXIS, 2)
        au = vec(P((0, 0)), P(U), color=BLUE, width=4, tip=0.16)
        av = vec(P((0, 0)), P(V), color=BLUE, width=4, tip=0.16)
        aw = vec(P((0, 0)), P(W), color=BLUE2, width=4, tip=0.16)
        lu = X("U", size=30, color=BLUE).next_to(P(U), DOWN, buff=0.08)
        lv = X("V", size=30, color=BLUE).next_to(P(V), LEFT, buff=0.08)
        lw = X("W", size=30, color=BLUE2).next_to(P(W), RIGHT, buff=0.05).shift(0.1 * DOWN)
        fe = note("for example", size=24).move_to([5.3, -1.25, 0])
        self.at("15.84s")
        self.play(work.animate.set_opacity(0.35).scale(0.68, about_point=[x0, 2.2, 0]), FadeIn(axes), GrowArrow(au), GrowArrow(av), GrowArrow(aw),
                  FadeIn(VGroup(lu, lv, lw, fe)), run_time=0.7)
        box1 = signed_box(P((0, 0)), sc * np.r_[U, 0], sc * np.r_[V, 0], 1)
        n1 = N("2.32", size=22, color=GOLD).move_to(P((U + V) / 2))
        self.at("16.80s")
        self.play(FadeIn(box1), FadeIn(n1), run_time=0.6)
        apart = np.array([0.9, -0.1])
        box2 = signed_box(P(apart), sc * np.r_[W, 0], sc * np.r_[V, 0], 1, color=GOLD2)
        n2 = N("0.74", size=22, color=GOLD2).move_to(P(apart + (W + V) / 2))
        g2 = VGroup(box2, n2)
        g2.shift(sc * 1.25 * RIGHT)
        self.at("19.04s")
        self.play(FadeIn(g2), run_time=0.6)
        self.at("20.16s")
        self.play(g2.animate.shift(P(U) - box2.get_vertices()[0]), run_time=0.8)
        # the wedge 0, U, U + W moves up by V into the notch
        dashed = DashedVMobject(Polygon(P((0, 0)), P(U + W), P(U + W + V), P(V)), num_dashes=40).set_stroke(INK, 2)
        pent = Polygon(P((0, 0)), P(U + W), P(U + W + V), P(U + V), P(V)).set_stroke(width=0).set_fill(GOLD, 0.32)
        wedge = Polygon(P((0, 0)), P(U), P(U + W)).set_stroke(GOLD, 2.5).set_fill(GOLD, 0.45)
        self.at("21.04s")
        self.play(FadeIn(dashed), FadeIn(pent), FadeIn(wedge), box1.animate.set_fill(opacity=0), box2.animate.set_fill(opacity=0),
                  run_time=0.3)
        self.play(wedge.animate.shift(sc * np.r_[V, 0]), FadeOut(box1), FadeOut(box2), n1.animate.set_opacity(0.6),
                  n2.animate.set_opacity(0.6), run_time=self.fit(1.2, "23.20s"))
        big = signed_box(P((0, 0)), sc * np.r_[U + W, 0], sc * np.r_[V, 0], 1, opacity=0.4)
        sumt = X("2.32 + 0.74 = 3.06", size=34, color=GOLD).move_to([5.05, -1.9, 0])
        self.at("23.20s")
        self.play(FadeIn(big), FadeOut(pent), FadeOut(wedge), FadeOut(dashed), FadeOut(n1), FadeOut(n2), FadeIn(sumt), run_time=0.6)
        # s6
        bn = banner("The 2 × 2 formula obeys the first rule: it's linear in each column.")
        self.at("24.80s")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.at("26.00s")
        self.play(tk.glow(TK_DET["i"]))
        self.finish()
