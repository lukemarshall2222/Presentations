import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from fractions import Fraction as Fr

U8, V8 = np.array([1, 2]), np.array([2, 4])
ADDR = [(4, 0), (0, 2), (-3, Fr(7, 2))]
for a, b in ADDR:
    assert tuple(a * U8 + b * V8) == (4, 8) and a + 2 * b == 4
assert tuple(4 * U8 - 2 * V8) == (0, 0)


def blank_tags(anchor, n=2, size=34):
    tags = VGroup()
    for k in range(n):
        t = X(r"\underline{\ \ \ }\,U + \underline{\ \ \ }\,V", size=size, color=SLATE)
        tags.add(t)
    tags.arrange(DOWN, aligned_edge=LEFT, buff=0.22).next_to(anchor, RIGHT, buff=0.45).shift(0.35 * DOWN)
    strings = VGroup(*[Line(anchor, t.get_left() + 0.05 * LEFT).set_stroke(SLATE, 1.5, opacity=0.7) for t in tags])
    return tags, strings


def question():
    box = qbox()
    p = plane((-1, 5), (-1, 9), unit=0.33, center=[0.05, -2.55, 0])
    u = pvec(p, U8, width=5, tip=0.16); v = pvec(p, V8, width=5, tip=0.16, color="#8fc0ff")
    ul = X("U", size=30, color=BLUE).next_to(u.get_end(), RIGHT, buff=0.06)
    vl = X("V", size=30, color="#8fc0ff").next_to(p.c2p(2, 3.2), RIGHT, buff=0.08)
    lu = X("U", "=", "(1, 2)", size=42, color=INK).move_to([QX0 + 0.4, 2.3, 0], aligned_edge=LEFT); lu[0].set_color(BLUE)
    lv = X("V", "=", "(2, 4)", size=42, color=INK).next_to(lu, RIGHT, buff=0.7); lv[0].set_color("#8fc0ff")
    l1 = qline(r"Find two ways to write $(4, 8) = \A{a}U + \A{b}V$.", size=26, y=1.4)
    l2 = qline(r"Are $U$ and $V$ independent?", size=26, y=0.7)
    tp = p.c2p(4, 8)
    tg = pin(tp, color=AMBER, r=0.08)
    tl = X("(4, 8)", size=30, color=AMBER).next_to(tp, LEFT, buff=0.22)
    tags, strings = blank_tags(tp)
    return dict(box=box, p=p, u=u, v=v, ul=ul, vl=vl, lu=lu, lv=lv, l1=l1, l2=l2, tg=tg, tl=tl, tags=tags, strings=strings)


class F18(Base):
    """S9.1 Q: two addresses for one point. One target with two blank address tags hanging from it."""

    def construct(self):
        Q = question()
        self.add(Q["box"])
        self.play(slide_in(Q["box"]), run_time=0.6)
        self.play(FadeIn(Q["p"]), run_time=0.5)
        self.at("1.52s")
        self.play(Write(Q["lu"]), GrowArrow(Q["u"]), FadeIn(Q["ul"]), run_time=0.6)
        self.at("3.52s")
        self.play(Write(Q["lv"]), GrowArrow(Q["v"]), FadeIn(Q["vl"]), run_time=0.6)
        self.at("7.60s")
        self.play(FadeIn(Q["tg"], scale=2), FadeIn(Q["tl"]), FadeIn(Q["l1"]), run_time=0.5)
        self.play(Create(Q["strings"]), FadeIn(Q["tags"], shift=0.2 * DOWN), run_time=0.6)
        self.at("11.44s")
        self.play(FadeIn(Q["l2"]), run_time=0.4)
        self.pause_beat()
        self.finish()
