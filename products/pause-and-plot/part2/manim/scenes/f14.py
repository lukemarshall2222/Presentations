import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *
from fractions import Fraction as Fr

U = [3, 7, 6, 9, 4]
V = [2, 7, 0, 1, -5]
TGT = [Fr(-1, 2), Fr(-7, 2), Fr(3), Fr(7, 2), Fr(7)]
assert [Fr(1, 2) * u - v for u, v in zip(U, V)] == TGT


def frac(f):
    if f.denominator == 1:
        return str(f.numerator).replace("-", "−")
    s = "-" if f < 0 else ""
    return f"${s}\\tfrac{{{abs(f.numerator)}}}{{{f.denominator}}}$"


def layout():
    tk = toolkit2().dock()
    q = QCard(mixed("Show that the third vector is a combination of ", "$U$", " and ", "$V$", ".", size=26, color=INK))
    kw = dict(size=26, color=PAPER, w=0.95, h=0.62, gap=0.12, stroke=BLUE)
    Ur = Cells(U, **kw)
    Vr = Cells(V, **kw)
    Tr = Cells([frac(f) for f in TGT], size=26, color=INK, w=0.95, h=0.7, gap=0.12, stroke=SLATE)
    VGroup(Ur, Vr, Tr).arrange(DOWN, buff=0.22).move_to([-3.0, -0.2, 0])
    Tr.shift(0.18 * DOWN)
    Ul, Vl = named("U", Ur, size=38), named("V", Vr, size=38)
    nums = VGroup(*[N(str(i + 1), size=22, color=DIM).next_to(c, UP, buff=0.12) for i, c in enumerate(Ur)])
    q2 = X("=", "a", r"\,U +", "b", r"\,V\ ?", size=40, color=INK)
    q2[1].set_color(AMBER); q2[3].set_color(AMBER)
    q2.next_to(Tr, RIGHT, buff=0.35)
    return dict(tk=tk, q=q, Ur=Ur, Vr=Vr, Tr=Tr, Ul=Ul, Vl=Vl, nums=nums, q2=q2)


class F14(Base):
    """S8.1 Q: five equations, two unknowns. Three rows of five cells and the target."""

    def construct(self):
        L = layout()
        tk, q = L["tk"], L["q"]
        self.add(tk)
        self.play(FadeIn(q.box, shift=1.2 * RIGHT), Write(q.body), run_time=1.0)
        self.at("1.68s")
        self.play(FadeIn(VGroup(L["Ul"], L["Ur"]), shift=0.15 * UP), run_time=0.45)
        self.at("2.24s")
        self.play(FadeIn(VGroup(L["Vl"], L["Vr"]), shift=0.15 * UP), run_time=0.45)
        self.at("2.96s")
        self.play(FadeIn(L["nums"]), run_time=0.4)
        self.at("5.28s")
        self.play(FadeIn(L["Tr"], shift=0.15 * UP), run_time=0.6)
        self.at("7.44s")
        self.play(Write(L["q2"]), run_time=0.8)
        r = self.ring()
        self.at("s1")
        self.play(FadeIn(r), run_time=0.4)
        self.countdown()
        self.finish()
