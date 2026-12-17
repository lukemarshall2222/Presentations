import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import f11
from f11 import p4_cols

# phi = 2pi/3 -> z = rho cos phi < 0: the cone opens downward; (iv): z < 0 and outside the unit ball
assert math.cos(2 * PI / 3) < 0 and abs(math.degrees(2 * PI / 3) - 120) < 1e-9
PH2 = 2 * PI / 3
CAM_PHI, CAM_TH = 70 * DEGREES, -50 * DEGREES


class F12(Base3D):
    """S6.2 W: four matches. One 3-D view carved four ways: a ball, a cone swept by a turning line,
    a half-space swept by a swinging door, a half-ball scooped out."""

    def lab3(self, tex, pt, color=INK, size=30):
        m = X(tex, color=color, size=size).move_to(pt)
        self.add_fixed_orientation_mobjects(m)
        self.remove(m)
        return m

    def construct(self):
        f11.SHAPES = ["a half-space", "an open ball", "a cone surface", "a half-space, minus\nthe unit ball"]
        left, socks, right = p4_cols(fsize=32, tsize=20, row_h=0.95, gap=0.8)
        cols = VGroup(left, socks, right).move_to([QX + 0.2, 0.55, 0], aligned_edge=LEFT)
        st = strip("Problem 4: match the four formulas to the four shapes")
        dk = sph_dock()
        self.add_fixed_in_frame_mobjects(cols, st, dk)
        U = 1.25
        ax, axl, f = axes3(L=2.0, unit=U, shift=screen_vec(3.7, 0.15))
        O = f((0, 0, 0))
        for l in axl:
            self.add_fixed_orientation_mobjects(l)
        self.add(ax)
        right_v = np.array([-math.sin(CAM_TH), math.cos(CAM_TH), 0])
        up_v = np.array([-math.cos(CAM_PHI) * math.cos(CAM_TH), -math.cos(CAM_PHI) * math.sin(CAM_TH), math.sin(CAM_PHI)])

        def link(k, j):
            a = socks[k].get_center()
            b = right[j].get_left() + 0.08 * LEFT
            if len(right[j][1]) > 1:
                b = np.array([b[0], right[j][1][0].get_center()[1], 0])
            ln = Line(a, b).set_stroke(LILAC, 3)
            dt = Dot(a, radius=0.09, color=LILAC)
            self.add_fixed_in_frame_mobjects(ln, dt)
            self.remove(ln, dt)
            return AnimationGroup(Create(ln), FadeIn(dt), right[j].animate.set_color(LILAC), left[k].animate.set_color(LILAC))

        # s1: rho < 1, the open ball
        ball_in = Sphere(center=O, radius=U * 0.98, resolution=(8, 16)).set_fill(BLUE, 0.12).set_stroke(width=0)
        ball = Sphere(center=O, radius=U, resolution=(10, 20)).set_fill(opacity=0).set_stroke(TEAL, 1.0, opacity=0.35)
        on = self.fix(note("open: the sphere itself is left out").move_to([3.6, -2.55, 0]))
        self.at("2.40s")
        self.play(FadeIn(ball_in), FadeIn(ball), FadeIn(on), run_time=0.8)
        self.at("4.32s")
        self.play(link(0, 1), run_time=0.6)

        # s2: phi = 2pi/3, a cone opening downward, swept by a turning line
        self.at("s2")
        self.play(FadeOut(ball_in), FadeOut(ball), FadeOut(on), run_time=0.6)
        Lc = 1.6
        gen = Line(O, f(sph(Lc, PH2, 0))).set_stroke(AMBER, 4)
        self.at("6.16s")
        self.play(Create(gen), run_time=0.6)
        arc = ParametricFunction(lambda t: f(sph(0.55, t, 0)), t_range=[0, PH2]).set_stroke(TEAL, 4)
        al = self.lab3(r"120^\circ", f(sph(0.95, PH2 / 2, 0)) + 0.15 * OUT, color=TEAL, size=30)
        self.at("8.68s")
        self.play(Create(arc), FadeIn(al), run_time=0.6)
        cone = Surface(lambda u, v: f(sph(u, PH2, v)), u_range=[0, Lc], v_range=[0, TAU], resolution=(5, 28))
        cone.set_fill(AMBER, 0.08).set_stroke(AMBER, 1.0, opacity=0.55)
        self.at("10.40s")
        self.play(Rotate(gen, TAU, axis=OUT, about_point=O), Create(cone), run_time=1.0)
        self.at("12.40s")
        self.play(link(1, 2), run_time=0.6)

        # s3: 0 < theta < pi, a half-space swept by a swinging door
        H0, H1, R = -1.1, 1.4, 1.5
        door = Polygon(f((0, 0, H0)), f((R, 0, H0)), f((R, 0, H1)), f((0, 0, H1))).set_stroke(BLUE, 2).set_fill(BLUE, 0.25)
        self.at("13.44s")
        self.play(FadeOut(cone), FadeOut(gen), FadeOut(arc), FadeOut(al), FadeIn(door), run_time=self.fit(0.45, "13.92s", margin=0))
        start = DashedVMobject(door.copy().set_fill(opacity=0), num_dashes=40).set_stroke(BLUE, 2)
        end = start.copy().rotate(PI, axis=OUT, about_point=O)
        swept = VGroup(
            Surface(lambda u, v: f((R * math.cos(v), R * math.sin(v), u)), u_range=[H0, H1], v_range=[0, PI], resolution=(4, 16))
            .set_fill(BLUE, 0.06).set_stroke(BLUE, 0.8, opacity=0.3),
            *[Sector(radius=R * U, angle=PI, arc_center=ORIGIN).set_stroke(width=0).set_fill(BLUE, 0.1).shift(f((0, 0, h)))
              for h in (H0, H1)])
        self.add(start)
        self.at("13.92s")
        self.play(Rotate(door, PI, axis=OUT, about_point=O), FadeIn(swept), run_time=1.2)
        self.add(end)
        ya = Arrow3D(O, f((0, 2.0, 0)), color=BLUE, thickness=0.012, height=0.2, base_radius=0.06)
        yl = self.lab3("y > 0", f((0, 2.0, 0.35)), color=BLUE)
        self.at("15.92s")
        self.play(FadeOut(door), Create(ya), FadeIn(yl), run_time=0.6)
        self.at("17.52s")
        self.play(link(2, 0), run_time=self.fit(0.6, "s4"))

        # s4: rho > 1 and phi > pi/2: under the floor, outside the unit ball
        self.at("s4")
        self.play(FadeOut(VGroup(swept, start, end, ya)), FadeOut(yl), run_time=0.5)
        sil = ParametricFunction(lambda t: O + U * (math.cos(t) * right_v + math.sin(t) * up_v), t_range=[0, TAU])
        sil_d = DashedVMobject(sil, num_dashes=44).set_stroke(RED, 2.5)
        self.at("19.28s")
        self.play(Create(sil_d), run_time=0.7)
        F = 1.3
        floor = Polygon(f((-F, -F, 0)), f((F, -F, 0)), f((F, F, 0)), f((-F, F, 0))).set_stroke(SLATE, 2).set_fill(SLATE, 0.08)
        under = VGroup(*[Polygon(*[f(p) for p in face]).set_stroke(BLUE, 0.8, opacity=0.4).set_fill(BLUE, 0.07) for face in [
            [(-F, -F, -0.9), (F, -F, -0.9), (F, F, -0.9), (-F, F, -0.9)],
            [(-F, -F, 0), (F, -F, 0), (F, -F, -0.9), (-F, -F, -0.9)],
            [(F, -F, 0), (F, F, 0), (F, F, -0.9), (F, -F, -0.9)]]])
        self.at("21.04s")
        self.play(Create(floor), FadeIn(under), run_time=0.8)
        half = Surface(lambda u, v: f(sph(1.0, u, v)), u_range=[PI / 2, PI], v_range=[0, TAU], resolution=(6, 20))
        half.set_fill(BLUE, 0.35).set_stroke(BLUE, 0.8, opacity=0.6)
        self.add(half)
        bowl = VGroup(ParametricFunction(lambda t: f((math.cos(t), math.sin(t), 0)), t_range=[0, TAU]),
                      ParametricFunction(lambda t: O + U * (math.cos(t) * right_v + math.sin(t) * up_v), t_range=[PI, TAU]))
        bowl_d = VGroup(*[DashedVMobject(b, num_dashes=30).set_stroke(RED, 2.5) for b in bowl])
        self.at("24.00s")
        self.play(FadeOut(half, shift=0.8 * IN), FadeOut(sil_d), FadeIn(bowl_d), run_time=self.fit(0.9, "24.96s"))
        self.at("24.96s")
        self.play(link(3, 3), run_time=0.6)

        # s5: the takeaway
        bn = self.fix(banner("Each spherical coordinate, fixed or bounded,", "cuts space along its own kind of surface.", size=20, right=2.05))
        self.at("s5")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.at("31.20s")
        self.play(dk.rows[2].animate.set_color(AMBER), run_time=self.fit(0.5, 32.0))
        self.finish()
