import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *

ANG9 = [30, 150, 270]
pts9 = [np.array([math.cos(math.radians(a)), math.sin(math.radians(a))]) for a in ANG9]
assert np.allclose(sum(pts9), 0)
NAMES = ["U", "V", "W"]


def on_circle(c, r, deg):
    return c + r * np.array([math.cos(math.radians(deg)), math.sin(math.radians(deg)), 0])


def question():
    box = qbox()
    c, r = np.array([1.7, 0.95, 0]), 0.98
    circ = Circle(radius=r).move_to(c).set_stroke(PAPER, 2.5)
    dots = VGroup(*[Dot(on_circle(c, r, a), radius=0.08, color=BLUE) for a in ANG9])
    labs = VGroup(*[X(n, size=32, color=BLUE).move_to(on_circle(c, r + 0.32, a)) for n, a in zip(NAMES, ANG9)])
    cols = [TEAL, AMBER, LILAC]
    arcs = VGroup(*[Arc(radius=r, start_angle=math.radians(a), angle=math.radians(120), arc_center=c).set_stroke(TEAL, 5, opacity=0.8)
                    for a in ANG9])
    tags = VGroup(*[X(r"120^\circ", size=24, color=TEAL).move_to(on_circle(c, r - 0.42, a + 60)) for a in ANG9])
    turn = CurvedArrow(on_circle(c, r + 0.62, 35), on_circle(c, r + 0.62, 145), radius=r + 0.62, color=AMBER, stroke_width=4,
                       tip_length=0.18)
    rd = note("redrawn", size=20).move_to(c + np.array([1.55, -1.05, 0]))
    h1 = qline(r"Three points $U$, $V$, $W$ split the unit", size=26, y=2.3)
    h2 = qline("circle into three equal arcs.", size=26, y=1.75)
    pa = qline(r"(a) A $120^\circ$ turn carries $U + V + W$ to itself: so $U + V + W = 0$.", size=23, y=-0.95)
    pb = qline(r"(b) So $\sin\theta + \sin(\theta + \tfrac{2\pi}{3}) + \sin(\theta + \tfrac{4\pi}{3}) = 0$ for all $\theta$.", size=23, y=-1.75)
    pc = qline(r"(c) $\cos(\theta + \tfrac{2\pi}{n}) + \dots + \cos(\theta + \tfrac{2n\pi}{n}) = 0$, for every $n \geq 2$.", size=23, y=-2.55)
    for m in (pa, pb, pc):
        if m.width > QX1 - QX0 - 0.7:
            m.scale_to_fit_width(QX1 - QX0 - 0.7).align_to([QX0 + 0.4, 0, 0], LEFT)
    return dict(box=box, c=c, r=r, circ=circ, dots=dots, labs=labs, arcs=arcs, tags=tags, turn=turn, rd=rd, h1=h1, h2=h2,
                pa=pa, pb=pb, pc=pc)


class F20(Base):
    """S10.1 Q: three points on a circle. The circle cut into three equal arcs as the cut points land."""

    def construct(self):
        Q = question()
        self.add(Q["box"])
        self.play(slide_in(Q["box"]), run_time=0.6)
        self.at("1.60s")
        self.play(FadeIn(Q["h1"]), FadeIn(Q["h2"]), run_time=0.5)
        self.at("2.96s")
        self.play(Create(Q["circ"]), run_time=0.8)
        self.at("4.08s")
        self.play(FadeIn(Q["dots"], shift=0.2 * DOWN), FadeIn(Q["labs"]), FadeIn(Q["rd"]), run_time=0.35)
        self.at("4.48s")
        self.play(LaggedStart(*[Create(a) for a in Q["arcs"]], lag_ratio=0.3), run_time=0.4)
        self.at("4.88s")
        self.play(FadeIn(Q["tags"]), run_time=0.4)
        self.at("6.48s")
        self.play(Create(Q["turn"]), run_time=0.7)
        self.at("12.00s")
        self.play(FadeIn(Q["pa"]), run_time=0.5)
        self.at("15.04s")
        self.play(FadeIn(Q["pb"]), run_time=0.5)
        self.at("17.36s")
        self.play(FadeIn(Q["pc"]), run_time=0.5)
        self.pause_beat()
        self.finish()
