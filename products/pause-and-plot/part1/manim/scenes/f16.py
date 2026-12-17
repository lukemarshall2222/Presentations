import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from fractions import Fraction as Fr

a7, b7 = Fr(11, 8), Fr(7, 8)
assert a7 + 3 * b7 == 4 and 3 * a7 + b7 == 5


def eq_tex(size=48):
    e = X("(4, 5)", "=", "a", "(1, 3)", "+", "b", "(3, 1)", size=size, color=INK)
    e[2].set_color(AMBER); e[5].set_color(AMBER)
    return e


def question():
    box = qbox()
    head = qline(r"Write it as a system of two equations for $\A{a}$ and $\A{b}$.", size=26, y=2.3)
    e = eq_tex().move_to([-1.7, 1.1, 0])
    slots = VGroup()
    for k, y in enumerate((-0.4, -1.4)):
        s = X(r"\underline{\qquad\quad}", "=", r"\underline{\quad}", size=48, color=SLATE).move_to([-1.7, y, 0])
        tag = T(f"equation {k + 1}", size=20, color=DIM).next_to(s, LEFT, buff=0.5)
        slots.add(VGroup(s, tag))
    return dict(box=box, head=head, e=e, slots=slots)


class F16(Base):
    """S8.1 Q: a vector equation as a system. One equation above two empty equation slots."""

    def construct(self):
        Q = question()
        self.add(Q["box"])
        self.play(slide_in(Q["box"]), run_time=0.6)
        self.at("1.60s")
        self.play(FadeIn(Q["head"]), run_time=0.4)
        self.at("2.48s")
        self.play(Write(Q["e"]), run_time=0.9)
        self.at("3.84s")
        self.play(LaggedStart(*[FadeIn(s, shift=0.15 * UP) for s in Q["slots"]], lag_ratio=0.3), run_time=0.6)
        self.at("5.60s")
        self.play(Indicate(Q["e"][2], color=AMBER, scale_factor=1.5), run_time=0.5)
        self.at("6.16s")
        self.play(Indicate(Q["e"][5], color=AMBER, scale_factor=1.5), run_time=0.5)
        self.pause_beat()
        self.finish()
