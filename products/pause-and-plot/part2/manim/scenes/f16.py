import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def layout():
    tk = toolkit2().dock()
    q = QCard(mixed("Show that this fixed combination of the entries is linear on ", r"$\mathbb{R}^n$", ":",
                    size=26, color=INK))
    l = X(r"\ell(U) =", "c_1", "u_1", "+", r"\cdots", "+", "c_n", "u_n", size=52, color=INK)
    l[1].set_color(AMBER); l[6].set_color(AMBER)
    l.move_to([-2.2, 0.9, 0])
    fixed = note("fixed numbers", size=22, color=AMBER).next_to(VGroup(l[1], l[6]), DOWN, buff=0.18)
    ta = X(r"\text{(a)}\quad", r"\ell(", "t", r"U) =", "t", r"\,\ell(U)", size=44, color=INK)
    tb = X(r"\text{(b)}\quad", r"\ell(U + V) = \ell(U) + \ell(V)", size=44, color=INK)
    ta[2].set_color(AMBER); ta[4].set_color(AMBER)
    ta[0].set_color(DIM); tb[0].set_color(DIM)
    tests = VGroup(ta, tb).arrange(DOWN, buff=0.3, aligned_edge=LEFT).move_to([-2.6, -1.1, 0])
    tnote = mixed("$t$", ": the scaling number", size=22, color=DIM).next_to(ta, RIGHT, buff=0.6)
    tnote[0].set_color(AMBER)
    return dict(tk=tk, q=q, l=l, fixed=fixed, tests=tests, tnote=tnote)


class F16(Base):
    """S9.1 Q: linear functions on R^n. l built term by term; t named apart from the c's."""

    def construct(self):
        L = layout()
        tk, q, l = L["tk"], L["q"], L["l"]
        self.add(tk)
        self.play(FadeIn(q.box, shift=1.2 * RIGHT), Write(q.body), run_time=1.0)
        self.at("2.24s")
        self.play(Write(l[0]), run_time=0.6)
        self.at("4.24s")
        self.play(FadeIn(l[1:3], shift=0.1 * DOWN), run_time=0.4)
        self.at("5.60s")
        self.play(FadeIn(l[3:6], shift=0.1 * DOWN), run_time=0.35)
        self.at("6.00s")
        self.play(FadeIn(l[6:8], shift=0.1 * DOWN), FadeIn(L["fixed"]), run_time=0.5)
        self.at("7.76s")
        self.play(FadeIn(L["tests"], shift=0.15 * UP), FadeIn(L["tnote"]), run_time=0.8)
        r = self.ring()
        self.at("s1")
        self.play(FadeIn(r), run_time=0.4)
        self.countdown()
        self.finish()
