import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

TX = -6.0
TARGETS = [r"|a| \le |a - b| + |b|", r"|a| - |b| \le |a - b|", r"\big|\,|a| - |b|\,\big| \le |a - b|",
           r"\big|\,\|X\| - \|Y\|\,\big| \le \|X - Y\|"]


def layout():
    tk = toolkit3().dock()
    l0 = T("Use the triangle inequality", size=26, color=INK)
    l1 = X(r"|a + b| \le |a| + |b|", r"\qquad", r"\|U + V\| \le \|U\| + \|V\|", size=36, color=TEAL)
    l2 = T("to prove:", size=26, color=INK)
    q = QCard(l0, l1, l2, buff=0.16)
    labs = VGroup(*[T(f"({c})", size=24, color=DIM) for c in "abcd"])
    ts = VGroup(*[X(t, size=38, color=INK) for t in TARGETS])
    for l, t, y in zip(labs, ts, (0.55, -0.05, -0.65, -1.4)):
        l.move_to([TX, y, 0], aligned_edge=LEFT)
        t.next_to(l, RIGHT, buff=0.3)
    br = Brace(ts[:3], RIGHT, buff=0.3, color=SLATE)
    nb = note("numbers", size=22).next_to(br, RIGHT, buff=0.12)
    vt = mixed("vectors in ", r"$\mathbb{R}^n$", size=22, color=DIM, slant=ITALIC).next_to(ts[3], RIGHT, buff=0.4)
    return dict(tk=tk, q=q, labs=labs, ts=ts, br=br, nb=nb, vt=vt)


class F40(Base):
    """S21.1 Q: the reverse triangle inequality."""

    def construct(self):
        L = layout()
        tk, q = L["tk"], L["q"]
        l0, l1, l2 = q.body
        self.add(tk)
        self.play(FadeIn(q.box, shift=1.2 * RIGHT), FadeIn(l0), run_time=0.9)
        self.at("3.12s")
        self.play(Write(l1), FadeIn(l2), run_time=0.9)
        self.at("5.28s")
        self.play(LaggedStart(*[FadeIn(VGroup(l, t), shift=0.1 * DOWN) for l, t in zip(L["labs"], L["ts"])],
                              lag_ratio=0.25), run_time=self.fit(1.0, "6.28s"))
        self.at("6.28s")
        self.play(GrowFromCenter(L["br"]), FadeIn(L["nb"]), run_time=0.5)
        self.at("7.76s")
        self.play(FadeIn(L["vt"]), run_time=0.4)
        r = self.ring()
        self.at("s1")
        self.play(FadeIn(r), run_time=0.4)
        self.countdown()
        self.finish()
