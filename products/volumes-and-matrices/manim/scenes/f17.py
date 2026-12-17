import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

M = np.array([[1, 2], [3, 4]]); V = np.array([-1, 1])
assert tuple(M @ V) == (1, 1)
M3 = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]]); V3 = np.array([1, 1, -1])
assert tuple(M3 @ V3) == (0, 3, 6)


def mat(rows, size=32, color=PAPER, **kw):
    m = Matrix(rows, element_to_mobject=lambda v: N(v, size=size, color=color), **kw)
    m.get_brackets().set_color(SLATE)
    return m


class F17(Base):
    """S6.2 Matrix times vector: a row tips over to lie beside V."""

    def construct(self):
        Mm = mat(M.tolist(), v_buff=0.85, h_buff=0.85).move_to([-5.4, 1.4, 0])
        Vm = mat([[-1], [1]], color=BLUE, v_buff=0.85).next_to(Mm, RIGHT, buff=0.25)
        ans = mat([["?"], ["?"]], color=DIM, v_buff=0.85)
        eq = X("=", size=44, color=DIM)
        mvl = X("MV", size=40, color=INK)
        res = VGroup(mvl, eq, ans).arrange(RIGHT, buff=0.2).move_to([2.9, 1.4, 0])
        self.at("1.32s")
        self.play(FadeIn(Mm), FadeIn(Vm), FadeIn(res), run_time=0.6)
        r0, r1 = Mm.get_rows()
        self.at("2.72s")
        self.play(r0.animate.set_color(AMBER), run_time=0.3)
        self.at("3.28s")
        self.play(r1.animate.set_color(AMBER), r0.animate.set_color(PAPER), run_time=0.3)
        rule = X(r"(MV)_i = (\text{row } i \text{ of } M) \cdot V", size=40, color=INK).move_to([-3.0, -0.75, 0])
        self.at("4.32s")
        self.play(Write(rule), r1.animate.set_color(PAPER), run_time=0.8)

        ve = Vm.get_entries()
        colx = Vm.get_right()[0] + 0.55

        def tip_row(row, rt):
            cp = row.copy().set_color(AMBER)
            self.add(cp)
            self.play(Rotate(cp, -PI / 2, about_point=cp.get_center()), run_time=rt * 0.5)
            # each entry now sits level with its partner in V
            self.play(*[e.animate.move_to([colx, v.get_y(), 0]).rotate(PI / 2) for e, v in zip(cp, ve)], run_time=rt * 0.5)
            return cp

        # s1: the first row tips over
        self.at("8.16s")
        c1 = tip_row(r0, 1.0)
        pr = VGroup(X(r"1 \cdot (-1)", size=36, color=TEAL), X(r"2 \cdot 1", size=36, color=TEAL))
        for t, v in zip(pr, ve):
            t.move_to([colx + 1.25, v.get_y(), 0])
        self.at("9.92s")
        self.play(LaggedStart(*[FadeIn(t) for t in pr], lag_ratio=0.4), run_time=0.6)
        s1 = X("= 1", size=40, color=INK).next_to(pr, DOWN, buff=0.3)
        one = N("1", size=32, color=INK).move_to(ans.get_entries()[0])
        self.at("11.76s")
        self.play(FadeIn(s1), run_time=0.25)
        self.play(FadeOut(ans.get_entries()[0]), TransformFromCopy(s1[0][1], one), run_time=self.fit(0.45, "s2"))

        # s2: the second row
        self.at("12.48s")
        self.play(FadeOut(VGroup(c1, pr, s1)), run_time=0.2)
        c2 = tip_row(r1, self.fit(1.0, "14.24s") / 1.0)
        pr2 = X(r"3 \cdot (-1) + 4 \cdot 1", size=36, color=TEAL).move_to([colx + 1.95, Vm.get_center()[1], 0])
        self.at("14.24s")
        self.play(FadeIn(pr2), run_time=0.35)
        one2 = N("1", size=32, color=INK).move_to(ans.get_entries()[1])
        self.at("14.64s")
        self.play(FadeOut(ans.get_entries()[1]), FadeIn(one2, shift=0.3 * DOWN), run_time=0.4)

        # s3: any size
        M3m = mat(M3.tolist(), size=28, v_buff=0.62, h_buff=0.7)
        V3m = mat([[1], [1], [-1]], size=28, color=BLUE, v_buff=0.62)
        A3 = mat([[0], [3], [6]], size=28, color=INK, v_buff=0.62)
        for e in A3.get_entries():
            e.set_opacity(0)
        big = VGroup(M3m, V3m, X("=", size=40, color=DIM), A3).arrange(RIGHT, buff=0.22).move_to([3.75, -1.55, 0])
        self.at("16.40s")
        self.play(FadeOut(VGroup(c2, pr2)), FadeIn(big), run_time=0.45)
        rows3 = M3m.get_rows()
        anims = []
        for i in range(3):
            cp = rows3[i].copy().set_color(AMBER)
            anims.append(Succession(cp.animate(run_time=0.35).rotate(-PI / 2).next_to(V3m, UP, buff=0.05).set_opacity(0),
                                    A3.get_entries()[i].animate(run_time=0.2).set_opacity(1)))
        self.play(LaggedStart(*anims, lag_ratio=0.45), run_time=self.fit(1.4, "18.16s"))
        cap = mixed("every linear function is ", r"$V \mapsto MV$", size=28, color=INK).move_to([-2.6, -2.6, 0])
        cap[1].set_color(LILAC)
        self.at("18.16s")
        self.play(Write(cap), run_time=self.fit(2.4, 20.9))
        self.finish()
