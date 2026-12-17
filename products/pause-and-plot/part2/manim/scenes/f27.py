import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

VS = [(1, 2, 0, 0, -2), (-2, 1, 2, 0, 0), (0, -2, 1, 0, 2)]
E4 = (0, 0, 0, 1, 0)
assert all(sum(a * e for a, e in zip(v, E4)) == 0 for v in VS)
assert [k for k in range(5) if all(v[k] == 0 for v in VS)] == [3]

CW, CH, GAP = 0.8, 0.56, 0.12
RX = -2.6


def row(vals, color=PAPER, stroke=SLATE):
    return Cells(vals, size=26, color=color, w=CW, h=CH, gap=GAP, stroke=stroke)


def layout():
    tk = toolkit3().dock()
    q = QCard(mixed("Find a vector ", "$W$", " in ", r"$\mathbb{R}^5$", " orthogonal to all three of these:",
                    size=26, color=INK))
    rows = VGroup(*[row(v) for v in VS])
    for r, y in zip(rows, (0.95, 0.25, -0.45)):
        r.move_to([RX, y, 0])
    w = row(["?"] * 5, color=DIM, stroke=TEAL).move_to([RX, -1.6, 0])
    wl = named("W", w, color=TEAL, size=38)
    nums = VGroup(*[N(str(i + 1), size=20, color=DIM).next_to(w[i], DOWN, buff=0.1) for i in range(5)])
    br = Brace(rows, RIGHT, buff=0.2, color=SLATE)
    tag = X(r"\cdot\,W = 0", size=40, color=TEAL).next_to(br, RIGHT, buff=0.15)
    return dict(tk=tk, q=q, rows=rows, w=w, wl=wl, nums=nums, br=br, tag=tag)


class F27(Base):
    """S15.1 Q: perpendicular to three vectors in R^5."""

    def construct(self):
        L = layout()
        tk, q = L["tk"], L["q"]
        self.add(tk)
        self.play(FadeIn(q.box, shift=1.2 * RIGHT), Write(q.body), run_time=1.0)
        self.at("2.28s")
        self.play(FadeIn(VGroup(L["w"], L["wl"]), shift=0.15 * UP), run_time=0.45)
        self.at("2.80s")
        self.play(LaggedStart(*[FadeIn(n) for n in L["nums"]], lag_ratio=0.15), run_time=0.6)
        self.at("4.24s")
        self.play(GrowFromCenter(L["br"]), FadeIn(L["tag"]), run_time=0.5)
        self.at("5.60s")
        self.play(LaggedStart(*[FadeIn(r, shift=0.15 * DOWN) for r in L["rows"]], lag_ratio=0.2),
                  run_time=self.fit(1.0, "s1"))
        r = self.ring()
        self.at("s1")
        self.play(FadeIn(r), run_time=0.4)
        self.countdown()
        self.finish()
