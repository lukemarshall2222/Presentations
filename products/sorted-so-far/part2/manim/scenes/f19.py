"""F19 · Small leaves (S6.1). Device: the recursion tree's bottom levels sawn off and replaced by bundles of cards
that insertion sort puts in order."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from kit import *
from _s2b import *

N_, K_ = 32, 4                                    # illustration
VALS = [7, 2, 9, 4, 3, 8, 1, 6, 5, 9, 2, 7, 8, 1, 4, 3,
        6, 3, 9, 1, 2, 5, 8, 4, 9, 7, 1, 5, 4, 6, 2, 8]
XT, WT = -1.25, 10.0                                # the tree: centre x and width
YTOP, DYL = 2.45, 0.58                            # the root's height and the step between levels
YB = -0.2                                         # the bundles' row
CW_, CH_ = 0.3, 0.44                             # a small card


def stopwatch(color=TEAL):
    face = Circle(radius=0.34).set_stroke(color, 3)
    crown = RoundedRectangle(corner_radius=0.03, width=0.14, height=0.1).set_stroke(color, 2.4).set_fill(color, 1)
    crown.next_to(face, UP, buff=0.03)
    stem = Line(face.get_top(), crown.get_bottom()).set_stroke(color, 3)
    btn = Line(ORIGIN, UR * 0.1).set_stroke(color, 3).move_to(face.point_at_angle(PI / 4) + UR * 0.06)
    hand = Line(ORIGIN, UP * 0.24).set_stroke(color, 3).rotate(-PI / 3, about_point=ORIGIN)
    hub = Dot(radius=0.035, color=color)
    return VGroup(face, crown, stem, btn, hand.shift(face.get_center()), hub.move_to(face))


class F19(Captions, Base):
    def construct(self):
        assert len(VALS) == N_ and N_ // K_ == 8 and int(math.log2(N_ // K_)) == 3
        bundles_v = [VALS[K_ * b:K_ * b + K_] for b in range(N_ // K_)]
        for v in bundles_v:                                   # insertion sort each bundle, for real
            _, srt = insertion_passes(v)
            assert srt == sorted(v)
        runs = merge_sort_runs([x for v in bundles_v for x in sorted(v)][:N_])
        # the merges above the bundles: from runs of 4 (level 2 of runs) to one run, three rounds
        assert len(runs) == 6 and len(runs[2]) == 8 and len(runs) - 1 - 2 == 3

        # illustration bars: insertion sort (k^2 a) against merge sort (k lg k b + c), no values on screen
        ks = list(range(2, 9))
        ins = {k: 0.026 * k * k for k in ks}
        mrg = {k: 0.042 * k * math.log2(k) + 0.1 for k in ks}
        best = max(k for k in ks if ins[k] < mrg[k])
        assert best == 4

        cap = caption("on small inputs, insertion sort is quick", y=-2.82, size=22)
        self.at("w:quick")
        self.play(FadeIn(cap), run_time=0.4)
        self.cap = cap

        # the merge-sort tree, 32 leaves
        tree = PlainTree(6, width=WT, height=5 * DYL, dot_r=0.05, stroke=2).move_to([XT, YTOP - 2.5 * DYL, 0])
        lv = [tree.level(l) for l in range(6)]
        ill = VGroup(note("illustration"), X("n = 32,\\ k = 4", color=DIM, size=30)).arrange(DOWN, buff=0.08,
                                                                                         aligned_edge=LEFT)
        ill.move_to([-5.3, 2.3, 0])
        self.at("w:merge")
        self.play(LaggedStart(*[Create(g) for g in lv], lag_ratio=0.3), FadeIn(ill), run_time=0.9)
        self.remove(*lv)
        self.add(tree)

        # s1 · cut two levels above the leaves
        ycut = (tree.level_y(3) + tree.level_y(4)) / 2
        cut = Line([XT - WT / 2 - 0.3, ycut, 0], [XT + WT / 2 + 0.3, ycut, 0]).set_stroke(LILAC, 4)
        self.at("w:cut")
        self.play(Create(cut), *self.unstage(), run_time=0.6)

        bundles = VGroup()
        for b, v in enumerate(bundles_v):
            f = Fan(v, step=0.28, tilt=0, face_up=False, w=CW_, h=CH_, size=20)
            bundles.add(f.move_to([tree.nodes[3][b].get_center()[0], YB, 0]))
        falls = []
        for l in (4, 5):
            for grp in (tree.edges[l], tree.nodes[l]):
                for m in list(grp):
                    falls.append(AnimationGroup(Slide(m, m.get_center() + DOWN * 0.5), Vanish(m, parent=grp)))
        self.at("w:length")
        self.play(*falls, FadeOut(cut), run_time=0.45)
        self.play(LaggedStart(*[FadeIn(f, shift=0.25 * DOWN) for f in bundles], lag_ratio=0.08), run_time=0.5)

        # insertion sort each bundle: face up, shuffled into order, amber
        self.at("w:insertion")
        self.play(LaggedStart(*[c.flip() for f in bundles for c in f.cards], lag_ratio=0.03), run_time=0.6)
        sorts = []
        for f, v in zip(bundles, bundles_v):
            slots = [c.get_center() for c in f.cards]
            order = sorted(range(K_), key=lambda k: (v[k], k))           # stable, like insertion sort
            moves = []
            for rank, k in enumerate(order):
                c = f.cards[k]
                c.set_z_index(rank + 1)
                lift = 0.2 if rank != k else 0
                path = [c.get_center() + UP * lift, slots[rank] + UP * lift, slots[rank]] if lift else [slots[rank]]
                moves.append(AnimationGroup(Slide(c, *path), c.tone(AMBER)))
            sorts.append(AnimationGroup(*moves))
            f.cards = [f.cards[k] for k in order]
        self.play(LaggedStart(*sorts, lag_ratio=0.08), run_time=self.fit(1.1, "w:n k in all"))
        for f, v in zip(bundles, bundles_v):
            assert [c.value for c in f.cards] == sorted(v)

        k2 = X("k^2", color=TEAL, size=32).next_to(bundles[0], DOWN, buff=0.15)
        f1 = X(r"\tfrac{n}{k}\cdot k^2 = nk", color=TEAL, size=40).move_to([-4.45, -1.45, 0])
        self.at("w:n k in all")
        self.play(FadeIn(k2, shift=0.1 * UP), Write(f1), run_time=0.7)
        th1 = X(r"\Theta(nk)", color=TEAL, size=40).move_to([-4.45, -2.3, 0])
        th1b = boxed(th1)
        self.play(Write(th1), Create(th1b), run_time=self.fit(0.5, "w:merge#2"))

        # s2 · merge them up the tree, level by level, amber
        self.at("w:merge#2")
        steps = [(3, 2), (2, 1), (1, 0)]
        for k, (lo, hi) in enumerate(steps):
            anims = [Restyle(tree.edges[lo], lambda m: m.set_stroke(AMBER, 3)),
                     Restyle(tree.nodes[hi], lambda m: m.set_color(AMBER))]
            if k == 0:
                anims.append(Restyle(tree.nodes[3], lambda m: m.set_color(AMBER)))
            self.play(*anims, run_time=0.45)
        top, bot = tree.level_y(0), tree.level_y(3)
        ax = XT + WT / 2 + 0.4
        arr = DoubleArrow([ax, bot, 0], [ax, top, 0], buff=0, stroke_width=3, tip_length=0.16).set_color(TEAL)
        lab = VGroup(X(r"\lg(n/k) = 3", color=TEAL, size=34), T("merge rounds", size=22, color=DIM))
        lab.arrange(DOWN, buff=0.1, aligned_edge=LEFT).next_to(arr, RIGHT, buff=0.18)
        self.at("w:log")
        self.play(GrowFromCenter(arr), FadeIn(lab), run_time=0.5)
        th2 = X(r"\Theta(n \lg(n/k))", color=TEAL, size=40).move_to([0.85, -1.45, 0])
        th2b = boxed(th2)
        self.at("w:of n each")
        self.play(Write(th2), Create(th2b), run_time=0.6)

        # s3 · together: Theta(nk + n lg(n/k)), which is Theta(n lg n) while k = O(lg n)
        both = X(r"\Theta(", "nk", "+", r"n \lg(n/k)", ")", color=TEAL, size=40).move_to([-2.4, -1.45, 0])
        bothb = boxed(both)
        self.at("w:faster")
        self.play(FadeOut(f1), FadeOut(k2), FadeTransform(VGroup(th1, th1b, th2, th2b), VGroup(both, bothb)),
                  run_time=0.7)
        concl = X(r"k = O(\lg n) \;\Rightarrow\; \Theta(n \lg n)", color=AMBER, size=40)
        concl.next_to(bothb, DOWN, buff=0.35)
        self.at("w:still")
        self.play(Write(concl), run_time=0.7)

        # s4 · in practice, pick k by measuring
        base = -2.6
        x0, pitch = 2.0, 0.62
        sw = stopwatch().move_to([2.3, -1.0, 0])
        self.at("w:practice")
        self.play(FadeIn(sw, scale=0.8), run_time=0.4)
        pairs, labels = VGroup(), VGroup()
        for n, k in enumerate(ks):
            x = x0 + n * pitch
            bi = Rectangle(width=0.17, height=ins[k]).set_stroke(TEAL, 1.6).set_fill(TEAL, 0.5)
            bm = Rectangle(width=0.17, height=mrg[k]).set_stroke(SLATE, 1.6).set_fill(SLATE, 0.35)
            bi.move_to([x - 0.1, base + ins[k] / 2, 0])
            bm.move_to([x + 0.1, base + mrg[k] / 2, 0])
            pairs.add(VGroup(bi, bm))
            labels.add(N(k, size=20, color=DIM).move_to([x, base - 0.2, 0]))
        kl = X("k", color=DIM, size=30).next_to(labels, LEFT, buff=0.25)
        leg = VGroup(VGroup(Square(0.16).set_stroke(TEAL, 1.6).set_fill(TEAL, 0.5), T("insertion sort", size=20, color=DIM)),
                     VGroup(Square(0.16).set_stroke(SLATE, 1.6).set_fill(SLATE, 0.35), T("merge sort", size=20, color=DIM)))
        for g in leg:
            g.arrange(RIGHT, buff=0.12)
        leg.arrange(DOWN, buff=0.1, aligned_edge=LEFT).next_to(sw, RIGHT, buff=0.35)
        ill2 = note("illustration").next_to(leg, DOWN, buff=0.1).align_to(leg, LEFT)
        self.at("w:measuring")
        self.play(LaggedStart(*[GrowFromEdge(p, DOWN) for p in pairs], lag_ratio=0.1), FadeIn(labels), FadeIn(kl),
                  FadeIn(leg), FadeIn(ill2), Rotate(sw[4], -PI, about_point=sw[0].get_center()), run_time=0.9)
        win = pairs[ks.index(best)]
        hl = SurroundingRectangle(VGroup(win, labels[ks.index(best)]), color=AMBER, buff=0.08, corner_radius=0.05)
        self.at("w:stops winning")
        self.play(Restyle(win[0], lambda m: m.set_stroke(AMBER).set_fill(AMBER, 0.6)), Create(hl),
                  labels[ks.index(best)].animate.set_color(AMBER), run_time=0.5)
        self.finish()
