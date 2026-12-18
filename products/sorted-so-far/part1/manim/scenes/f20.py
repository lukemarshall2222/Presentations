"""F20 · Sorted so far (S7.1, the outro). Device: the three spots on the felt, answered (callback to S0.2), with the dot
triangle (S5.3) and the share bar (S6.1) as callbacks."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

FAN_C = np.array([-4.25, 1.15, 0])      # column 1, over the first spot: the hand
FAN_K = 0.46                            # the hand at F02's small scale
COL2 = 1.25                             # column 2, over the second spot: best case left, worst case right
COL3_X = 4.4                            # column 3, over the third spot: the share bar and Theta
ANS = 22                                # every answer's text size (prose; maths at 1.45x)


def bold(s):
    return T(s, size=ANS, color=BG, weight=BOLD)


def tex(s):
    return X(s, color=BG, size=ANS * 1.45)


def answer(q, lines):
    """The replacement text for a question card: lines (mobjects) stacked and centred in the card."""
    g = VGroup(*lines).arrange(DOWN, buff=0.13)
    w = q.base.width - 0.5
    if g.width > w:
        g.scale_to_fit_width(w)
    return g.move_to(q.base).shift(0.05 * DOWN)


class F20(Base):
    def construct(self):
        # the felt and the three spots (callback to S0.2); the hand, 2 and 4 in place, 5 7 10 hovering over their slots
        table = felt()
        spots = three_spots()
        fan = Fan(n=5, center=ORIGIN)
        fan.outlines.scale(FAN_K, about_point=ORIGIN).shift(FAN_C)
        values = (2, 4, 5, 7, 10)
        cards = []
        for k, v in enumerate(values):
            c = PlayingCard(v).scale(FAN_K)
            p, a = fan.pose(k)
            c.rotate(a)
            c.angle = a
            c.set_z_index(k + 1 if k < 2 else 10 + k)
            c.move_to(p + (0.55 * UP if k >= 2 else ORIGIN))
            if k < 2:
                fan.slots[k] = c
            cards.append(c)
        self.at("w:so")
        self.play(FadeIn(table), FadeIn(spots), FadeIn(fan.outlines), *[FadeIn(c) for c in cards], run_time=0.8)

        # one card at a time: the three cards drop into the hand in turn
        self.at("w:one card")
        self.play(*stagger([fan.place(cards[k], k) for k in (2, 3, 4)], lag=1.0), run_time=1.2)
        assert [c.value for c in fan.cards()] == sorted(values)

        # sorted so far: the cards light amber, left to right
        self.at("w:sorted")
        self.play(LaggedStart(*[c.light(AMBER) for c in fan.cards()], lag_ratio=0.3), run_time=1.0)

        # s1 · linear best case: a small an + b; quadratic worst case: the dot triangle (callback) and an^2 + bn + c
        best = X(r"an + b", size=38).move_to([-COL2, 1.0, 0])
        best_n = note("best case").move_to([-COL2, 0.55, 0])
        self.at("w:linear")
        self.play(FadeIn(best, shift=0.1 * UP), FadeIn(best_n), run_time=0.5)
        tri = DotTriangle(n=6, step=0.15, r=0.045)
        tri.shift(np.array([COL2, 1.68, 0]) - tri.frame_pts.get_center())
        assert len(tri.moves) == 15 and len(tri.tests) == 5
        worst = X(r"an^2 + bn + c", size=38).move_to([COL2, 1.0, 0])
        worst_n = note("worst case").move_to([COL2, 0.55, 0])
        self.at("w:quadratic")
        self.play(FadeIn(tri, scale=0.8), FadeIn(worst, shift=0.1 * UP), FadeIn(worst_n), run_time=0.6)

        # s2 · how the count grows: the share bar (callback), at the n = 1000 split; theta of n squared, boxed amber
        share = 1500000 / 1503496
        assert abs(share - (1.5 * 1000 ** 2) / (1.5 * 1000 ** 2 + 3.5 * 1000 - 4)) < 1e-12
        bar = ShareBar(width=2.6, height=0.26, share=share).move_to([COL3_X + 0.35, 1.78, 0])
        bn = N("n = 1,000", size=20, color=TEAL).next_to(bar, LEFT, buff=0.2)
        self.at("w:how the count")
        self.play(FadeIn(bar), FadeIn(bn), run_time=0.5)
        th = X(r"\Theta(n^2)", color=AMBER, size=44).move_to([COL3_X, 1.2, 0])
        th_box = boxed(th, color=AMBER, buff=0.13)
        self.at("w:theta")
        self.play(Write(th), Create(th_box), run_time=0.6)
        wins = note("lower order wins on large inputs").move_to([COL3_X, 0.62, 0])
        self.at("w:grows")
        self.play(FadeIn(wins), run_time=0.4)

        # the three question cards from S0.2 set on their spots
        qs = [QuestionCard(t).move_to(c) for t, c in zip(("correct?", "how long?", "faster?"), SPOT_CENTERS)]
        self.at("w:input")
        self.play(*stagger([FadeIn(q, shift=0.3 * DOWN) for q in qs], lag=0.4), run_time=0.8)

        # s3 · prove it correct / count its steps / compare how they grow: each card answered, with a green check
        texts = [
            [bold("correct:"), bold("loop invariant")],
            [bold("counted:"), VGroup(tex(r"an + b"), bold("to")).arrange(RIGHT, buff=0.14, aligned_edge=DOWN),
             tex(r"an^2 + bn + c")],
            [bold("compared:"), tex(r"\Theta(n^2);"), bold("lower order wins")],
        ]
        for q, lines, key, c in zip(qs, texts, ("w:correct", "w:count", "w:compare"), SPOT_CENTERS):
            new = answer(q, lines)
            ok = check(s=0.34).move_to(c + np.array([SPOT_W / 2 - 0.25, SPOT_H / 2 + 0.3, 0]))
            self.at(key)
            self.play(ReplacementTransform(q.text, new), Create(ok), run_time=0.45)
            q.text = new

        # hand of cards: the title under the spots
        title = T("Sorted So Far", size=46, color=INK, weight=BOLD).move_to([0, -2.45, 0])
        self.at("w:hand")
        self.play(Write(title), run_time=0.9)
        self.finish()
