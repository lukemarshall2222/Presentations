import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def layout():
    tk = toolkit3().dock()
    q = QCard(mixed("Use this identity for numbers, ", "$n$", " times, to prove the one for vectors:", size=26, color=INK))
    num = X("(u - v)^2 = u^2 - 2uv + v^2", size=46, color=PAPER).move_to([-6.0, 0.85, 0], aligned_edge=LEFT)
    xn = X(r"\times\, n", size=40, color=DIM).next_to(num, RIGHT, buff=0.5)
    vec = X(r"\|U - V\|^2 = \|U\|^2 + \|V\|^2 - 2\,U\cdot V", size=46, color=INK).move_to([-6.0, -0.55, 0],
                                                                                           aligned_edge=LEFT)
    tag = mixed("prove, in ", r"$\mathbb{R}^n$", size=24, color=DIM, slant=ITALIC).next_to(vec, DOWN, buff=0.25,
                                                                                         aligned_edge=LEFT)
    return dict(tk=tk, q=q, num=num, xn=xn, vec=vec, tag=tag)


class F31(Base):
    """S17.1 Q: one identity, n times."""

    def construct(self):
        L = layout()
        tk, q = L["tk"], L["q"]
        self.add(tk)
        self.play(FadeIn(q.box, shift=1.2 * RIGHT), Write(q.body), run_time=1.0)
        self.at("2.40s")
        self.play(Write(L["num"]), run_time=0.9)
        self.at("5.20s")
        self.play(FadeIn(L["xn"], shift=0.1 * LEFT), run_time=0.4)
        self.at("7.00s")
        self.play(Write(L["vec"]), FadeIn(L["tag"]), run_time=self.fit(1.0, "s1"))
        r = self.ring()
        self.at("s1")
        self.play(FadeIn(r), run_time=0.4)
        self.countdown()
        self.finish()
