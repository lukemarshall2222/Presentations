import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc

A3 = 2 * math.pi / 5          # where cos 2a = cos 3a: the bow tie's last stop, kept for S2.2
assert abs(math.cos(2 * A3) - math.cos(3 * A3)) < 1e-12


def cos_axes():
    """Axes for cos(cx) at the right: x in [0, 3.2], y in [-2, 1.5]."""
    ax = axes((0, 3.2), (-2, 1.5), 5.2, 3.3, center=[1.05, 0.14, 0], origin=(0, 0))
    return ax


def slope_angle(ax, s):
    xu = ax.x_length / 3.2
    yu = ax.y_length / 3.5
    return math.atan(s * yu / xu)


def bowtie(P, th, L=1.1, op=0.16):
    """Two lines through P at angles +th and -th, and the two wedges between them (left and right)."""
    u1 = np.array([math.cos(th), math.sin(th), 0])
    u2 = np.array([math.cos(th), -math.sin(th), 0])
    l1 = Line(P - L * u1, P + L * u1).set_stroke(AMBER, 3)
    l2 = Line(P - L * u2, P + L * u2).set_stroke(AMBER, 3)
    wr = Polygon(P, P + L * u1, P + L * u2).set_stroke(width=0).set_fill(AMBER, op)
    wl = Polygon(P, P - L * u1, P - L * u2).set_stroke(width=0).set_fill(AMBER, op)
    return VGroup(VGroup(wl, wr), l1, l2)


class F03(Base):
    """S2.1 Q: fill in the tolerances. The slope fact as a bow tie the graph never leaves."""

    def construct(self):
        cd = qc.q1()
        self.at(0)
        self.play(FadeIn(cd, shift=0.6 * RIGHT), run_time=0.6)

        ax = cos_axes()
        gr = ax.plot(lambda x: math.cos(2 * x), x_range=[0, 3.2], color=AMBER, stroke_width=4)
        gl = X(r"\cos 2x", color=AMBER, size=30).move_to(ax.c2p(1.95, 1.25))
        cl = note("c = 2").next_to(gl, DOWN, buff=0.08)
        self.at("1.52s")
        self.play(Create(ax), Create(gr), FadeIn(gl), FadeIn(cl), run_time=1.0)

        th = slope_angle(ax, 2)
        a1 = 0.6
        P = ax.c2p(a1, math.cos(2 * a1))
        bt = bowtie(P, th)
        flat = VGroup(Line(P - 1.1 * RIGHT, P + 1.1 * RIGHT), Line(P - 1.1 * RIGHT, P + 1.1 * RIGHT)).set_stroke(AMBER, 3)
        pd = dot(P, AMBER, 0.07)
        self.at("3.84s")
        self.add(flat, pd)
        self.play(Rotate(flat[0], th, about_point=P), Rotate(flat[1], -th, about_point=P), run_time=0.45)
        self.remove(flat)
        bt[0].set_opacity(0)
        self.add(bt)
        self.play(bt[0].animate.set_fill(AMBER, 0.16), run_time=0.25)

        # the bow tie slides along the curve; the graph stays inside it
        tr = Dot(P, radius=0.07, color=AMBER)
        self.remove(pd)
        self.add(tr)
        bt.add_updater(lambda m: m.move_to(tr.get_center()))
        a2 = 2.5
        p1 = ax.plot(lambda x: math.cos(2 * x), x_range=[a1, a2])
        p2 = ax.plot(lambda x: math.cos(2 * x), x_range=[A3, a2])
        p2.reverse_points()
        self.at("4.64s")
        self.play(MoveAlongPath(tr, p1), run_time=0.9, rate_func=smooth)
        self.play(MoveAlongPath(tr, p2), run_time=0.8, rate_func=smooth)
        bt.clear_updaters()

        self.at("7.52s")
        self.play(LaggedStart(*[Indicate(s, color=AMBER, scale_factor=1.35) for s in cd.parts["slots"]], lag_ratio=0.3),
                  run_time=1.0)

        ring = self.ring()
        self.at("8.88s")
        self.play(FadeIn(ring), run_time=0.3)
        self.countdown()
        self.finish()
