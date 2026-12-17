import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
from f10 import column

VECS = [(1, 1, 1, 1), (0, 1, 1, 1), (0, 0, 1, 1), (0, 0, 0, 1)]


def layout():
    tk = toolkit2().dock()
    q = QCard(T("Show that these four vectors in ℝ⁴ are", size=26, color=INK), T("independent?", size=26, color=AMBER))
    cols = VGroup(*[column([str(v) for v in vec], w=0.62, h=0.52, size=24) for vec in VECS]).arrange(RIGHT, buff=0.3)
    cols.move_to([-3.0, -0.7, 0])
    names = VGroup(*[X(f"U_{i+1}", size=34, color=BLUE).next_to(c, UP, buff=0.12) for i, c in enumerate(cols)])
    nb = VGroup(X(r"\mathbb{R}^4", size=34, color=DIM), note(": no picture, only the numbers", size=22)).arrange(RIGHT, buff=0.08)
    nb.next_to(cols, RIGHT, buff=0.6).shift(0.3 * UP)
    return dict(tk=tk, q=q, cols=cols, names=names, nb=nb)


class F12(Base):
    """S7.1 Q: a staircase in R^4. Four columns of four; no picture, only the numbers."""

    def construct(self):
        L = layout()
        tk, q, cols = L["tk"], L["q"], L["cols"]
        self.add(tk)
        self.play(FadeIn(q.box, shift=1.2 * RIGHT), Write(q.body[0]), run_time=1.0)
        self.at("2.16s")
        self.play(LaggedStart(*[FadeIn(VGroup(c, n), shift=0.2 * DOWN) for c, n in zip(cols, L["names"])], lag_ratio=0.2),
                  run_time=self.fit(1.2, "3.60s"))
        zs = [(j, i) for j in range(4) for i in range(4) if VECS[j][i] == 0]
        assert len(zs) == 6 and all(i < j for j, i in zs)
        self.at("3.60s")
        self.play(*[cols[j][i][1].animate.set_opacity(0.25) for j, i in zs],
                  *[cols[j][i][0].animate.set_stroke(opacity=0.3) for j, i in zs], run_time=0.3)
        self.play(FadeIn(L["nb"]), run_time=0.4)
        self.at("4.88s")
        self.play(Write(q.body[1]), run_time=0.6)
        r = self.ring()
        self.at("s1")
        self.play(FadeIn(r), run_time=0.4)
        self.countdown()
        self.finish()
