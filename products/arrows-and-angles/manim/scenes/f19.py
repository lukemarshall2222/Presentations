import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F19(Base3D):
    """S6.1 Longer lists: the 3-D picture falls away while the list keeps going.
    ThreeDScene with a fixed camera (phi 65, theta -45); the camera does not move."""

    def fixed(self, *ms):
        self.add_fixed_in_frame_mobjects(*ms)
        self.remove(*ms)

    def construct(self):
        U = np.array([3, 7, 6, 9, 4])
        V = np.array([2, 7, 0, 1, -5])
        R = 2 * U + 3 * V
        assert list(2 * U) == [6, 14, 12, 18, 8] and list(3 * V) == [6, 21, 0, 3, -15]
        assert list(R) == [12, 35, 12, 21, -7]

        self.set_camera_orientation(phi=65 * DEGREES, theta=-45 * DEGREES)
        ax = ThreeDAxes(x_range=[0, 4, 1], y_range=[0, 4, 1], z_range=[0, 3, 1], x_length=3.2, y_length=3.2,
                        z_length=2.4, axis_config={"color": AXIS, "stroke_width": 2.5, "include_tip": False})
        ax.shift(-ax.c2p(0, 0, 0) + np.array([0.6, 0.6, -1.0]))
        labs = VGroup(*[X(s, color=DIM, size=34) for s in ("x", "y", "z")])
        labs[0].rotate(PI / 2, RIGHT).move_to(ax.c2p(4.4, 0, 0))
        labs[1].rotate(PI / 2, RIGHT).move_to(ax.c2p(0, 4.4, 0))
        labs[2].rotate(PI / 2, RIGHT).move_to(ax.c2p(0, 0, 3.4))
        for l in labs:
            l.rotate(45 * DEGREES, OUT)
        P = ax.c2p(2, 3, 2)
        self.add(ax, labs)

        row = Cells(["2", "3", "2"], size=28, h=0.64).move_to([-3.9, 2.25, 0])
        fe = note("for example").next_to(row, DOWN, buff=0.15)
        self.fixed(row, fe)
        self.at("2.56s")
        self.play(FadeIn(row), FadeIn(fe), run_time=0.6)
        dot3 = Dot3D(P, radius=0.09, color=BLUE)
        foot = ax.c2p(2, 3, 0)
        guides = VGroup(DashedLine(P, foot), DashedLine(foot, ax.c2p(2, 0, 0)), DashedLine(foot, ax.c2p(0, 3, 0)))
        guides.set_stroke(SLATE, 2)
        self.at("3.80s")
        self.play(FadeIn(dot3), Create(guides), run_time=0.7)
        arr = Arrow3D(ax.c2p(0, 0, 0), P, color=BLUE, thickness=0.02, height=0.25, base_radius=0.07)
        self.at("4.64s")
        self.play(GrowFromPoint(arr, ax.c2p(0, 0, 0)), run_time=0.8)

        # s1: a list of n numbers
        gen = Cells(["$u_1$", "$u_2$", "$u_3$", "$\\dots$", "$u_n$"], size=28, h=0.64, w=row.cw)
        gen.move_to(row, aligned_edge=LEFT)
        self.fixed(gen)
        self.at("6.88s")
        # a cross-fade, not a morph: a morph's in-between pieces are not fixed in frame and would show in 3-D
        self.play(FadeOut(row), FadeIn(VGroup(*gen[:3])), FadeOut(fe), run_time=0.5)
        self.play(GrowFromEdge(gen[3], LEFT), GrowFromEdge(gen[4], LEFT), run_time=0.6)
        rn = X(r"\in \mathbb{R}^n", color=INK, size=42).next_to(gen, RIGHT, buff=0.25)
        self.fixed(rn)
        self.at("8.72s")
        self.play(Write(rn), run_time=0.7)
        pic = Group(ax, labs, dot3, guides, arr)
        self.at("13.92s")
        self.play(FadeOut(pic, shift=1.8 * IN), run_time=1.2)
        top = VGroup(gen, rn)
        self.at("16.40s")
        self.play(top.animate.move_to([0, 2.35, 0]), run_time=0.8)

        # s2: two of this, plus three of that
        cu = Cells([str(v) for v in U], size=28, h=0.62, w=1.3)
        cv = Cells([str(v) for v in V], size=28, h=0.62, w=cu.cw)
        cu.move_to([0.4, 1.2, 0])
        cv.move_to([0.4, 0.35, 0])
        a2 = X("2", color=AMBER, size=46).next_to(cu, LEFT, buff=0.35)
        a3 = X("+\\,3", color=AMBER, size=46).next_to(cv, LEFT, buff=0.35).align_to(a2, RIGHT)
        self.fixed(cu, cv, a2, a3)
        self.at("18.00s")
        self.play(FadeIn(a2), FadeIn(cu, shift=0.2 * DOWN), run_time=0.7)
        self.at("20.16s")
        self.play(FadeIn(a3), FadeIn(cv, shift=0.2 * DOWN), run_time=0.7)

        # s3: entry by entry
        res = Cells([str(v) for v in R], size=28, h=0.62, w=cu.cw, stroke=AMBER).move_to([0.4, -1.15, 0])
        for c in res:
            c[1].set_opacity(0)
        eqs = X("=", color=DIM, size=46).next_to(res, LEFT, buff=0.35).align_to(a2, RIGHT)
        work = VGroup()
        for i in range(5):
            a, b = 2 * U[i], 3 * V[i]
            s = f"{a} + {b}" if b >= 0 else f"{a} - {-b}"
            work.add(N(s, size=18, color=DIM).next_to(res[i], UP, buff=0.14))
        self.fixed(res, eqs, work)
        self.play(FadeIn(VGroup(*[c[0] for c in res])), FadeIn(eqs), run_time=0.2)
        for i, w in enumerate(("21.60s", "22.36s", "23.36s", "24.08s", "24.96s")):
            self.at(w)
            res[i][1].set_opacity(1)
            self.play(FadeIn(work[i], shift=0.1 * DOWN), FadeIn(res[i][1], shift=0.15 * DOWN), run_time=0.45)

        # s4: k-dimensional planes
        kp = X("U", "+", "t_1", "U_1", "+", r"\dots", "+", "t_k", "U_k", color=INK, size=46)
        for i in (0, 3, 8):
            kp[i].set_color(BLUE)
        kp[2].set_color(AMBER); kp[7].set_color(AMBER)
        kp.move_to([-2.6, -2.25, 0])
        self.fixed(kp)
        self.at("27.04s")
        self.play(Write(kp), run_time=1.0)
        c1 = mixed("a ", "$k$", "-dimensional plane", size=24, color=INK, buff=0.03).next_to(kp, DOWN, buff=0.18)
        self.fixed(c1)
        self.at("31.52s")
        self.play(FadeIn(c1), run_time=0.6)
        hyp = mixed("$k = n - 1$", ": a hyperplane", size=24, color=INK, buff=0.05).move_to([3.4, -2.25, 0])
        self.fixed(hyp)
        self.at("35.12s")
        self.play(FadeIn(hyp), run_time=0.6)
        self.finish()
