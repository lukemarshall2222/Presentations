import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

F_AT = lambda t: -200 * t          # f along the x axis (Appendix A, 10)
assert F_AT(-0.5) == 100 and F_AT(0.5) == -100


class Pic:
    """The x axis with the input arrow and its output bar standing over the input point."""

    def __init__(self, O, sx, sy, half=1.0):
        self.O, self.sx, self.sy = np.array(O, dtype=float), sx, sy
        self.axis = Line(self.O + half * sx * LEFT * 1.25, self.O + half * sx * RIGHT * 1.25).set_stroke(AXIS, 2.5)
        self.ticks = VGroup(*[VGroup(Line(self.x(t) + 0.08 * UP, self.x(t) + 0.08 * DOWN).set_stroke(AXIS, 2),
                                     N(lab, size=20, color=PAPER).next_to(self.x(t), DOWN, buff=0.15).shift(0.42 * t * 2 * RIGHT))
                              for t, lab in ((-0.5, "-0.5"), (0, "0"), (0.5, "0.5"))])
        self.arrow = vec(self.x(0), self.x(-0.5), color=BLUE, width=6, tip=0.22)
        self.bar = Rectangle(width=0.36, height=100 * sy).set_stroke(LILAC, 2).set_fill(LILAC, 0.5)
        self.bar.move_to(self.x(-0.5) + 50 * sy * UP)
        self.barl = X(r"f(-0.5, 0) = 100", size=30, color=LILAC).next_to(self.bar, UP, buff=0.12)

    def x(self, t):
        return self.O + t * self.sx * RIGHT


def question():
    box = qbox()
    pic = Pic([-1.6, -1.3, 0], 3.4, 0.022)
    tag = note("f linear", size=22, color=INK).next_to(pic.axis, RIGHT, buff=0.2)
    spot = Circle(radius=0.1).set_stroke(AMBER, 3).move_to(pic.x(0.5))
    q = X(r"f(0.5, 0) = ?", size=34, color=AMBER).next_to(spot, UP, buff=0.45)
    l1 = qline(r"$f$ is linear and $f(-0.5, 0) = 100$. Find $f(0.5, 0)$.", size=28, y=2.3)
    return dict(box=box, pic=pic, tag=tag, spot=spot, q=q, l1=l1)


class F23(Base):
    """S11.1 Q: one value, one sign. An input with its output standing over it as a bar; its mirror spot waits."""

    def construct(self):
        Q = question()
        p = Q["pic"]
        self.add(Q["box"])
        self.play(slide_in(Q["box"]), run_time=0.6)
        self.at("1.76s")
        self.play(Create(p.axis), FadeIn(p.ticks), FadeIn(Q["tag"]), FadeIn(Q["l1"]), run_time=0.6)
        self.at("3.20s")
        self.play(GrowArrow(p.arrow), run_time=0.5)
        self.at("5.08s")
        self.play(GrowFromEdge(p.bar, DOWN), FadeIn(p.barl), run_time=0.6)
        self.at("7.28s")
        self.play(Create(Q["spot"]), FadeIn(Q["q"]), run_time=0.5)
        self.pause_beat()
        self.finish()
