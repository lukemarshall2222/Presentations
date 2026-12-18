"""F18 · Your turn: binary search inside insertion sort (S5.3), a pause beat. Device: a fast finger and a slow shelf."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
import kit
from kit import *
from _s2b import *

RUN, KEY = [2, 4, 5, 7, 9, 11, 12, 15], 3        # for example
REV = [6, 5, 4, 3, 2, 1]


def place_by_binary_search(run, key):
    """Where key goes in the sorted run (1-based), and the values probed (mid = floor((lo + hi)/2))."""
    lo, hi, probes = 1, len(run), []
    while lo <= hi:
        mid = (lo + hi) // 2
        probes.append(run[mid - 1])
        if run[mid - 1] <= key:
            lo = mid + 1
        else:
            hi = mid - 1
    return lo, probes


def binary_insertion_moves(a):
    a, moves = list(a), 0
    for j in range(1, len(a)):
        key = a[j]
        pos, _ = place_by_binary_search(a[:j], key)
        moves += j - (pos - 1)
        a[pos:j + 1] = a[pos - 1:j]
        a[pos - 1] = key
    assert a == sorted(a)
    return moves


def finger(color=LILAC):
    """A small pointing hand, finger up: a fist and one raised finger with a nail line."""
    fist = RoundedRectangle(corner_radius=0.08, width=0.34, height=0.26).set_stroke(color, 2.4).set_fill(BG, 1)
    tip = RoundedRectangle(corner_radius=0.06, width=0.13, height=0.36).set_stroke(color, 2.4).set_fill(BG, 1)
    tip.next_to(fist, UP, buff=-0.06).align_to(fist, LEFT).shift(RIGHT * 0.03)
    knuckles = VGroup(*[Line([x, 0.0, 0], [x, -0.07, 0]) for x in (0.0, 0.09)]).set_stroke(color, 1.6)
    knuckles.move_to(fist.get_center() + RIGHT * 0.06 + UP * 0.06)
    g = VGroup(fist, tip, knuckles)
    g.tip_pt = lambda: tip.get_top()
    return g


class F18(Captions, Base):
    def construct(self):
        place, probes = place_by_binary_search(RUN, KEY)
        assert place == 2 and probes == [7, 4, 2]
        movers = [v for v in RUN if v > KEY]
        assert movers == [4, 5, 7, 9, 11, 12, 15] and len(movers) == 7
        assert binary_insertion_moves(REV) == 15 == 6 * 5 // 2
        passes, final = insertion_passes(REV)
        assert [m for *_, m in passes] == [1, 2, 3, 4, 5] and final == sorted(REV)

        cards = VGroup(method_card("insertion sort", w=2.9, h=0.62, size=24),
                       method_card("binary search", w=2.9, h=0.62, size=24)).arrange(RIGHT, buff=0.5)
        cards.move_to([0, 2.55, 0])
        self.at("w:two together")
        self.play(LaggedStart(*[FadeIn(c, shift=0.15 * DOWN) for c in cards], lag_ratio=0.3), run_time=0.6)

        # the sorted part, and the key 3 hovering above its right end
        a = ArrayStrip(RUN + [None], cell=0.85, kind="sorted").at([-1.05, 0.45, 0])
        kit._cell_style(a.cell(9), "plain")
        key = a.put(9, KEY, "key")
        a.slots[8], a.held = None, key
        key.move_to(a.above(9))
        ex = note("for example").next_to(a.cells, LEFT, buff=0.3)
        self.at("w:insertion")
        self.play(FadeIn(a, shift=0.15 * DOWN), FadeIn(ex), run_time=0.5)

        # the linear scan: a teal caret steps backward two cells
        cy = a.cells.get_bottom()[1] - 0.17
        caret = Triangle().set_stroke(width=0).set_fill(TEAL, 1).stretch_to_fit_width(0.24).stretch_to_fit_height(0.16)
        caret.move_to([a.pos(8)[0], cy, 0])
        self.at("w:linear")
        self.play(FadeIn(caret, shift=0.15 * UP), run_time=0.35)
        self.at("w:backward")
        self.play(Slide(caret, [a.pos(7)[0], cy, 0]), run_time=0.35)
        self.play(Slide(caret, [a.pos(6)[0], cy, 0]), run_time=0.35)

        # binary search instead: the caret becomes a lilac finger
        f = finger()
        fy = a.cells.get_bottom()[1] - 0.08
        f.shift([a.pos(6)[0] - f.tip_pt()[0], fy - f.tip_pt()[1], 0])
        self.at("w:binary")
        self.play(FadeOut(caret), FadeIn(f, shift=0.1 * UP), run_time=0.4)
        q = question_card("Find each key's place by binary search:", "is insertion sort now Θ(n lg n)?", size=22)
        self.at("w:n log n")
        self.play(FadeIn(q, shift=0.15 * UP), run_time=0.5)

        # s1 · your turn: the countdown ring, and nothing else moves
        ring = self.ring()
        self.at("w:turn")
        self.play(FadeIn(ring), run_time=0.4)
        self.countdown()

        # s2 · no: the finger finds the place in three hops, but ...
        no = cross(s=0.34).next_to(q, RIGHT, buff=0.3)
        self.at("w:no")
        self.play(FadeOut(ring), dimmed(q, 0.45), Create(no), run_time=0.45)

        def cmp_count(k):
            g = VGroup(N(k, size=36, color=TEAL), T("comparison" if k == 1 else "comparisons", size=22, color=DIM))
            g.arrange(RIGHT, buff=0.16)
            g[1].align_to(g[0], DOWN)
            return g.move_to([0, 0.55, 0]).align_to([3.45, 0, 0], LEFT)
        cc = None
        self.at("w:binary search finds")
        for k, v in enumerate(probes, 1):
            i = RUN.index(v) + 1
            new = cmp_count(k)
            anims = [Slide(f, f.get_center() + RIGHT * (a.pos(i)[0] - f.tip_pt()[0]))]
            anims += [FadeIn(new)] if cc is None else [FadeOut(cc), FadeIn(new)]
            self.play(*anims, run_time=0.4)
            self.play(Indicate(a.tok(i), color=LILAC, scale_factor=1.25), run_time=0.35)
            cc = new
        gap = Line([a.seam_x(1), a.cells.get_top()[1] + 0.05, 0], [a.seam_x(1), a.cells.get_bottom()[1] - 0.05, 0])
        gap.set_stroke(TEAL, 7)
        lgj = X(r"\approx \lg j", color=TEAL, size=34).next_to(cc, DOWN, buff=0.18).align_to(cc, LEFT)
        self.at("w:log j")
        self.play(Create(gap), FadeIn(lgj), run_time=0.45)

        # s3 · ... the key still has to get there: every bigger key moves one place right, one at a time
        self.at("w:has")
        self.play(FadeOut(f), Slide(key, [a.seam_x(1), a.above(1)[1], 0]), run_time=0.6)

        def mv_count(k):
            g = VGroup(N(k, size=36, color=RED), T("move" if k == 1 else "moves", size=22, color=DIM))
            g.arrange(RIGHT, buff=0.16)
            g[1].align_to(g[0], DOWN)
            return g.move_to([0, -0.6, 0]).align_to([3.45, 0, 0], LEFT)
        mc = None
        t0, t1 = self.key_time("w:every"), self.key_time("w:make room")
        beat = (t1 - t0) / 7.15
        for n, i in enumerate(range(8, 1, -1)):
            self.at(t0 + n * beat)
            tick = Line([0, 0, 0], [0.12, 0.26, 0]).set_stroke(RED, 4)
            tick.move_to([a.pos(i + 1)[0], a.cells.get_bottom()[1] - 0.24, 0])
            new = mv_count(n + 1)
            anims = [a.shift_right(i, i, run_time=1.0), FadeIn(tick, shift=0.08 * DOWN)]
            anims += [FadeIn(new)] if mc is None else [FadeOut(mc), FadeIn(new)]
            self.play(*anims, run_time=min(0.42, 0.8 * beat))
            mc = new
        assert a.values() == [2, None, 4, 5, 7, 9, 11, 12, 15] and mc[0].text == "7"
        self.at("w:make room")
        self.play(a.drop(2, "sorted"), FadeOut(gap), a.restyle(9, 9, "sorted", toks=False), run_time=0.5)
        assert a.values() == sorted(RUN + [KEY])

        # s4 · reverse order: still n(n-1)/2 moves; fewer comparisons, the same Theta(n^2)
        r = ArrayStrip(REV, cell=0.5).at([-4.85, -2.0, 0])
        rex = note("reverse order").next_to(r.cells, DOWN, buff=0.18).align_to(r.cells, LEFT)
        self.at("w:reverse")
        self.play(FadeOut(q), FadeOut(no), FadeIn(r, shift=0.1 * UP), FadeIn(rex), run_time=0.4)
        terms = X("1", "+2", "+3", "+4", "+5", "=", r"\tfrac{n(n-1)}{2}", "= 15", color=RED, size=38)
        terms.next_to(r.cells, RIGHT, buff=0.45)
        rt = self.fit(2.6, "w:over") / 5
        for jj in range(2, 7):
            anim, mv = r.insertion_pass(jj)
            assert mv == jj - 1
            self.play(anim, FadeIn(terms[jj - 2], shift=0.08 * UP), run_time=rt)
        assert r.values() == final
        self.at("w:over")
        self.play(FadeIn(terms[5:]), run_time=0.5)
        self.at("w:fewer")
        self.play(cc.animate.scale(0.7, about_edge=LEFT).set_opacity(0.45),
                  lgj.animate.scale(0.7, about_edge=LEFT).set_opacity(0.45).shift(0.12 * UP), run_time=0.5)
        th = X(r"\Theta(n^2)", color=INK, size=44).next_to(terms, RIGHT, buff=0.55)
        thb = boxed(th, color=RED)
        self.at("w:theta")
        self.play(Write(th), Create(thb), run_time=0.6)
        self.finish()
