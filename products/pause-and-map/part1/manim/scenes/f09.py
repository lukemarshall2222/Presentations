import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *

A = np.array([[1, 2], [0, 1], [3, 0]])
x = np.array([4, 5])
assert list(A @ x) == [14, 5, 12] and list(4 * A[:, 0] + 5 * A[:, 1]) == [14, 5, 12]


def col(vals, size=34, color=PAPER):
    m = Matrix([[v] for v in vals], v_buff=0.55, element_to_mobject=lambda v: X(str(v), size=size, color=color))
    m.get_brackets().set_color(SLATE)
    return m


class F09(Base):
    """S4.2 W: linearity picks out the columns. Showpiece: Matrix with entry-level highlights."""

    def construct(self):
        c = card_p3()
        self.add(c)
        self.play(c.to_strip(keep=[0, 1, 3], lit=[3]), self.chip.dots[3].animate.set_color(AMBER).scale(1.35), run_time=0.6)
        top = c.strip_bottom
        x0 = -6.35
        la = X("X", "=", "x_1", "E_1", r"+ \dots +", "x_n", "E_n", size=38, color=INK)
        la[3].set_color(BLUE); la[6].set_color(BLUE)
        la.move_to([x0, top - 0.45, 0], aligned_edge=LEFT)
        self.at("1.12s")
        self.play(Write(la), run_time=0.8)
        lb = X("L(X)", "=", "L(", "x_1", "E_1", r"+ \dots +", "x_n", "E_n", ")", size=38, color=INK)
        lb.move_to([x0, top - 1.2, 0], aligned_edge=LEFT)
        self.at("2.72s")
        self.play(Write(lb), run_time=0.8)
        lc = X("L(X)", "=", "x_1", "L(E_1)", r"+ \dots +", "x_n", "L(E_n)", size=38, color=INK)
        lc.move_to(lb, aligned_edge=LEFT)
        for i in (2, 5):
            lc[i].set_color(AMBER)
        self.at("5.76s")
        self.play(ReplacementTransform(lb[0], lc[0]), ReplacementTransform(lb[1], lc[1]),
                  lb[3].animate(path_arc=-PI / 2).move_to(lc[2]).set_color(AMBER),
                  ReplacementTransform(VGroup(lb[2], lb[4]), lc[3]), ReplacementTransform(lb[5], lc[4]), run_time=1.0)
        self.at("9.28s")
        self.play(lb[6].animate(path_arc=-PI / 2).move_to(lc[5]).set_color(AMBER),
                  ReplacementTransform(VGroup(lb[7], lb[8]), lc[6]), run_time=0.9)
        self.remove(lb[3], lb[6])
        self.add(lc)

        # s3: C times E_j picks out column j
        ents = [["c_{11}", r"\cdots", "c_{1j}", r"\cdots", "c_{1n}"],
                [r"\vdots", "", r"\vdots", "", r"\vdots"],
                ["c_{m1}", r"\cdots", "c_{mj}", r"\cdots", "c_{mn}"]]
        G = Matrix(ents, h_buff=0.78, v_buff=0.6, element_to_mobject=lambda s: X(s, size=32, color=PAPER))
        G.get_brackets().set_color(LILAC)
        Ej = Matrix([["0"], [r"\vdots"], ["1"], [r"\vdots"], ["0"]], v_buff=0.42, element_to_mobject=lambda s: X(s, size=30, color=PAPER))
        Ej.get_entries()[2].set_color(AMBER)
        Ej.get_brackets().set_color(SLATE)
        grp = VGroup(G, Ej).arrange(RIGHT, buff=0.15)
        grp.move_to([x0, top - 3.15, 0], aligned_edge=LEFT)
        ejl = X("E_j", size=32, color=BLUE).next_to(Ej, UP, buff=0.08)
        self.at("11.84s")
        self.play(FadeIn(grp), FadeIn(ejl), run_time=0.6)
        GE = G.get_entries()
        others = VGroup(*[GE[k] for k in range(15) if k % 5 != 2])
        cj = VGroup(*[GE[k] for k in (2, 7, 12)])
        hl = SurroundingRectangle(cj, color=AMBER, buff=0.08, corner_radius=0.08, stroke_width=2.5)
        self.at("14.00s")
        self.play(others.animate.set_opacity(0.3), cj.animate.set_color(AMBER), Create(hl), run_time=0.4)
        eq = X("C", "E_j", "=", "V_j", size=38, color=INK).next_to(grp, RIGHT, buff=0.35)
        eq[0].set_color(LILAC); eq[1].set_color(BLUE); eq[3].set_color(LILAC)
        self.at("14.40s")
        self.play(Write(eq), run_time=0.6)

        # s4: each L(E_j) becomes V_j
        ld = X("L(X)", "=", "x_1", "V_1", r"+ \dots +", "x_n", "V_n", size=38, color=INK)
        ld.move_to(lc, aligned_edge=LEFT)
        ld[2].set_color(AMBER); ld[5].set_color(AMBER); ld[3].set_color(LILAC); ld[6].set_color(LILAC)
        bx = answer_box(ld)
        self.at("16.48s")
        self.play(ReplacementTransform(lc[3], ld[3]), run_time=0.4)
        self.play(ReplacementTransform(lc[6], ld[6]), *[ReplacementTransform(lc[i], ld[i]) for i in (0, 1, 2, 4, 5)], run_time=0.4)
        self.play(Create(bx), run_time=0.35)
        self.sfx("pop", -0.3, gain=-14)

        # s5: the showpiece, an example
        xr = 1.35
        M = Matrix(A.tolist(), h_buff=0.7, v_buff=0.6, element_to_mobject=lambda v: X(str(v), size=36, color=PAPER))
        M.get_brackets().set_color(LILAC)
        Xc = col([4, 5], size=36, color=AMBER)
        Xc.get_brackets().set_color(BLUE)
        ex = VGroup(M, Xc).arrange(RIGHT, buff=0.15).move_to([xr + 0.6, top - 1.45, 0], aligned_edge=LEFT)
        fe = note("for example").next_to(ex, RIGHT, buff=0.3)
        self.at("19.68s")
        self.play(FadeIn(ex), FadeIn(fe), run_time=0.6)
        yb = top - 3.55
        c1 = col(A[:, 0]).move_to([xr + 0.95, yb, 0])
        c2 = col(A[:, 1]).move_to([xr + 2.95, yb, 0])
        k4 = X("4", size=40, color=AMBER).next_to(c1, LEFT, buff=0.12)
        k5 = X("5", size=40, color=AMBER).next_to(c2, LEFT, buff=0.12)
        plus = X("+", size=40, color=INK).move_to((c1.get_right() + k5.get_left()) / 2)
        eqs = X("=", size=40, color=INK).next_to(c2, RIGHT, buff=0.25)
        res = col(["14", "5", "12"]).next_to(eqs, RIGHT, buff=0.25)
        res.get_entries().set_color(INK)
        ME = M.get_entries()
        col0 = VGroup(ME[0], ME[2], ME[4])
        col1 = VGroup(ME[1], ME[3], ME[5])
        h0 = SurroundingRectangle(col0, color=AMBER, buff=0.08, corner_radius=0.08, stroke_width=2.5)
        self.at("20.72s")
        self.play(Create(h0), col1.animate.set_opacity(0.3), run_time=0.25)
        self.play(TransformFromCopy(col0, c1.get_entries()), FadeIn(c1.get_brackets()),
                  TransformFromCopy(Xc.get_entries()[0], k4), run_time=0.8)
        h1 = SurroundingRectangle(col1, color=AMBER, buff=0.08, corner_radius=0.08, stroke_width=2.5)
        self.at("22.40s")
        self.play(ReplacementTransform(h0, h1), col1.animate.set_opacity(1), col0.animate.set_opacity(0.3), run_time=0.25)
        self.play(TransformFromCopy(col1, c2.get_entries()), FadeIn(c2.get_brackets()),
                  TransformFromCopy(Xc.get_entries()[1], k5), FadeIn(plus), run_time=0.8)
        self.play(FadeIn(eqs), FadeIn(res.get_brackets()), FadeOut(h1), col0.animate.set_opacity(1), run_time=self.fit(0.3, "23.84s"))
        RE = res.get_entries()
        C1, C2 = c1.get_entries(), c2.get_entries()
        for key, i in (("23.84s", 0), ("24.84s", 1), ("25.28s", 2)):
            self.at(key)
            self.play(TransformFromCopy(VGroup(C1[i], C2[i]), RE[i]), run_time=0.35)
        rows = M.get_rows()
        ticks = VGroup()
        self.at("26.96s")
        for i in range(3):
            r = SurroundingRectangle(VGroup(rows[i], Xc), color=TEAL, buff=0.05, corner_radius=0.06, stroke_width=2)
            r.stretch_to_fit_height(rows[i].height + 0.16).match_y(rows[i])
            ck = check(s=0.22).next_to(RE[i], RIGHT, buff=0.22)
            ticks.add(ck)
            self.play(FadeIn(r), Create(ck), run_time=0.2)
            self.play(FadeOut(r), run_time=0.15)
        bn = banner("A matrix times X is its columns, mixed in the amounts X gives.")
        self.at("28.24s")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
