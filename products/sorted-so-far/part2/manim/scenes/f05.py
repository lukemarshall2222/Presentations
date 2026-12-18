"""F05 · Merging two piles (S1.3). Device: two face-up piles feeding one face-down pile."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from kit import *

LEFT_PILE, RIGHT_PILE = [2, 7, 10], [4, 5]      # for example; smallest on top
LB, RB, OUT = np.array([-1.9, -0.25, 0]), np.array([1.9, -0.25, 0]), np.array([0, -2.15, 0])


def tickline(a, b, color=TEAL):
    """The compare glyph: a line joining two top cards, a short tick across its middle."""
    ln = Line(a, b).set_stroke(color, 3.5)
    m = (np.array(a) + np.array(b)) / 2
    d = (np.array(b) - np.array(a)) / np.linalg.norm(np.array(b) - np.array(a))
    n = np.array([-d[1], d[0], 0])
    return VGroup(ln, Line(m - 0.16 * n, m + 0.16 * n).set_stroke(color, 3.5))


def collator():
    """A small slate glyph of a card collator: two input hoppers feeding one tray."""
    hop = VGroup(*[Polygon([-0.38, 0.32, 0], [0.38, 0.32, 0], [0.22, -0.12, 0], [-0.22, -0.12, 0]) for _ in range(2)])
    hop[0].shift(LEFT * 0.62 + UP * 0.55)
    hop[1].shift(RIGHT * 0.62 + UP * 0.55)
    tray = Rectangle(width=0.95, height=0.28).shift(DOWN * 0.62)
    feeds = VGroup(Line(hop[0].get_bottom(), tray.get_top() + LEFT * 0.12),
                   Line(hop[1].get_bottom(), tray.get_top() + RIGHT * 0.12))
    for f in feeds:
        f.add_tip(tip_length=0.12, tip_width=0.12)
    g = VGroup(hop, tray, feeds)
    g.set_stroke(SLATE, 2.4).set_fill(opacity=0)
    for f in feeds:
        f.tip.set_fill(SLATE, 1)
    return g


class F05(Base):
    def construct(self):
        trace = merge_trace(LEFT_PILE, RIGHT_PILE)
        assert trace == [("L", 2), ("R", 4), ("R", 5), ("L", 7), ("L", 10)]   # then R is empty: 7, 10 follow

        felt = Felt(12.8, 4.8).move_to([0, -0.8, 0])
        self.at("w:the")
        self.play(FadeIn(felt), run_time=0.5)
        title = method_card("merge", w=1.9, h=0.6, size=26).move_to([0, 2.6, 0])
        sub = T("two sorted piles into one", size=22, color=DIM).next_to(title, DOWN, buff=0.16)
        self.at("w:merge")
        self.play(FadeIn(title, shift=0.15 * DOWN), FadeIn(sub), run_time=0.5)

        # two face-up piles, smallest on top (in front); the output spot below
        lp = Pile(LEFT_PILE, spread=0.55)
        lp.shift(LB - lp.cards[0].get_center())
        rp = Pile(RIGHT_PILE, spread=0.55)
        rp.shift(RB - rp.cards[0].get_center())
        spot = DashedVMobject(RoundedRectangle(corner_radius=0.08, width=CARD_W, height=CARD_H), num_dashes=24)
        spot.set_stroke(SLATE, 2).move_to(OUT)
        olab = T("output", size=20, color=DIM).next_to(spot, LEFT, buff=0.25)
        ex = note("for example").move_to([0, 0, 0]).align_to([-6.05, 0, 0], LEFT).shift(UP * 1.25)
        out = Pile([])
        out.base = OUT.copy()
        self.at("w:two piles")
        self.play(FadeIn(lp, shift=0.2 * DOWN), FadeIn(rp, shift=0.2 * DOWN), run_time=0.55)
        self.play(Create(spot), FadeIn(olab), FadeIn(ex), run_time=0.4)

        def tl():
            a, b = lp.top(), rp.top()
            return tickline(a.get_right() + RIGHT * 0.08, b.get_left() + LEFT * 0.08)

        def place(card, slide=0.4, flip=0.3):
            dst = out.slot()
            out.put(card)
            return Succession(Slide(card, dst, run_time=slide), Flip(card, run_time=flip))

        # s1 · compare the two top cards, take the smaller, face down on the output
        self.at("w:two top")
        tick = tl()
        self.play(Create(tick), run_time=0.4)
        self.at("w:smaller")
        c = lp.take()
        self.play(c.tone(AMBER), run_time=0.3)
        self.at("w:face down")
        self.play(place(c), run_time=0.7)

        # s2 · four, then five; the right pile runs out; the rest follows
        for word in ("w:four", "w:five"):
            self.at(word)
            k = self.fit(0.88, "w:five" if word == "w:four" else "w:runs") / 0.88   # room for both steps
            new_tick = tl()
            c = rp.take()
            assert c.value == {"w:four": 4, "w:five": 5}[word]
            self.play(Transform(tick, new_tick), c.tone(AMBER), run_time=0.28 * k)
            self.play(place(c, 0.36 * k, 0.24 * k), run_time=0.6 * k)
        empty = DashedVMobject(RoundedRectangle(corner_radius=0.08, width=CARD_W, height=CARD_H), num_dashes=24)
        empty.set_stroke(RED, 2.4).move_to(RB)
        self.at("w:runs")
        self.play(Create(empty), tick.animate.set_opacity(0.25), run_time=0.45)
        rest = [lp.take(), lp.take()]
        assert [r.value for r in rest] == [7, 10] and not lp.cards and not rp.cards
        d1 = out.slot()
        out.put(rest[0])
        d2 = out.slot()
        out.put(rest[1])
        self.at("w:rest")
        self.play(Slide(rest[0], d1), Slide(rest[1], d2), run_time=0.55)
        self.play(rest[0].flip(), rest[1].flip(), run_time=0.3)

        # s3 · one compare per step: constant time, at most n steps
        self.at("w:two cards")
        self.play(tick.animate(rate_func=there_and_back).set_opacity(1).scale(1.15), run_time=0.5)
        ones = VGroup(*[N("1", size=30, color=TEAL) for _ in range(5)]).arrange(RIGHT, buff=0.32)
        ones.next_to(spot, RIGHT, buff=0.6)
        steps = T("one step per card placed", size=20, color=DIM).next_to(ones, DOWN, buff=0.18).align_to(ones, LEFT)
        self.at("w:constant")
        self.play(LaggedStart(*[FadeIn(o, shift=0.1 * UP) for o in ones], lag_ratio=0.2), FadeIn(steps),
                  FadeOut(tick), FadeOut(empty), run_time=0.6)
        le = X(r"\le n", color=TEAL, size=40).next_to(ones, RIGHT, buff=0.35)
        n5 = X("n = 5", color=DIM, size=28).next_to(le, UP, buff=0.2)
        self.at("w:n steps")
        self.play(FadeIn(le), FadeIn(n5), run_time=0.4)
        th = X(r"\Theta(n)", color=TEAL, size=44).next_to(le, RIGHT, buff=0.6)
        thb = boxed(th)
        self.at("w:theta")
        self.play(Write(th), Create(thb), run_time=0.5)

        # s4 · the 1938 collator
        col = collator().scale(0.85).move_to([4.35, 0.25, 0])
        yr = N("1938", size=26, color=SLATE).next_to(col, RIGHT, buff=0.3)
        self.at("w:punched")
        self.play(FadeIn(col, shift=0.15 * DOWN), FadeIn(yr), run_time=0.5)
        self.finish()
