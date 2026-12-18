"""F20 · Counting inversions with merge sort (S6.2). Device: checker jumps: R's cards jump L's waiting cards, and each
jumped card earns a tick (Figure 2.3's merge, callback)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from kit import *
from _s2b import *

A8 = [5, 2, 4, 7, 1, 3, 2, 6]                    # Figure 2.4's array
LV, RV = [2, 4, 5, 7], [1, 2, 3, 6]               # Figure 2.3's L and R
C = 0.72                                          # one card slot
CWD, CHT = 0.62, 0.87                             # the cards
XS1 = -5.24                                       # output slot 1 (A[9]); L starts 4 slots right, R 5 slots after L
YLR, YOUT, YFLY = 0.45, -1.35, 1.4


def inversions(a):
    return sum(1 for i in range(len(a)) for j in range(i + 1, len(a)) if a[i] > a[j])


def merge_count(L, R):
    """MERGE, counting for each card taken from R how many cards of L are still waiting (its jumps)."""
    trace = merge_trace(L, R)
    i, out = 0, []
    for src, v in trace:
        if src == "L":
            i += 1
            out.append(("L", v, 0))
        else:
            out.append(("R", v, len(L) - i))
    return out


def tree_counts(a):
    """Merge sort bottom up: the jumps counted at every merge, level by level from the pairs to the top."""
    runs = [[x] for x in a]
    levels = []
    while len(runs) > 1:
        cnt, nxt = [], []
        for k in range(0, len(runs), 2):
            steps = merge_count(runs[k], runs[k + 1])
            cnt.append(sum(j for *_, j in steps))
            nxt.append([v for _, v, _ in steps])
        levels.append(cnt)
        runs = nxt
    return levels


class F20(Captions, Base):
    def construct(self):
        steps = merge_count(LV, RV)
        assert [s for s, *_ in steps] == list("RLRRLLRL")
        jumps = [j for s, _, j in steps if s == "R"]
        assert jumps == [4, 3, 3, 1] and sum(jumps) == 11
        levels = tree_counts(A8)
        assert levels == [[1, 0, 0, 0], [1, 1], [11]]
        assert inversions(A8) == 14 == 2 + 1 + 11 and 8 * 7 // 2 == 28
        assert inversions(LV + RV) == 11

        # the array, and the n(n-1)/2 pairs a brute-force count would check
        top = ArrayStrip(A8, cell=0.6, index_size=18).at([-1.6, 2.38, 0])
        self.at("w:counting")
        self.play(FadeIn(top, shift=0.12 * DOWN), run_time=0.5)
        pairs = VGroup(X(r"\tfrac{n(n-1)}{2} = 28", color=DIM, size=36), T("pairs", size=22, color=DIM))
        pairs.arrange(RIGHT, buff=0.18).move_to([3.5, 2.38, 0])
        strike = Line(pairs.get_left() + LEFT * 0.1, pairs.get_right() + RIGHT * 0.1).set_stroke(DIM, 3)
        self.at("w:every pair")
        self.play(FadeIn(pairs), run_time=0.35)
        self.play(Create(strike), run_time=0.35)

        # s1 · L and R on the felt, the output row below
        felt = Felt(12.8, 4.6).move_to([0, -0.85, 0])
        xL = [XS1 + (4 + i) * C for i in range(4)]
        xR = [XS1 + (9 + j) * C for j in range(4)]
        xO = [XS1 + m * C for m in range(8)]
        lc = [PlayingCard(v, w=CWD, h=CHT).move_to([x, YLR, 0]) for v, x in zip(LV, xL)]
        rc = [PlayingCard(v, w=CWD, h=CHT).move_to([x, YLR, 0]) for v, x in zip(RV, xR)]
        slots = VGroup(*[RoundedRectangle(corner_radius=0.06, width=CWD, height=CHT).set_stroke(HAIR, 2)
                         .move_to([x, YOUT, 0]) for x in xO])
        onum = VGroup(*[N(9 + m, size=18, color=DIM).next_to(s, UP, buff=0.08) for m, s in enumerate(slots)])
        labs = VGroup(X("L", color=INK, size=36).next_to(lc[0], LEFT, buff=0.22),
                      X("R", color=INK, size=36).next_to(rc[0], LEFT, buff=0.22),
                      X("A", color=INK, size=36).next_to(slots[0], LEFT, buff=0.22))
        self.at("s1")
        self.play(FadeIn(felt), FadeIn(slots), FadeIn(onum), FadeIn(labs),
                  LaggedStart(*[FadeIn(c, shift=0.15 * DOWN) for c in lc + rc], lag_ratio=0.06), run_time=0.7)

        waiting = list(lc)                    # L's cards not placed yet, left to right
        rq = list(rc)
        ticks = {id(c): [] for c in lc}
        k_out = [0]

        def tick_for(c):
            n = len(ticks[id(c)])
            t = Line(UP * 0.09, DOWN * 0.09).set_stroke(TEAL, 3.5)
            t.move_to(c.get_bottom() + DOWN * 0.16 + RIGHT * (n - 1.5) * 0.11)
            ticks[id(c)].append(t)
            return t

        def hop(card):
            """An R card: straight up, straight across over L's waiting cards, straight down into the output."""
            m = k_out[0]
            k_out[0] += 1
            x0 = card.get_center()[0]
            assert all(xO[m] < w.get_center()[0] < x0 for w in waiting)
            return AnimationGroup(Slide(card, [x0, YFLY, 0], [xO[m], YFLY, 0], [xO[m], YOUT, 0]),
                                  card.tone(AMBER, run_time=1.0), run_time=1.0), m

        def step(card):
            """An L card steps down into the output, its ticks riding along."""
            m = k_out[0]
            k_out[0] += 1
            d = np.array([xO[m], YOUT, 0]) - card.get_center()
            waiting.remove(card)
            anims = [Slide(card, card.get_center() + d), card.tone(AMBER)]
            anims += [Slide(t, t.get_center() + d) for t in ticks[id(card)]]
            return AnimationGroup(*anims)

        def tag(n, m):
            return N(n, size=28, color=TEAL).move_to([xO[m], YOUT - CHT / 2 - 0.42, 0])

        self.at("w:goes down")
        jumped = list(waiting)
        anim, m1 = hop(rq.pop(0))
        self.play(anim, run_time=0.9)
        self.at("w:waiting")
        self.play(LaggedStart(*[Indicate(c, color=INK, scale_factor=1.06) for c in waiting], lag_ratio=0.12),
                  run_time=0.6)
        self.at("w:jumps")
        self.play(LaggedStart(*[Create(tick_for(c)) for c in jumped], lag_ratio=0.2), run_time=0.6)

        # s2 · four, three, three, one: eleven
        t4 = tag(4, m1)
        self.at("w:one jumps")
        self.play(FadeIn(t4, shift=0.1 * UP), run_time=0.35)
        self.play(step(waiting[0]), run_time=self.fit(0.5, "w:two jumps"))
        tags = [t4]
        for word, nxt, cnt in (("w:two jumps", "w:three jumps", 3), ("w:three jumps", "w:six", 3),
                               ("w:six", "w:eleven", 1)):
            self.at(word)
            jumped = list(waiting)
            assert len(jumped) == cnt
            anim, m = hop(rq.pop(0))
            room = self.room(nxt)
            after = 0.9 if word != "w:six" else 0.35                     # L's cards that step down after it
            if word == "w:two jumps":
                after = 0
            rt = min(0.75, (room - after - 0.3) * 0.98)
            self.play(anim, run_time=rt)
            t = tag(cnt, m)
            tags.append(t)
            self.play(*[Create(tick_for(c)) for c in jumped], FadeIn(t, shift=0.1 * UP),
                      run_time=0.25 if word == "w:six" else 0.3)
            if word == "w:three jumps":
                self.play(step(waiting[0]), run_time=0.4)
                self.play(step(waiting[0]), run_time=0.4)
            if word == "w:six":
                self.play(step(waiting[0]), run_time=min(0.35, self.room("w:eleven")))
        assert not waiting and not rq and k_out[0] == 8
        assert sum(len(v) for v in ticks.values()) == 11
        total = X("4", "+", "3", "+", "3", "+", "1", "= 11", color=TEAL, size=38).move_to([-3.2, -2.7, 0])
        self.at("w:eleven")
        self.play(*[TransformFromCopy(t, total[k]) for t, k in zip(tags, (0, 2, 4, 6))],
                  FadeIn(total[1]), FadeIn(total[3]), FadeIn(total[5]), FadeIn(total[7]), run_time=0.6)

        # s3 · every merge in the tree has its own count
        tree = PlainTree(4, width=4.4, height=1.5, dot_r=0.06, stroke=2.2).move_to([3.75, 0.15, 0])
        leaves = VGroup(*[N(v, size=20, color=DIM).next_to(tree.nodes[3][i], DOWN, buff=0.1)
                          for i, v in enumerate(A8)])
        counts = []
        for lvl, row in zip((2, 1, 0), levels):
            for i, c in enumerate(row):
                node = tree.nodes[lvl][i]
                lab = N(c, size=22, color=TEAL)
                if lvl == 0:
                    lab.next_to(node, LEFT, buff=0.16).shift(UP * 0.1)
                else:
                    lab.next_to(node, LEFT if i % 2 == 0 else RIGHT, buff=0.12).shift(UP * 0.1)
                counts.append((lvl, i, lab))
        self.at("w:every merge")
        self.play(FadeOut(labs[:2]), Create(tree), FadeIn(leaves), run_time=0.7)
        self.play(LaggedStart(*[FadeIn(l) for *_, l in counts], lag_ratio=0.1), run_time=0.6)
        th = X(r"\Theta(n \lg n)", color=TEAL, size=36).next_to(tree.nodes[0][0], RIGHT, buff=0.5)
        self.at("w:theta")
        self.play(Write(th), run_time=0.5)

        # s4 · 2 in the left half, 1 in the right, 11 across: 14
        lab = {(l, i): m for l, i, m in counts}
        self.at("w:five")
        self.play(top.pulse(), run_time=0.6)

        def rings(keys):
            return [Circle(radius=0.2).set_stroke(TEAL, 2.5).move_to(lab[k]) for k in keys]
        r_left = rings([(2, 0), (1, 0)])
        r_right = rings([(1, 1)])
        r_top = [Circle(radius=0.26).set_stroke(TEAL, 2.5).move_to(lab[(0, 0)])]
        self.at("w:two in")
        self.play(*[Create(r) for r in r_left], run_time=0.45)
        self.at("w:one in")
        self.play(*[Create(r) for r in r_right], run_time=0.45)
        self.at("w:eleven across")
        self.play(*[Create(r) for r in r_top], run_time=0.45)
        sum14 = X("2 + 1 + 11 = 14", color=TEAL, size=40).move_to([3.5, -1.75, 0])
        ok = check(s=0.36).next_to(sum14, RIGHT, buff=0.22)
        brute = T("brute force, all 28 pairs: 14", size=20, color=DIM).next_to(sum14, DOWN, buff=0.18)
        brute.align_to(sum14, LEFT)
        self.at("w:fourteen")
        self.play(Write(sum14), FadeIn(brute), run_time=0.6)
        self.play(Create(ok), run_time=0.3)
        self.finish()
