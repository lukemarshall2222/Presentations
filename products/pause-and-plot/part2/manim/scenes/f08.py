import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def rules(size=38):
    R = [X(r"\text{(a)}\quad", "V + W = W + V", size=size, color=INK),
         X(r"\text{(b)}\quad", "(V + U) + W = V + (U + W)", size=size, color=INK),
         X(r"\text{(c)}\quad", "c", "(U + V) =", "c", "U +", "c", "V", size=size, color=INK),
         X(r"\text{(d)}\quad", "(", "c", "+", "d", ")U =", "c", "U +", "d", "U", size=size, color=INK)]
    for i in (1, 3, 5):
        R[2][i].set_color(AMBER)
    for i in (2, 4, 6, 8):
        R[3][i].set_color(AMBER)
    for r in R:
        r[0].set_color(DIM)
    return R


def layout():
    tk = toolkit2().dock()
    head = mixed("$U, V, W$", " in ", r"$\mathbb{R}^n$", ";  ", "$c, d$", " numbers", size=24, color=DIM)
    q = QCard(mixed("Show that these four rules hold for vectors with ", "$n$", " entries:", size=26, color=INK),
              head, *rules(), buff=0.22)
    R = q.body[2:]
    tx = R[1].get_right()[0] + 0.6
    plus = VGroup(*[T("+", size=28, color=DIM).move_to([tx, r.get_center()[1], 0], aligned_edge=LEFT) for r in R[:2]])
    times = VGroup(*[X(r"\times c", size=32, color=DIM).move_to([tx, r.get_center()[1], 0], aligned_edge=LEFT)
                     for r in R[2:]])
    return dict(tk=tk, q=q, head=head, plus=plus, times=times)


class F08(Base):
    """S5.1 Q: the rules, n times over. Four rules tagged + and x c."""

    def construct(self):
        L = layout()
        tk, q = L["tk"], L["q"]
        self.add(tk)
        self.play(FadeIn(q.box, shift=1.2 * RIGHT), Write(q.body[0]), run_time=1.0)
        R = q.body[2:]
        self.at("2.08s")
        self.play(LaggedStart(*[FadeIn(r, shift=0.1 * DOWN) for r in R], lag_ratio=0.3), run_time=1.3)
        plus, times = L["plus"], L["times"]
        self.at("3.52s")
        self.play(FadeIn(plus), run_time=0.4)
        self.at("4.08s")
        self.play(FadeIn(times), run_time=0.4)
        self.at("6.08s")
        self.play(FadeIn(q.body[1], shift=0.1 * DOWN), run_time=0.6)
        r = self.ring()
        self.at("s1")
        self.play(FadeIn(r), run_time=0.4)
        self.countdown()
        self.finish()
