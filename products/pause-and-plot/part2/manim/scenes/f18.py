import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

VS = [(1, 1, 1), (1, 2, 3), (3, 2, 1)]


def layout():
    tk = toolkit2().dock()
    q = QCard(T("Show that these three vectors are", size=26, color=INK), T("dependent?", size=26, color=RED))
    rows = VGroup(*[Cells(v, size=28, color=PAPER, w=0.7, h=0.62, stroke=BLUE) for v in VS]).arrange(DOWN, buff=0.25)
    rows.move_to([-2.6, -0.55, 0])
    return dict(tk=tk, q=q, rows=rows)


class F18(Base):
    """S10.1 Q: spot the dependence. Three rows set as read."""

    def construct(self):
        L = layout()
        tk, q, rows = L["tk"], L["q"], L["rows"]
        self.add(tk)
        self.play(FadeIn(q.box, shift=1.2 * RIGHT), Write(q.body[0]), run_time=1.0)
        for r, key in zip(rows, ("2.08s", "3.36s", "4.88s")):
            self.at(key)
            self.play(FadeIn(r, shift=0.15 * UP), run_time=0.45)
        self.at("6.24s")
        self.play(Write(q.body[1]), run_time=0.6)
        r = self.ring()
        self.at("s1")
        self.play(FadeIn(r), run_time=0.4)
        self.countdown()
        self.finish()
