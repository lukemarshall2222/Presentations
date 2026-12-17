import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

C = np.array([[2, -3], [1, 0], [0, 5]])
L = lambda v: tuple(int(x) for x in C @ np.array(v))
assert L((1, 1)) == (-1, 1, 5) and L((2, 2)) == (-2, 2, 10)
assert L((1, 0)) == (2, 1, 0) and L((0, 1)) == (-3, 0, 5)
assert tuple(a + b for a, b in zip(L((1, 0)), L((0, 1)))) == L((1, 1))


def mat(rows, color=INK, size=40):
    m = Matrix(rows, element_to_mobject=lambda v: MathTex(str(v), font_size=size),
               left_bracket="[", right_bracket="]", v_buff=0.62, h_buff=0.95)
    m.set_color(color)
    return m


class F06(Base):
    """S2.2 Linear means matrix: coefficients lifted out into rows, rows stacked into a matrix."""

    def construct(self):
        lx = -3.3
        law1 = X(r"L(aU) = aL(U)", color=LILAC, size=36).move_to([lx, 2.55, 0])
        law2 = X(r"L(U + V) = L(U) + L(V)", color=LILAC, size=36).move_to([lx, 1.95, 0])
        self.at("2.80s")
        self.play(Write(law1), Write(law2), run_time=1.0)
        self.at("4.24s")
        self.play(Indicate(law1, color=INK, scale_factor=1.08), run_time=0.6)
        self.at("5.04s")
        self.play(Indicate(law2, color=INK, scale_factor=1.08), run_time=0.6)

        # s1: the example, and its two checks
        f = X(r"L(x, y) = (", r"2x - 3y", ",\ ", "x", ",\ ", "5y", ")", color=INK, size=42).move_to([lx, 0.95, 0])
        self.at("6.48s")
        self.play(Write(VGroup(f[0], f[6])), run_time=0.6)
        for key, parts in (("8.08s", (f[1],)), ("10.04s", (f[2], f[3])), ("10.92s", (f[4], f[5]))):
            self.at(key)
            self.play(FadeIn(VGroup(*parts), shift=0.15 * DOWN), run_time=0.4)
        rx = 3.55
        fe = note("for example").move_to([rx, 2.95, 0])
        c1 = X(r"L(1, 1) = (-1,\ 1,\ 5)", color=PAPER, size=32).move_to([rx, 2.5, 0])
        c2 = X(r"L(2, 2) = (-2,\ 2,\ 10)", color=PAPER, size=32).move_to([rx, 1.95, 0])
        self.at("12.48s")
        self.play(FadeIn(fe), FadeIn(c1), FadeIn(c2), run_time=0.6)
        k1 = check().next_to(c2, RIGHT, buff=0.2)
        self.at("14.56s")
        self.play(Create(k1), run_time=0.3)
        c3 = X(r"L(1, 0) = (2,\ 1,\ 0)", color=PAPER, size=32).move_to([rx, 1.25, 0])
        c4 = X(r"L(0, 1) = (-3,\ 0,\ 5)", color=PAPER, size=32).move_to([rx, 0.7, 0])
        c5 = mixed("sum ", r"$(-1,\ 1,\ 5) = L(1, 1)$", size=22, color=PAPER, tex_size=32).move_to([rx, 0.15, 0])
        self.at("15.72s")
        self.play(FadeIn(c3), FadeIn(c4), run_time=0.6)
        self.play(FadeIn(c5), run_time=self.fit(0.5, "17.60s"))
        k2 = check().next_to(c5, RIGHT, buff=0.2)
        self.at("17.60s")
        self.play(Create(k2), run_time=0.3)

        # s2: each component a dot product with a row
        comps = [X(r"2x - 3y", color=INK, size=38), X("x", color=INK, size=38), X("5y", color=INK, size=38)]
        ys = [-0.6, -1.5, -2.4]
        for c, y in zip(comps, ys):
            c.move_to([-5.2, y, 0])
        self.at("18.64s")
        self.play(TransformFromCopy(f[1], comps[0]), TransformFromCopy(f[3], comps[1]), TransformFromCopy(f[5], comps[2]),
                  run_time=0.8)
        rows = []
        for (a, b), y in zip(C, ys):
            r = X("(", str(a), ",", str(b), r")\cdot(x, y)", color=INK, size=38).move_to([-2.2, y, 0])
            r[1].set_color(AMBER)
            r[3].set_color(AMBER)
            rows.append(r)
        # the hidden zeros appear dim
        rows[1][3].set_color(DIM)
        rows[2][1].set_color(DIM)
        eqs = VGroup(*[X("=", color=DIM, size=38).move_to([-3.95, y, 0]) for y in ys])
        self.at("23.20s")
        self.play(FadeIn(eqs), *[TransformFromCopy(c, VGroup(r[1], r[3])) for c, r in zip(comps, rows)],
                  *[FadeIn(VGroup(r[0], r[2], r[4])) for r in rows], run_time=0.9)

        # s3: stack the rows into a matrix
        M = mat([[2, -3], [1, 0], [0, 5]], size=40)
        M.move_to([2.0, -1.5, 0])
        for i, row in enumerate(M.get_rows()):
            row.set_color(AMBER)
        M.get_rows()[1][1].set_color(DIM)
        M.get_rows()[2][0].set_color(DIM)
        Cl = X("C =", color=INK, size=40).next_to(M, LEFT, buff=0.2)
        self.at("24.56s")
        self.play(*[TransformFromCopy(VGroup(r[1], r[3]), M.get_rows()[i]) for i, r in enumerate(rows)], run_time=0.9)
        self.at("26.16s")
        self.play(FadeIn(M.get_brackets()), FadeIn(Cl), run_time=0.5)
        lx2 = X("L(X) = CX", color=INK, size=42).move_to([5.2, -0.75, 0])
        mach = Machine(n_in=2, n_out=3, label="C", w=1.5, h=1.6, label_size=40).move_to([5.2, -2.0, 0])
        self.at("29.52s")
        self.play(Write(lx2), FadeIn(mach), run_time=0.8)
        self.finish()
