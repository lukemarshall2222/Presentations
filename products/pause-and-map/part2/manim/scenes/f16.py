import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc

R2 = math.sqrt(2)


class F16(Base):
    """S8.1 Q: the highest point of a tilted disk. The floor disk swept out by its radius."""

    def construct(self):
        cd = qc.q6()
        self.at(0)
        self.play(FadeIn(cd, shift=0.6 * RIGHT), run_time=0.6)
        u = 1.12
        C = np.array([3.4, 0.3, 0])
        ax = VGroup(Line(C + 2.0 * u * LEFT, C + 2.0 * u * RIGHT), Line(C + 1.75 * u * DOWN, C + 1.75 * u * UP)).set_stroke(AXIS, 2.2)
        al = VGroup(X("x_1", color=DIM, size=28).next_to(ax[0], RIGHT, buff=0.1), X("x_2", color=DIM, size=28).next_to(ax[1], UP, buff=0.08))
        self.play(FadeIn(ax), FadeIn(al), run_time=0.5)
        nt = note("f reads off this coordinate", size=19, color=AMBER).next_to(al[1], LEFT, buff=0.2)
        self.at("3.76s")
        self.play(ax[1].animate.set_stroke(AMBER, 3.5), al[1].animate.set_color(AMBER), FadeIn(nt), run_time=0.5)

        r = R2 * u
        rad = Line(C, C + r * RIGHT).set_stroke(TEAL, 4)
        sec = Sector(radius=r, angle=1e-3, arc_center=C).set_stroke(width=0).set_fill(BLUE, 0.28)

        def sweep(m, a):
            m.become(Sector(radius=r, angle=max(a, 1e-3) * TAU, arc_center=C).set_stroke(width=0).set_fill(BLUE, 0.28))
        self.at("5.12s")
        self.add(sec, rad)
        self.play(Rotate(rad, TAU, about_point=C), UpdateFromAlphaFunc(sec, sweep), run_time=0.95, rate_func=linear)
        rim = Circle(radius=r).set_stroke(BLUE, 2.5).move_to(C)
        rl = X(r"\sqrt2", color=TEAL, size=30).next_to(rad.get_center(), DOWN, buff=0.1)
        self.at("6.08s")
        self.play(FadeIn(rl), FadeIn(rim), run_time=0.4)
        mx = T("max?", size=22, color=DIM).move_to(C + np.array([0.55, r + 0.25, 0]))
        self.at("7.68s")
        self.play(FadeIn(mx), run_time=0.4)

        ring = self.ring()
        self.at("s1")
        self.play(FadeIn(ring), run_time=0.3)
        self.countdown()
        self.finish()
