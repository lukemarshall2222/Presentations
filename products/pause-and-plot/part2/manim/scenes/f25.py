import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

MC = np.array([4.55, 0.35, 0])


def machine():
    m = Machine(r"U\cdot V", slots=2, w=2.6, h=2.6).move_to(MC)
    m.label.move_to(m.body.get_top() + 0.36 * DOWN + 0.1 * RIGHT)
    boxes = VGroup(*[Square(0.3).set_stroke(INK, 2).move_to(s.get_center() + 0.55 * RIGHT) for s in m.slots])
    m.boxes = boxes
    return m


def layout():
    tk = toolkit3().dock()
    l0 = mixed("Show that ", r"$b(U, V) = U\cdot V$", " on ", r"$\mathbb{R}^n$", " is", size=26, color=INK)
    l1 = T("(a)  bilinear", size=26, color=INK)
    l2 = T("(b)  symmetric", size=26, color=INK)
    q = QCard(l0, l1, l2)
    return dict(tk=tk, q=q, m=machine())


class F25(Base):
    """S14.1 Q: the dot product in R^n. The two-slot machine returns, relabelled U.V."""

    def construct(self):
        L = layout()
        tk, q, m = L["tk"], L["q"], L["m"]
        l0, l1, l2 = q.body
        self.add(tk)
        self.play(FadeIn(q.box, shift=1.2 * RIGHT), FadeIn(l0[0]), run_time=0.9)
        self.at("2.32s")
        self.play(Write(l0[1:]), FadeIn(m, shift=0.3 * LEFT), run_time=0.9)
        self.play(LaggedStart(*[Create(b) for b in m.boxes], lag_ratio=0.3), run_time=0.5)
        self.at("4.48s")
        self.play(FadeIn(l1, shift=0.1 * DOWN), run_time=0.45)
        self.at("5.44s")
        self.play(FadeIn(l2, shift=0.1 * DOWN), run_time=0.45)
        r = self.ring()
        self.at("s1")
        self.play(FadeIn(r), run_time=0.4)
        self.countdown()
        self.finish()
