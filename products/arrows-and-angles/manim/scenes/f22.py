import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def chip(tex, color=BLUE, w=0.95, h=0.62):
    box = RoundedRectangle(corner_radius=0.12, width=w, height=h).set_stroke(color, 2.2).set_fill(GRID, 1)
    lab = X(tex, color=color, size=38).move_to(box)
    return VGroup(box, lab)


def product_grid(n, cell=0.95):
    """The product grid from S5.1: rows u_j, columns v_k, cells u_j v_k."""
    g = VGroup()
    cells = VGroup()
    for j in range(n):
        for k in range(n):
            b = RoundedRectangle(corner_radius=0.08, width=cell, height=cell * 0.72).set_stroke(SLATE, 1.6).set_fill(GRID, 1)
            b.move_to([k * (cell + 0.08), -j * (cell * 0.72 + 0.08), 0])
            t = X(f"u_{j + 1}v_{k + 1}", color=PAPER, size=32).move_to(b)
            cells.add(VGroup(b, t))
    rows = VGroup(*[X(f"u_{j + 1}", color=BLUE, size=34).next_to(cells[j * n], LEFT, buff=0.18) for j in range(n)])
    cols = VGroup(*[X(f"v_{k + 1}", color=BLUE, size=34).next_to(cells[k], UP, buff=0.14) for k in range(n)])
    g.add(cells, rows, cols)
    return g


class F22(Base):
    """S6.4 n independent vectors are coordinates: X joins the line-up and tips the count past n."""

    def construct(self):
        names = ["U_1", "U_2", r"\cdots", "U_n"]
        row = VGroup(*[chip(n) if n != r"\cdots" else X(r"\cdots", color=BLUE, size=40) for n in names]).arrange(RIGHT, buff=0.22)
        row.move_to([0.6, 2.05, 0])
        br = Brace(row, UP, buff=0.1, color=AMBER)
        cnt = X("n", color=AMBER, size=40).next_to(br, UP, buff=0.06)
        self.at("4.24s")
        self.play(LaggedStart(*[FadeIn(c, shift=0.2 * UP) for c in row], lag_ratio=0.15), GrowFromCenter(br), FadeIn(cnt),
                  run_time=self.fit(0.9, "6.08s"))
        Xc = chip("X", color=TEAL).move_to([-4.6, 2.05, 0])
        self.at("6.08s")
        self.play(FadeIn(Xc, scale=0.8), run_time=0.5)
        eq1 = X("X", "=", "t_1", "U_1", "+", r"\dots", "+", "t_n", "U_n", size=44, color=INK)
        eq1[0].set_color(TEAL)
        for i in (2, 7):
            eq1[i].set_color(AMBER)
        for i in (3, 8):
            eq1[i].set_color(BLUE)
        eq1.move_to([-0.6, 0.75, 0])
        ow = note("one way", size=22, color=GREEN).next_to(eq1, RIGHT, buff=0.4)
        self.at("8.00s")
        self.play(Write(eq1), run_time=0.8)
        self.play(FadeIn(ow), run_time=0.3)
        # s1: X joins the line-up
        self.at("10.88s")
        row2 = VGroup(Xc.copy(), *[m.copy() for m in row]).arrange(RIGHT, buff=0.22).move_to([0, 2.05, 0])
        self.play(eq1.animate.set_opacity(0.35), FadeOut(ow), Xc.animate.move_to(row2[0]),
                  *[m.animate.move_to(t) for m, t in zip(row, row2[1:])],
                  br.animate.become(Brace(row2[1:], UP, buff=0.1, color=AMBER)), cnt.animate.next_to(Brace(row2[1:], UP, buff=0.1), UP, buff=0.06),
                  run_time=0.9)
        br2 = Brace(row2, UP, buff=0.1, color=AMBER)
        cnt2 = X("n", "+", "1", color=AMBER, size=40).next_to(br2, UP, buff=0.06)
        self.at("12.96s")
        self.play(Transform(br, br2), ReplacementTransform(cnt, cnt2), run_time=0.6)
        eq2 = X("a_0", "X", "+", "a_1", "U_1", "+", r"\dots", "+", "a_n", "U_n", "=", "0", size=44, color=INK)
        for i in (0, 3, 8):
            eq2[i].set_color(AMBER)
        eq2[1].set_color(TEAL)
        for i in (4, 9):
            eq2[i].set_color(BLUE)
        eq2.move_to([-0.3, -0.25, 0])
        self.at("14.92s")
        self.play(Write(eq2), run_time=0.9)
        ne = X("a_0", r"\ne", "0", size=44, color=AMBER).move_to([-3.2, -1.3, 0])
        why = mixed("else the ", "$U_j$", " would depend", size=22, color=DIM).next_to(ne, RIGHT, buff=0.5)
        self.at("16.96s")
        self.play(Indicate(eq2[0], color=AMBER, scale_factor=1.25), FadeIn(ne), FadeIn(why), run_time=0.8)
        eq3 = X("X", "=", "-", r"\tfrac{a_1}{a_0}", "U_1", "-", r"\dots", "-", r"\tfrac{a_n}{a_0}", "U_n", size=48, color=INK)
        eq3[0].set_color(TEAL)
        eq3[3].set_color(AMBER)
        eq3[8].set_color(AMBER)
        eq3[4].set_color(BLUE)
        eq3[9].set_color(BLUE)
        eq3.move_to([-0.3, -2.45, 0])
        self.at("18.40s")
        self.play(TransformFromCopy(eq2[1], eq3[0]), TransformFromCopy(eq2[3], eq3[3]), TransformFromCopy(eq2[8], eq3[8]),
                  TransformFromCopy(eq2[4], eq3[4]), TransformFromCopy(eq2[9], eq3[9]),
                  FadeIn(VGroup(eq3[1], eq3[2], eq3[5], eq3[6], eq3[7])), run_time=self.fit(1.1, "s2"))

        # s2: the Linear Machine returns, fed the n unit vectors
        self.at("s2")
        old = VGroup(row, Xc, br, cnt2, eq1, eq2, ne, why, eq3)
        m = Machine(w=3.6, h=2.1).move_to([-2.6, 0.9, 0])
        self.play(FadeOut(old), run_time=0.3)
        self.play(FadeIn(m, shift=0.6 * RIGHT), run_time=0.5)
        ins = VGroup(*[chip(n, w=0.82, h=0.56) if n != r"\cdots" else X(r"\cdots", color=BLUE, size=36)
                       for n in ["E_1", "E_2", r"\cdots", "E_n"]]).arrange(DOWN, buff=0.12)
        ins.move_to([-5.9, 0.9, 0])
        side = X("c_1", ",", "c_2", ",", r"\dots", ",", "c_n", size=40, color=AMBER).move_to(m.side() + 0.15 * DOWN)
        for i in (1, 3, 5):
            side[i].set_color(DIM)
        self.add(ins)
        ins.set_opacity(0)
        self.at("22.64s")
        anims = []
        for i, c in enumerate(ins):
            anims.append(Succession(c.animate.set_opacity(1), c.animate.move_to(m.slot_pt()).scale(0.4).set_opacity(0),
                                    run_time=0.9))
        self.play(LaggedStart(*anims, lag_ratio=0.22), LaggedStart(*[FadeIn(p) for p in side], lag_ratio=0.25),
                  run_time=self.fit(1.9, "s3"))
        # s3: the formula, built as read
        f = X(r"\ell(U)", "=", "c_1", "u_1", "+", r"\dots", "+", "c_n", "u_n", size=46, color=INK)
        f[0].set_color(LILAC)
        f[2].set_color(AMBER)
        f[7].set_color(AMBER)
        f.move_to([-2.4, -1.75, 0])
        self.at("25.20s")
        self.play(FadeIn(VGroup(*f[:4]), shift=0.15 * UP), run_time=0.6)
        self.at("27.20s")
        self.play(FadeIn(VGroup(*f[4:7]), shift=0.15 * UP), run_time=0.5)
        self.at("28.32s")
        self.play(FadeIn(VGroup(*f[7:]), shift=0.15 * UP), run_time=0.5)
        # s4: the product grid (callback to S5.1) grows to 3 x 3
        g2 = product_grid(2).move_to([3.6, 1.0, 0])
        g3 = product_grid(3)
        g3.shift(g2[0][0].get_center() - g3[0][0].get_center())
        cap = mixed("combinations of the products ", "$u_jv_k$", size=22, color=INK).move_to([3.75, -1.85, 0])
        fe = mixed("for example, ", "$n = 3$", size=20, color=DIM, slant=ITALIC).next_to(cap, DOWN, buff=0.18)
        self.at("s4")
        self.play(FadeIn(g2), run_time=0.6)
        self.at("32.24s")
        keep = {0: 0, 1: 1, 2: 3, 3: 4}
        anims = [ReplacementTransform(g2[0][a], g3[0][b]) for a, b in keep.items()]
        anims += [FadeIn(g3[0][i], scale=0.6) for i in range(9) if i not in keep.values()]
        anims += [ReplacementTransform(g2[1], VGroup(*g3[1][:2])), FadeIn(g3[1][2]),
                  ReplacementTransform(g2[2], VGroup(*g3[2][:2])), FadeIn(g3[2][2])]
        self.play(*anims, run_time=0.9)
        self.play(FadeIn(cap), FadeIn(fe), run_time=0.5)
        self.finish()
