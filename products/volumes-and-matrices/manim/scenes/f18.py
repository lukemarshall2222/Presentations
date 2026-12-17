import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

Nm = np.array([[1, 3], [4, 5]]); Mm = np.array([[2, 1], [-1, 3]])
NM = Nm @ Mm
assert NM.tolist() == [[-1, 10], [3, 19]] and 1 * 2 + 3 * (-1) == -1


def mat(rows, size=30, color=PAPER, **kw):
    m = Matrix(rows, element_to_mobject=lambda v: N(v, size=size, color=color), v_buff=0.75, h_buff=0.85, **kw)
    m.get_brackets().set_color(SLATE)
    return m


class F18(Base):
    """S6.3 An algebra of machines: two machines coupled pipe to pipe and fused; a row-column crosshair."""

    def construct(self):
        ops = [X(r"cF", size=42, color=LILAC), X(r"F + G", size=42, color=LILAC), X(r"G \circ F", size=42, color=LILAC)]
        for k, o in enumerate(ops):
            o.move_to([-5.6, 2.3 - 0.75 * k, 0]).align_to([-6.4, 0, 0], LEFT)
        for key, o in zip(["1.36s", "2.28s", "2.88s"], ops):
            self.at(key)
            self.play(FadeIn(o, shift=0.15 * RIGHT), run_time=0.4)
        lin = [card(T("linear", size=20, color=LILAC), pad=0.07, color=LILAC, r=0.08).next_to(o, RIGHT, buff=0.25) for o in ops]
        for l in lin:
            l.align_to(lin[1], LEFT)
        self.at("5.36s")
        self.play(LaggedStart(*[FadeIn(l) for l in lin], lag_ratio=0.2), run_time=0.6)
        mats = [X(r"cM", size=40, color=INK), X(r"M + N", size=40, color=INK)]
        for mm, l in zip(mats, lin):
            mm.next_to(l, RIGHT, buff=0.4)
        self.at("6.40s")
        self.play(FadeIn(mats[0]), run_time=0.4)
        self.at("7.12s")
        self.play(FadeIn(mats[1]), run_time=0.4)
        r1 = X(r"(cM)_{ij} = c\,m_{ij}", size=36, color=INK)
        r2 = X(r"(M + N)_{ij} = m_{ij} + n_{ij}", size=36, color=INK)
        rules = VGroup(r1, r2).arrange(DOWN, buff=0.2, aligned_edge=LEFT).move_to([-3.9, -0.4, 0]).align_to([-6.4, 0, 0], LEFT)
        self.at("7.92s")
        self.play(FadeIn(rules), run_time=0.6)

        # s2: two machines coupled pipe to pipe, fused into one
        F = Machine("F", w=2.2, h=1.5).move_to([1.4, 1.3, 0])
        G = Machine("G", w=2.2, h=1.5).move_to([4.9, 1.3, 0])
        sF = X("M", size=36, color=INK).move_to(F.side())
        sG = X("N", size=36, color=INK).move_to(G.side())
        self.at("s2")
        self.play(FadeIn(F), FadeIn(G), FadeIn(sF), FadeIn(sG), run_time=0.5)
        inp = Arrow(F.slot_pt() + 1.0 * LEFT, F.slot_pt(), buff=0, color=BLUE, stroke_width=5)
        self.at("12.88s")
        self.play(GrowArrow(inp), run_time=0.45)
        pipe = Line(F.out_pt(), G.slot_pt()).set_stroke(LILAC, 7)
        self.at("13.76s")
        self.play(Create(pipe), run_time=0.45)
        fused = Machine(r"G \circ F", w=3.0, h=1.5).move_to([3.15, 1.3, 0])
        self.at("15.20s")
        self.play(FadeOut(VGroup(pipe, sF, sG)), F.animate.move_to([2.8, 1.3, 0]).set_opacity(0.0), G.animate.move_to([3.5, 1.3, 0]).set_opacity(0.0),
                  FadeIn(fused), inp.animate.shift(0.25 * RIGHT), run_time=0.7)
        nm = X("NM", size=40, color=INK).move_to(fused.side())
        nm[0][0].set_color(AMBER)
        self.at("16.88s")
        self.play(FadeIn(nm), run_time=0.4)

        # s3: row of N dotted with column of M
        self.at("s3")
        self.play(VGroup(fused, nm, inp).animate.scale(0.6).move_to([5.0, 2.45, 0]), FadeOut(VGroup(F, G)), run_time=0.5)
        Nmat = mat(Nm.tolist()).move_to([-0.1, -1.75, 0])
        Mmat = mat(Mm.tolist()).move_to([2.7, 0.35, 0])
        Rg = mat([[0, 0], [0, 0]]).move_to([2.7, -1.75, 0])
        Rg.get_entries().set_opacity(0)
        nl = X("N =", size=38, color=INK).next_to(Nmat, LEFT, buff=0.15)
        mlab = X("M =", size=38, color=INK).next_to(Mmat, LEFT, buff=0.15)
        # empty result cells at the crossings of N's rows and M's columns
        cell = lambda i, j: np.array([Mmat.get_columns()[j].get_x(), Nmat.get_rows()[i].get_y(), 0])
        Rg.get_brackets()[0].move_to([cell(0, 0)[0] - 0.65, Rg.get_y(), 0])
        Rg.get_brackets()[1].move_to([cell(0, 1)[0] + 0.65, Rg.get_y(), 0])
        self.at("19.20s")
        self.play(FadeIn(Nmat), FadeIn(nl), Nmat.get_rows()[0].animate.set_color(AMBER), run_time=0.5)
        self.at("20.80s")
        self.play(FadeIn(Mmat), FadeIn(mlab), Mmat.get_columns()[0].animate.set_color(AMBER), run_time=0.5)
        hl = Line(Nmat.get_right() + 0.1 * RIGHT, cell(0, 1) + 0.5 * RIGHT).set_y(cell(0, 0)[1]).set_stroke(AMBER, 2.5, opacity=0.7)
        vl = Line(Mmat.get_bottom() + 0.1 * DOWN, cell(1, 0) + 0.45 * DOWN).set_x(cell(0, 0)[0]).set_stroke(AMBER, 2.5, opacity=0.7)
        hair = Square(0.62).set_stroke(AMBER, 3).move_to(cell(0, 0))
        self.play(FadeIn(Rg.get_brackets()), Create(hl), Create(vl), Create(hair), run_time=self.fit(0.7, "s4"))

        # s4: 1*2 + 3*(-1) = -1
        ne, me = Nmat.get_entries(), Mmat.get_entries()
        self.at("22.32s")
        self.play(Indicate(ne[0], color=AMBER, scale_factor=1.4), Indicate(ne[1], color=AMBER, scale_factor=1.4), run_time=0.6)
        self.at("24.56s")
        self.play(Indicate(me[0], color=AMBER, scale_factor=1.4), Indicate(me[2], color=AMBER, scale_factor=1.4), run_time=0.6)
        w = X(r"1 \cdot 2 + 3 \cdot (-1)", size=38, color=TEAL).move_to([-3.6, -2.5, 0])
        self.at("26.56s")
        self.play(FadeIn(w), run_time=0.4)
        vals = NM.tolist()
        m1 = N(-1, size=30, color=INK).move_to(cell(0, 0))
        rest = VGroup(*[N(vals[i][j], size=30, color=DIM).move_to(cell(i, j)) for i, j in ((0, 1), (1, 0), (1, 1))])
        rl = note("the rest, the same way", size=20).next_to(Rg, DOWN, buff=0.12)
        self.at("27.12s")
        self.play(FadeIn(m1, shift=0.3 * DOWN), FadeIn(rest), FadeIn(rl), run_time=0.6)
        self.finish()
