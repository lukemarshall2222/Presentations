"""F01 · A hand of cards (S0.1). Device: a fan that opens a gap for each card."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

FAN_C = np.array([-2.3, -1.05, 0])
PILE_C = np.array([4.1, -1.0, 0])
HOVER_Y = 1.15


class F01(Base):
    def construct(self):
        # the hand the scene builds must be the source's (Figure 2.1): 2 4 5 10, then 7 between 5 and 10
        hand = []
        for v in HAND_DEAL:
            hand.insert(sum(1 for h in hand if h <= v), v)
        assert hand == [2, 4, 5, 7, 10]

        table = felt()
        self.at("w:pick")
        self.play(FadeIn(table), run_time=1.0)

        # one at a time: the face-down pile on the felt's right
        self.at("w:one")
        pile = Pile(list(reversed(HAND_DEAL))).move_to(PILE_C)
        cap_t = T("table", size=22, color=DIM).move_to(PILE_C + DOWN * 1.5)
        self.play(FadeIn(pile, shift=0.2 * DOWN), FadeIn(cap_t), run_time=0.6)

        # s1 · the empty left hand
        fan = Fan(center=FAN_C)
        cap_h = T("left hand", size=22, color=DIM).move_to([FAN_C[0], -2.62, 0])
        self.at("w:empty")
        self.play(LaggedStart(*[Create(o) for o in fan.outlines], lag_ratio=0.15), FadeIn(cap_h), run_time=0.8)
        self.at("w:face down")
        top = pile.top()
        self.play(top.base.animate(rate_func=there_and_back).set_stroke(INK, 4), run_time=0.6)

        # s2 · take one card at a time: it lifts off the pile
        self.at("w:take")
        c = pile.pop().set_z_index(20)
        self.play(CardMove(c, to=c.base.get_center() + 0.4 * UP + 0.25 * LEFT, run_time=0.4))

        def hover(k, dx=0.0):
            return np.array([fan.pose(k)[0][0] + dx, HOVER_Y, 0])

        # Five: turns face up as it slides into the fan
        self.at("w:five")
        self.play(fan.place(c, 0, flip=True, run_time=0.6))

        # Then two: turns up above the fan; the 5 slides one slot right and the 2 drops in front of it
        self.at("w:two")
        c = pile.pop().set_z_index(20)
        self.play(CardMove(c, to=hover(0), flip=True, run_time=self.fit(0.45, "w:front")))
        self.at("w:front")
        self.play(*fan.open_gap(0), fan.place(c, 0), run_time=0.5)

        # Then ten: at the end
        self.at("w:ten")
        c = pile.pop().set_z_index(20)
        self.play(fan.place(c, 2, flip=True, run_time=0.6))

        # Then four: between two and five
        self.at("w:four")
        c = pile.pop().set_z_index(20)
        self.play(CardMove(c, to=hover(1), flip=True, run_time=self.fit(0.45, "w:between")))
        self.at("w:between")
        self.play(*fan.open_gap(1), fan.place(c, 1), run_time=0.5)

        # s3 · the seven turns up and hovers over the fan's right end
        self.at("w:seven")
        seven = pile.pop().set_z_index(20)
        self.play(CardMove(seven, to=hover(4), flip=True, run_time=0.6), FadeOut(cap_t))   # the pile is gone

        # smaller than ten: it hovers just up-left of the 10, a teal < between them (read: 7 < 10)
        def sign(s, k):
            tgt = fan.slots[k].base.get_center()
            return X(s, color=TEAL, size=44).move_to([tgt[0] - 0.22, (HOVER_Y - CARD_H / 2 + tgt[1] + CARD_H / 2) / 2, 0])

        assert fan.slots[3].value == 10 and fan.slots[2].value == 5 and 7 < 10 and 7 > 5
        self.at("w:smaller")
        self.play(CardMove(seven, to=hover(3, -0.45), run_time=0.45))
        lt = sign("<", 3)
        self.at("w:ten")
        self.play(FadeIn(lt, scale=0.7), run_time=0.3)
        # bigger than five: it slides left, up-left of the 5, and a teal > sets (read: 7 > 5)
        self.at("w:bigger")
        self.play(CardMove(seven, to=hover(2, -0.45), run_time=0.45))
        gt = sign(">", 2)
        self.at("w:five")
        self.play(FadeIn(gt, scale=0.7), run_time=0.3)

        # s4 · the 10 slides right, opening a gap, and the 7 drops into it
        self.at("w:between")
        self.play(*fan.open_gap(3), fan.place(seven, 3), FadeOut(lt), FadeOut(gt), run_time=0.55)
        assert [c.value for c in fan.cards()] == [2, 4, 5, 7, 10]

        # every moment: the five cards light amber, left to right; sorted: an amber line under the fan
        self.at("w:every")
        self.play(LaggedStart(*[c.light(AMBER) for c in fan.cards()], lag_ratio=0.3), run_time=1.2)
        self.at("w:sorted")
        y = min(c.base.get_bottom()[1] for c in fan.cards()) - 0.14
        x0 = fan.cards()[0].base.get_left()[0]
        x1 = fan.cards()[-1].base.get_right()[0]
        line = Line([x0, y, 0], [x1, y, 0]).set_stroke(AMBER, 3)
        self.play(Create(line), run_time=0.5)
        self.finish()
