import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

A3, B3, C3, C3up = (2, 1, 0), (-1, 2, 0), (1, 3, 0), (1, 3, 2)
assert tuple(a + b for a, b in zip(A3, B3)) == C3


class F21(Base3D):
    """S6.3 Three in a plane, or not: the camera tips edge-on to a plane (showpiece: move_camera)."""

    def construct(self):
        self.set_camera_orientation(phi=65 * DEGREES, theta=-45 * DEGREES, zoom=1.12)
        ax = ThreeDAxes(x_range=[-1.5, 4, 1], y_range=[-1.5, 4.5, 1], z_range=[-1, 3.5, 1],
                        x_length=4.4, y_length=4.8, z_length=3.6,
                        axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False, "include_tip": False})
        ax.shift(-ax.c2p(0, 0, 0) + np.array([0.9, 0, -1.7]))
        o = ax.c2p(0, 0, 0)

        def a3(p, color):
            return Arrow3D(o, ax.c2p(*p), color=color, thickness=0.025, height=0.28, base_radius=0.09)

        lbl = {}
        def lab(name, p, color, off=None):
            m = X(name, color=color, size=38)
            m.move_to(ax.c2p(*p) + (0.35 * OUT + 0.1 * RIGHT if off is None else off))
            return m

        self.at("0.24s")
        self.play(Create(ax), run_time=0.7)
        arrs = [a3(A3, RED), a3(B3, RED), a3(C3, RED)]
        labs = [lab("A", A3, RED), lab("B", B3, RED), lab("C", C3, RED)]
        self.add_fixed_orientation_mobjects(*labs)
        for l in labs:
            self.remove(l)
        fe = VGroup(mixed("for example: ", r"$A = (2, 1, 0),\ B = (-1, 2, 0),$", size=20, color=DIM, slant=ITALIC),
                    X(r"C = (1, 3, 0) = A + B", size=29, color=DIM)).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
        fe.move_to([-6.45 + fe.width / 2, 2.75, 0])
        self.add_fixed_in_frame_mobjects(fe)
        self.remove(fe)
        self.at("2.32s")
        self.play(*[Create(a) for a in arrs], *[FadeIn(l) for l in labs], FadeIn(fe), run_time=0.9)
        patch = Polygon(ax.c2p(-1.5, -0.4, 0), ax.c2p(2.7, -0.4, 0), ax.c2p(2.7, 3.6, 0), ax.c2p(-1.5, 3.6, 0))
        patch.set_stroke(RED, 1.5, opacity=0.6).set_fill(RED, 0.16)
        self.at("3.84s")
        self.play(FadeIn(patch), run_time=0.5)
        # the showpiece: edge-on
        cap = T("edge-on: no depth", size=28, color=RED).move_to([4.2, 1.0, 0])
        self.add_fixed_in_frame_mobjects(cap)
        self.remove(cap)
        self.at("4.48s")
        # the eye drops to the plane's height, so perspective shows it as a true line
        self.move_camera(phi=90 * DEGREES, frame_center=np.array([0, 0, ax.c2p(0, 0, 0)[2]]), run_time=1.1,
                         added_anims=[FadeIn(cap)])
        # s1: lift C out
        self.at("s1")
        Cup = a3(C3up, RED)
        Clab = lab("C", C3up, RED)
        self.move_camera(phi=65 * DEGREES, frame_center=ORIGIN, run_time=1.2,
                         added_anims=[Transform(arrs[2], Cup), labs[2].animate.move_to(Clab.get_center()), FadeOut(cap)])
        drop = DashedLine(ax.c2p(*C3up), ax.c2p(*C3), dash_length=0.08).set_stroke(DIM, 2)
        self.add(drop)
        fe2 = mixed("lifted: ", r"$C = (1, 3, 2)$", size=20, color=DIM, slant=ITALIC).next_to(fe, DOWN, buff=0.12, aligned_edge=LEFT)
        self.add_fixed_in_frame_mobjects(fe2)
        self.remove(fe2)
        self.at("7.28s")
        self.move_camera(theta=-85 * DEGREES, run_time=1.1,
                         added_anims=[FadeOut(patch), FadeIn(fe2)] + [a.animate.set_color(BLUE) for a in arrs]
                         + [l.animate.set_color(BLUE) for l in labs])
        # s2: four in R^3
        self.at("s2")
        self.play(*[FadeOut(m) for m in arrs + labs + [drop, fe, fe2]], run_time=0.5)
        eq = X(r"2", r"E_1", r"+", r"4", r"E_2", r"+", r"3", r"E_3", r"-", r"(2, 4, 3)", r"=", r"0", size=42, color=INK)
        for i in (0, 3, 6):
            eq[i].set_color(AMBER)
        for i in (1, 4, 7, 9):
            eq[i].set_color(BLUE)
        eq.move_to([-3.35, 1.9, 0])
        head = mixed("any four vectors in ", r"$\mathbb{R}^3$", " are dependent", size=24, color=DIM)
        head.next_to(eq, DOWN, buff=0.25)
        self.add_fixed_in_frame_mobjects(eq, head)
        self.remove(eq, head)
        self.at("9.08s")
        self.play(FadeIn(head), run_time=0.6)
        E = [a3((1, 0, 0), BLUE), a3((0, 1, 0), BLUE), a3((0, 0, 1), BLUE)]
        El = [lab("E_1", (1, 0, 0), BLUE), lab("E_2", (0, 1, 0), BLUE, off=0.45 * RIGHT + 0.1 * OUT), lab("E_3", (0, 0, 1), BLUE)]
        self.add_fixed_orientation_mobjects(*El)
        for l in El:
            self.remove(l)
        self.at("12.40s")
        self.play(*[Create(a) for a in E], *[FadeIn(l) for l in El],
                  FadeIn(eq[1]), FadeIn(eq[2]), FadeIn(eq[4]), FadeIn(eq[5]), FadeIn(eq[7]), run_time=0.5)
        tgt = [a3((2, 0, 0), BLUE), a3((0, 4, 0), BLUE), a3((0, 0, 3), BLUE)]
        tl = [lab("2E_1", (2, 0, 0), BLUE), lab("4E_2", (0, 4, 0), BLUE, off=0.55 * LEFT + 0.1 * OUT), lab("3E_3", (0, 0, 3), BLUE)]
        self.add_fixed_orientation_mobjects(*tl)
        self.remove(*tl)
        self.play(*[Transform(a, b) for a, b in zip(E, tgt)], *[ReplacementTransform(l, m) for l, m in zip(El, tl)],
                  FadeIn(eq[0]), FadeIn(eq[3]), FadeIn(eq[6]), run_time=self.fit(0.7, "13.68s"))
        W = a3((2, 4, 3), "#8fc0ff")
        guides = VGroup(DashedLine(ax.c2p(2, 0, 0), ax.c2p(2, 4, 0)), DashedLine(ax.c2p(0, 4, 0), ax.c2p(2, 4, 0)),
                        DashedLine(ax.c2p(2, 4, 0), ax.c2p(2, 4, 3))).set_stroke(DIM, 1.6)
        Wl = lab("(2, 4, 3)", (2, 4, 3), "#8fc0ff")
        self.add_fixed_orientation_mobjects(Wl)
        self.remove(Wl)
        self.at("13.68s")
        self.play(Create(guides), Create(W), FadeIn(Wl), FadeIn(eq[8]), FadeIn(eq[9]), run_time=0.8)
        self.at("14.72s")
        self.play(FadeIn(eq[10]), FadeIn(eq[11]), run_time=0.4)
        self.finish()
