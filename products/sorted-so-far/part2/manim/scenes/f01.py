"""F01 · Sorted so far (S0.1). Device: a lilac fence post that steps right, one cell per pass."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

KEYS = [6, 5, 4, 3, 2, 1]          # for example: the worst case of F02, on the same strip


class F01(Base):
    def construct(self):
        passes, final = insertion_passes(KEYS)
        assert [s for _, s, _ in passes] == [[6, 5, 4, 3, 2, 1], [5, 6, 4, 3, 2, 1], [4, 5, 6, 3, 2, 1],
                                             [3, 4, 5, 6, 2, 1], [2, 3, 4, 5, 6, 1]]
        assert final == [1, 2, 3, 4, 5, 6] and [m for *_, m in passes] == [1, 2, 3, 4, 5]

        y0, cw = -0.8, 0.9
        cx = [-4.55 + cw * k for k in range(6)]

        # the name of the method, then the felt and six face-down cards
        title = method_card("insertion sort", w=3.1, h=0.66, size=26).move_to([0, 2.55, 0])
        self.at("w:insertion")
        self.play(FadeIn(title, shift=0.15 * DOWN), run_time=0.5)
        felt = Felt(12.8, 4.3).move_to([0, -1.0, 0])
        self.at("w:hand")
        self.play(FadeIn(felt), run_time=0.6)
        cards = [PlayingCard(v, face_up=False).move_to([x, y0, 0]) for v, x in zip(KEYS, cx)]
        sub = T("one card at a time", size=22, color=DIM).next_to(title, DOWN, buff=0.2)
        self.at("w:one card")
        self.play(LaggedStart(*[FadeIn(c, shift=0.25 * DOWN) for c in cards], lag_ratio=0.18),
                  FadeIn(sub), run_time=0.8)

        # s1 · face up, into the array; the first pass, step by step
        self.at("w:array")
        ex = note("for example")
        ex.move_to([0, -2.78, 0]).align_to([-6.0, 0, 0], LEFT)
        self.play(LaggedStart(*[c.flip() for c in cards], lag_ratio=0.22), FadeIn(ex), run_time=0.8)
        a = ArrayStrip(KEYS, cell=cw, name="A").at([cx[0] + 2.5 * cw, y0, 0])
        moves = []
        for k, c in enumerate(cards):
            moves += [Transform(c.front[0], a.cells[k].copy()), Transform(c.num, a.slots[k].txt.copy()),
                      FadeOut(c.front[2])]
        self.play(*moves, FadeIn(a.idx), FadeIn(a.label), run_time=self.fit(0.7, "w:a of j"))
        self.remove(*cards)
        self.add(a)

        self.at("w:a of j")
        j = a.marker("j", 2)
        self.play(GrowFromEdge(j, UP), a.key(2), run_time=0.4)
        keytag = T("key", size=20, color=DIM)
        keytag.move_to(a.above(2) + RIGHT * 0.68)
        self.play(a.lift(2), FadeIn(keytag), run_time=self.fit(0.45, "w:slides"))
        self.at("w:place")
        self.play(a.shift_right(1, 1), run_time=0.5)
        self.at("w:into")
        self.play(a.drop(1, "plain"), FadeOut(keytag), run_time=0.5)
        assert a.values() == [5, 6, 4, 3, 2, 1]

        # s2 · the post: the sorted part behind it
        self.at("w:a of one")
        post = FencePost(a, 2)
        self.play(a.move_marker("j", 3), GrowFromEdge(post, DOWN), a.restyle(1, 2, "sorted"), run_time=0.7)
        sofar = post.hang("sorted so far", slot=1)
        self.at("w:sorted so far")
        self.play(FadeIn(sofar, shift=0.12 * DOWN), run_time=0.4)
        inv = post.hang("loop invariant", slot=0, color=LILAC)
        cap = caption("loop invariant: true at the start of every pass", y=-2.78, size=22)
        self.at("w:loop invariant")
        self.play(FadeIn(inv, shift=0.12 * DOWN), FadeIn(cap), run_time=0.5)

        # s3 · rewind: initialization, then two passes
        self.at("w:before")
        self.play(a.reset(KEYS, ["sorted"] + ["plain"] * 5), post.step(1), a.move_marker("j", 2),
                  run_time=0.7)
        assert a.values() == passes[0][1]

        def item(name, desc):
            ok = check(s=0.3)
            words = VGroup(T(name, size=24, color=INK), T(desc, size=20, color=DIM)).arrange(DOWN, buff=0.07,
                                                                                         aligned_edge=LEFT)
            g = VGroup(ok, words).arrange(RIGHT, buff=0.2, aligned_edge=UP)
            ok.shift(0.05 * DOWN)
            return g
        items = VGroup(item("initialization", "true before the first pass"),
                       item("maintenance", "each pass keeps it true"),
                       item("termination", "at the end: all sorted")).arrange(DOWN, buff=0.3, aligned_edge=LEFT)
        items.move_to([4.15, -0.42, 0]).align_to([2.35, 0, 0], LEFT)
        self.at("w:initialization")
        self.play(Create(items[0][0]), FadeIn(items[0][1], shift=0.1 * LEFT), run_time=0.4)

        self.at("w:each pass")
        anim, mv = a.insertion_pass(2)
        self.play(anim, post.step(2), a.move_marker("j", 3), run_time=0.6)
        assert a.values() == passes[1][1] and mv == 1
        self.at("w:maintenance")
        anim, mv = a.insertion_pass(3)
        self.play(anim, post.step(3), a.move_marker("j", 4), run_time=0.6)
        assert a.values() == passes[2][1] and mv == 2
        self.play(Create(items[1][0]), FadeIn(items[1][1], shift=0.1 * LEFT), run_time=self.fit(0.35, "s4"))

        # s4 · the loop ends: three passes in one cascade, then termination and correct
        self.at("w:loop ends")
        ghost = a.ghost(7)
        rt = self.fit(1.2, "w:whole") / 3
        for jj in (4, 5, 6):
            anim, mv = a.insertion_pass(jj)
            extra = [FadeIn(ghost)] if jj == 6 else []
            self.play(anim, post.step(jj), a.move_marker("j", jj + 1), *extra, run_time=rt)
            assert mv == jj - 1
        assert a.values() == final
        self.at("w:whole")
        self.play(post.retag(sofar, "sorted"), a.pulse(), run_time=0.5)
        self.at("w:termination")
        self.play(Create(items[2][0]), FadeIn(items[2][1], shift=0.1 * LEFT), run_time=0.4)
        ok = check(s=0.42)
        word = T("correct", size=30, color=GREEN)
        done = VGroup(ok, word).arrange(RIGHT, buff=0.2).next_to(items, DOWN, buff=0.45).align_to(items, LEFT)
        self.at("w:correct")
        self.play(Create(ok), FadeIn(word, shift=0.1 * LEFT), run_time=0.45)
        self.finish()
