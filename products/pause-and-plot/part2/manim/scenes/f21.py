import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import f20
from f20 import COLS, ROW_Y, YC

SH = 0.5 * UP           # the table moves up under the strip
SWAP_SIZE = 32
PRODUCTS = {0: [(0, 1)], 1: [(0, 1), (3, 4)], 3: [(0, 1), (3, 4)]}
SWAPPED = {0: ["y_1", "x_n"], 1: ["y_1", "x_n", "-", "y_n", "x_1"], 3: ["y_1", "x_1", r"+ \cdots +", "y_n", "x_n"]}
REORDERED = {0: ["x_n", "y_1"], 1: ["x_n", "y_1", "-", "x_1", "y_n"], 3: ["x_1", "y_1", r"+ \cdots +", "x_n", "y_n"]}


def colour(m):
    for p in m:
        t = p.get_tex_string()
        if t.startswith("x"):
            p.set_color(BLUE)
        elif t.startswith("y"):
            p.set_color(YC)
    return m


def tie(m, p, q):
    """A small bracket under the product m[p] m[q], joining its one x to its one y."""
    y0 = min(m[p].get_bottom()[1], m[q].get_bottom()[1]) - 0.06
    a = np.array([m[p][0].get_center()[0], y0, 0])
    b = np.array([m[q][0].get_center()[0], y0, 0])
    return ArcBetweenPoints(a, b, angle=PI / 2).set_stroke(TEAL, 2.5)


class F21(Base):
    """S11.2 W: a table of four. Ticks for bilinear, a working line for (c), then the swap column."""

    def construct(self):
        L = f20.layout()
        tk, q = L["tk"], L["q"]
        labs, funcs, heads, grid = L["labs"], L["funcs"], L["heads"], L["grid"]
        for f in funcs:
            colour(f)
        table = VGroup(L["xy"], L["n2"], labs, funcs, heads, grid)
        self.add(tk, q, table)
        st = strip(mixed("Which are bilinear? Which symmetric, which antisymmetric? ", "(",
                         r"$X, Y \in \mathbb{R}^n,\ n \ge 2$", ")", size=22, color=PAPER))
        self.play(to_strip(q, st), table.animate.shift(SH), tk.glow(5), run_time=0.45)

        # the grid, drawn line by line, with its new heads
        new_heads = VGroup(T("bilinear?", size=22, color=DIM), T("after the swap", size=22, color=DIM),
                           T("verdict", size=22, color=DIM))
        for h, old in zip(new_heads, heads):
            h.move_to(old, aligned_edge=LEFT)
        ys = [r + SH[1] for r in ROW_Y]
        seps = VGroup(*[Line([-6.45, y + 0.325, 0], [6.5, y + 0.325, 0]).set_stroke(HAIR, 1.2) for y in ys])
        self.at("0.48s")
        self.play(LaggedStart(*[Create(s) for s in seps], lag_ratio=0.2),
                  *[Transform(o, n) for o, n in zip(heads[1:], new_heads[1:])], run_time=self.fit(1.2, "s1"))

        def cell(k, r):
            return grid[k][r]

        # s1: ticks for a, b, d; ties under every product
        oks = {}
        for r, key in ((0, "3.20s"), (1, "3.68s"), (3, "4.24s")):
            oks[r] = check(color=GREEN).move_to(cell(0, r))
            self.at(key)
            self.play(Create(oks[r]), run_time=0.4)
        ties = VGroup(*[tie(funcs[r], p, qq) for r, prs in PRODUCTS.items() for p, qq in prs])
        self.at("5.36s")
        self.play(LaggedStart(*[Create(t) for t in ties], lag_ratio=0.15), run_time=1.0)

        # s2: row (c)
        rowc = VGroup(labs[2], funcs[2])
        hl = SurroundingRectangle(VGroup(labs[2], *[g[2] for g in grid]), buff=0.06, corner_radius=0.1)
        hl.set_stroke(AMBER, 2)
        self.at("s2")
        self.play(Create(hl), ties.animate.set_stroke(opacity=0.35), run_time=0.5)
        w1 = X(r"\|", "-", "X", r"\|\,\|", "Y", r"\|", size=38, color=INK)
        w1[2].set_color(BLUE); w1[4].set_color(YC); w1[1].set_color(AMBER)
        w1.move_to([-6.3, -1.45, 0], aligned_edge=LEFT)
        self.at("10.80s")
        self.play(Write(w1), run_time=0.6)
        m = w1[1].copy()
        self.at("11.68s")
        self.play(m.animate.move_to(w1[2]).scale(0.3).set_opacity(0), w1[1].animate.set_opacity(0.35), run_time=0.7)
        self.remove(m)
        w2 = X("=", r"\|", "X", r"\|\,\|", "Y", r"\|", size=38, color=INK)
        w2[2].set_color(BLUE); w2[4].set_color(YC)
        w2.next_to(w1, RIGHT, buff=0.2)
        self.at("13.76s")
        self.play(FadeIn(w2, shift=0.15 * RIGHT), run_time=0.5)
        w3 = mixed("linear would need ", r"$-\|X\|\,\|Y\|$", size=24, color=DIM)
        w3.next_to(w1, DOWN, buff=0.3, aligned_edge=LEFT)
        bad = cross(color=RED).move_to(cell(0, 2))
        self.at("14.96s")
        self.play(FadeIn(w3), Create(bad), run_time=0.6)

        # s3: the swap column
        self.at("s3")
        self.play(FadeOut(hl), rowc.animate.set_opacity(0.45), bad.animate.set_opacity(0.45), run_time=0.24)
        copies = {}
        for r in (0, 1, 3):
            c = funcs[r].copy()
            copies[r] = c
        targets = {}
        for r in (0, 1, 3):
            t = funcs[r].copy().scale(SWAP_SIZE / 36)
            t.move_to(cell(1, r).get_left() + 0.18 * RIGHT, aligned_edge=LEFT)
            targets[r] = t
        self.at("17.76s")
        self.play(*[Transform(copies[r], targets[r]) for r in copies], run_time=0.6)
        # letters trade places, subscripts stay
        t1 = {}
        for r in copies:
            m1 = colour(X(*SWAPPED[r], size=SWAP_SIZE))
            m1.move_to(copies[r], aligned_edge=LEFT)
            t1[r] = m1
        anims = []
        for r, c in copies.items():
            done = set()
            for p, qq in PRODUCTS[r]:
                anims += [Transform(c[p][0], t1[r][qq][0], path_arc=-0.9 * PI),
                          Transform(c[qq][0], t1[r][p][0], path_arc=-0.9 * PI),
                          Transform(c[p][1:], t1[r][p][1:]), Transform(c[qq][1:], t1[r][qq][1:])]
                done |= {p, qq}
            anims += [Transform(c[i], t1[r][i]) for i in range(len(c)) if i not in done]
        self.play(*anims, run_time=0.9)
        for r in copies:
            self.remove(*copies[r].get_family())
            self.add(t1[r])
        # each product puts its x first
        t2 = {}
        anims = []
        for r in copies:
            m2 = colour(X(*REORDERED[r], size=SWAP_SIZE))
            m2.move_to(t1[r], aligned_edge=LEFT)
            t2[r] = m2
            done = set()
            for p, qq in PRODUCTS[r]:
                anims += [Transform(t1[r][p], t2[r][qq], path_arc=0.7 * PI),
                          Transform(t1[r][qq], t2[r][p], path_arc=0.7 * PI)]
                done |= {p, qq}
            anims += [Transform(t1[r][i], t2[r][i]) for i in range(len(t1[r])) if i not in done]
        self.play(*anims, run_time=self.fit(0.8, "20.56s"))
        for r in copies:
            self.remove(*t1[r].get_family())
            self.add(t2[r])

        def verdict(r, s, color):
            return T(s, size=24, color=color).move_to(cell(2, r).get_left() + 0.18 * RIGHT, aligned_edge=LEFT)

        # (a): a different function
        self.at("20.56s")
        self.play(Indicate(VGroup(t2[0][0][1], t2[0][1][1]), color=AMBER, scale_factor=1.4),
                  Indicate(VGroup(funcs[0][0][1], funcs[0][1][1]), color=AMBER, scale_factor=1.4), run_time=1.0)
        va = verdict(0, "neither", RED)
        self.at("22.00s")
        self.play(FadeIn(va, shift=0.1 * RIGHT), run_time=0.5)

        # (b): its own negative
        neg = colour(X("=", "-(", "x_1", "y_n", "-", "x_n", "y_1", ")", size=SWAP_SIZE))
        neg[1].set_color(AMBER)
        neg.next_to(t2[1], RIGHT, buff=0.12)
        self.at("24.24s")
        self.play(FadeIn(neg, shift=0.1 * RIGHT), run_time=0.6)
        vb = verdict(1, "antisymmetric", LILAC)
        self.at("25.32s")
        self.play(FadeIn(vb, shift=0.1 * RIGHT), run_time=0.5)

        # (d): no change
        self.at("27.36s")
        self.play(Indicate(t2[3], color=TEAL, scale_factor=1.08), Indicate(funcs[3], color=TEAL, scale_factor=1.08),
                  run_time=1.0)
        vd = verdict(3, "symmetric", TEAL)
        self.at("29.76s")
        self.play(FadeIn(vd, shift=0.1 * RIGHT), run_time=0.5)

        # s5: the answer
        ans = mixed("bilinear (a), (b), (d);  symmetric (d);  antisymmetric (b)", size=24, color=INK)
        ans.move_to([-6.15, -1.75, 0], aligned_edge=LEFT)
        self.at("s5")
        self.play(FadeOut(VGroup(w1, w2, w3)), run_time=0.4)
        self.play(FadeIn(ans), Create(answer_box(ans)[0]), run_time=0.7)
        self.at("s6")
        self.play(rise(banner("To test symmetry, swap X and Y and compare.")))
        self.finish()
