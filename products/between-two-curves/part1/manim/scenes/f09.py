"""F09 · O from the shape of the code (S2.2). Device: an n × n grid of (i, j) cells, each holding at most a constant
amount of work (for example n = 8); a canopy over every input."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

NG = 8                         # for example n = 8
CELL = 0.42
GRID_C = np.array([0.0, -0.15, 0])
TIMES = (36, 50, 21, 58, 43)   # five inputs' step counts (illustration), all under the 64 pairs
assert NG * NG == 64 and max(TIMES) < NG * NG and len(set(TIMES)) == 5

# the loops, run: every (i, j) with i, j <= n is one pass of the inner body
pairs = [(i, j) for i in range(1, NG + 1) for j in range(1, NG + 1)]
assert len(pairs) == NG ** 2


def bracket(top, bottom, x, w=0.26, color=LILAC):
    return VGroup(Line([x, top, 0], [x, bottom, 0]), Line([x, top, 0], [x + w, top, 0]),
                  Line([x, bottom, 0], [x + w, bottom, 0])).set_stroke(color, 3.5)


class F09(Base):
    def construct(self):
        # the loop structure, as a schematic: an outer index i, an inner index j, constant work inside
        outer = bracket(2.55, -0.55, -6.3)
        o_lbl = X(r"i \le n", color=LILAC, size=36).next_to(outer[1], RIGHT, buff=0.15)
        inner = bracket(1.75, 0.15, -5.75)
        i_lbl = X(r"j \le n", color=LILAC, size=36).next_to(inner[1], RIGHT, buff=0.15)
        work = Square(0.42).set_stroke(SLATE, 2).set_fill(GRID, 1).move_to([-5.05, 0.95, 0])
        self.at("w:read")
        self.play(Create(outer), FadeIn(o_lbl), run_time=0.6)
        self.at("w:code")
        self.play(Create(inner), FadeIn(i_lbl), FadeIn(work), run_time=0.6)

        # s1 · the 8 x 8 grid of (i, j) pairs
        cells = VGroup(*[Square(CELL).set_stroke(SLATE, 1.6).set_fill(GRID, 1) for _ in pairs])
        cells.arrange_in_grid(NG, NG, buff=0).move_to(GRID_C)
        rows = VGroup(*[N(str(i), size=20, color=DIM).next_to(cells[(i - 1) * NG], LEFT, buff=0.16) for i in range(1, NG + 1)])
        cols = VGroup(*[N(str(j), size=20, color=DIM).next_to(cells[j - 1], UP, buff=0.12) for j in range(1, NG + 1)])
        ih = X("i", color=LILAC, size=34).next_to(rows, LEFT, buff=0.25)
        jh = X("j", color=LILAC, size=34).next_to(cols, UP, buff=0.15)
        n8 = VGroup(X("n = 8", color=PAPER, size=32), note("for example")).arrange(RIGHT, buff=0.25)
        n8.next_to(cells, DOWN, buff=0.3)
        self.at("w:nested")
        self.play(LaggedStart(*[FadeIn(c) for c in cells], lag_ratio=0.01), FadeIn(rows), FadeIn(cols), FadeIn(ih),
                  FadeIn(jh), FadeIn(n8), run_time=0.9)

        one = cells[NG - 1]                               # the cell (1, 8)
        o1 = X("O(1)", color=TEAL, size=34).next_to(cols[-1], RIGHT, buff=0.35).shift(0.12 * UP)
        self.at("w:constant")
        self.play(one.animate.set_fill(TEAL, 0.6), work.animate.set_fill(TEAL, 0.6).set_stroke(TEAL),
                  FadeIn(o1, shift=0.1 * LEFT), run_time=0.5)
        self.at("w:pairs")
        rows_of = [VGroup(*cells[r * NG:(r + 1) * NG]) for r in range(NG)]
        self.play(LaggedStart(*[r.animate.set_fill(TEAL, 0.6) for r in rows_of], lag_ratio=0.3),
                  run_time=self.fit(1.2, "w:squared#2"))
        br = Brace(cells, RIGHT, buff=0.12, color=TEAL)
        cnt = X(r"\le 8^2 = 64", color=TEAL, size=36).next_to(br, RIGHT, buff=0.15)
        on2 = X("O(n^2)", color=AMBER, size=46).next_to(cnt, RIGHT, buff=0.5)
        assert on2.get_right()[0] < SAFE_X and o1.get_bottom()[1] > br.get_top()[1] + 0.05
        self.at("w:squared#2")
        self.play(GrowFromCenter(br), FadeIn(cnt), FadeIn(on2, scale=0.85), run_time=0.6)

        # s2 · the grid shrinks left; five inputs of size 8 (illustration), a canopy at 64 over all of them
        base = -2.2
        side = 2.1
        k = side / cells.width
        grid_tgt = cells.copy().scale(k).move_to([-5.85 + side / 2, base + side / 2, 0])
        on2_tgt = on2.copy().scale(0.85).next_to(grid_tgt, UP, buff=0.3)
        self.at("w:worst")
        self.play(FadeOut(VGroup(outer, o_lbl, inner, i_lbl, work, rows, cols, ih, jh, n8, o1, br, cnt)),
                  Transform(cells, grid_tgt), Transform(on2, on2_tgt), run_time=0.9)

        strips, bars = VGroup(), VGroup()
        xs = [-2.35 + 1.4 * q for q in range(5)]
        for x, t in zip(xs, TIMES):
            s = VGroup(*[Rectangle(width=0.125, height=0.28).set_stroke(BLUE, 1.2).set_fill(BLUE, 0.3) for _ in range(NG)])
            s.arrange(RIGHT, buff=0).move_to([x, base - 0.08 - 0.14, 0])
            strips.add(s)
            b = Rectangle(width=0.5, height=side * t / 64).set_stroke(width=0).set_fill(TEAL, 0.55)
            b.move_to([x, base + b.height / 2, 0])
            bars.add(b)
        ill = note("illustration").next_to(strips, RIGHT, buff=0.35).align_to(strips, DOWN)
        self.play(LaggedStart(*[FadeIn(VGroup(s, b), shift=0.15 * UP) for s, b in zip(strips, bars)], lag_ratio=0.15),
                  FadeIn(ill), run_time=0.8)

        top = base + side
        canopy = Line([cells.get_right()[0], top, 0], [xs[-1] + 0.9, top, 0]).set_stroke(TEAL, 4)
        c64 = N("64", size=24, color=TEAL).next_to(canopy, RIGHT, buff=0.15)
        assert all(b.get_top()[1] < top - 0.05 for b in bars)
        self.at("w:every")
        self.play(Create(canopy), FadeIn(c64), run_time=0.7)

        # s3 · that's what "the running time is O(n^2)" means
        lab = X(r"f(n) \in O(n^2)", size=40).next_to(canopy, UP, buff=0.25).shift(1.2 * RIGHT)
        lab[0][0:4].set_color(BLUE)
        lab[0][5:].set_color(AMBER)
        self.at("w:that's")
        self.play(Write(lab), run_time=0.7)
        self.at("w:means")
        self.play(LaggedStart(*[b.animate.set_fill(TEAL, 1.0) for b in bars], lag_ratio=0.35), run_time=0.9)
        self.finish()
