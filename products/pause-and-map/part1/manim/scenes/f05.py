import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *
from f03 import p1_end_state
from f04 import mat

Em = [[0, -1, 0, 1], [-1, 0, 1, 0], [5, 1, 0, 0], [1, 1, 1, 1]]
Fm = [[1, 0], [5, 0], [0, -1], [-2, 0], [0, 1]]
Gm = [r + [0, 0, 0] for r in Fm]
# check (e) and (f) against the formulas at a test point
xs = (2, 3, 5, 7)
assert [sum(a * b for a, b in zip(r, xs)) for r in Em] == [7 - 3, 5 - 2, 3 + 10, 2 + 3 + 5 + 7]
x2 = (2, 3)
assert [sum(a * b for a, b in zip(r, x2)) for r in Fm] == [2, 10, -3, -4, 3]


class F05(Base):
    """S2.3 W: (e)-(g), one row per output. An out-of-order term swapped into input order before it is read."""

    def construct(self):
        c, _, _ = p1_end_state()
        c.as_strip(keep=range(1, 5))
        self.add(c)
        self.play(c.to_strip(keep=range(5, 8), lit=[5]), run_time=0.24)
        top = c.strip_bottom - 0.3

        # (e)
        tag_e = X(r"\text{(e)}", size=34, color=DIM).move_to([-6.25, top - 0.55, 0])
        rows = [("x_4", "-", "x_2"), ("x_3", "-", "x_1"), ("x_2", "+", "5x_1"), ("x_1", "+", r"x_2 + x_3 + x_4")]
        outs = VGroup(*[X(*r, size=34, color=INK) for r in rows]).arrange(DOWN, buff=0.36, aligned_edge=LEFT)
        outs.next_to(tag_e, RIGHT, buff=0.25).align_to(tag_e, UP)
        M = mat(Em, size=36)
        M.scale(0.92)
        E = M.get_entries()
        # put the matrix's rows level with the output lines
        M.move_to([-1.3, outs.get_center()[1], 0])
        for r, o in enumerate(outs):
            o.match_y(E[4 * r])
        tag_e.match_y(outs[0])
        heads = VGroup(*[X(f"x_{k + 1}", size=30, color=BLUE).next_to(E[k], UP, buff=0.4) for k in range(4)])
        self.at("0.24s")
        self.play(FadeIn(tag_e), LaggedStart(*[Write(o) for o in outs], lag_ratio=0.25), run_time=0.9)
        E.set_opacity(0)
        self.at("3.60s")
        self.play(FadeIn(M.get_brackets()), FadeIn(heads), run_time=0.4)
        rowE = [VGroup(*E[4 * r:4 * r + 4]) for r in range(4)]
        for r in (0, 1, 3):
            rowE[r].set_opacity(1)
            self.remove(rowE[r])
        self.play(LaggedStart(*[FadeIn(rowE[r], shift=0.3 * RIGHT) for r in (0, 1, 3)], lag_ratio=0.35),
                  run_time=self.fit(0.8, "4.84s"))
        o3 = outs[2]
        self.at("4.84s")
        self.play(o3.animate.set_color(AMBER), run_time=0.35)
        tgt = X("5x_1", "+", "x_2", size=34, color=AMBER).move_to(o3, aligned_edge=LEFT)
        self.at("7.92s")
        self.play(o3[0].animate(path_arc=-PI * 0.8).move_to(tgt[2]), o3[2].animate(path_arc=-PI * 0.8).move_to(tgt[0]),
                  o3[1].animate.move_to(tgt[1]), run_time=0.5)
        for j, key in enumerate(("8.48s", "8.96s", "9.36s", "9.76s")):
            e = E[8 + j]
            e.set_opacity(1)
            self.remove(e)
            self.at(key)
            self.play(FadeIn(e, shift=0.2 * DOWN, scale=1.3), run_time=0.3)

        # s2: (f), outputs and inputs counted
        egroup = VGroup(tag_e, outs, M, heads)
        xf = 0.55
        tag_f = X(r"\text{(f)}", size=34, color=DIM).move_to([xf, top - 0.55, 0])
        fo = ["x_1", "5x_1", "-x_2", "-2x_1", "x_2"]
        F = mat(Fm, size=34)
        F.scale(0.9)
        FE = F.get_entries()
        fouts = VGroup(*[X(s, size=34, color=INK) for s in fo])
        for k, o in enumerate(fouts):
            o.move_to([xf + 1.55, FE[2 * k].get_center()[1], 0])
        grp = VGroup(fouts, F)
        F.next_to(fouts, RIGHT, buff=0.6)
        F.shift((top - 0.75 - F.get_top()[1]) * UP)
        for k, o in enumerate(fouts):
            o.match_y(FE[2 * k])
        fnums = VGroup(*[N(str(k + 1), size=24, color=AMBER).next_to(o, LEFT, buff=0.35).set_x(xf + 0.55) for k, o in enumerate(fouts)])
        tag_f.next_to(fnums, UP, buff=0.35).set_x(xf + 0.1)
        self.at("10.80s")
        self.play(egroup.animate.set_opacity(0.4), c.relight([6]), FadeIn(tag_f), LaggedStart(*[FadeIn(o) for o in fouts], lag_ratio=0.15),
                  run_time=0.7)
        self.at("11.68s")
        self.play(LaggedStart(*[FadeIn(n, shift=0.15 * RIGHT) for n in fnums], lag_ratio=0.2), run_time=0.6)
        G = mat(Gm, size=34)
        G.scale(0.9)
        G.move_to(F, aligned_edge=LEFT)
        GE = G.get_entries()
        tops = VGroup(*[VGroup(X(f"x_{k + 1}", size=30, color=BLUE)) for k in range(5)])
        for k in range(5):
            tops[k].next_to(GE[k], UP, buff=0.35)
        self.at("12.64s")
        self.play(LaggedStart(*[FadeIn(tops[k], shift=0.15 * DOWN) for k in range(2)], lag_ratio=0.3), run_time=0.5)
        self.at("14.64s")
        self.play(Write(F), run_time=0.5)
        tagF = X(r"5 \times 2", size=36, color=PAPER).next_to(tag_f, RIGHT, buff=0.3)
        self.at("15.20s")
        self.play(FadeIn(tagF, shift=0.1 * UP), run_time=0.35)

        # s3: (g) five inputs, three zero columns
        self.at("17.04s")
        self.play(c.relight([7]), LaggedStart(*[FadeIn(tops[k], shift=0.15 * DOWN) for k in range(2, 5)], lag_ratio=0.3),
                  run_time=0.6)
        # swap F for G's first two columns, then grow the zero columns
        newcols = VGroup(*[GE[5 * r + j] for j in (2, 3, 4) for r in range(5)])
        oldpart = VGroup(*[GE[5 * r + j] for r in range(5) for j in (0, 1)])
        self.remove(F)
        self.add(oldpart, G.get_brackets()[0])
        rb = F.get_brackets()[1].copy()
        self.add(rb)
        self.at("21.08s")
        self.play(rb.animate.move_to(G.get_brackets()[1]),
                  LaggedStart(*[GrowFromEdge(VGroup(*[GE[5 * r + j] for r in range(5)]), LEFT) for j in (2, 3, 4)], lag_ratio=0.25),
                  run_time=0.7)
        tagG = X(r"5 \times 5", size=36, color=PAPER).move_to(tagF)
        bx = answer_box(VGroup(G, tops))
        self.at("21.84s")
        self.play(ReplacementTransform(tagF, tagG), Create(bx), run_time=0.45)
        self.sfx("pop", -0.2, gain=-14)
        bn = banner("One row per output, one column per input.")
        self.at("22.88s")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
