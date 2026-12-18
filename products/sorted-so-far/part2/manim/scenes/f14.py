"""F14 · lg n + 1 levels (S4.3). Device: two copies of a tree grafted under a new root (the induction for lg n + 1
levels); then the band rectangle (first use, recalled in S7.1)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from kit import *
from _s2b import *

XC = -2.6                 # the tree's centre line (8 leaves, 0.6 apart)
LY, DY = -1.55, 0.72      # the leaves' row, and the step between levels
UNIT, BAND = 0.6, 0.42    # the band rectangle: one unit per key, one band per level


def T_ex(n):
    """Exercise 2.3-3: T(2) = 2, T(n) = 2T(n/2) + n."""
    return 2 if n == 2 else 2 * T_ex(n // 2) + n


class F14(Captions, Base):
    def construct(self):
        # the numbers this scene shows
        levels = {n: int(math.log2(n)) + 1 for n in (1, 2, 4, 8)}
        assert levels == {1: 1, 2: 2, 4: 3, 8: 4}
        assert 8 * 4 == 32                                     # 8c x 4 = 32c, n = 8
        rows = [(n, T_ex(n), int(math.log2(n))) for n in (2, 4, 8, 16)]
        assert [t for _, t, _ in rows] == [2, 8, 24, 64] and all(t == n * lg for n, t, lg in rows)

        tree = PlainTree(4, width=8 * UNIT, height=3 * DY, dot_r=0.075).move_to([XC, LY + 1.5 * DY, 0])
        nodes, edges = tree.nodes, tree.edges
        lab_x = XC - 4 * UNIT - 0.05

        def count(leaves, lv):
            s = f"{leaves} leaf · 1 level" if leaves == 1 else f"{leaves} leaves · {lv} levels"
            return T(s, size=22, color=DIM).move_to([0, LY - 0.62, 0]).align_to([lab_x, 0, 0], LEFT)

        # one leaf makes one level
        cnt = count(1, 1)
        self.at("w:levels")
        self.play(FadeIn(nodes[3][0], scale=0.5), run_time=0.4)
        self.at("w:one leaf")
        self.play(FadeIn(cnt), Indicate(nodes[3][0], color=INK, scale_factor=1.6), run_time=0.5)

        # s1 · each doubling: a copy beside it, a new root above, two lines
        def graft(h, word, run_time=0.6):
            lo = 3 - h                                   # the current tree's top level
            parts, twins = [], []
            for l in range(lo, 4):
                m = 2 ** (l - lo)
                parts += list(nodes[l][:m])
                twins += list(nodes[l][m:2 * m])
                if l > lo:
                    parts += list(edges[l][:m])
                    twins += list(edges[l][m:2 * m])
            copy = VGroup(*[p.copy() for p in parts])
            dx = 2 ** h * UNIT
            root, e0, e1 = nodes[lo - 1][0], edges[lo][0], edges[lo][1]
            new = count(2 ** (h + 1), h + 2)
            self.at(word)
            self.play(Succession(Slide(copy, copy.get_center() + RIGHT * dx, run_time=0.5 * run_time),
                                 AnimationGroup(FadeIn(root, scale=0.5), Create(e0), Create(e1),
                                                run_time=0.5 * run_time)),
                      FadeOut(self.cnt, rate_func=squish_rate_func(smooth, 0, 0.35)),
                      FadeIn(new, rate_func=squish_rate_func(smooth, 0.35, 0.8)), run_time=run_time)
            self.remove(copy)
            self.add(*twins)
            self.cnt = new

        self.cnt = cnt
        graft(0, "w:doubles")
        graft(1, "w:one more level")
        graft(2, "w:on top")
        self.remove(*[m for l in range(4) for m in list(nodes[l]) + list(edges[l])])
        self.add(tree)

        # lg n + 1 levels; then the levels numbered at the side
        lg = VGroup(X(r"\lg n + 1", color=TEAL, size=46), T("levels", size=26, color=DIM)).arrange(RIGHT, buff=0.22)
        lg.move_to([3.4, 1.55, 0])
        gloss = mixed("$\\lg$", " = log base 2", size=22, color=DIM)
        self.at("w:log n plus one")
        self.play(Write(lg[0]), FadeIn(lg[1]), *self.stage(gloss), run_time=0.6)
        nums = VGroup(*[N(k + 1, size=24, color=DIM).move_to([lab_x - 0.25, tree.level_y(k), 0]) for k in range(4)])
        ex8 = X(r"n = 8:\ \ \lg 8 + 1 = 4", color=DIM, size=34).next_to(lg, DOWN, buff=0.3)
        self.at("w:four levels")
        self.play(LaggedStart(*[FadeIn(m, shift=0.1 * RIGHT) for m in nums], lag_ratio=0.15), FadeIn(ex8),
                  FadeOut(self.cnt), run_time=0.6)

        # s2 · every level costs cn: a teal band across each level, then the bands stack into one rectangle
        rect = BandStrip(8, 4, unit=UNIT, band_h=BAND)
        rect.move_to([XC, -1.05, 0])
        stacked = [b.get_center() for b in rect.bands]
        for k, b in enumerate(rect.bands):
            b.move_to([XC, tree.level_y(k), 0])
        cns = VGroup(*[X("cn", color=TEAL, size=32).next_to(rect.bands[k], RIGHT, buff=0.18) for k in range(4)])
        self.at("w:costs")
        self.play(tree.animate.set_opacity(0.3),
                  LaggedStart(*[GrowFromEdge(b, LEFT) for b in rect.bands], lag_ratio=0.18),
                  LaggedStart(*[FadeIn(c) for c in cns], lag_ratio=0.18), run_time=0.8)

        wb = bracket([XC - 4 * UNIT, -1.05 - 2 * BAND - 0.1, 0], [XC + 4 * UNIT, -1.05 - 2 * BAND - 0.1, 0])
        wl = X("n", color=TEAL, size=34).next_to(wb, DOWN, buff=0.1)
        hb = bracket([XC - 4 * UNIT - 0.1, -1.05 + 2 * BAND, 0], [XC - 4 * UNIT - 0.1, -1.05 - 2 * BAND, 0], side=LEFT)
        hl = X(r"\lg n + 1", color=TEAL, size=34).next_to(hb, LEFT, buff=0.12)
        self.at("w:log n plus one")
        self.play(*[Slide(b, p) for b, p in zip(rect.bands, stacked)], FadeOut(tree), FadeOut(cns), FadeOut(nums),
                  run_time=0.7)
        self.play(Create(wb), Create(hb), FadeIn(wl), FadeIn(hl), run_time=self.fit(0.4, "w:c n log n"))

        f = X(r"cn(\lg n + 1)", "=", "c", r"n \lg n", "+ cn", color=INK, size=40).move_to([3.4, -0.25, 0])
        f8 = X(r"n = 8:\ \ 8c \times 4 = 32c", color=DIM, size=34).next_to(f, DOWN, buff=0.3)
        self.at("w:c n log n")
        self.play(Write(f), run_time=0.8)
        self.play(FadeIn(f8), run_time=0.4)

        # s3 · drop the lower-order term, then the constant: theta of n lg n
        self.at("w:drop")
        self.play(f[4].animate.set_color(DIM).shift(0.45 * DOWN).set_opacity(0), run_time=0.6)
        self.at("w:constant")
        self.play(f[2].animate.set_color(DIM).shift(0.45 * DOWN).set_opacity(0), run_time=0.6)
        th = X(r"\Theta(n \lg n)", color=AMBER, size=48).move_to([3.4, -2.0, 0])
        thb = boxed(th, color=AMBER)
        self.at("w:theta")
        self.play(Write(th), Create(thb), run_time=0.7)

        # s4 · T(2) = 2, T(n) = 2T(n/2) + n: exactly n lg n
        self.at("s4")
        self.play(FadeOut(lg), FadeOut(ex8), FadeOut(f[:2]), FadeOut(f[3]), FadeOut(f8), *self.unstage(),
                  VGroup(th, thb).animate.move_to([XC, 0.85, 0]), run_time=0.6)
        cx = [1.75, 3.55, 5.45]
        heads = VGroup(X("n", color=DIM, size=36), X("T(n)", color=DIM, size=36), X(r"n \lg n", color=DIM, size=36))
        for h, x in zip(heads, cx):
            h.move_to([x, 1.45, 0])
        rule = Line([cx[0] - 0.7, 1.12, 0], [cx[2] + 0.8, 1.12, 0]).set_stroke(HAIR, 2)
        ry = [0.7, 0.05, -0.6, -1.25]
        rec1 = X("T(2) = 2,", color=INK, size=38)
        rec2 = X(r"T(n) = 2T(n/2) + n", color=INK, size=38)
        VGroup(rec1, rec2).arrange(RIGHT, buff=0.35).move_to([3.6, 2.45, 0])
        self.at("w:t of two")
        self.play(Write(rec1), FadeIn(heads), Create(rule), run_time=0.6)
        self.at("w:with")
        self.play(Write(rec2), run_time=0.8)
        ncol = VGroup(*[N(n, size=28, color=PAPER).move_to([cx[0], y, 0]) for (n, _, _), y in zip(rows, ry)])
        self.at("w:totals")
        self.play(LaggedStart(*[FadeIn(m) for m in ncol], lag_ratio=0.15), run_time=0.5)
        for (n, t, l), y, word in zip(rows, ry, ["w:two#5", "w:eight#2", "w:twenty-four", "w:sixty-four"]):
            tv = N(t, size=28, color=TEAL).move_to([cx[1], y, 0])
            nl = X(rf"{n} \cdot {l}", color=TEAL, size=36).move_to([cx[2], y, 0])
            self.at(word)
            self.play(FadeIn(tv, shift=0.12 * DOWN), FadeIn(nl, shift=0.12 * DOWN), run_time=0.35)
        ok = check(s=0.42)
        same = mixed("$T(n) = n \\lg n$", size=24, color=GREEN)
        VGroup(ok, same).arrange(RIGHT, buff=0.22).move_to([cx[1] + 0.2, -1.95, 0])
        self.play(Create(ok), FadeIn(same), run_time=0.4)
        self.finish()
