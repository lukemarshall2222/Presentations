import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

p13, q13 = 1, 1
assert 2 * p13 + q13 == 3 and p13 + q13 == 2 and (3 - 2) == p13


def grid13(center, unit):
    g = plane((-1, 3), (-1, 2), unit=unit, center=center)
    d21 = Dot(g.c2p(2, 1), radius=0.08, color=BLUE); d11 = Dot(g.c2p(1, 1), radius=0.08, color=BLUE)
    l21 = X("(2, 1)", size=28, color=BLUE).next_to(d21, DOWN, buff=0.12).shift(0.42 * RIGHT)
    l11 = X("(1, 1)", size=28, color=BLUE).next_to(d11, LEFT, buff=0.15)

    def tag(d, v):
        t = N(str(v), size=28, color=LILAC)
        b = RoundedRectangle(corner_radius=0.08, width=0.5, height=0.5).set_stroke(LILAC, 2).set_fill(BG, 1)
        g2 = VGroup(b, t.move_to(b)).next_to(d, UP, buff=0.3)
        return VGroup(Line(d.get_center(), g2.get_bottom()).set_stroke(LILAC, 1.5), g2)
    t21 = tag(d21, 3); t11 = tag(d11, 2)
    C = DashedLine(g.c2p(0, 0), g.c2p(-0.7, 1.3), dash_length=0.08).set_stroke(SLATE, 3).add_tip(tip_length=0.16, tip_width=0.16)
    Cl = X("C = ?", size=30, color=SLATE).next_to(C.get_end(), LEFT, buff=0.1)
    return dict(g=g, d21=d21, d11=d11, l21=l21, l11=l11, t21=t21, t11=t11, C=C, Cl=Cl)


def question():
    box = qbox()
    G = grid13([-1.4, -1.9, 0], 1.05)
    l1 = qline(r"$\L{\ell}$ is linear with $\ell(2, 1) = 3$ and $\ell(1, 1) = 2$.", size=26, y=2.3)
    l2 = qline(r"Find $C$ with $\ell(U) = C\cdot U$.", size=26, y=1.7)
    return dict(box=box, G=G, l1=l1, l2=l2)


class F30(Base):
    """S15.1 Q: find the vector C. The values hung on their input points as lilac tags; a blank arrow for C."""

    def construct(self):
        Q = question(); G = Q["G"]
        self.add(Q["box"])
        self.play(slide_in(Q["box"]), run_time=0.6)
        self.play(FadeIn(G["g"]), FadeIn(Q["l1"]), run_time=0.5)
        self.at("3.36s")
        self.play(FadeIn(G["d21"], scale=2), FadeIn(G["l21"]), run_time=0.35)
        self.at("4.64s")
        self.play(FadeIn(G["t21"], shift=0.2 * DOWN), run_time=0.4)
        self.at("5.36s")
        self.play(FadeIn(G["d11"], scale=2), FadeIn(G["l11"]), run_time=0.35)
        self.at("6.36s")
        self.play(FadeIn(G["t11"], shift=0.2 * DOWN), run_time=0.4)
        self.at("7.68s")
        self.play(Create(G["C"]), FadeIn(G["Cl"]), run_time=0.6)
        self.at("9.92s")
        self.play(FadeIn(Q["l2"]), run_time=0.4)
        self.pause_beat()
        self.finish()
