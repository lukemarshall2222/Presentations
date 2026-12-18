"""F15 · n lg n against n squared (S4.4). Device: the chain against the bush (first use of the bush, recalled in S7.1)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from kit import *
from _s2b import *

KEYS = [5, 2, 4, 6, 1, 3]          # for example
GAP = 0.32                          # the last cell, split off
XCH, BASE = -4.6, -2.2              # the chain: its centre line and its foot
PITCH, LINK_H, NLINKS = 0.45, 0.58, 10


def link_w(k):
    return 1.5 * (1 - k / 22)


class F15(Captions, Base):
    def construct(self):
        # recursive insertion sort: sort A[1..n-1], then insert A[n]
        head = sorted(KEYS[:-1])
        passes, final = insertion_passes(head + KEYS[-1:])
        j, state, moves = passes[-1]
        assert head == [1, 2, 4, 5, 6] and j == 6 and moves == 3 and final == sorted(KEYS)
        # the chain's costs, and the two heights at n = 1024
        n = 1024
        assert sum(range(1, n + 1)) == n * (n + 1) // 2           # n + (n-1) + ... + 1, about n^2 / 2
        assert int(math.log2(n)) + 1 == 11 and round(n / 11) == 93

        a = ArrayStrip(KEYS, cell=0.9, name="A").at([0.3, 0.55, 0])
        for m in (a.cells[5], a.idx[5], a.slots[5]):
            m.shift(RIGHT * GAP)
        ex = note("for example").next_to(a.cells, RIGHT, buff=0.5).shift(0.6 * DOWN)
        ex.shift(RIGHT * GAP)
        self.at("w:recursively")
        self.play(FadeIn(a, shift=0.15 * DOWN), FadeIn(ex), run_time=0.5)

        br = a.bracket(1, 5, color=AMBER)
        sort_lab = mixed("sort ", "$A[1\\,..\\,n-1]$", size=24, color=AMBER).next_to(br, DOWN, buff=0.14)
        self.at("w:first")
        self.play(a.reset(head + KEYS[-1:], ["sorted"] * 5 + ["plain"]), Create(br), FadeIn(sort_lab),
                  run_time=0.6)
        ins_lab = mixed("insert ", "$A[n]$", size=24, color=DIM).next_to(a.cell(6), DOWN, buff=0.42)
        ins_lab.shift(RIGHT * 0.2)
        self.at("w:insert")
        self.play(*[Slide(m, m.get_center() + LEFT * GAP) for m in (a.cells[5], a.idx[5], a.slots[5])],
                  FadeIn(ins_lab), run_time=0.35)
        anim, mv = a.insertion_pass(6)
        self.play(anim, run_time=self.fit(0.8, "w:that's"))
        assert mv == 3 and a.values() == final

        rec = X(r"T(n) = T(n-1) + \Theta(n)", color=INK, size=44).move_to([0, 2.55, 0])
        self.at("w:t of n minus one")
        self.play(Write(rec), run_time=0.9)

        # s1 · its tree is a single chain, n levels deep, each link a little narrower
        self.at("s1")
        self.play(FadeOut(a), FadeOut(br), FadeOut(sort_lab), FadeOut(ins_lab), FadeOut(ex), run_time=0.4)
        links = VGroup()
        for k in range(NLINKS):
            ln = RoundedRectangle(corner_radius=0.24, width=link_w(k), height=LINK_H).set_stroke(SLATE, 4)
            ln.move_to([XCH, BASE + LINK_H / 2 + k * PITCH, 0])
            if k >= 7:
                ln.set_stroke(opacity=1 - (k - 6) * 0.22)
            links.add(ln)
        first, rest = links[:5], links[5:]
        self.at("w:single")
        self.play(LaggedStart(*[GrowFromEdge(m, DOWN) for m in first], lag_ratio=0.3), run_time=0.7)
        top = links[-1].get_top()[1]
        arr = DoubleArrow([XCH - 1.0, BASE, 0], [XCH - 1.0, top, 0], buff=0, stroke_width=3, tip_length=0.18)
        arr.set_color(TEAL)
        nlab = X("n", color=TEAL, size=36).next_to(arr, LEFT, buff=0.12)
        self.at("w:levels")
        self.play(GrowFromCenter(arr), FadeIn(nlab), run_time=0.5)
        costs = [X("n", color=TEAL, size=32), X("n-1", color=TEAL, size=32), X("n-2", color=TEAL, size=32)]
        for k, c in enumerate(costs):
            c.next_to(links[k], RIGHT, buff=0.2)
        self.at("w:costing")
        self.play(FadeIn(costs[0], shift=0.1 * LEFT), Indicate(links[0], color=TEAL, scale_factor=1.05), run_time=0.45)
        self.at("w:n minus one")
        self.play(FadeIn(costs[1], shift=0.1 * LEFT), Indicate(links[1], color=TEAL, scale_factor=1.05), run_time=0.45)
        self.at("w:so on")
        self.play(FadeIn(costs[2], shift=0.1 * LEFT),
                  LaggedStart(*[GrowFromEdge(m, DOWN) for m in rest], lag_ratio=0.3), run_time=0.8)
        sq = X(r"\approx n^2/2", color=DIM, size=38).move_to([-2.35, -0.35, 0])
        sum_lab = T("in all", size=20, color=DIM).next_to(sq, DOWN, buff=0.1)
        self.at("w:n squared")
        self.play(FadeIn(sq), FadeIn(sum_lab), run_time=0.5)

        # s2 · merge sort's tree is wide and short: lg n + 1 levels of n each
        bush = Bush(4, width=4.0, height=1.8, band_h=0.34).move_to([2.1, -0.9, 0])
        self.at("w:wide")
        self.play(Create(bush.tree), FadeIn(bush.bands), FadeIn(bush.labels), run_time=0.8)
        hb = bracket([bush.labels.get_right()[0] + 0.15, bush.bands.get_top()[1], 0],
                     [bush.labels.get_right()[0] + 0.15, bush.bands.get_bottom()[1], 0], side=RIGHT)
        hl = X(r"\lg n + 1", color=TEAL, size=34).next_to(hb, RIGHT, buff=0.12)
        self.at("w:log n plus one")
        self.play(Create(hb), FadeIn(hl), run_time=0.5)

        # s3 · at n = 1024: 11 levels against 1024
        def readout(num, x):
            g = VGroup(N(num, size=30, color=TEAL), T("levels", size=22, color=DIM)).arrange(RIGHT, buff=0.16)
            g[1].align_to(g[0], DOWN)
            return g.move_to([x, -2.7, 0])
        r_bush = readout("11", bush.tree.get_center()[0])
        r_chain = readout("1,024", XCH)
        dash = DashedLine([XCH, top + 0.05, 0], [XCH, 3.02, 0], dash_length=0.08).set_stroke(SLATE, 3)
        taller = X(r"\approx 93\times", color=TEAL, size=34)
        tl2 = T("taller", size=22, color=DIM)
        tag = VGroup(taller, tl2).arrange(RIGHT, buff=0.14)
        tl2.align_to(taller, DOWN)
        tag.move_to([0, 2.62, 0]).align_to([XCH - 0.3, 0, 0], RIGHT)
        nkeys = X("n = 1024", color=DIM, size=32).move_to([2.1, 0.75, 0])
        self.at("w:thousand")
        self.play(FadeIn(r_bush), FadeIn(r_chain), FadeIn(nkeys), run_time=0.5)
        self.at("w:that's")
        self.play(Create(dash), FadeIn(tag), run_time=0.6)
        ring = boxed(r_bush, color=AMBER, buff=0.12)
        ok = check(s=0.3).next_to(ring, RIGHT, buff=0.15)
        self.at("w:more slowly")
        self.play(Create(ring), Create(ok), run_time=0.5)
        self.finish()
