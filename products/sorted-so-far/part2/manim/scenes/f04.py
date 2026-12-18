"""F04 · Merge sort in three steps (S1.2). Device: a lilac cut card that splits the deck."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

DECK = [5, 2, 4, 7, 1, 3, 2, 6]        # the keys merge sort runs on later (Figure 2.4)
Y = -0.4                                # the cards' row on the felt


def cut_card(w=CARD_W, h=CARD_H):
    """The lilac cut card: a plain card-sized slip with no face."""
    box = RoundedRectangle(corner_radius=0.08 * w, width=w, height=h).set_stroke(LILAC, 2.6)
    box.set_fill(blend(BG, LILAC, 0.42), 1)
    rim = RoundedRectangle(corner_radius=0.05 * w, width=w - 0.14 * w, height=h - 0.14 * w)
    rim.set_stroke(LILAC, 1.2, 0.6).set_fill(opacity=0)
    return VGroup(box, rim)




class F04(Base):
    def construct(self):
        left, right = sorted(DECK[:4]), sorted(DECK[4:])
        trace = merge_trace(left, right)
        merged = [v for _, v in trace]
        assert (left, right, merged) == ([2, 4, 5, 7], [1, 2, 3, 6], [1, 2, 2, 3, 4, 5, 6, 7])

        # the name, the felt, the face-down deck
        title = method_card("merge sort", w=2.8, h=0.66, size=26).move_to([0, 2.55, 0])
        felt = Felt(12.8, 4.4).move_to([0, -0.95, 0])
        self.at("w:merge")
        self.play(FadeIn(title, shift=0.15 * DOWN), FadeIn(felt), run_time=0.5)
        deck = Fan(DECK, step=0.36, tilt=0, face_up=False).move_to([0, Y, 0])
        self.at("w:pattern")
        self.play(FadeIn(deck, shift=0.2 * DOWN), run_time=0.5)

        # s1 · divide: the cut card goes into the middle, the deck parts at it
        for k, c in enumerate(deck.cards):
            c.set_z_index(1 if k < 4 else 3)
        cut = cut_card().set_z_index(2).move_to([0, Y + 0.42, 0])
        self.at("w:divide")
        self.play(FadeIn(cut, shift=1.5 * DOWN), *self.stage("divide: split the keys in two"), run_time=0.5)
        fl = Fan(left, face_up=False).move_to([-2.65, Y, 0])
        fr = Fan(right, face_up=False).move_to([2.65, Y, 0])
        self.at("w:split")
        self.play(*[ReplacementTransform(c, t) for c, t in zip(deck.cards, fl.cards + fr.cards)],
                  FadeOut(cut, shift=0.35 * UP), run_time=0.7)
        self.add(fl, fr)
        halves = VGroup(*[X(r"n/2", color=INK, size=34).move_to([x, -1.82, 0]) for x in (-2.65, 2.65)])
        self.at("w:n over")
        self.play(FadeIn(halves, shift=0.1 * UP), run_time=0.4)

        # s2 · conquer: each half is sorted by a call of merge sort
        boxes = VGroup()
        for x in (-2.65, 2.65):
            r = DashedVMobject(RoundedRectangle(corner_radius=0.16, width=3.5, height=2.25), num_dashes=46)
            r.set_stroke(LILAC, 2.2).move_to([x, Y + 0.08, 0])
            t = T("merge sort", size=20, color=LILAC)
            t.move_to(r.get_corner(UL) + RIGHT * (t.width / 2 + 0.25))
            boxes.add(VGroup(r, bg_rect(t, buff=0.06, opacity=1).set_fill(GRID), t))
        self.at("w:conquer")
        self.play(FadeIn(boxes), *self.stage("conquer: sort each half with merge sort"),
                  run_time=0.5)
        tiny = VGroup(*[cut_card(0.3, 0.42).move_to([x, Y + 0.85, 0]) for x in (-2.65, 2.65)])
        self.at("w:recursively")
        self.play(FadeIn(tiny, shift=0.32 * DOWN, rate_func=there_and_back), run_time=0.6)
        self.remove(tiny)
        fl.tone_now(AMBER)
        fr.tone_now(AMBER)
        self.at("w:merge sort")
        self.play(LaggedStart(*[c.flip() for c in fl.cards + fr.cards], lag_ratio=0.12),
                  run_time=self.fit(0.9, "w:combine"))

        # s3 · combine: the two sorted fans slide together and merge into one
        self.at("w:combine")
        mlab = method_card("merge", w=1.5, h=0.5, size=22).move_to([0, 0.78, 0])
        self.play(FadeOut(boxes), FadeOut(halves), fl.animate.move_to([-1.42, Y, 0]), fr.animate.move_to([1.42, Y, 0]),
                  FadeIn(mlab), *self.stage("combine: merge the two sorted halves"), run_time=0.6)
        out = Fan(merged).tone_now(AMBER).move_to([0, Y, 0])
        src = {"L": iter(fl.cards), "R": iter(fr.cards)}
        moves = [ReplacementTransform(next(src[s]), t) for (s, _), t in zip(trace, out.cards)]
        self.at("w:sorted answer")
        self.play(LaggedStart(*moves, lag_ratio=0.08), FadeOut(mlab), run_time=0.8)
        self.remove(*fl.cards, *fr.cards)
        self.add(out)

        # s4 · the recursion bottoms out at one key
        self.at("w:bottoms")
        self.play(*self.stage("bottoms out: the recursion stops at one key"), run_time=0.4)
        one = PlayingCard(DECK[0]).tone_now(AMBER).move_to([5.0, Y, 0])
        ok = check(s=0.36).next_to(one, RIGHT, buff=0.2).align_to(one, UP)
        note1 = T("length 1: already sorted", size=22, color=DIM).next_to(one, DOWN, buff=0.3)
        self.at("w:single")
        self.play(FadeIn(one, shift=0.15 * DOWN), run_time=0.4)
        self.play(Create(ok), FadeIn(note1), run_time=0.4)
        self.finish()

    def stage(self, s):
        """Animations that swap the bottom caption naming the current step."""
        new = caption(s, y=-2.82, size=22)
        old, self.cap = getattr(self, "cap", None), new
        return [FadeIn(new)] + ([FadeOut(old)] if old is not None else [])
