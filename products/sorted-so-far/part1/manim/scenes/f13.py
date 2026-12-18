"""F13 · The cost and times table (S5.1). Showpiece: a MobjectTable whose first column is the listing's own lines; each
row's cost and times join into a product, and the products add up to T(n) (running time as bookkeeping)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

TABLE_L, TABLE_TOP = -6.55, 2.32
SUM_Y = -2.6
SIG = r"\textstyle\sum_{j=2}^{n}"
COSTS = ["c_1", "c_2", "0", "c_4", "c_5", "c_6", "c_7", "c_8"]
TIMES = ["n", "n-1", "n-1", "n-1", SIG + " t_j", SIG + " (t_j - 1)", SIG + " (t_j - 1)", "n-1"]
PRODUCTS = [("c_1", " n"), ("c_2", "(n-1)"), None, ("c_4", "(n-1)"), ("c_5", SIG + " t_j"),
            ("c_6", SIG + " (t_j - 1)"), ("c_7", SIG + " (t_j - 1)"), ("c_8", "(n-1)")]


def counts(values):
    """Run the listing on values and count how many times each line runs (line 3, the comment, never 'runs')."""
    _, ev = insertion_trace(values)
    c = {k: 0 for k in range(1, 9)}
    for e in ev:
        c[e[0]] += 1
    tj = {}
    j = None
    for e in ev:
        if e[0] == 2:
            j = e[1]
            tj[j] = 0
        if e[0] == 5:
            tj[j] += 1
    return c, tj


class F13(Base):
    def construct(self):
        # the times column, checked on the running example (n = 6): line 1 runs n times, lines 2, 4, 8 n - 1 times,
        # line 5 runs sum t_j times, lines 6-7 sum (t_j - 1) times
        n = len(FIG22)
        c, tj = counts(FIG22)
        assert c[1] == n and c[2] == c[4] == c[8] == n - 1
        assert c[5] == sum(tj.values()) == 14 and c[6] == c[7] == sum(t - 1 for t in tj.values()) == 9

        lst = Listing()
        lst.shift([-6.62 - lst.box.get_left()[0], -0.2 - lst.box.get_center()[1], 0])

        # the table: the listing's eight rows, then empty cost and times cells (invisible stand-ins of their final
        # entries, so filling a cell never re-flows the table)
        rows = [VGroup(lst.nums[k], lst.code[k], lst.struts[k]).copy() for k in range(8)]
        cost = [X(s, color=TEAL, size=34) for s in COSTS]
        times = [X(s, color=INK, size=34) for s in TIMES]
        ph_c = [m.copy().set_opacity(0) for m in cost]
        ph_t = [m.copy().set_opacity(0) for m in times]
        heads = [lst.header.copy(), T("cost", size=26, color=DIM), T("times", size=26, color=DIM)]
        table = MobjectTable([[r, a, b] for r, a, b in zip(rows, ph_c, ph_t)], col_labels=heads, v_buff=0.1, h_buff=0.45,
                             arrange_in_grid_config={"col_alignments": "lcc"},
                             line_config={"stroke_color": SLATE, "stroke_width": 1.5})
        table.shift([TABLE_L - table.get_left()[0], TABLE_TOP - table.get_top()[1], 0])
        for m, ph in zip(cost + times, ph_c + ph_t):
            m.move_to(ph)
        hl, vl = table.get_horizontal_lines(), table.get_vertical_lines()

        # Now count: the listing
        self.at("w:now")
        self.play(FadeIn(lst), run_time=0.5)

        # Give each line a cost: its lines become the table's first column; cost and times columns, slate rules
        self.at("w:give")
        self.play(*[ReplacementTransform(VGroup(lst.nums[k], lst.code[k], lst.struts[k]), rows[k]) for k in range(8)],
                  ReplacementTransform(lst.header, heads[0]), FadeOut(lst.box), Create(hl), Create(vl),
                  FadeIn(heads[1]), FadeIn(heads[2]), run_time=1.0)
        self.remove(lst)

        def fill(*ks, lag=None):
            ms = [m for k in ks for m in (cost[k - 1], times[k - 1])]
            if lag:
                return stagger([Write(m) for m in ms], lag=lag)
            return [Write(m) for m in ms]

        # s1 · n times: row 1; final test: a teal tag on that times cell, +1
        self.at("w:n")
        self.play(*fill(1), run_time=0.5)
        plus = VGroup(T("+1: the test", size=20, color=TEAL), T("that ends the loop", size=20, color=TEAL))
        plus.arrange(DOWN, aligned_edge=LEFT, buff=0.06)
        pbox = RoundedRectangle(corner_radius=0.08, width=plus.width + 0.26, height=plus.height + 0.2)
        pbox.set_stroke(TEAL, 1.6).set_fill(TEAL, 0.07)
        ptag = VGroup(pbox, plus.move_to(pbox))
        ptag.next_to(table, RIGHT, buff=0.22).set_y(times[0].get_y())
        plink = Line(times[0].get_right() + RIGHT * 0.08, ptag.get_left()).set_stroke(TEAL, 1.6)
        self.at("w:final")
        self.play(FadeIn(ptag, shift=0.1 * LEFT), Create(plink), run_time=0.5)

        # s2 · n minus one times: rows 2, 4 and 8; nothing: row 3, 0 and n - 1, its line dim
        self.at("w:n minus one")
        self.play(*fill(2, 4, 8, lag=0.35), run_time=0.9)
        self.at("w:nothing")
        self.play(*fill(3), rows[2].animate.set_color(DIM), run_time=0.5)

        # s3 · t sub j: a teal definition tag above the table; for each j: row 5, c_5 and sum t_j
        dfn = mixed_parts(X(r"t_j", color=TEAL, size=36), " = how many times line 5 runs for this ", X(r"j", size=36),
                          size=24)
        dbox = RoundedRectangle(corner_radius=0.08, width=dfn.width + 0.36, height=dfn.height + 0.24)
        dbox.set_stroke(TEAL, 1.6).set_fill(TEAL, 0.07)
        dtag = VGroup(dbox, dfn.move_to(dbox)).move_to([2.6, 2.72, 0])
        self.at("w:t sub j")
        self.play(FadeIn(dtag, shift=0.1 * DOWN), run_time=0.5)
        self.at("w:for each j")
        self.play(*fill(5), run_time=0.6)

        # s4 · one fewer: rows 6 and 7, sum (t_j - 1)
        self.at("w:one fewer")
        self.play(*fill(6, 7, lag=0.4), run_time=0.8)

        # s5 · Multiply: each row's cost slides right to its count, and the two join into a product
        right = table.get_right()[0] + 0.3
        prods = []
        an = []
        for k, spec in enumerate(PRODUCTS):
            y = times[k].get_y()
            if spec is None:                                   # line 3: 0 times n - 1 is nothing
                p = X(r"0", color=DIM, size=34)
                p.move_to([right - p.width / 2, y, 0])
                an.append(ReplacementTransform(VGroup(cost[k], times[k]), p))
            else:
                p = X(*spec, color=INK, size=34)
                p[0].set_color(TEAL)
                p.move_to([right - p.width / 2, y, 0])
                an.append(AnimationGroup(ReplacementTransform(cost[k], p[0]), ReplacementTransform(times[k], p[1])))
            prods.append(p)
        self.at("w:multiply")
        self.play(*stagger(an, lag=0.3), FadeOut(ptag), FadeOut(plink), run_time=1.2)

        # add them all up: the products line up into one sum under the table
        tn = tn_sum(size=30).move_to([0, SUM_Y, 0])
        order = [0, 1, 3, 4, 5, 6, 7]                         # listing lines 1, 2, 4, 5, 6, 7, 8
        signs = [tn[i] for i in (1, 3, 5, 7, 10, 14, 18)]
        an = [ReplacementTransform(prods[k], tn.terms[i]) for i, k in enumerate(order)]
        an += [FadeOut(prods[2], shift=0.3 * DOWN), FadeIn(tn.lhs), *[FadeIn(s) for s in signs]]
        self.at("w:add")
        self.play(*an, run_time=1.0)

        # running time: T(n) gets a teal box
        self.at("w:running")
        self.play(Create(boxed(tn.lhs, buff=0.1)), run_time=0.5)
        self.finish()
