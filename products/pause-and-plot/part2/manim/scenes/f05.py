import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *


def chip(letter, color=SLATE):
    c = Circle(radius=0.34).set_stroke(color, 2).set_fill(GRID, 1)
    return VGroup(c, X(letter, size=40, color=INK).move_to(c))


def bin_(name, color):
    g = X(name, "=", "(", r"\ \cdot\ ", ",", r"\ \cdot\ ", ")", size=44, color=INK)
    g[0].set_color(color)
    g[1].set_color(DIM)
    return g


def layout():
    tk = toolkit1().dock()
    q = QCard(mixed("Put two of the variables in a vector ", "$U$", " and the other two in ", "$V$", ",", size=26, color=INK),
              mixed("so that ", "$f$", " is a bilinear function ", "$b(U, V)$", ".", size=26, color=INK))
    f = X("f(p, q, r, s)", "=", "q", "r", "+", "3", "r", "p", "-", "s", "p", size=56, color=INK)
    f[5].set_color(AMBER)
    f.move_to([-1.6, 0.7, 0])
    chips = VGroup(*[chip(c) for c in "pqrs"]).arrange(RIGHT, buff=0.55).move_to([-1.6, -0.55, 0])
    bins = VGroup(bin_("U", BLUE), bin_("V", LILAC)).arrange(RIGHT, buff=1.2).move_to([-1.6, -1.75, 0])
    return dict(tk=tk, q=q, f=f, chips=chips, bins=bins)


class F05(Base):
    """S3.1 Q: sort four variables. The four letters drop out as chips beside two empty bins."""

    def construct(self):
        L = layout()
        tk, q, f, chips, bins = L["tk"], L["q"], L["f"], L["chips"], L["bins"]
        self.add(tk)
        self.play(FadeIn(q.box, shift=1.2 * RIGHT), Write(q.body[0]), run_time=0.9)
        self.at("1.92s")
        self.play(Write(f[0:2]), run_time=0.8)
        self.at("4.00s")
        self.play(FadeIn(f[2:4], shift=0.1 * DOWN), run_time=0.4)
        self.at("4.96s")
        self.play(FadeIn(f[4:8], shift=0.1 * DOWN), run_time=0.5)
        self.at("6.80s")
        self.play(FadeIn(f[8:11], shift=0.1 * DOWN), run_time=0.5)
        src = {"p": f[0][2], "q": f[0][4], "r": f[0][6], "s": f[0][8]}
        self.at("8.56s")
        self.play(LaggedStart(*[TransformFromCopy(src[c], ch) for c, ch in zip("pqrs", chips)], lag_ratio=0.12),
                  run_time=1.0)
        self.at("10.24s")
        self.play(FadeIn(bins, shift=0.15 * UP), run_time=0.6)
        self.at("12.56s")
        self.play(Write(q.body[1]), run_time=0.9)
        r = self.ring()
        self.at("s1")
        self.play(FadeIn(r), run_time=0.4)
        self.countdown()
        self.finish()
