import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F03(Base):
    """S1.2 Linear functions, and the dot product: the machine's side written as the unit vectors go through."""

    def construct(self):
        m = Machine(r"\ell", w=3.6, h=2.4).move_to([-2.6, 0.15, 0])
        self.at("0.36s")
        self.play(FadeIn(m), run_time=0.5)
        law1 = X(r"\ell(cU) = c\,\ell(U)", size=40, color=INK).move_to([-2.6, 2.55, 0])
        law2 = X(r"\ell(U + V) = \ell(U) + \ell(V)", size=40, color=INK).next_to(law1, DOWN, buff=0.18)
        law1[0][3].set_color(AMBER); law1[0][8].set_color(AMBER)
        self.at("3.76s")
        self.play(FadeIn(law1), run_time=0.45)
        self.at("4.64s")
        self.play(FadeIn(law2), run_time=0.45)

        # s1: E1, E2, En go through; c1, c2, cn written on the machine's side
        side_pts = [m.body.get_center() + np.array([0.7, y, 0]) for y in (0.55, 0.05, -0.38, -0.78)]
        sides = []
        for k, (e, c, key) in enumerate(((r"E_1", r"c_1", "6.16s"), (r"E_2", r"c_2", None), (r"E_n", r"c_n", None))):
            E = X(e, size=40, color=BLUE).move_to(m.slot_pt() + 1.3 * LEFT)
            cc = X(c, size=40, color=AMBER).move_to(m.out_pt() + 0.5 * RIGHT)
            if key:
                self.at(key)
            rt = 0.9 if k == 0 else 0.6
            self.play(FadeIn(E, shift=0.4 * RIGHT), run_time=rt * 0.3)
            self.play(E.animate.move_to(m.slot_pt()).scale(0.6).set_opacity(0), run_time=rt * 0.3)
            self.play(FadeIn(cc, shift=0.3 * DOWN), run_time=rt * 0.2)
            dst = side_pts[k if k < 2 else 3]
            self.play(cc.animate.move_to(dst).scale(0.85), run_time=rt * 0.3)
            sides.append(cc)
            self.remove(E)
        vd = X(r"\vdots", size=36, color=AMBER).move_to(side_pts[2])
        self.play(FadeIn(vd), run_time=self.fit(0.25, "9.20s"))
        sides.insert(2, vd)
        form = X(r"\ell(U) =", r"c_1", r"u_1 + \dots +", r"c_n", r"u_n", size=44, color=INK)
        form[1].set_color(AMBER); form[3].set_color(AMBER)
        form.move_to([-2.2, -2.2, 0])
        self.at("9.20s")
        self.play(FadeIn(form[0]), FadeIn(form[2]), FadeIn(form[4]), TransformFromCopy(sides[0], form[1]),
                  TransformFromCopy(sides[3], form[3]), run_time=0.9)
        cu = X(r"= C \cdot U", size=44, color=INK).next_to(form, RIGHT, buff=0.2)
        cu[0][1].set_color(TEAL)
        self.at("12.32s")
        self.play(FadeIn(cu), run_time=0.45)
        Cv = X(r"C = \begin{pmatrix} c_1 \\ \vdots \\ c_n \end{pmatrix}", size=40, color=AMBER).move_to([1.8, 0.15, 0])
        Cv[0][0].set_color(TEAL)
        self.at("14.08s")
        self.play(TransformFromCopy(VGroup(*sides), Cv), run_time=0.7)

        # s2: the dot product
        self.at("s2")
        grp = VGroup(m, *sides, Cv)
        fc = VGroup(form, cu)
        self.play(grp.animate.scale(0.6).to_corner(UL, buff=0.45).shift(0.55 * DOWN), FadeOut(law1), FadeOut(law2),
                  fc.animate.scale(0.75).move_to([1.6, 2.35, 0]), run_time=0.6)
        dotf = X(r"U \cdot V =", r"u_1v_1", r"+ \dots +", r"u_nv_n", size=44, color=INK)
        dotf.move_to([-3.3, 0.2, 0])
        self.at("15.92s")
        self.play(Write(dotf), run_time=0.6)
        uls = VGroup(*[Line(dotf[i].get_corner(DL), dotf[i].get_corner(DR)).shift(0.08 * DOWN).set_stroke(TEAL, 3) for i in (1, 3)])
        self.at("16.64s")
        self.play(LaggedStart(*[Create(u) for u in uls], lag_ratio=0.4), run_time=0.6)
        uu = X(r"U \cdot U = \|U\|^2", size=44, color=INK).next_to(dotf, DOWN, buff=0.4).align_to(dotf, LEFT)
        self.at("19.96s")
        self.play(FadeIn(uu), run_time=0.45)
        c0 = np.array([-5.4, -2.35, 0])
        a1 = vec(c0, c0 + 1.5 * RIGHT + 0.25 * UP)
        d2 = np.array([-0.25, 1.5, 0])
        a2 = vec(c0, c0 + np.array([-0.25 * 0.6, 0.9, 0]))
        u1 = (a1.get_end() - c0); u2 = (a2.get_end() - c0)
        mk = ral(c0, u1, u2, s=0.2)
        ill = note("illustration", size=18).next_to(VGroup(a1, a2), DOWN, buff=0.08)
        self.at("23.28s")
        self.play(GrowArrow(a1), GrowArrow(a2), Create(mk), FadeIn(ill), run_time=0.6)
        uv0 = X(r"U \cdot V = 0", size=40, color=TEAL).next_to(a1, RIGHT, buff=0.4).shift(0.25 * UP)
        self.at("26.80s")
        self.play(FadeIn(uv0), run_time=0.45)

        # s3: fewer than n vectors in R^n: a unit vector perpendicular to all of them
        o = np.array([3.4, -1.4, 0])
        ex, ey = np.array([1.0, -0.35, 0]), np.array([0.75, 0.42, 0])
        patch = Polygon(o - 1.4 * ex - 1.3 * ey, o + 1.7 * ex - 1.3 * ey, o + 1.7 * ex + 1.6 * ey, o - 1.4 * ex + 1.6 * ey)
        patch.set_stroke(SLATE, 1.5).set_fill(SLATE, 0.16)
        b1 = vec(o, o + 1.5 * ex)
        b2 = vec(o, o + 1.4 * ey)
        tag = note("n = 3, illustration", size=20).next_to(patch, DOWN, buff=0.12)
        self.at("29.44s")
        self.play(FadeIn(patch), GrowArrow(b1), GrowArrow(b2), FadeIn(tag), run_time=0.7)
        nup = np.array([0.0, 1.0, 0])
        Na = vec(o, o + 1.6 * nup, color=TEAL)
        Nl = X("N", size=38, color=TEAL).next_to(Na.get_end(), LEFT, buff=0.12)
        self.at("33.36s")
        self.play(GrowArrow(Na), FadeIn(Nl), run_time=0.6)
        mks = VGroup(ral(o, nup, ex, s=0.2), ral(o, nup, ey, s=0.2))
        self.at("34.80s")
        self.play(Create(mks), run_time=0.2)
        self.finish()
