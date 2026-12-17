import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

YC = LILAC
COLS = [-6.35, -2.65, -1.15, 3.75]          # left edges: function | bilinear? | after the swap | verdict
ROW_Y = [0.85, 0.2, -0.45, -1.1]
HEAD_Y = 1.5


FUNCS = [r"x_1y_n", r"x_1y_n - x_ny_1", r"\|X\|\,\|Y\|", r"x_1y_1 + \cdots + x_ny_n"]


def func_mob(i, size=36):
    parts = {0: ["x_1", "y_n"], 1: ["x_1", "y_n", "-", "x_n", "y_1"], 2: [r"\|X\|", r"\,", r"\|Y\|"],
             3: ["x_1", "y_1", r"+ \cdots +", "x_n", "y_n"]}[i]
    m = X(*parts, size=size, color=INK)
    return m


def xs_ys(m):
    xs, ys = VGroup(), VGroup()
    for p in m:
        t = p.get_tex_string()
        if t.startswith("x") or "X" in t:
            xs.add(p)
        elif t.startswith("y") or "Y" in t:
            ys.add(p)
    return xs, ys


def layout():
    tk = toolkit2().dock()
    q = QCard(T("Which are bilinear? Of those, which are symmetric, and which antisymmetric?", size=24, color=INK))
    xy = mixed("$X, Y$", " in ", r"$\mathbb{R}^n$", size=24, color=DIM)
    labs = VGroup(*[T(f"({c})", size=24, color=DIM) for c in "abcd"])
    funcs = VGroup(*[func_mob(i) for i in range(4)])
    for l, f, y in zip(labs, funcs, ROW_Y):
        l.move_to([COLS[0], y, 0], aligned_edge=LEFT)
        f.next_to(l, RIGHT, buff=0.25)
    xy.move_to([COLS[0], HEAD_Y, 0], aligned_edge=LEFT)
    n2 = X(r"n \ge 2", size=34, color=AMBER).next_to(xy, RIGHT, buff=0.35)
    heads = VGroup(T("bilinear?", size=22, color=DIM), T("after swapping X and Y", size=22, color=DIM),
                   T("same, or sign flipped?", size=22, color=DIM))
    for h, x in zip(heads, COLS[1:]):
        h.move_to([x, HEAD_Y, 0], aligned_edge=LEFT)
    widths = [1.3, 4.75, 2.75]
    grid = VGroup()
    for k, (x, w) in enumerate(zip(COLS[1:], widths)):
        col = VGroup()
        for y in ROW_Y:
            col.add(RoundedRectangle(corner_radius=0.08, width=w, height=0.56).set_stroke(HAIR, 1.5).set_fill(GRID, 1)
                    .move_to([x + w / 2, y, 0]))
        grid.add(col)
    return dict(tk=tk, q=q, xy=xy, n2=n2, labs=labs, funcs=funcs, heads=heads, grid=grid)


class F20(Base):
    """S11.1 Q: bilinear? symmetric? Four functions and three empty column heads."""

    def construct(self):
        L = layout()
        tk, q, funcs = L["tk"], L["q"], L["funcs"]
        self.add(tk)
        self.play(FadeIn(q.box, shift=1.2 * RIGHT), Write(q.body), run_time=1.0)
        self.at("2.12s")
        self.play(LaggedStart(*[FadeIn(VGroup(l, f), shift=0.1 * DOWN) for l, f in zip(L["labs"], funcs)], lag_ratio=0.25),
                  FadeIn(L["xy"]), run_time=1.2)
        allx = VGroup(*[xs_ys(f)[0] for f in funcs])
        ally = VGroup(*[xs_ys(f)[1] for f in funcs])
        self.at("4.08s")
        self.play(allx.animate.set_color(BLUE), run_time=0.4)
        self.at("4.72s")
        self.play(ally.animate.set_color(YC), run_time=0.4)
        self.at("5.52s")
        self.play(FadeIn(L["n2"], scale=1.2), run_time=0.4)
        heads, grid = L["heads"], L["grid"]
        for k, key in enumerate(("7.76s", "11.56s", "13.12s")):
            self.at(key)
            self.play(FadeIn(heads[k], shift=0.1 * DOWN), LaggedStart(*[FadeIn(c) for c in grid[k]], lag_ratio=0.1),
                      run_time=0.6)
        r = self.ring()
        self.at("s1")
        self.play(FadeIn(r), run_time=0.4)
        self.countdown()
        self.finish()
