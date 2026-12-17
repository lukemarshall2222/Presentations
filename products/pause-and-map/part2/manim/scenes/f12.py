import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc

R = 1.15          # the unit radius, in scene units
HH = 1.45         # half-height of the drawn cylinder
PHI, THETA = 68 * DEGREES, -52 * DEGREES
SX = 3.25         # the axis sits this far right of the screen centre


def right_vec(theta):
    return np.array([-math.sin(theta), math.cos(theta), 0])


def off_for(theta, up=0.0):
    """World shift that puts the z axis SX to the right of the screen centre for this camera azimuth."""
    return SX * right_vec(theta) + np.array([0, 0, up])


def axes3():
    ax = ThreeDAxes(x_range=[-1.7, 1.7, 1], y_range=[-1.7, 1.7, 1], z_range=[-1.75, 1.75, 1],
                    x_length=3.4 * R, y_length=3.4 * R, z_length=3.5 * R,
                    axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False, "include_tip": False})
    ax.shift(-ax.c2p(0, 0, 0))
    return ax


def wall(h=HH, n_rule=10):
    """The dashed wall: rings and rulings that fade toward both ends."""
    g = VGroup()
    for z, op in ((0, 0.9), (0.5, 0.8), (-0.5, 0.8), (1.0, 0.5), (-1.0, 0.5), (h, 0.25), (-h, 0.25)):
        c = Circle(radius=R).set_stroke(TEAL, 2, opacity=op).shift(z * OUT)
        g.add(DashedVMobject(c, num_dashes=36))
    for k in range(n_rule):
        a = k * TAU / n_rule
        p = R * np.array([math.cos(a), math.sin(a), 0])
        for z0, z1, op in ((-0.6, 0.6, 0.6), (0.6, h, 0.3), (-h, -0.6, 0.3)):
            g.add(DashedLine(p + z0 * OUT, p + z1 * OUT, dash_length=0.1).set_stroke(TEAL, 1.6, opacity=op))
    return g


def cylinder(h=HH):
    c = Cylinder(radius=R, height=2 * h, direction=OUT, resolution=(1, 32), show_ends=False,
                 fill_color=BLUE, fill_opacity=0.12, checkerboard_colors=False, stroke_width=0)
    return c


class F12(Base3D):
    """S6.1 Q: an open cylinder. The floor disk extruded along the free z into a cylinder with a dashed wall."""

    def fixed(self, *ms):
        self.add_fixed_in_frame_mobjects(*ms)
        self.remove(*ms)

    def construct(self):
        self.set_camera_orientation(phi=PHI, theta=THETA)
        O = off_for(THETA, -0.1)
        cd = qc.q4()
        self.fixed(cd)
        self.at(0)
        self.play(FadeIn(cd, shift=0.6 * RIGHT), run_time=0.6)

        ax = axes3().shift(O)
        labs = [X(s, color=DIM, size=30) for s in "xyz"]
        labs[0].move_to(ax.c2p(1.95, 0, 0)); labs[1].move_to(ax.c2p(0, 1.95, 0)); labs[2].move_to(ax.c2p(0, 0, 1.95))
        self.add_fixed_orientation_mobjects(*labs)
        self.remove(*labs)
        self.at("1.76s")
        self.play(Create(ax), *[FadeIn(l) for l in labs], run_time=0.8)

        circ = Circle(radius=R).set_stroke(TEAL, 3).shift(O)
        self.at("3.76s")
        self.play(Create(circ), run_time=0.7)
        disk = Circle(radius=R).set_stroke(width=0).set_fill(BLUE, 0.3).shift(O)
        dc = DashedVMobject(Circle(radius=R).set_stroke(TEAL, 3), num_dashes=36).shift(O)
        ni = VGroup(X(r"x^2 + y^2 = 1", color=DIM, size=28), note("not included", size=20)).arrange(RIGHT, buff=0.15)
        ni.move_to([0.4, -1.55, 0])
        self.fixed(ni)
        self.at("5.68s")
        self.play(FadeIn(disk), FadeOut(circ), FadeIn(dc), FadeIn(ni), run_time=0.5)

        # the disk extruded up and down: z is free
        cyl = cylinder().shift(O)
        wl = wall().shift(O)
        cyl.save_state(); wl.save_state()
        cyl.stretch(0.002, 2); wl.stretch(0.002, 2)
        zf = note("z is free", size=22, color=INK).move_to([5.7, 1.9, 0])
        self.fixed(zf)
        self.at("6.24s")
        self.add(cyl, wl)
        self.remove(dc)
        self.play(Restore(cyl), Restore(wl), disk.animate.set_fill(BLUE, 0.12), FadeIn(zf), run_time=1.2)
        op = T("open?", size=24, color=DIM).next_to(cd, DOWN, buff=0.25).align_to(cd, LEFT).shift(0.2 * RIGHT)
        self.fixed(op)
        self.at("8.48s")
        self.play(FadeIn(op), run_time=0.4)

        ring = self.ring()
        self.fixed(ring)
        self.at("s1")
        self.play(FadeIn(ring), run_time=0.3)
        self.countdown()
        self.finish()
