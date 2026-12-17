import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
from f13 import F1, T1, F2, T2, SU, S_SHIFT, s5, s5_sphere

rng = np.random.default_rng(5)
for _ in range(200):
    a, b, c, d = rng.uniform(0, PI, 2).tolist() + rng.uniform(0, TAU, 2).tolist()
    lhs = float(sph(1, a, c) @ sph(1, b, d))
    assert abs(lhs - (math.cos(b - a) - math.sin(b) * math.sin(a) * (1 - math.cos(d - c)))) < 1e-12


class F14(Base3D):
    """S7.2 W: two identities. A shared factor pulled out front, a pair folded into one cosine, a trade-in;
    P2 slides along its parallel onto P1's meridian."""

    def lab3(self, tex, pt, color=INK, size=30, back=False):
        m = X(tex, color=color, size=size).move_to(pt)
        if back:
            m.add_to_back(bg_rect(m, buff=0.04, opacity=0.85))
        self.add_fixed_orientation_mobjects(m)
        self.remove(m)
        return m

    def construct(self):
        st = strip("Problem 5: show ", r"$P_1\cdot P_2 = \cos(\varphi_2-\varphi_1) - \sin\varphi_2\sin\varphi_1(1-\cos(\theta_2-\theta_1))$")
        dk = sph_dock()
        self.add_fixed_in_frame_mobjects(st, dk)
        sp, zax = s5_sphere()
        zl = self.lab3("z", s5((0, 0, 1.65)), color=PAPER)
        p1, p2 = s5(sph(1, F1, T1)), s5(sph(1, F2, T2))
        d1 = Dot3D(p1, radius=0.08, color=BLUE)
        d2 = Dot3D(p2, radius=0.08, color=AMBER)
        a1 = Line(S_SHIFT, p1).set_stroke(BLUE, 4)
        a2 = Line(S_SHIFT, p2).set_stroke(AMBER, 4)
        L1 = self.lab3(r"P_1", p1 + screen_vec(-0.42, 0.2), color=BLUE, back=True)
        L2 = self.lab3(r"P_2", p2 + 0.3 * OUT + 0.2 * RIGHT, color=AMBER)
        self.add(sp, zax, zl, a1, a2, d1, d2, L1, L2)
        S = 28
        x0 = QX + 0.2

        def fx(m):
            self.add_fixed_in_frame_mobjects(m)
            self.remove(m)
            return m
        l0 = fx(X(r"P_i = (\sin\varphi_i\cos\theta_i,\ \sin\varphi_i\sin\theta_i,\ \cos\varphi_i)", size=S, color=INK)
                .move_to([x0, 1.95, 0], aligned_edge=LEFT))
        self.at("0.72s")
        self.play(Write(l0), glow(dk, 1), run_time=0.9)
        # s2: three products; the shared factor pulled out front
        sA = r"\sin\varphi_1\sin\varphi_2"
        la = X(r"P_1\cdot P_2 =", sA, r"\cos\theta_1\cos\theta_2", size=S, color=INK).move_to([x0, 1.2, 0], aligned_edge=LEFT)
        lb = X("+", sA, r"\sin\theta_1\sin\theta_2", r"+\,\cos\varphi_1\cos\varphi_2", size=S, color=INK)
        lb.move_to([x0 + 1.75, 0.6, 0], aligned_edge=LEFT)
        fx(la), fx(lb)
        self.at("1.84s")
        self.play(Write(la), Write(lb), run_time=self.fit(1.6, "4.88s"))
        m2 = X("=", sA, r"\big(\cos\theta_1\cos\theta_2 + \sin\theta_1\sin\theta_2\big)", r"+\,\cos\varphi_1\cos\varphi_2", size=S, color=INK)
        m2.move_to([x0 + 0.35, -0.1, 0], aligned_edge=LEFT)
        fx(m2)
        self.at("4.88s")
        self.play(la[1].animate.set_color(AMBER), lb[1].animate.set_color(AMBER), run_time=0.4)
        self.play(ReplacementTransform(VGroup(self.fcopy(la[1]), self.fcopy(lb[1])), m2[1]), FadeIn(m2[0]),
                  ReplacementTransform(self.fcopy(VGroup(la[2], lb[0], lb[2])), m2[2]), ReplacementTransform(self.fcopy(lb[3]), m2[3]),
                  run_time=self.fit(1.0, "s3"))
        self.play(VGroup(la, lb).animate.set_opacity(0.4), run_time=self.fit(0.3, "s3"))
        # s3: the pair folds into one cosine
        m3 = X("=", sA, r"\cos(\theta_2-\theta_1)", r"+\,\cos\varphi_1\cos\varphi_2", size=S, color=INK).move_to(m2, aligned_edge=LEFT)
        rs = fx(mixed(r"$\cos(A-B) = \cos A\cos B + \sin A\sin B$", size=20, color=DIM, slant=ITALIC, tex_size=30)
                .next_to(m2, DOWN, buff=0.12).align_to(m2, LEFT).shift(0.4 * RIGHT))
        fx(m3)
        self.at("8.88s")
        self.play(ReplacementTransform(m2[0], m3[0]), ReplacementTransform(m2[1], m3[1]), ReplacementTransform(m2[2], m3[2]),
                  ReplacementTransform(m2[3], m3[3]), FadeIn(rs), run_time=0.9)
        # s4: the trade-in
        self.at("13.12s")
        self.play(m3[3].animate.shift(0.45 * UP).set_color(AMBER), run_time=0.5)
        m4 = X("=", sA, r"\cos(\theta_2-\theta_1)", r"+\,\cos(\varphi_2-\varphi_1)", r"-\,\sin\varphi_1\sin\varphi_2", size=S, color=INK)
        m4.move_to(m3, aligned_edge=LEFT)
        fx(m4)
        self.at("16.96s")
        self.play(FadeOut(m3[3], shift=0.3 * UP), FadeIn(m4[3], shift=0.3 * DOWN), ReplacementTransform(m3[0], m4[0]),
                  ReplacementTransform(m3[1], m4[1]), ReplacementTransform(m3[2], m4[2]), run_time=0.6)
        self.at("17.68s")
        self.play(FadeIn(m4[4], shift=0.3 * DOWN), run_time=0.5)
        res = X(r"P_1\cdot P_2 = \cos(\varphi_2-\varphi_1)", r"-\,\sin\varphi_2\sin\varphi_1", r"\big(1 - \cos(\theta_2-\theta_1)\big)",
                size=S + 2, color=INK).move_to([x0 + 0.2, -1.25, 0], aligned_edge=LEFT)
        fx(res)
        self.at("19.44s")
        self.play(ReplacementTransform(self.fcopy(VGroup(m4[1], m4[4])), res[1]), ReplacementTransform(self.fcopy(m4[2]), res[2]),
                  ReplacementTransform(self.fcopy(VGroup(m4[0], m4[3])), res[0]), run_time=0.9)
        box = fx(answer_box(res))
        ok = fx(check().next_to(box, RIGHT, buff=0.2))
        self.at("20.72s")
        self.play(Create(box), Create(ok), run_time=self.fit(0.6, "s5"))

        # s5: on one meridian: P2 slides along its parallel onto P1's meridian
        mer = ParametricFunction(lambda t: s5(sph(1, t, T1)), t_range=[0, PI]).set_stroke(BLUE, 3)
        par = ParametricFunction(lambda t: s5(sph(1, F2, t)), t_range=[T1, T2]).set_stroke(AMBER, 1.5, opacity=0.6)
        self.at("22.24s")
        self.play(Create(mer), FadeIn(par), run_time=0.4)
        L2.clear_updaters()
        self.play(Rotate(VGroup(d2, a2), T1 - T2, axis=OUT, about_point=S_SHIFT), FadeOut(L2),
                  res[2].animate.set_color(TEAL), run_time=self.fit(1.0, "23.92s"))
        arc = ParametricFunction(lambda t: s5(sph(1.0, t, T1)), t_range=[F1, F2]).set_stroke(TEAL, 6)
        al = self.lab3(r"\varphi_2-\varphi_1", s5(sph(1.0, (F1 + F2) / 2, T1)) + screen_vec(-0.85, 0.0), color=TEAL, back=True)
        self.at("23.92s")
        self.play(Create(arc), FadeIn(al), run_time=0.7)
        fin = fx(X(r"P_1\cdot P_2 = \cos(\varphi_2-\varphi_1)", size=S + 2, color=GREEN).move_to([x0 + 0.2, -2.0, 0], aligned_edge=LEFT))
        ok2 = fx(check().next_to(fin, RIGHT, buff=0.25))
        why = fx(mixed("$\\theta_2 = \\theta_1$", ": that factor is 0", size=20, color=TEAL).next_to(ok2, RIGHT, buff=0.35))
        self.at("25.28s")
        self.play(FadeIn(fin), Create(ok2), FadeIn(why), run_time=0.6)
        # s6: the takeaway
        bn = fx(banner("The dot product of two unit vectors", "is the cosine of the angle between them.", size=20, right=2.05))
        self.at("26.40s")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
