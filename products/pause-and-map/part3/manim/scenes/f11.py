import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

FORMS = [r"\rho < 1", r"\varphi = \tfrac{2\pi}{3}", r"0 < \theta < \pi", r"\rho > 1,\ \ \tfrac{\pi}{2} < \varphi"]
SHAPES = ["a half-space", "an open ball", "a cone surface", "a half-space with the points within\none unit of the origin removed"]


def p4_cols(fsize=38, tsize=24, row_h=0.85, gap=1.3):
    """Left column (i)-(iv) formulas, a socket per row, right column (a)-(d) shapes."""
    left, right, socks = VGroup(), VGroup(), VGroup()
    for k, (fm, sh) in enumerate(zip(FORMS, SHAPES)):
        lab = T(f"({'i ii iii iv'.split()[k]})", size=tsize, color=DIM)
        m = X(fm, size=fsize, color=INK)
        left.add(VGroup(lab, m).arrange(RIGHT, buff=0.25))
        lines = sh.split("\n")
        tl = VGroup(*[T(l, size=tsize, color=INK) for l in lines]).arrange(DOWN, buff=0.06, aligned_edge=LEFT)
        rl = T(f"({'abcd'[k]})", size=tsize, color=DIM)
        right.add(VGroup(rl, tl).arrange(RIGHT, buff=0.2, aligned_edge=UP))
    for k in range(4):
        y = -k * row_h
        left[k].move_to([0, y, 0], aligned_edge=LEFT)
        right[k].move_to([0, y, 0], aligned_edge=LEFT)
        if len(SHAPES[k].split("\n")) > 1:
            right[k].shift((right[k][1][0].get_center()[1] - y) * DOWN)
    lw = max(l.width for l in left)
    right.shift((lw + gap) * RIGHT)
    for k in range(4):
        socks.add(Circle(radius=0.13).set_stroke(LILAC, 2.5).set_fill(BG, 1).move_to([lw + 0.35, -k * row_h, 0]))
    return left, socks, right


class F11(Base):
    """S6.1 Q: match the formulas to the shapes. Two columns dealt in, with empty sockets between them. Pause beat 4."""

    def construct(self):
        left, socks, right = p4_cols()
        body = VGroup(left, socks, right)
        head = T("Match each formula to its shape:", size=24, color=INK)
        stack = VGroup(head, body).arrange(DOWN, buff=0.45, aligned_edge=LEFT)
        card_ = qcard(stack.copy())
        card_.move_to([QX + card_.width / 2, 0.35, 0])
        stack.move_to(card_.body)
        self.at("0.00s")
        self.play(FadeIn(card_.box, shift=0.6 * RIGHT), FadeIn(head, shift=0.6 * RIGHT), run_time=0.6)
        self.at("3.52s")
        self.play(LaggedStart(*[FadeIn(l, shift=0.5 * RIGHT) for l in left], lag_ratio=0.2), run_time=self.fit(1.0, "4.72s"))
        self.at("4.72s")
        self.play(LaggedStart(*[FadeIn(r, shift=0.5 * LEFT) for r in right], lag_ratio=0.2), FadeIn(socks), run_time=1.0)
        un = mixed("unstated: ", r"$\rho \ge 0,\ \ 0 \le \varphi \le \pi,\ \ 0 \le \theta \le 2\pi$", size=20, color=DIM, slant=ITALIC)
        un.next_to(card_, DOWN, buff=0.25).align_to(card_, LEFT).shift(0.3 * RIGHT)
        self.at("8.24s")
        self.play(FadeIn(un), run_time=0.5)
        self.ask("s1")
        self.finish()
