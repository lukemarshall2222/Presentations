import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import qc

R2 = math.sqrt(2)
U = 1.06                     # one unit of x1, x2, z in scene units
PHI, THETA = 62 * DEGREES, -14 * DEGREES
SX, SY = 1.55, -0.3         # where the origin sits on screen


def right_vec(theta):
    return np.array([-math.sin(theta), math.cos(theta), 0])


def up_vec(phi, theta):
    return np.array([-math.cos(phi) * math.cos(theta), -math.cos(phi) * math.sin(theta), math.sin(phi)])


def P(x1, x2, z=0.0):
    return np.array([x1 * U, x2 * U, z * U])


class F17(Base3D):
    """S8.2 W: a tilted plane over the disk. The device: a ladder of level lines climbing the disk to its last touch."""

    def fixed(self, *ms):
        self.add_fixed_in_frame_mobjects(*ms)
        self.remove(*ms)

    def flab(self, m):
        self.add_fixed_orientation_mobjects(m)
        self.remove(m)
        return m

    def construct(self):
        self.set_camera_orientation(phi=PHI, theta=THETA)
        O = SX * right_vec(THETA) + SY * up_vec(PHI, THETA)
        world = VGroup()

        def W(*ms):
            for m in ms:
                m.shift(O)
                world.add(m)
            return ms[0] if len(ms) == 1 else ms

        ax = ThreeDAxes(x_range=[-2.1, 2.1, 1], y_range=[-2.1, 2.1, 1], z_range=[-1.9, 1.9, 1],
                        x_length=4.2 * U, y_length=4.2 * U, z_length=3.8 * U,
                        axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False, "include_tip": False})
        ax.shift(-ax.c2p(0, 0, 0))
        W(ax)
        labs = [X(s, color=DIM, size=28) for s in ("x_1", "x_2", "z")]
        self.camera.reset_rotation_matrix()

        def scr(p, d=(0, 0)):
            q = self.camera.project_point(p + O)
            return np.array([q[0] + d[0], q[1] + d[1], 0])
        labs[0].move_to(scr(P(2.1, 0), (-0.25, 0))); labs[1].move_to(scr(P(0, 2.1), (0.4, 0.2))); labs[2].move_to(scr(P(0, 0, 1.9), (0, 0.25)))
        self.add_fixed_in_frame_mobjects(*labs)
        floor = W(Circle(radius=R2 * U).set_stroke(BLUE, 2.5).set_fill(BLUE, 0.22))
        self.add(ax, floor)
        cd = qc.q6()
        self.add_fixed_in_frame_mobjects(cd)

        # s1: card to strip; the tilted plane, then cut to the disk
        st = qc.s6()
        self.fixed(st)
        self.play(FadeOut(cd), FadeIn(st), run_time=0.5)
        a, b = 2.15, 1.95
        sheet = W(Polygon(P(-a, -b, -b), P(a, -b, -b), P(a, b, b), P(-a, b, b)).set_stroke(AMBER, 1.2, opacity=0.35).set_fill(AMBER, 0.10))
        zl = X("z = x_2", color=AMBER, size=30).move_to([-1.6, 1.4, 0])
        self.fixed(zl)
        self.at("1.20s")
        self.play(FadeIn(sheet), FadeIn(zl), run_time=0.6)

        graph = W(Surface(lambda u, v: P(R2 * u * math.cos(v), R2 * u * math.sin(v), R2 * u * math.sin(v)),
                          u_range=[0, 1], v_range=[0, TAU], resolution=(4, 24), checkerboard_colors=False,
                          fill_color=AMBER, fill_opacity=0.16, stroke_color=AMBER, stroke_width=0.8, stroke_opacity=0.55))
        rim = W(ParametricFunction(lambda t: P(R2 * math.cos(t), R2 * math.sin(t), R2 * math.sin(t)), t_range=[0, TAU]).set_stroke(AMBER, 3))
        vert = VGroup()
        for k in range(12):
            t = k * TAU / 12
            x1, x2 = R2 * math.cos(t), R2 * math.sin(t)
            if abs(x2) > 0.05:
                vert.add(DashedLine(P(x1, x2, 0), P(x1, x2, x2), dash_length=0.07).set_stroke(AMBER, 1.4, opacity=0.6))
        W(vert)
        tg = note("the graph", size=21, color=AMBER).move_to(scr(P(-0.6, 0.9, 0.9), (-1.0, 0.25)))
        self.fixed(tg)
        self.at("4.04s")
        self.play(FadeOut(sheet), FadeIn(graph), FadeIn(rim), FadeIn(vert), FadeOut(zl), FadeIn(tg), run_time=0.6)

        # s2: the ladder of level chords, lifted to the graph as rungs
        steps = []
        rungs = VGroup()
        for c in (-1, -0.5, 0, 0.5, 1):
            h = math.sqrt(2 - c * c)
            fc = W(Line(P(-h, c, 0), P(h, c, 0)).set_stroke(AMBER, 2, opacity=0.5))
            rg = W(Line(P(-h, c, c), P(h, c, c)).set_stroke(AMBER, 5))
            rungs.add(rg)
            steps.append(Succession(Create(fc, run_time=0.25), TransformFromCopy(fc, rg, run_time=0.3)))
        self.at("6.40s")
        self.play(LaggedStart(*steps, lag_ratio=0.25), run_time=1.2)
        top_f = W(Dot3D(P(0, R2, 0), radius=0.06, color=AMBER))
        top_g = W(Dot3D(P(0, R2, R2), radius=0.09, color=AMBER))
        self.at("7.68s")
        self.play(FadeIn(top_f, scale=2), TransformFromCopy(top_f, top_g), run_time=0.6)
        pl = X(r"(0, \sqrt2)", color=INK, size=28).move_to(scr(P(0, R2, 0), (0.62, -0.22)))
        self.fixed(pl)
        self.at("10.68s")
        self.play(FadeIn(pl), run_time=0.4)
        bar = W(Line(P(0, R2, 0), P(0, R2, R2)).set_stroke(TEAL, 6))
        bl = X(r"\sqrt2", color=TEAL, size=30).move_to(scr(P(0, R2, R2 / 2), (0.42, 0)))
        self.fixed(bl)
        self.at("11.80s")
        self.play(Create(bar), FadeIn(bl), run_time=0.6)

        # s3: max and min
        mx = answer_box(mixed("$\\max f = \\sqrt2$", " at ", "$(0, \\sqrt2)$", size=26, tex_size=36, color=INK))
        mx.move_to([QX + mx.width / 2, 1.45, 0])
        self.fixed(mx)
        self.at("13.28s")
        self.play(FadeIn(mx), run_time=0.5)
        mn = mixed("$\\min f = -\\sqrt2$", " at ", "$(0, -\\sqrt2)$", size=24, tex_size=32, color=DIM)
        mn.move_to([QX + 0.2 + mn.width / 2, 0.55, 0])
        self.fixed(mn)
        self.at("15.36s")
        self.play(FadeIn(mn), run_time=0.4)
        low = W(DashedLine(P(0, -R2, 0), P(0, -R2, -R2), dash_length=0.08).set_stroke(TEAL, 4))
        low_d = W(Dot3D(P(0, -R2, -R2), radius=0.07, color=TEAL))
        self.at("17.60s")
        self.play(Create(low), FadeIn(low_d), run_time=0.6)

        # s4: banner; the rim brightens and the top point is circled
        bn = self.banner("On a closed disk the maximum exists, and here it sits on the edge.")
        self.fixed(bn)
        self.at("s4")
        self.play(FadeIn(bn), run_time=0.5)
        p2 = self.camera.project_point(P(0, R2, R2) + O)
        cc = Circle(radius=0.32).set_stroke(INK, 3).move_to([p2[0], p2[1], 0])
        self.fixed(cc)
        self.at("22.56s")
        self.play(floor.animate.set_stroke(INK, 3.5), Succession(Create(cc, run_time=0.35), FadeOut(cc, run_time=0.25)), run_time=0.6)
        self.finish()
