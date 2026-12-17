import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from fractions import Fraction as Fr

VECS = [r"(\tfrac35,\ \tfrac45)", r"(\cos\theta,\ \sin\theta)", r"(\sqrt{0.8},\ \sqrt{0.2})", r"(0.8,\ 0.2)"]
assert Fr(3, 5) ** 2 + Fr(4, 5) ** 2 == 1 and Fr(8, 10) + Fr(2, 10) == 1 and Fr(8, 10) ** 2 + Fr(2, 10) ** 2 == Fr(17, 25)


def vcard(k, tex):
    t = X(tex, size=34, color=BLUE)
    lab = T(f"({'abcd'[k]})", size=22, color=DIM)
    b = RoundedRectangle(corner_radius=0.14, width=2.1, height=1.25).set_stroke(SLATE, 1.8).set_fill(GRID, 1)
    lab.move_to(b.get_corner(UL) + np.array([0.28, -0.22, 0]))
    t.move_to(b.get_center() + 0.12 * DOWN)
    if t.width > 1.9:
        t.scale_to_fit_width(1.9)
    return VGroup(b, lab, t)


def question():
    box = qbox()
    head = qline("Here are four vectors.", size=28, y=2.3)
    cards = VGroup(*[vcard(k, t) for k, t in enumerate(VECS)]).arrange(RIGHT, buff=0.3).move_to([(QX0 + QX1) / 2, 0.6, 0])
    icon = VGroup(Circle(radius=0.32).set_stroke(TEAL, 2.5), Line(ORIGIN, 0.32 * RIGHT).set_stroke(TEAL, 2.5),
                  Dot(ORIGIN, radius=0.04, color=TEAL))
    qtxt = M("Which have length $1$?", size=30, color=INK)
    qq = VGroup(qtxt, icon).arrange(RIGHT, buff=0.35).move_to([(QX0 + QX1) / 2, -1.3, 0])
    return dict(box=box, head=head, cards=cards, qq=qq)


class F28(Base):
    """S14.1 Q: which are unit vectors? Four vectors dealt onto the card from a stack."""

    def construct(self):
        Q = question()
        self.add(Q["box"])
        self.play(slide_in(Q["box"]), run_time=0.6)
        self.at("1.68s")
        self.play(FadeIn(Q["head"]), run_time=0.4)
        stack = VGroup(*[c.copy().move_to([-1.7 + 0.05 * k, -2.2 + 0.05 * k, 0]) for k, c in enumerate(Q["cards"])])
        self.play(FadeIn(stack, shift=0.2 * UP), run_time=0.3)
        self.at("2.36s")
        self.play(LaggedStart(*[ReplacementTransform(s, c) for s, c in zip(stack, Q["cards"])], lag_ratio=0.15), run_time=1.0)
        self.at("4.48s")
        self.play(FadeIn(Q["qq"]), run_time=0.4)
        self.pause_beat()
        self.finish()
