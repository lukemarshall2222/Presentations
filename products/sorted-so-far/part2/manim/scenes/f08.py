"""F08 · Why merge works, and how fast (S2.3). Device: a shelf that fills, and two spotlights on the smallest cards
not yet placed."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from kit import *
from _s2a import relook

VALS = [2, 4, 5, 7, 1, 2, 3, 6]        # A[9..16] before the merge (Figure 2.3)
P, Q, R = 9, 12, 16
CW = 0.72
LV, RV = VALS[:Q - P + 1], VALS[Q - P + 1:]
TRACE = merge_trace(LV, RV)


def state(k):
    """The arrays at the start of the iteration with this k: A's values and looks, L and R (None = already
    placed), i and j."""
    done = k - P
    a = [v for _, v in TRACE[:done]] + VALS[done:]
    i = 1 + sum(1 for s, _ in TRACE[:done] if s == "L")
    j = 1 + sum(1 for s, _ in TRACE[:done] if s == "R")
    lv = [None] * (i - 1) + (LV + ["inf"])[i - 1:]
    rv = [None] * (j - 1) + (RV + ["inf"])[j - 1:]
    return a, lv, rv, i, j


def cone(strip, i, h=1.0):
    """A teal spotlight falling on cell i from above: a narrow lamp, a cone widening to the cell."""
    top = strip.cells.get_top()[1] + 0.02
    x, w = strip.pos(i)[0], strip.cw()
    beam = Polygon([x - 0.1, top + h, 0], [x + 0.1, top + h, 0], [x + w / 2 + 0.05, top, 0], [x - w / 2 - 0.05, top, 0])
    beam.set_stroke(TEAL, 1.4, 0.55).set_fill(TEAL, 0.15)
    lamp = RoundedRectangle(corner_radius=0.04, width=0.34, height=0.11).set_stroke(width=0).set_fill(TEAL, 1)
    lamp.move_to([x, top + h + 0.04, 0])
    g = VGroup(beam, lamp).set_z_index(2)
    return g


class F08(Base):
    def construct(self):
        # the invariant, checked at k = 13 (Figure 2.3(e)), k = 9 and k = 17
        a13, l13, r13, i13, j13 = state(13)
        assert a13[:4] == [1, 2, 2, 3] and l13[i13 - 1] == 4 and r13[j13 - 1] == 6 and (i13, j13) == (2, 4)
        for k in range(P, R + 2):
            av, lv, rv, i, j = state(k)
            rest = sorted([v for v in lv + rv if v not in (None, "inf")])
            assert av[:k - P] == sorted(VALS)[:k - P]                       # the k - p smallest, in order
            if rest:
                assert min(x for x in (lv[i - 1], rv[j - 1]) if x != "inf") == rest[0]   # L[i], R[j]: the smallest left
        a17, l17, r17, i17, j17 = state(17)
        assert a17 == [1, 2, 2, 3, 4, 5, 6, 7] and l17[i17 - 1] == r17[j17 - 1] == "inf"   # only the sentinels left
        assert len(TRACE) == R - P + 1 == 8

        def looks(av, k):
            return ["sorted" if n < k - P else "dim" for n in range(len(av))]

        # the arrays as they stand before step 5: k = 13
        a = ArrayStrip([None] * 8, start=P, cell=CW, name="A").at([0.4, 0.72, 0])
        L = ArrayStrip([None] * 5, cell=CW, name="L").at([-3.4, -1.45, 0])
        Rs = ArrayStrip([None] * 5, cell=CW, name="R").at([3.6, -1.45, 0])
        for n, v in enumerate(a13):
            a.put(P + n, v, "sorted" if n < 4 else "dim")
            a.cells[n].set_stroke(AMBER if n < 4 else HAIR, 2.6 if n < 4 else 2).set_fill(SORTED_FILL if n < 4 else BG, 1)
        for s, vals in ((L, l13), (Rs, r13)):
            for n, v in enumerate(vals):
                if v is not None:
                    s.put(1 + n, v)
        km, im, jm = a.marker("k", 13), L.marker("i", i13), Rs.marker("j", j13)
        self.at("w:three-part")
        self.play(FadeIn(VGroup(a, L, Rs), shift=0.12 * UP), FadeIn(km), FadeIn(im), FadeIn(jm), run_time=0.6)

        # the invariant, on a lilac card at the top
        l1 = mixed("$A[p\\,..\\,k-1]$", " holds the ", "$k-p$", " smallest cards, in order;", size=24)
        l2 = mixed("$L[i]$", " and ", "$R[j]$", " are the smallest cards not yet placed.", size=24)
        txt = VGroup(l1, l2).arrange(DOWN, buff=0.16, aligned_edge=LEFT)
        box = RoundedRectangle(corner_radius=0.12, width=txt.width + 0.6, height=txt.height + 0.4)
        box.set_stroke(LILAC, 2.2).set_fill(blend(BG, LILAC, 0.12), 1)
        head = T("invariant", size=20, color=LILAC)
        inv = VGroup(box, txt.move_to(box))
        inv.move_to([0.35, 2.4, 0])
        head.next_to(box, LEFT, buff=0.2).align_to(box, UP).shift(0.06 * DOWN)
        self.at("w:invariant")
        self.play(FadeIn(box), FadeIn(head), Write(txt), run_time=1.0)

        # the shelf: a teal bracket under A[p..k-1] and its count, k - p
        def shelf(k):
            return a.bracket(P, k - 1) if k > P else VGroup()

        br = shelf(13)
        rd = X("k - p =", color=TEAL, size=34).move_to([-5.0, 0.72, 0])

        def count(v):
            m = X(str(v), color=TEAL, size=34).next_to(rd, RIGHT, buff=0.16)
            return m.align_to(rd[0][0], DOWN)
        cnt = count(4)
        self.at("w:k minus p smallest")
        self.play(Create(br), FadeIn(rd), FadeIn(cnt), run_time=0.5)

        # two spotlights on the smallest cards not yet placed
        sl, sr = cone(L, i13), cone(Rs, j13)
        self.at("w:not yet")
        self.play(FadeIn(sl, shift=0.25 * DOWN), FadeIn(sr, shift=0.25 * DOWN), run_time=0.5)

        # the three parts, named along the bottom; each gets a green check
        names = VGroup(*[T(s, size=22, color=DIM) for s in ("initialization", "maintenance", "termination")])
        for nm, x in zip(names, (-4.0, 0.2, 4.2)):
            nm.move_to([x, -2.86, 0])
        oks = [check(s=0.28).next_to(nm, LEFT, buff=0.14) for nm in names]

        def go_to(k, rt):
            """Re-deal the arrays at k; move the markers, the shelf, the count and the spotlights to match."""
            nonlocal br, cnt
            av, lv, rv, i, j = state(k)
            new_br, new_cnt = shelf(k), count(k - P)
            anims = [relook(a, av, looks(av, k), looks(av, k), run_time=rt),
                     relook(L, lv, ["plain"] * 5, ["plain"] * 5, run_time=rt),
                     relook(Rs, rv, ["plain"] * 5, ["plain"] * 5, run_time=rt),
                     a.move_marker("k", k, run_time=rt), L.move_marker("i", i, run_time=rt),
                     Rs.move_marker("j", j, run_time=rt), ReplacementTransform(cnt, new_cnt)]
            anims += [FadeOut(br)] if len(br) else []
            anims += [FadeIn(new_br)] if len(new_br) else []
            br, cnt = new_br, new_cnt
            return anims, i, j

        # s1 · initialization: k = p, the shelf is empty
        self.at("w:initialization")
        anims, i, j = go_to(P, 0.6)
        self.play(*anims, Slide(sl, sl.get_center() + RIGHT * (L.pos(i) - L.pos(i13))[0]),
                  Slide(sr, sr.get_center() + RIGHT * (Rs.pos(j) - Rs.pos(j13))[0]), FadeIn(names[0]), run_time=0.6)
        assert a.values() == VALS and (i, j) == (1, 1)
        self.at("w:empty")
        self.play(Create(oks[0]), names[0].animate.set_color(INK), run_time=0.4)

        # s2 · maintenance: back to k = 13; the smaller of L[i], R[j] is the smallest left; placing it keeps it true
        self.at("w:maintenance")
        anims, i, j = go_to(13, 0.6)
        self.play(*anims, Slide(sl, sl.get_center() + RIGHT * (L.pos(i) - L.pos(1))[0]),
                  Slide(sr, sr.get_center() + RIGHT * (Rs.pos(j) - Rs.pos(1))[0]), FadeIn(names[1]), run_time=0.6)
        assert a.values()[:4] == [1, 2, 2, 3] and (i, j) == (2, 4)
        cmp_ = X(r"4 \le 6", color=TEAL, size=34).move_to([0.1, -1.45, 0])
        self.at("w:smallest card")
        self.play(Restyle(sl[0], lambda m: m.set_fill(TEAL, 0.36).set_stroke(TEAL, 2.4, 1)), FadeIn(cmp_), run_time=0.45)

        four, old = L.tok(2), a.tok(13)
        assert four.value == 4 and TRACE[13 - P] == ("L", 4)
        four.set_z_index(3)
        new_cnt, new_br = count(5), shelf(14)
        self.at("w:keeps")
        self.play(Slide(four, a.pos(13)), Restyle(four, lambda m: m.txt.set_color(AMBER)),
                  a.restyle(13, 13, "sorted", toks=False), Vanish(old, parent=a), ReplacementTransform(cnt, new_cnt),
                  ReplacementTransform(br, new_br), a.move_marker("k", 14), L.move_marker("i", 3),
                  Slide(sl, sl.get_center() + RIGHT * CW), Restyle(sl[0], lambda m: m.set_fill(TEAL, 0.15)
                                                                    .set_stroke(TEAL, 1.4, 0.55)),
                  FadeOut(cmp_), run_time=0.7)
        br, cnt = new_br, new_cnt
        L.remove(four)
        L.slots[1] = None
        a.slots[13 - P] = four
        a.add(four)
        four.set_z_index(0)
        assert a.values()[:5] == [1, 2, 2, 3, 4] and L.tok(3).value == 5
        self.play(Create(oks[1]), names[1].animate.set_color(INK), run_time=self.fit(0.4, "s3"))

        # s3 · termination: k = r + 1, all r - p + 1 smallest in place; only the two sentinels are left
        self.at("w:termination")
        self.play(FadeIn(names[2]), run_time=0.4)
        self.at("w:r plus one")
        ghost = a.ghost(R + 1)
        anims, i, j = go_to(R + 1, 0.7)
        self.play(*anims, FadeOut(sl), FadeOut(sr), FadeIn(ghost), run_time=0.7)
        assert a.values() == [1, 2, 2, 3, 4, 5, 6, 7] and (i, j) == (5, 5)
        assert L.values() == [None] * 4 + ["inf"] and Rs.values() == [None] * 4 + ["inf"]
        sl, sr = cone(L, 5), cone(Rs, 5)
        self.at("w:two sentinels")
        self.play(FadeIn(sl, shift=0.25 * DOWN), FadeIn(sr, shift=0.25 * DOWN), run_time=0.5)
        self.play(Create(oks[2]), names[2].animate.set_color(INK), run_time=0.4)

        # s4 · and how fast: constant work per step after a linear copy
        lst = Listing(MERGE, size=20, pitch=0.27)
        lst.move_to([-6.62 + lst.width / 2, -0.12, 0])
        self.at("s4")
        everything = VGroup(a, L, Rs, km, im, jm, br, rd, cnt, sl, sr, ghost, box, txt, head, names, *oks)
        self.play(FadeOut(everything, rate_func=squish_rate_func(smooth, 0, 0.6)),
                  FadeIn(lst, shift=0.12 * RIGHT, rate_func=squish_rate_func(smooth, 0.25, 1.0)), run_time=0.5)

        def tag(a_, b_, tex):
            top, bot = lst.line(a_).get_top()[1] + 0.02, lst.line(b_).get_bottom()[1] - 0.02
            x = lst.box.get_right()[0] + 0.12
            b = bracket([x, top, 0], [x, bot, 0], side=RIGHT, depth=0.14)
            t = X(tex, color=TEAL, size=34).next_to(b, RIGHT, buff=0.2)
            return b, t

        b1, t1 = tag(12, 17, r"n \times \Theta(1)")
        self.at("w:constant")
        self.play(Create(b1), FadeIn(t1, shift=0.1 * RIGHT), run_time=0.5)
        b2, t2 = tag(4, 7, r"\Theta(n_1 + n_2) = \Theta(n)")
        self.at("w:linear")
        self.play(Create(b2), FadeIn(t2, shift=0.1 * RIGHT), run_time=0.5)
        th = X(r"\Theta(n)", color=TEAL, size=56).move_to([4.3, -0.5, 0])
        thb = boxed(th)
        self.at("w:theta")
        self.play(Write(th), Create(thb), run_time=0.6)
        self.finish()
