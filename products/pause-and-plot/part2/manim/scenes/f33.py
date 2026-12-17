import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

X0 = -6.0


def layout():
    tk = toolkit3().dock()
    q = QCard(mixed("Take the cube in ", r"$\mathbb{R}^n$", " with edge ", "$c > 0$", ":", size=26, color=INK))
    d = mixed("$0 \\le x_k \\le c$", "  for every ", "$k$", size=26, color=INK).move_to([X0, 1.2, 0], aligned_edge=LEFT)
    sq = Square(1.5).set_stroke(SLATE, 2.5).set_fill(SLATE, 0.12).move_to([3.4, 0.75, 0])
    o = Dot(sq.get_corner(DL), radius=0.05, color=DIM)
    cl = X("c", size=34, color=SLATE).next_to(sq, DOWN, buff=0.1)
    cl2 = X("c", size=34, color=SLATE).next_to(sq, LEFT, buff=0.1)
    ex = note("n = 2, for example", size=22).next_to(cl, DOWN, buff=0.12)
    pic = VGroup(sq, o, cl, cl2, ex)
    pa = mixed("(a)  the point ", "$P$", " with the largest norm", size=26, color=INK)
    pb = mixed("(b)  ", r"$\|P\| = 1:\ \ c = \ ?$", size=26, color=INK)
    pc = mixed("(c)  as ", "$n$", " grows, ", r"$c \to\ ?$", size=26, color=INK)
    for m, y in zip((pa, pb, pc), (0.25, -0.5, -1.25)):
        m.move_to([X0, y, 0], aligned_edge=LEFT)
    return dict(tk=tk, q=q, d=d, pic=pic, parts=VGroup(pa, pb, pc))


class F33(Base):
    """S18.1 Q: the far corner of a cube."""

    def construct(self):
        L = layout()
        tk, q = L["tk"], L["q"]
        self.add(tk)
        self.play(FadeIn(q.box, shift=1.2 * RIGHT), Write(q.body), run_time=1.0)
        self.at("2.24s")
        self.play(Write(L["d"]), run_time=0.8)
        self.at("4.24s")
        self.play(FadeIn(L["pic"], shift=0.2 * LEFT), run_time=0.6)
        for m, key in zip(L["parts"], ("6.56s", "10.96s", "14.40s")):
            self.at(key)
            self.play(FadeIn(m, shift=0.1 * DOWN), run_time=0.5)
        r = self.ring()
        self.at("s1")
        self.play(FadeIn(r), run_time=0.4)
        self.countdown()
        self.finish()
