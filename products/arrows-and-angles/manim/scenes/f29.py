import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

Q = np.array([[1, 1, 1, 1], [1, 1, -1, -1], [1, -1, 1, -1], [-1, 1, 1, -1]])
V = Q / 2
Xv = np.array([1, 2, 3, 4])
C = V @ Xv
assert list(C) == [5, -2, -1, 0]                                  # Appendix A 18
assert (5 * V[0] - 2 * V[1] - V[2] == Xv).all()
assert (Q.T @ C / 2 == Xv).all()                                   # the ghost system checks out


def half(v):
    return "1/2" if v > 0 else "-1/2"


class F29(Base):
    """S8.3 Coordinates for free: dotting with one V_i is a filter that passes only its own term."""

    def construct(self):
        r1 = X("c_1V_1", "+", "c_2V_2", "+", "c_3V_3", "+", "c_4V_4", "=", "0", size=44, color=INK).move_to([0, 2.35, 0])
        self.at("2.40s")
        self.play(Write(r1), run_time=0.9)
        terms = [X(f"c_{j}", rf"(V_{j}\cdot V_2)", size=38, color=INK) for j in range(1, 5)]
        for t in terms:
            t[1].set_color(TEAL)
        r2 = VGroup(terms[0], X("+", size=38), terms[1], X("+", size=38), terms[2], X("+", size=38), terms[3],
                    X("=", size=38), X("0", size=38)).arrange(RIGHT, buff=0.2)
        r2.set_color(INK)
        for t in terms:
            t[1].set_color(TEAL)
        r2.move_to([0, 1.45, 0])
        self.at("3.68s")
        self.play(*[TransformFromCopy(r1[i], r2[i]) for i in range(9)], run_time=1.0)
        zs = VGroup(*[N("0", size=26, color=DIM).move_to(terms[j]) for j in (0, 2, 3)])
        self.at("5.92s")
        self.play(*[FadeOut(terms[j], scale=0.2) for j in (0, 2, 3)], FadeIn(zs), run_time=0.6)
        self.play(FadeOut(zs, scale=0.2), FadeOut(r2[1]), FadeOut(r2[3]), FadeOut(r2[5]), terms[1].animate.set_color(AMBER),
                  VGroup(r2[7], r2[8]).animate.next_to(terms[1], RIGHT, buff=0.2),
                  run_time=self.fit(0.6, "7.44s"))
        c2 = X("c_2", "=", "0", size=44, color=AMBER).move_to([0, 0.55, 0])
        self.at("7.44s")
        self.play(FadeIn(c2, shift=0.2 * DOWN), run_time=0.6)

        # s1: the same trick finds coordinates
        fx = X("X", "=", r"(V_1\cdot X)", "V_1", "+", r"\dots", "+", r"(V_n\cdot X)", "V_n", size=46, color=INK)
        fx[0].set_color(TEAL)
        fx[2].set_color(AMBER)
        fx[7].set_color(AMBER)
        fx.move_to([0, 2.35, 0])
        self.at("11.60s")
        self.play(FadeOut(VGroup(r1, r2[7], r2[8], terms[1], c2)), run_time=0.4)
        self.play(Write(fx), run_time=1.0)
        self.at("14.72s")
        self.play(Indicate(fx[2], color=AMBER, scale_factor=1.15), Indicate(fx[7], color=AMBER, scale_factor=1.15), run_time=0.8)

        # s2: X = (1, 2, 3, 4) and the four V rows
        xc = Cells(list(Xv), size=24, w=0.56, h=0.55)
        xl = named("X", xc, color=TEAL)
        xg = VGroup(xl, xc).move_to([-5.0, 0.95, 0])
        rows = VGroup(*[Cells([half(v) for v in Q[i]], size=22, w=0.86, h=0.5) for i in range(4)]).arrange(DOWN, buff=0.12)
        rows.move_to([-0.05, 0.1, 0])
        vl = VGroup(*[X(f"V_{i + 1}", color=BLUE, size=36).next_to(rows[i], LEFT, buff=0.25) for i in range(4)])
        coef = VGroup(*[RoundedRectangle(corner_radius=0.1, width=0.8, height=0.5).set_stroke(AMBER, 2).set_fill(GRID, 1)
                        .next_to(rows[i], RIGHT, buff=0.55) for i in range(4)])
        ch = X(r"V_j\cdot X", size=32, color=AMBER).next_to(coef, UP, buff=0.18)
        self.at("16.48s")
        self.play(FadeIn(xg), LaggedStart(*[FadeIn(VGroup(vl[i], rows[i])) for i in range(4)], lag_ratio=0.15),
                  FadeIn(coef), FadeIn(ch), run_time=1.0)
        vals = [N(int(c), size=24, color=AMBER).move_to(coef[i]) for i, c in enumerate(C)]
        hls = [SurroundingRectangle(VGroup(vl[i], rows[i]), color=BLUE, buff=0.06, corner_radius=0.08, stroke_width=2.5) for i in range(4)]
        prev = None
        for i, key in enumerate(["20.00s", "20.72s", "21.60s", "22.48s"]):
            self.at(key)
            an = [Create(hls[i]), FadeIn(vals[i], shift=0.25 * RIGHT)]
            if prev is not None:
                an.append(FadeOut(prev))
            self.play(*an, run_time=0.4)
            prev = hls[i]
        # s3: the combination, term by term
        cb = X("X", "=", "5", "V_1", "-", "2", "V_2", "-", "V_3", size=48, color=INK)
        cb[0].set_color(TEAL)
        for i in (2, 5):
            cb[i].set_color(AMBER)
        for i in (3, 6, 8):
            cb[i].set_color(BLUE)
        cb.move_to([-3.5, -2.35, 0])
        self.at("24.48s")
        self.play(FadeOut(prev), FadeIn(VGroup(*cb[:4])), run_time=0.5)
        self.at("26.00s")
        self.play(FadeIn(VGroup(*cb[4:7])), run_time=0.5)
        self.at("27.12s")
        self.play(FadeIn(VGroup(*cb[7:])), run_time=0.45)
        k = check().next_to(xc, UP, buff=0.2)
        self.at("27.76s")
        self.play(Create(k), run_time=0.4)
        # the equations nobody needs
        eqs = VGroup(*[X(r"\tfrac12(" + " ".join(
            (("+" if j and Q[j][i] > 0 else "") if Q[j][i] > 0 else "-") + f"c_{j + 1}" for j in range(4)) + f") = {Xv[i]}",
            size=30, color=DIM) for i in range(4)]).arrange(DOWN, buff=0.14, aligned_edge=RIGHT)
        eqs.move_to([4.85, -2.0, 0])
        nn = note("not needed", size=20).next_to(eqs, UP, buff=0.15)
        strike = Line(eqs.get_corner(DL) + 0.1 * LEFT, eqs.get_corner(UR) + 0.1 * RIGHT).set_stroke(RED, 4)
        self.at("31.60s")
        self.play(FadeIn(eqs), FadeIn(nn), run_time=0.7)
        self.play(Create(strike), run_time=0.5)
        self.at("34.08s")
        self.play(*[Indicate(VGroup(coef[i], vals[i]), color=AMBER, scale_factor=1.12) for i in range(4)], run_time=self.fit(0.6, 34.72))
        self.finish()
