import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

PAIRS = [((1, 1, 1, 1, 1), (-1, -1, -1, -1, -1)), ((1, 1, 1, 1), (-1, -1, -1, 3)), ((1, 1, 1), (-1, 2, -1))]
DOTS = [sum(a * b for a, b in zip(u, v)) for u, v in PAIRS]
assert DOTS == [-5, 0, 0]
PY = [1.25, -0.15, -1.55]
RX0 = -5.7
CW, CH, GAP = 0.7, 0.48, 0.08


def pair(i):
    u, v = PAIRS[i]
    r1 = Cells(u, size=24, color=PAPER, w=CW, h=CH, gap=GAP, stroke=BLUE)
    r2 = Cells(v, size=24, color=PAPER, w=CW, h=CH, gap=GAP, stroke=LILAC)
    g = VGroup(r1, r2).arrange(DOWN, buff=0.08, aligned_edge=LEFT)
    g.move_to([RX0, PY[i], 0], aligned_edge=LEFT)
    return g


def layout():
    tk = toolkit3().dock()
    q = QCard(T("Which pairs are orthogonal?", size=26, color=INK))
    pairs = VGroup(*[pair(i) for i in range(3)])
    labs = VGroup(*[T(f"({c})", size=24, color=DIM).next_to(p[0], LEFT, buff=0.22) for c, p in zip("abc", pairs)])
    tags = VGroup()
    for p in pairs:
        br = Brace(p, RIGHT, buff=0.12, color=SLATE)
        t = mixed("dot product ", r"$= 0\ ?$", size=24, color=TEAL).next_to(br, RIGHT, buff=0.1)
        tags.add(VGroup(br, t))
    return dict(tk=tk, q=q, pairs=pairs, labs=labs, tags=tags)


class F29(Base):
    """S16.1 Q: orthogonal or not. Three pairs, five, four and three cells wide."""

    def construct(self):
        L = layout()
        tk, q = L["tk"], L["q"]
        self.add(tk)
        self.play(FadeIn(q.box, shift=1.2 * RIGHT), Write(q.body), run_time=1.0)
        self.at("2.80s")
        self.play(LaggedStart(*[FadeIn(VGroup(l, p), shift=0.15 * DOWN) for l, p in zip(L["labs"], L["pairs"])],
                              lag_ratio=0.25), run_time=0.7)
        self.at("3.52s")
        self.play(LaggedStart(*[FadeIn(t) for t in L["tags"]], lag_ratio=0.15), run_time=0.6)
        r = self.ring()
        self.at("s1")
        self.play(FadeIn(r), run_time=0.4)
        self.countdown()
        self.finish()
