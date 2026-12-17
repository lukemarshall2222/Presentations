import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

U14, V14 = np.array([3, 1]), np.array([1, 2])
n2 = lambda v: int(v @ v)
assert n2(U14 + V14) == 25 == n2(U14) + n2(V14) + 2 * int(U14 @ V14)
assert n2(U14 - V14) == 5 == n2(U14) + n2(V14) - 2 * int(U14 @ V14)


def ident(sign, size=46):
    s = "-" if sign < 0 else "+"
    m = X(r"\|U", s, r"V\|^2 = \|U\|^2 + \|V\|^2", s, r"2\,U\cdot V", size=size, color=INK)
    return m


def question():
    box = qbox()
    g = ident(-1); sh = ident(+1)
    lg = T("Given:", size=26, color=DIM); ls = T("Show:", size=26, color=DIM)
    rg = VGroup(lg, g).arrange(RIGHT, buff=0.35).move_to([QX0 + 0.5, 1.2, 0], aligned_edge=LEFT)
    rs = VGroup(ls, sh).arrange(RIGHT, buff=0.35).move_to([QX0 + 0.5, -0.3, 0], aligned_edge=LEFT)
    sh.align_to(g, LEFT)
    return dict(box=box, rg=rg, rs=rs, g=g, sh=sh)


class F32(Base):
    """S16.1 Q: the square of a sum. The known identity over the target, their two differences lit amber."""

    def construct(self):
        Q = question()
        self.add(Q["box"])
        self.play(slide_in(Q["box"]), run_time=0.6)
        self.at("2.32s")
        self.play(FadeIn(Q["rg"][0]), Write(Q["g"]), run_time=0.9)
        self.at("7.60s")
        self.play(FadeIn(Q["rs"][0]), Write(Q["sh"]), run_time=0.7)
        self.play(*[m[i].animate.set_color(AMBER) for m in (Q["g"], Q["sh"]) for i in (1, 3)], run_time=self.fit(0.3, "s1"))
        self.pause_beat()
        self.finish()
