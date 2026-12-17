import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

from fractions import Fraction as Fr


def machine(center, w=3.2, h=1.8):
    m = Machine(label=r"\ell", w=w, h=h).move_to(center)
    return m


def cells_in(vals, size=24):
    c = Cells(vals, size=size, h=0.5)
    return VGroup(c, c.brackets())


def feed(scene, m, vals, start, out=None, out_to=None, rt=0.5):
    """A two-cell input slides into the slot; optionally a value drops from the chute to out_to."""
    c = cells_in(vals).move_to(start)
    scene.play(FadeIn(c, shift=0.3 * RIGHT), run_time=0.2)
    scene.play(c.animate.move_to(m.slot_pt()).scale(0.2).set_opacity(0), run_time=rt)
    scene.remove(c)


def question():
    box = qbox()
    head = qline(r"Find a linear function $\L{\ell}$ from $\mathbb{R}^2$ to $\mathbb{R}$ with", size=26, y=2.3)
    m = machine([-0.3, 0.35, 0])
    q = X("?", size=64, color=LILAC).move_to(m.side())
    r1 = X(r"\ell(1, 2) =", "3", size=40, color=INK).move_to([-4.2, -1.55, 0])
    r2 = X(r"\ell(2, 3) =", "5", size=40, color=INK).move_to([-4.2, -2.3, 0])
    for r in (r1, r2):
        r[0][0].set_color(LILAC); r[1].set_color(LILAC)
    return dict(box=box, head=head, m=m, q=q, r1=r1, r2=r2)


class F08(Base):
    """S4.1 Q: a linear function from two values. The Linear Machine's debut, fed twice, nothing yet on its side."""

    def construct(self):
        Q = question()
        self.add(Q["box"])
        self.play(slide_in(Q["box"]), run_time=0.6)
        self.at("1.52s")
        self.play(FadeIn(Q["head"]), run_time=0.4)
        self.at("2.00s")
        self.play(FadeIn(Q["m"], scale=0.9), FadeIn(Q["q"]), run_time=0.6)
        m = Q["m"]
        start = m.slot_pt() + 2.0 * LEFT
        for key_in, key_out, vals, r in (("3.76s", "4.76s", (1, 2), Q["r1"]), ("5.68s", "6.56s", (2, 3), Q["r2"])):
            self.at(key_in)
            feed(self, m, vals, start, rt=0.4)
            out = r[1].copy().move_to(m.out_pt() + 0.25 * RIGHT)
            self.at(key_out)
            self.play(FadeIn(out, shift=0.3 * DOWN), run_time=0.25)
            self.play(ReplacementTransform(out, r[1]), FadeIn(r[0]), run_time=0.45)
        self.pause_beat()
        self.finish()
