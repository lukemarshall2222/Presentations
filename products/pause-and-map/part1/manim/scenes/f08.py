import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from cards import *


def rack(cx=3.2, cy=-0.1):
    """A generic m x n matrix as one lilac block, with X beside it."""
    W, Hh = 3.0, 3.2
    block = Rectangle(width=W, height=Hh).set_stroke(LILAC, 2.5).set_fill(LILAC, 0.18).move_to([cx, cy, 0])
    slabs = VGroup(*[Rectangle(width=W / 4, height=Hh).set_stroke(LILAC, 2.5).set_fill(LILAC, 0.18) for _ in range(4)])
    slabs.arrange(RIGHT, buff=0).move_to(block)
    cn = X("C", size=44, color=LILAC).next_to(block, UP, buff=0.15)
    xb = Rectangle(width=0.75, height=Hh).set_stroke(BLUE, 2.5).set_fill(BLUE, 0.08).next_to(block, RIGHT, buff=0.35)
    xe = VGroup(X("x_1", size=34), X("x_2", size=34), X(r"\vdots", size=34), X("x_n", size=34)).set_color(BLUE)
    xe.arrange(DOWN, buff=0.32).move_to(xb)
    xn = X("X", size=44, color=BLUE).next_to(xb, UP, buff=0.15)
    return block, slabs, cn, xb, xe, xn


class F08(Base):
    """S4.1 Q: the output is a combination of columns. The matrix as a rack of column slabs."""

    def construct(self):
        c = card_p3()
        L = c.lines
        self.play(FadeIn(c.box, shift=0.4 * RIGHT), FadeIn(L[0], shift=0.4 * RIGHT), FadeIn(L[1], shift=0.4 * RIGHT), run_time=0.6)
        self.at("1.60s")
        self.play(FadeIn(L[2]), run_time=0.4)
        block, slabs, cn, xb, xe, xn = rack()
        self.at("2.16s")
        self.play(FadeIn(block), FadeIn(cn), FadeIn(xb), FadeIn(xe), FadeIn(xn), run_time=0.7)
        self.remove(block)
        self.add(slabs)
        self.at("4.96s")
        self.play(slabs.animate.arrange(RIGHT, buff=0.16).move_to(block), xb.animate.shift(0.24 * RIGHT),
                  xe.animate.shift(0.24 * RIGHT), xn.animate.shift(0.24 * RIGHT), run_time=0.6)
        vl = VGroup(X("V_1", size=36), X("V_2", size=36), X(r"\cdots", size=36), X("V_n", size=36)).set_color(LILAC)
        for v, s in zip(vl, slabs):
            v.next_to(s, DOWN, buff=0.18)
        self.at("5.68s")
        self.play(LaggedStart(*[FadeIn(v, shift=0.1 * UP) for v in vl], lag_ratio=0.2), run_time=0.6)
        self.at("6.88s")
        self.play(xe.animate.set_color(AMBER), run_time=0.4)
        self.at("8.24s")
        self.play(Write(L[3]), run_time=0.9)
        ring = self.ring()
        self.at("9.52s")
        self.play(FadeIn(ring), run_time=0.35)
        self.countdown()
        self.finish()
