import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def column(vals, color=BLUE, w=0.7, h=0.6, size=26):
    c = Cells(vals, size=size, color=PAPER, w=w, h=h, gap=0.08, stroke=color)
    return c.arrange(DOWN, buff=0.08)


def layout():
    tk = toolkit2().dock()
    q = QCard(mixed("Show that every vector in ", r"$\mathbb{R}^3$", " is a combination of", size=26, color=INK),
              X(r"U_1 = (1, 0, 0),\quad U_2 = (1, 1, 0),\quad U_3 = (1, 1, 1).", size=38, color=INK))
    cols = VGroup(column(["1", "0", "0"]), column(["1", "1", "0"]), column(["1", "1", "1"])).arrange(RIGHT, buff=0.35)
    cols.move_to([-3.2, -0.75, 0])
    names = VGroup(*[X(f"U_{i+1}", size=36, color=BLUE).next_to(c, UP, buff=0.15) for i, c in enumerate(cols)])
    tgt = column(["$x_1$", "$x_2$", "$x_3$"], color=AMBER)
    tgt.move_to([0.6, -0.75, 0])
    tcap = note("every vector", size=22).next_to(tgt, UP, buff=0.15)
    return dict(tk=tk, q=q, cols=cols, names=names, tgt=tgt, tcap=tcap)


class F10(Base):
    """S6.1 Q: a staircase reaches everything. Three columns; the zeros dim to a triangle of ones."""

    def construct(self):
        L = layout()
        tk, q, cols, names = L["tk"], L["q"], L["cols"], L["names"]
        self.add(tk)
        self.play(FadeIn(q.box, shift=1.2 * RIGHT), Write(q.body[0]), FadeIn(q.body[1]), run_time=1.2)
        self.at("2.16s")
        self.play(FadeIn(L["tgt"], shift=0.2 * LEFT), FadeIn(L["tcap"]), run_time=0.6)
        for i, key in enumerate(["6.24s", "8.08s", "9.84s"]):
            self.at(key)
            self.play(FadeIn(cols[i], shift=0.2 * DOWN), FadeIn(names[i]), run_time=0.45)
        zeros = VGroup(cols[0][1][1], cols[0][2][1], cols[1][2][1])
        zbox = VGroup(cols[0][1][0], cols[0][2][0], cols[1][2][0])
        self.at("10.69s")
        self.play(zeros.animate.set_opacity(0.25), zbox.animate.set_stroke(opacity=0.3), run_time=0.5)
        r = self.ring()
        self.at("s1")
        self.play(FadeIn(r), run_time=0.4)
        self.countdown()
        self.finish()
