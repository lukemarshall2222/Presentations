import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


def p2_card():
    head = T("Describe in polar coordinates:", size=24, color=INK)
    la = mixed("(a) the ", "open", " unit disk  ", "$x^2 + y^2 < 1$", size=24, color=INK)
    lb = mixed("(b) the open first quadrant  ", r"$x > 0,\ y > 0$", size=24, color=INK)
    g = qcard(head, la, lb, buff=0.42, width=7.2)
    g.move_to([QX + g.width / 2, 0.6, 0])
    g.la, g.lb = la, lb
    return g


class F05(Base):
    """S3.1 Q: a disk and a quadrant. The edges a set leaves out, drawn as dashes. Pause beat 2."""

    def construct(self):
        card_ = p2_card()
        self.at("0.00s")
        self.play(FadeIn(card_, shift=0.6 * RIGHT), run_time=0.6)
        word = card_.la[1]
        ul = Line(word.get_corner(DL) + 0.06 * DOWN, word.get_corner(DR) + 0.06 * DOWN).set_stroke(BLUE, 3)
        self.at("2.32s")
        self.play(Create(ul), word.animate.set_color(BLUE), run_time=0.4)
        # the open disk: a pale fill, its edge drawn as dashes chasing once round
        c1 = np.array([1.9, card_.la.get_y() + 0.1, 0])
        R = 0.62
        disk = Circle(radius=R).set_stroke(width=0).set_fill(BLUE, 0.22).move_to(c1)
        ring = DashedVMobject(Circle(radius=R).move_to(c1), num_dashes=26).set_stroke(BLUE, 3)
        self.at("3.04s")
        self.play(FadeIn(disk), Create(ring, rate_func=linear), run_time=0.9)
        # the open quadrant: two edges drawn dashed outward from a hollow corner dot
        c2 = np.array([3.4, card_.lb.get_y() - 0.65, 0])
        L = 1.25
        quad = Polygon(c2, c2 + L * RIGHT, c2 + L * RIGHT + L * UP, c2 + L * UP).set_stroke(width=0).set_fill(BLUE, 0.22)
        e1 = DashedLine(c2, c2 + L * RIGHT, dash_length=0.1).set_stroke(BLUE, 3)
        e2 = DashedLine(c2, c2 + L * UP, dash_length=0.1).set_stroke(BLUE, 3)
        corner = hollow_dot(c2, color=BLUE, r=0.07)
        self.at("4.72s")
        self.play(FadeIn(quad), FadeIn(corner), Create(e1), Create(e2), run_time=0.8)
        tag = X(r"r = \,?,\quad \theta = \,?", size=34, color=DIM).next_to(card_, DOWN, buff=0.3).align_to(card_, LEFT).shift(0.3 * RIGHT)
        self.at("5.72s")
        self.play(FadeIn(tag), run_time=0.5)
        self.ask("s1")
        self.finish()
