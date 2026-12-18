"""F16 · Selection sort and bubble sort (S5.1). Device: the array stood on end as a column of water, position 1 at
the surface; the smallest key bubbles up to it."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from kit import *
from _s2b import *

KEYS = [3, 6, 1, 5, 2, 4]          # for example
CX, TOP, CW = -2.4, 1.3, 0.7        # the column: centre line, centre of cell 1, cell size


def selection(a):
    """Selection sort: [(pass j, index of the smallest, state after the swap)], and the comparisons made."""
    a, out, cmp = list(a), [], 0
    for j in range(len(a) - 1):
        s = j
        for i in range(j + 1, len(a)):
            cmp += 1
            if a[i] < a[s]:
                s = i
        a[j], a[s] = a[s], a[j]
        out.append((j + 1, s + 1, list(a)))
    return out, cmp


def bubble(a):
    """Bubble sort, sweeping from the right: [(pass, [(lower cell, swapped?)], state after the pass)], comparisons."""
    a, out, cmp = list(a), [], 0
    n = len(a)
    for i in range(n - 1):
        steps = []
        for j in range(n - 1, i, -1):
            cmp += 1
            sw = a[j] < a[j - 1]
            if sw:
                a[j], a[j - 1] = a[j - 1], a[j]
            steps.append((j + 1, sw))
        out.append((i + 1, steps, list(a)))
    return out, cmp


def insertion_tests(a):
    a, tests = list(a), 0
    for j in range(1, len(a)):
        key, i = a[j], j - 1
        while i >= 0:
            tests += 1
            if a[i] <= key:
                break
            a[i + 1] = a[i]
            i -= 1
        a[i + 1] = key
    return tests


def column(values):
    """An ArrayStrip stood on end: cell 1 at the top, indices at the left (same look as the strip)."""
    a = ArrayStrip(values, cell=CW)
    for k in range(len(values)):
        d = np.array([CX, TOP - k * CW, 0]) - a.cells[k].get_center()
        a.cells[k].shift(d)
        if a.slots[k] is not None:
            a.slots[k].shift(d)
        a.idx[k].move_to([CX - CW / 2 - 0.27, TOP - k * CW, 0])
    return a


def swap(a, i, j, run_time=0.5, dx=0.2):
    """Tokens i < j trade cells: the lower one rises on the right, the upper one sinks on the left (straight legs)."""
    ti, tj = a.tok(i), a.tok(j)
    pi, pj = a.pos(i), a.pos(j)
    a.slots[i - 1], a.slots[j - 1] = tj, ti
    return AnimationGroup(Slide(tj, pj + RIGHT * dx, pi + RIGHT * dx, pi),
                          Slide(ti, pi + LEFT * dx, pj + LEFT * dx, pj), run_time=run_time)


class F16(Captions, Base):
    def construct(self):
        sel, sel_cmp = selection(KEYS)
        assert [(s, st) for _, s, st in sel[:2]] == [(3, [1, 6, 3, 5, 2, 4]), (5, [1, 2, 3, 5, 6, 4])]
        bub, bub_cmp = bubble(KEYS)
        first = bub[0]
        assert [k for k, sw in first[1] if sw] == [5, 3, 2] and first[2] == [1, 3, 6, 2, 5, 4]   # (2,5),(1,6),(1,3)
        states = [st for *_, st in bub]
        assert states[1] == [1, 2, 3, 6, 4, 5] and states[2] == [1, 2, 3, 4, 6, 5] and states[-1] == sorted(KEYS)
        assert all(st[:p] == sorted(KEYS)[:p] for p, (*_, st) in enumerate(bub, 1))      # the invariant
        ordered = sorted(KEYS)
        for keys in (KEYS, ordered):
            assert selection(keys)[1] == bubble(keys)[1] == 6 * 5 // 2 == 15
        assert insertion_tests(ordered) == 5
        bogus = [1, 1, 1, 1]                       # "sorted" but not a permutation of 3 1 4 1
        assert bogus == sorted(bogus) and sorted(bogus) != sorted([3, 1, 4, 1])

        cards = VGroup(method_card("selection sort", w=2.9, h=0.62, size=24),
                       method_card("bubble sort", w=2.9, h=0.62, size=24)).arrange(RIGHT, buff=0.5)
        cards.move_to([0, 2.55, 0])

        # the column, position 1 at the surface
        a = column(KEYS)
        surf = Line([CX - CW / 2 - 0.2, 0, 0], [CX + CW / 2 + 0.2, 0, 0]).set_stroke(SLATE, 2.5)
        surf.move_to([CX, TOP + CW / 2 + 0.1, 0])
        ripple = VGroup(*[Arc(radius=0.08, start_angle=PI, angle=-PI).move_to(surf.get_center() + RIGHT * dx + UP * 0.05)
                          for dx in (-0.22, 0, 0.22)]).set_stroke(SLATE, 1.6)
        ex = note("for example").move_to([0, a.pos(6)[1], 0]).align_to([CX - CW / 2 - 0.62, 0, 0], RIGHT)
        self.at("w:tools")
        self.play(FadeIn(a), Create(surf), FadeIn(ripple), FadeIn(ex), run_time=0.6)
        card_tpl = cards[0].copy()
        self.at("w:selection")
        self.play(FadeIn(cards[0], shift=0.15 * DOWN), run_time=0.4)

        # selection sort: scan for the smallest, swap it to the front; then the next smallest
        scan = Square(CW + 0.08).set_stroke(TEAL, 4).move_to(a.pos(1))

        def scan_pass(j, s, swap_word):
            stops = [a.pos(i) for i in range(j, 7)]
            self.play(*([FadeIn(scan)] if j == 1 else [Slide(scan, a.pos(j), run_time=0.2)]), run_time=0.2)
            self.play(Slide(scan, *stops[1:], a.pos(s), rate_func=linear), run_time=1.0)
            self.at(swap_word)
            sw = swap(a, j, s)
            self.play(sw, Slide(scan, a.pos(j)), a.restyle(j, j, "sorted"), run_time=0.6)

        self.at("w:smallest")
        scan_pass(1, sel[0][1], "w:front")
        assert a.values() == sel[0][2]
        self.at("w:next")
        scan_pass(2, sel[1][1], "w:so on")
        assert a.values() == sel[1][2]
        self.play(FadeOut(scan), run_time=0.2)

        # s1 · bubble sort: a compare bracket climbs from the bottom pair, swapping out-of-order neighbours
        self.at("w:bubble")
        self.play(a.reset(KEYS, "plain"), dimmed(cards[0]), FadeIn(cards[1], shift=0.15 * DOWN),
                  run_time=0.5)

        def br(lower):
            x = CX + CW / 2 + 0.1
            return bracket([x, a.pos(lower - 1)[1] + CW / 2 - 0.05, 0], [x, a.pos(lower)[1] - CW / 2 + 0.05, 0],
                           side=RIGHT, depth=0.16)
        steps = dict(first[1])                               # lower cell -> swapped?
        cmpb = br(6)
        self.at("w:out-of-order")
        self.play(Create(cmpb), run_time=0.4)
        assert not steps[6]

        def climb(lower, run_time=0.3):
            self.play(Slide(cmpb, cmpb.get_center() + UP * CW), run_time=run_time)

        self.at("w:sweeping")
        climb(5)
        assert steps[5]
        self.play(swap(a, 4, 5), run_time=0.45)
        climb(4)
        assert not steps[4]
        bub_ring = Circle(radius=0.3).set_stroke(TEAL, 2).move_to(a.pos(3))
        self.at("w:smallest")
        climb(3)
        self.play(Create(bub_ring), run_time=0.35)
        one = a.tok(3)
        assert one.value == 1
        bub_ring.add_updater(lambda m: m.move_to(one.get_center()))
        self.at("w:bubbles")
        assert steps[3] and steps[2]
        self.play(swap(a, 2, 3), run_time=self.fit(0.45, "w:front") * 0.95)
        climb(2, 0.25)
        self.play(swap(a, 1, 2), run_time=0.45)
        assert a.values() == first[2]
        bub_ring.clear_updaters()

        # s2 · one invariant: a waterline below cell i-1, the smallest keys above it, in order
        def wl_y(p):
            return a.pos(p)[1] - CW / 2

        water = Line([CX - CW / 2 - 0.2, 0, 0], [CX + CW / 2 + 0.75, 0, 0]).set_stroke(SLATE, 3).move_to(
            [CX + 0.27, wl_y(1), 0])
        inv = mixed("the ", "$i-1$", " smallest, in order", size=22, color=INK)
        inv.next_to(water, RIGHT, buff=0.2)
        self.at("w:invariant")
        self.play(FadeOut(cmpb), FadeOut(bub_ring), restored(cards[0], card_tpl), a.restyle(1, 1, "sorted"),
                  Create(water), FadeIn(inv), run_time=0.6)
        marks = VGroup()

        def pass_mark(p):
            m = Line([0, 0, 0], [0.24, 0, 0]).set_stroke(LILAC, 4).move_to([CX + CW / 2 + 0.2, wl_y(p), 0])
            marks.add(m)
            return m

        for p, word in ((2, "w:places"), (3, "w:smallest")):
            self.at(word)
            self.play(a.reset(states[p - 1], ["sorted"] * p + ["plain"] * (6 - p)),
                      Slide(water, water.get_center() + DOWN * CW), Slide(inv, inv.get_center() + DOWN * CW),
                      run_time=0.5)
        last = Square(CW).set_stroke(GREEN, 4).move_to(a.pos(6))
        ok = check(s=0.3).next_to(last, RIGHT, buff=0.42)
        cap = mixed("selection sort: ", "$n-1$", " passes; the last key is the largest", size=22, color=DIM)
        self.at("w:in order")
        for p in range(1, 6):
            pass_mark(p)
        self.play(a.reset(states[-1], ["sorted"] * 5 + ["plain"]), Slide(water, [water.get_center()[0], wl_y(5), 0]),
                  FadeOut(inv), LaggedStart(*[FadeIn(m) for m in marks], lag_ratio=0.15),
                  Create(last), Create(ok), *self.stage(cap), run_time=0.7)
        assert a.values() == ordered

        # s3 · fifteen comparisons on every input, even a sorted one
        pad = Tally(["comparisons"], bundles=3)
        read = X(r"\tfrac{n(n-1)}{2} = 15", color=TEAL, size=38).next_to(pad, UP, buff=0.25).align_to(pad, RIGHT)
        self.at("s3")
        self.play(a.reset(KEYS, "plain"), FadeOut(water), FadeOut(marks), FadeOut(last), FadeOut(ok),
                  *self.unstage(), FadeIn(pad), run_time=0.5)
        self.at("w:n times")
        self.play(pad.mark("comparisons", 15), FadeIn(read), run_time=1.3)
        self.at("w:sorted")
        self.play(a.reset(ordered, "plain"), pad.clear("comparisons"), run_time=0.4)
        self.play(pad.mark("comparisons", 15), run_time=self.fit(1.1, "w:theta"))
        assert pad.counts["comparisons"] == 15
        th = X(r"\Theta(n^2)", color=TEAL, size=40).next_to(read, LEFT, buff=0.5)
        self.at("w:theta")
        self.play(Write(th), run_time=0.5)
        tag = VGroup(T("insertion sort, sorted input:", size=20, color=DIM), T("5 tests", size=20, color=DIM))
        tag.arrange(DOWN, buff=0.08, aligned_edge=RIGHT).next_to(pad, LEFT, buff=0.35).align_to(pad, DOWN)
        self.at("w:every time")
        self.play(FadeIn(tag), run_time=0.4)

        # s4 · in order is not enough: the output must be a reordering of the input
        y4 = 0.75
        src = ArrayStrip([3, 1, 4, 1], cell=0.55, index=False).at([0.5, y4, 0])
        box = RoundedRectangle(corner_radius=0.12, width=1.3, height=1.0).set_stroke(SLATE, 2).set_fill(GRID, 1)
        box.move_to([2.85, y4, 0]).set_z_index(4)
        qm = T("?", size=44, color=SLATE).move_to(box).set_z_index(5)
        ill = note("illustration").next_to(box, UP, buff=0.18)
        out = ArrayStrip(bogus, cell=0.55, index=False, kind="sorted").at([4.75, y4, 0])
        self.at("w:proving")
        self.play(FadeIn(src, shift=0.15 * RIGHT), FadeIn(box), FadeIn(qm), FadeIn(ill), run_time=0.5)
        self.at("w:in order#2")
        self.play(src.animate.scale(0.4).move_to(box).set_opacity(0), run_time=0.5)
        out_end = out.copy()
        out.scale(0.4).move_to(box).set_opacity(0)
        self.play(Transform(out, out_end), run_time=0.5)
        ok2 = check(s=0.34).next_to(out_end.cells, RIGHT, buff=0.22)
        self.play(Create(ok2), run_time=0.3)
        no = cross(s=0.3).move_to(ok2)
        notp = T("not a permutation", size=22, color=RED).next_to(out_end.cells, DOWN, buff=0.25)
        self.at("w:reordering")
        self.play(ReplacementTransform(ok2, no), FadeIn(notp), run_time=0.5)
        self.finish()
