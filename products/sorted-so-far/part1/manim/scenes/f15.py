"""F15 · The worst case (S5.3). Device: two triangles of dots make a rectangle (first use; recalled in S7.1)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

SUM_Y = 2.55                              # where F14 parked T(n): the top of the frame
SUM_SIZE = 30
STRIP_C = np.array([-3.4, 1.0, 0])
TRI_C = np.array([-3.1, -0.78, 0])        # centre of the triangle's (n-1) x n grid
FORM_X, RES_X = 0.85, 5.25                # right panel: formulas, then their values at n = 6
ROW1_Y, ROW2_Y = 0.7, -0.75


def top_sum():
    """T(n) as S5.1 built it, parked at the top (F14 shrinks it there)."""
    return tn_sum(size=SUM_SIZE).move_to([0, SUM_Y, 0])


def swap_tj(tsum, s):
    """New MathTex parts to ReplacementTransform tsum.tj into: s set where each t_j was, on the sum's baseline."""
    parts = [r"T(n)", r"=", r"c_1 n", r"+", r"c_2(n-1)", r"+", r"c_4(n-1)", r"+", r"c_5 \sum", s,
             r"+", r"c_6 \sum (", s, r"- 1)", r"+", r"c_7 \sum (", s, r"- 1)", r"+", r"c_8(n-1)"]
    ref = X(*parts, size=SUM_SIZE)
    ref.shift(tsum[0].get_center() - ref[0].get_center())
    out = []
    for k, old in zip((9, 12, 16), tsum.tj):
        m = ref[k].copy()
        m.set_x(old.get_x())
        out.append(m)
    return out


def rewrite(tsum_lhs, old_rhs, parts, size=SUM_SIZE):
    """Rewrite the right-hand side in place: (new formula centred at the top, animations). T(n) = slides to its new
    place; only the right-hand side is replaced."""
    new = X(r"T(n)", r"=", *parts, size=size).move_to([0, SUM_Y, 0])
    an = [tsum_lhs.animate.move_to(VGroup(new[0], new[1])),
          ReplacementTransform(old_rhs, VGroup(*new[2:]))]
    return new, an


class F15(Base):
    def construct(self):
        n = 6
        rev = list(range(n, 0, -1))
        P = passes(rev)
        tests = [P[j]["tests"] for j in range(2, n + 1)]
        moves = [len(P[j]["moved"]) for j in range(2, n + 1)]
        assert tests == list(range(2, n + 1))                       # t_j = j
        assert moves == [j - 1 for j in range(2, n + 1)]
        assert sum(tests) == n * (n + 1) // 2 - 1 == 20
        assert sum(moves) == n * (n - 1) // 2 == 15
        # every line costing 1: line 1 n times, lines 2, 4, 8 n - 1, line 5 sum t_j, lines 6-7 sum (t_j - 1)
        assert n + 3 * (n - 1) + sum(tests) + 2 * sum(moves) == 3 * n * n // 2 + 7 * n // 2 - 4 == 71

        tsum = top_sum()
        self.add(tsum)

        # the tally pad, empty, for this input's counts
        tally = Tally()
        self.at("w:worst")
        self.play(FadeIn(tally), run_time=0.5)

        # reverse order: the strip sets, 6 5 4 3 2 1, blue
        strip = ArrayStrip(rev)
        strip.shift(STRIP_C - strip.boxes.get_center())
        self.at("w:reverse")
        self.play(FadeIn(strip, shift=0.15 * DOWN), run_time=0.6)

        # s1 · every key to its left: a triangle of teal dots grows below, row j holding j - 1 (the moves)
        tri = DotTriangle(n=n, step=0.5, r=0.11)
        tri.shift(TRI_C - tri.frame_pts.get_center())
        labels = VGroup()
        for r, j in enumerate(range(2, n + 1)):
            lab = X(f"j = {j}", color=DIM, size=30)
            lab.move_to([tri.grid_point(0, 0)[0] - 0.45 - lab.width / 2, tri.grid_point(r, 0)[1], 0])
            labels.add(lab)
        rows_teal = [VGroup(*row[:-1]) for row in tri.rows]
        for r, g in enumerate(rows_teal):
            assert len(g) == moves[r]
        self.at("w:every#2")
        self.play(*stagger([FadeIn(VGroup(g, labels[r]), scale=0.6) for r, g in enumerate(rows_teal)], lag=0.45),
                  run_time=1.4)

        # equals j: each row gains its slate end dot, the test that ends it; in T(n), every t_j becomes j
        self.at("w:equals")
        self.play(*stagger([FadeIn(t, scale=0.5) for t in tri.tests], lag=0.3), run_time=0.45)
        js = swap_tj(tsum, "j")
        self.at("w:j")
        self.play(*[ReplacementTransform(a, b) for a, b in zip(tsum.tj, js)], run_time=0.5)
        for k, b in zip((9, 12, 16), js):
            tsum.submobjects[k] = b
        tsum.tj = js
        assert len(tri.moves) + len(tri.tests) == 20

        # s2 · sum of j = n(n+1)/2 - 1, and 20 for n = 6 (all 20 dots)
        f1 = X(r"\sum_{j=2}^{n} j", r"=", r"\tfrac{n(n+1)}{2} - 1", size=40)
        f1.move_to([FORM_X + f1.width / 2, ROW1_Y, 0])
        r1 = X(r"= 20", color=TEAL, size=40)
        r1.move_to([RES_X + r1.width / 2, 0, 0]).shift(UP * (f1[1].get_y() - r1[0][0].get_y()))
        head = note("n = 6").move_to([r1.get_center()[0] + 0.12, ROW1_Y + 0.85, 0])
        self.at("w:n plus one")
        self.play(Write(f1), run_time=0.9)
        self.at("w:minus")
        self.play(FadeIn(r1, shift=0.1 * LEFT), FadeIn(head),
                  *stagger([d.animate(rate_func=there_and_back).scale(1.5) for d in [*tri.moves, *tri.tests]], lag=0.08),
                  run_time=0.6)

        # j minus one: the slate end dots dim, leaving the 15 teal ones
        self.at("w:j minus one")
        self.play(tri.tests.animate.set_opacity(0.18), run_time=0.4)

        # n minus one, over two: a copy of the teal triangle turns 180 degrees and fills the (n-1) x n rectangle
        c = (tri.grid_point(0, 0) + tri.grid_point(n - 2, n - 1)) / 2
        cp = VGroup(*[d.copy() for d in tri.moves]).set_fill(TEAL, 0.35).set_stroke(TEAL, 2, 1)
        rect = SurroundingRectangle(VGroup(Dot(tri.grid_point(0, 0)), Dot(tri.grid_point(n - 2, n - 1))), buff=0.2,
                                    corner_radius=0.08).set_stroke(SLATE, 1.6, 0.8)
        dim_n = X("n", color=SLATE, size=32).next_to(rect, DOWN, buff=0.12)
        dim_n1 = X("n-1", color=SLATE, size=32).next_to(rect, RIGHT, buff=0.14)
        self.add(cp)
        self.at("w:n minus one")
        self.play(Rotate(cp, PI, about_point=c), FadeIn(rect), FadeIn(dim_n), FadeIn(dim_n1), run_time=0.9)
        # the copy fills exactly the cells the triangle leaves empty: row r, columns r+1 .. n-1
        got = sorted((round(float(d.get_center()[0]), 3), round(float(d.get_center()[1]), 3)) for d in cp)
        want = sorted((round(float(tri.grid_point(r, col)[0]), 3), round(float(tri.grid_point(r, col)[1]), 3))
                      for r in range(n - 1) for col in range(r + 1, n))
        assert got == want and len(cp) + len(tri.moves) == (n - 1) * n == 30

        f2 = X(r"\sum_{j=2}^{n} (j-1)", r"=", r"\tfrac{n(n-1)}{2}", size=40)
        f2.move_to([FORM_X + f2.width / 2, ROW2_Y, 0])
        f2.shift(RIGHT * (f1[1].get_center()[0] - f2[1].get_center()[0]))     # the = signs line up
        r2 = X(r"= 15", color=TEAL, size=40)
        r2.move_to([RES_X + r2.width / 2, 0, 0]).shift(UP * (f2[1].get_y() - r2[0][0].get_y()))
        self.at("w:over")
        self.play(Write(f2), FadeIn(r2, shift=0.1 * LEFT), run_time=0.7)

        # s3 · put those in: the long quadratic form, then an^2 + bn + c
        long_parts = [r"\left(\tfrac{c_5}{2}+\tfrac{c_6}{2}+\tfrac{c_7}{2}\right)n^2",
                      r"+\left(c_1+c_2+c_4+\tfrac{c_5}{2}-\tfrac{c_6}{2}-\tfrac{c_7}{2}+c_8\right)n",
                      r"-(c_2+c_4+c_5+c_8)"]
        lhs = VGroup(tsum[0], tsum[1])
        rhs = VGroup(*tsum[2:])
        self.at("w:put")
        new, an = rewrite(lhs, rhs, long_parts)
        # (the rectangle's copy clears as the sums go into T(n))
        self.play(*an, FadeOut(cp), FadeOut(rect), FadeOut(dim_n), FadeOut(dim_n1), run_time=0.8)
        self.at("w:a n squared")
        new2, an = rewrite(lhs, VGroup(*new[2:]), [r"an^2 + bn + c"])
        self.play(*an, run_time=0.6)
        cap = T("quadratic in n", size=24, color=DIM, slant=ITALIC)
        cap.next_to(new2, RIGHT, buff=0.5).align_to(new2, DOWN).shift(0.02 * DOWN)
        self.at("w:quadratic")
        self.play(FadeIn(cap), run_time=0.5)

        # s4 · every cost 1: 71 steps; the tally: twenty tests, fifteen moves
        nt = mixed("every cost 1:  ", r"$\tfrac{3}{2}n^2 + \tfrac{7}{2}n - 4 = 71$", "  steps for n = 6", size=22, color=DIM)
        nt.move_to([-6.35 + nt.width / 2, -2.72, 0])
        self.at("w:six")
        self.play(FadeIn(nt), run_time=0.5)
        self.at("w:twenty")
        self.play(tally.mark("tests", 20, lag=0.35), run_time=self.fit(1.3, "w:fifteen"))
        self.at("w:fifteen")
        self.play(tally.mark("moves", 15, lag=0.35), run_time=1.0)
        assert tally.count == {"tests": 20, "moves": 15}
        self.finish()
