"""F02 · Three questions (S0.2). Device: three marked spots on the felt, each waiting for its card (recalled in S7.1)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

FAN_C = np.array([-2.3, -1.05, 0])      # where F01 left the hand
CAP_Y = -2.42                           # captions under the spots


def ghost_fan(n, scale=0.26, color=SLATE):
    """A small ghost of a hand: n card outlines in a fan, dim."""
    f = Fan(n=n, spacing=0.9, spread=12 if n > 2 else 6)
    g = f.outlines.copy()
    for o in g:
        o.set_stroke(color, 1.6, opacity=0.8)
    return g.scale(scale)


def tally_glyph(h=0.34, color=TEAL):
    """A small bundle of five tally strokes."""
    s = VGroup(*[Line([0.1 * k, -h / 2, 0], [0.1 * k, h / 2, 0]) for k in range(4)])
    s.add(Line([-0.07, -h * 0.35, 0], [0.37, h * 0.35, 0]))
    return s.set_stroke(color, 3)


def bars_glyph(color=TEAL):
    """Two bars of different heights, standing on a baseline."""
    a = Rectangle(width=0.18, height=0.5).set_stroke(width=0).set_fill(color, 1)
    b = Rectangle(width=0.18, height=0.26).set_stroke(width=0).set_fill(color, 1)
    g = VGroup(a, b).arrange(RIGHT, buff=0.1, aligned_edge=DOWN)
    base = Line(g.get_corner(DL) + LEFT * 0.06, g.get_corner(DR) + RIGHT * 0.06).set_stroke(color, 2)
    return VGroup(g, base)


class F02(Base):
    def construct(self):
        # F01's end state: the felt and the sorted hand, lit amber, underlined
        table = felt()
        fan = hand_fan(center=FAN_C, lit=AMBER)
        hand = fan.group()
        y = min(c.base.get_bottom()[1] for c in fan.cards()) - 0.14
        under = Line([fan.cards()[0].base.get_left()[0], y, 0], [fan.cards()[-1].base.get_right()[0], y, 0]).set_stroke(AMBER, 3)
        self.add(table, hand, under)

        # insertion sort: the hand shrinks to the felt's top-left corner and takes its name
        self.at("w:insertion")
        small = VGroup(hand, under)
        self.play(small.animate.scale(0.46).move_to([-4.85, 1.2, 0]), run_time=0.7)
        name = T("insertion sort", size=26, color=LILAC).next_to(small, DOWN, buff=0.18)
        self.play(FadeIn(name, shift=0.1 * UP), run_time=0.35)

        # s1 · the three spots set as the first question begins
        spots = three_spots()
        self.at("s1")
        self.play(LaggedStart(*[Create(s) for s in spots], lag_ratio=0.25), run_time=0.8)

        def drop(text):
            return QuestionCard(text)

        # every time: a card drops face up on the first spot; every hand: ghost hands of other sizes flicker round it
        q1 = drop("correct?").move_to(SPOT_CENTERS[0])
        self.at("w:every")
        self.play(FadeIn(q1, shift=0.45 * DOWN, scale=1.04), run_time=0.4)
        ghosts = VGroup(ghost_fan(3, 0.2), ghost_fan(6, 0.2), ghost_fan(9, 0.2)).arrange(RIGHT, buff=0.22)
        ghosts.move_to([SPOT_CENTERS[0][0], CAP_Y, 0])
        self.at("w:every#2")
        self.play(LaggedStart(*[FadeIn(g, rate_func=there_and_back_with_pause) for g in ghosts], lag_ratio=0.3),
                  run_time=self.fit(1.1, "w:how long"))
        self.remove(ghosts)

        # s2 · how long: the second card, a teal tally glyph; bigger: a ghost hand beside it grows from 5 cards to 10
        q2 = drop("how long?").move_to(SPOT_CENTERS[1])
        g2 = tally_glyph().move_to(SPOT_CENTERS[1] + np.array([SPOT_W / 2 - 0.25, SPOT_H / 2 + 0.3, 0]))
        self.at("w:how long")
        self.play(FadeIn(q2, shift=0.45 * DOWN, scale=1.04), run_time=0.4)
        self.play(Create(g2), run_time=0.35)
        five = ghost_fan(5, scale=0.3).move_to([SPOT_CENTERS[1][0], CAP_Y, 0])
        ten = ghost_fan(10, scale=0.3).move_to([SPOT_CENTERS[1][0], CAP_Y, 0])
        self.add(five)
        self.at("w:bigger")
        self.play(ReplacementTransform(five, ten), run_time=0.6)
        self.play(FadeOut(ten), run_time=self.fit(0.4, "w:another"))

        # s3 · another way: a dim ? over the third spot; faster: the third card, with two bars of different heights
        qm = T("?", size=72, color=SLATE, weight=BOLD).set_opacity(0.55).move_to(SPOT_CENTERS[2])
        self.at("w:another")
        self.play(FadeIn(qm, scale=0.8), run_time=0.4)
        q3 = drop("faster?").move_to(SPOT_CENTERS[2])
        g3 = bars_glyph().move_to(SPOT_CENTERS[2] + np.array([SPOT_W / 2 - 0.25, SPOT_H / 2 + 0.36, 0]))
        self.at("w:faster")
        self.play(FadeIn(q3, shift=0.45 * DOWN, scale=1.04), FadeOut(qm), run_time=0.4)
        self.play(FadeIn(g3, shift=0.1 * UP), run_time=0.3)

        # s4 · proving, counting, comparing: a dim caption under each spot
        for word, text, c in (("proving", "loop invariant", SPOT_CENTERS[0]), ("counting", "count the steps", SPOT_CENTERS[1]),
                              ("comparing", "order of growth", SPOT_CENTERS[2])):
            cap = T(text, size=24, color=DIM).move_to([c[0], CAP_Y, 0])
            self.at("w:" + word)
            self.play(FadeIn(cap, shift=0.1 * UP), run_time=0.4)
        self.finish()
