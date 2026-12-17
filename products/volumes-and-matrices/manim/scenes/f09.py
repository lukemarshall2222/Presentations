import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

A2 = np.array([[2, 5], [-2, 1]])           # columns (2, -2) and (5, 1)
assert round(np.linalg.det(A2)) == 12 and 2 * 1 - (-2) * 5 == 12
A3 = np.array([[0, 1, 2], [5, 6, 7], [-1, 3, 2]])
MIN = [np.delete(np.delete(A3, 0, 0), j, 1) for j in range(3)]
assert [round(np.linalg.det(m)) for m in MIN] == [-9, 17, 21]
assert 0 * -9 - 1 * 17 + 2 * 21 == 25 == round(np.linalg.det(A3))


def ent(v, size=32, color=PAPER):
    if isinstance(v, str):
        return X(v, size=size * 1.3, color=color)
    return N(v, size=size, color=color)


class F09(Base):
    """S3.3 Two by two, three by three: diagonals on a 2 x 2; a 3 x 3 taken apart into minors (showpiece)."""

    def construct(self):
        cols = VGroup()
        for name in ("V_1", "V_2", "V_n"):
            bar = RoundedRectangle(corner_radius=0.12, width=0.5, height=1.25).set_stroke(BLUE, 2.5).set_fill(BLUE, 0.15)
            lab = X(name, size=34, color=BLUE).move_to(bar)
            cols.add(VGroup(bar, lab))
        cols.arrange(RIGHT, buff=0.22)
        dots = X(r"\cdots", size=36, color=BLUE)
        cols.insert(2, dots)
        cols.arrange(RIGHT, buff=0.18).move_to([-4.0, 2.2, 0])
        self.at("0.40s")
        self.play(LaggedStart(*[FadeIn(c, shift=0.2 * DOWN) for c in cols], lag_ratio=0.15), run_time=0.7)
        brl = MathTex(r"\big[", font_size=150).set_color(SLATE).stretch_to_fit_height(1.5).next_to(cols, LEFT, buff=0.08)
        brr = MathTex(r"\big]", font_size=150).set_color(SLATE).stretch_to_fit_height(1.5).next_to(cols, RIGHT, buff=0.08)
        ml = X("M =", size=42, color=INK).next_to(brl, LEFT, buff=0.15)
        self.at("3.20s")
        self.play(FadeIn(brl, shift=0.2 * RIGHT), FadeIn(brr, shift=0.2 * LEFT), FadeIn(ml), run_time=0.5)
        dm = X(r"\det M = \det(V_1, \dots, V_n)", size=42, color=INK).move_to([2.7, 2.2, 0])
        dm[0][0:3].set_color(GOLD)
        self.at("6.64s")
        self.play(FadeIn(dm), run_time=0.5)

        # s1: 2 x 2 - down one diagonal, minus up the other
        M2 = Matrix([["v_{11}", "v_{12}"], ["v_{21}", "v_{22}"]], element_to_mobject=lambda v: ent(v), v_buff=0.95, h_buff=1.3)
        M2.get_brackets().set_color(SLATE)
        M2.move_to([-4.3, -0.05, 0])
        self.at("s1")
        self.play(FadeIn(M2), run_time=0.5)
        e = M2.get_entries()
        down = Line(e[0].get_center() + 0.35 * UL, e[3].get_center() + 0.35 * DR).set_stroke(GOLD, 4)
        upl = Line(e[2].get_center() + 0.35 * DL, e[1].get_center() + 0.35 * UR).set_stroke(RED, 4)
        self.at("9.68s")
        self.play(Create(down), run_time=0.5)
        f2 = X(r"v_{11}v_{22}", r"-", r"v_{21}v_{12}", size=40, color=INK).next_to(M2, DOWN, buff=0.4)
        f2[0].set_color(GOLD); f2[2].set_color(RED)
        self.at("12.16s")
        self.play(Create(upl), FadeIn(f2), run_time=0.6)
        nums = [N(v, size=32, color=PAPER).move_to(m) for v, m in zip([2, 5, -2, 1], e)]
        self.at("13.92s")
        self.play(*[ReplacementTransform(a, b) for a, b in zip(e, nums)], run_time=0.5)
        fe = note("columns (2, −2) and (5, 1)", size=22).next_to(M2, UP, buff=0.15)
        self.play(FadeIn(fe), run_time=self.fit(0.4, "17.04s"))
        g1 = X(r"2 \cdot 1 = 2", size=36, color=GOLD).next_to(f2, DOWN, buff=0.3).align_to(f2, LEFT).shift(0.2 * LEFT)
        self.at("17.04s")
        self.play(FadeIn(g1, shift=0.1 * DOWN), run_time=0.35)
        r1 = X(r"-(-2) \cdot 5 = +10", size=36, color=RED).next_to(g1, DOWN, buff=0.18).align_to(g1, LEFT)
        self.at("17.68s")
        self.play(FadeIn(r1, shift=0.1 * DOWN), run_time=0.35)
        t12 = X(r"= 12", size=44, color=INK).next_to(VGroup(g1, r1), RIGHT, buff=0.35)
        self.at("18.48s")
        self.play(FadeIn(t12), run_time=0.4)

        # s2: the 3 x 3, taken apart along its first row
        M3 = Matrix(A3.tolist(), element_to_mobject=lambda v: N(v, size=32, color=PAPER), v_buff=0.7, h_buff=0.95)
        M3.get_brackets().set_color(SLATE)
        M3.move_to([2.3, 0.45, 0])
        self.at("s2")
        self.play(FadeIn(M3), run_time=0.5)
        six = note("six terms, one per ordering", size=22).next_to(M3, DOWN, buff=0.2)
        self.at("20.80s")
        self.play(FadeIn(six), run_time=0.4)
        row0 = M3.get_rows()[0]
        self.at("23.12s")
        self.play(row0.animate.set_color(AMBER), run_time=0.4)

        coef = [r"+\,0\,\cdot", r"-\,1\,\cdot", r"+\,2\,\cdot"]
        terms = []
        xs = [0.3, 2.9, 5.5]

        def take_apart(j, rt):
            rows, colsj = M3.get_rows(), M3.get_columns()
            hs = Line(rows[0].get_left() + 0.2 * LEFT, rows[0].get_right() + 0.2 * RIGHT).set_stroke(SLATE, 3)
            vs = Line(colsj[j].get_top() + 0.15 * UP, colsj[j].get_bottom() + 0.15 * DOWN).set_stroke(SLATE, 3)
            left = [M3.get_entries()[3 * r + c] for r in (1, 2) for c in range(3) if c != j]
            mn = Matrix(MIN[j].tolist(), element_to_mobject=lambda v: N(v, size=28, color=PAPER), v_buff=0.58, h_buff=0.62)
            mn.get_brackets().set_color(SLATE)
            cf = X(coef[j], size=34, color=AMBER)
            t = VGroup(cf, mn).arrange(RIGHT, buff=0.12).move_to([xs[j], -2.2, 0])
            self.play(Create(hs), Create(vs), Indicate(M3.get_entries()[j], color=AMBER), run_time=rt * 0.4)
            self.play(*[TransformFromCopy(a, b) for a, b in zip(left, mn.get_entries())], FadeIn(mn.get_brackets()),
                      TransformFromCopy(M3.get_entries()[j], cf), run_time=rt * 0.6)
            self.play(FadeOut(hs), FadeOut(vs), run_time=0.2)
            terms.append(t)

        self.at("24.24s")
        take_apart(0, 1.15)
        self.at("29.36s")
        take_apart(1, 0.7)
        take_apart(2, self.fit(0.7, "s3") - 0.0)

        # s3: zero, minus seventeen, plus forty-two
        z = X(r"0", size=40, color=INK).move_to(terms[0])
        self.at("32.24s")
        self.play(ReplacementTransform(terms[0], z), run_time=0.4)
        m17a = X(r"-\,1\,\cdot", r"(10 + 7)", size=38, color=INK).move_to(terms[1])
        m17a[0].set_color(AMBER)
        m17 = X(r"-17", size=40, color=INK).move_to(terms[1])
        self.at("32.88s")
        self.play(ReplacementTransform(terms[1], m17a), run_time=0.4)
        self.play(ReplacementTransform(m17a, m17), run_time=self.fit(0.4, "34.12s"))
        p42a = X(r"2(15 + 6)", size=38, color=INK).move_to(terms[2])
        p42 = X(r"+42", size=40, color=INK).move_to(terms[2])
        self.at("34.12s")
        self.play(ReplacementTransform(terms[2], p42a), run_time=0.4)
        self.play(ReplacementTransform(p42a, p42), run_time=self.fit(0.4, "35.52s"))
        tot = X(r"= 25", size=46, color=GOLD).move_to([6.0, -2.2, 0])
        tick = check().next_to(tot, UP, buff=0.12)
        self.at("35.52s")
        self.play(VGroup(z, m17, p42).animate.arrange(RIGHT, buff=0.35).move_to([2.4, -2.2, 0]), run_time=0.35)
        tot.next_to(VGroup(z, m17, p42), RIGHT, buff=0.3)
        tick.next_to(tot, RIGHT, buff=0.15)
        self.play(FadeIn(tot), Create(tick), run_time=self.fit(0.45, 36.6))
        self.finish()
