import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

assert tuple(np.array([1, 2, 0]) + 1 * np.array([2, 3, 4])) == (3, 5, 4)
PHI, THETA = 68, -40


def cell(s, color, w=0.72):
    t = X(s, color=color, size=36)
    box = RoundedRectangle(corner_radius=0.1, width=w, height=0.64).set_stroke(color, 2).set_fill(GRID, 1)
    return VGroup(box, t.move_to(box))


class F13(Base3D):
    """S4.1 One in, many out: curves. Showpiece: TracedPath (a point rides the helix, its shadow rides the floor)."""

    def construct(self):
        self.set_camera_orientation(phi=PHI * DEGREES, theta=THETA * DEGREES)
        tc = cell("t", BLUE).move_to([-5.7, 2.35, 0])
        self.add_fixed_in_frame_mobjects(tc)
        self.remove(tc)
        self.at("0.48s")
        self.play(FadeIn(tc), run_time=0.4)
        outs = VGroup(*[cell(v, AMBER) for v in "xyz"]).arrange(RIGHT, buff=0.1).move_to([-3.5, 2.35, 0])
        ar0 = Arrow(tc.get_right(), outs.get_left(), buff=0.12, color=LILAC, stroke_width=4, tip_length=0.18)
        self.add_fixed_in_frame_mobjects(outs, ar0)
        self.remove(outs, ar0)
        self.at("2.00s")
        self.play(GrowArrow(ar0), FadeIn(outs, shift=0.2 * RIGHT), run_time=0.5)
        iv = NumberLine(x_range=[0, 4 * PI, PI], length=3.6, include_tip=False, stroke_width=3, color=BLUE, tick_size=0.07)
        iv.move_to([-4.4, 1.05, 0])
        ivl = VGroup(X("0", color=BLUE, size=28).next_to(iv.n2p(0), DOWN, buff=0.12),
                     X(r"4\pi", color=BLUE, size=28).next_to(iv.n2p(4 * PI), DOWN, buff=0.12))
        mk = Triangle(color=AMBER).set_fill(AMBER, 1).set_stroke(width=0).scale(0.1).rotate(PI)
        mk.next_to(iv.n2p(0), UP, buff=0.02)
        mkl = X("t", color=AMBER, size=28).next_to(mk, UP, buff=0.04)
        self.add_fixed_in_frame_mobjects(iv, ivl, mk, mkl)
        self.remove(iv, ivl, mk, mkl)
        self.at("4.56s")
        self.play(Create(iv), FadeIn(ivl), FadeIn(mk), FadeIn(mkl), run_time=0.6)

        ax = ThreeDAxes(x_range=[-1.5, 4, 1], y_range=[-1.5, 6, 1], z_range=[-1, 13, 1], x_length=3.8, y_length=5.2,
                        z_length=4.6, axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False,
                                                   "include_tip": False})
        ax.shift(-ax.c2p(0, 0, 0) + world_offset(PHI, THETA, 1.5, -2.05))
        P = ax.c2p
        z0 = P(0, 0, 0)[2]
        zu = ax.z_axis.unit_size
        labs = VGroup(X("x", color=DIM, size=30).move_to(P(4.4, 0, 0)), X("y", color=DIM, size=30).move_to(P(0, 6.4, 0)),
                      X("z", color=DIM, size=30).move_to(P(0, 0, 13.5)))
        self.add_fixed_orientation_mobjects(*labs)
        self.remove(*labs)
        da = VGroup(DashedLine([-2.4, 1.05, 0], [-0.4, 1.05, 0], dash_length=0.1).set_stroke(LILAC, 3),
                    Arrow([-0.45, 1.05, 0], [-0.2, 1.05, 0], buff=0, color=LILAC, stroke_width=3, tip_length=0.18,
                          max_tip_length_to_length_ratio=1))
        dl = mixed("$t \\mapsto$", " a point in space", size=24, color=LILAC, tex_size=34).next_to(da, DOWN, buff=0.14).shift(0.5 * RIGHT)
        self.add_fixed_in_frame_mobjects(da, dl)
        self.remove(da, dl)
        self.at("7.04s")
        self.play(Create(ax), FadeIn(labs), Create(da), FadeIn(dl), run_time=0.8)

        # s1: the helix, traced
        hf = X(r"(\cos t,\ \sin t,\ t)", color=INK, size=42).move_to([-4.3, -0.35, 0])
        self.add_fixed_in_frame_mobjects(hf)
        self.remove(hf)
        self.at("s1")
        self.play(Write(hf), run_time=0.9)
        helix = ParametricFunction(lambda t: P(math.cos(t), math.sin(t), t), t_range=[0, 4 * PI, 0.05])
        pt = Dot3D(P(1, 0, 0), radius=0.09, color=BLUE)
        sh = Dot3D(P(1, 0, 0), radius=0.06, color=SLATE)
        sh.add_updater(lambda m: m.move_to(np.array([pt.get_center()[0], pt.get_center()[1], z0])))
        tr = TracedPath(pt.get_center, stroke_color=BLUE, stroke_width=4)
        trs = TracedPath(sh.get_center, stroke_color=SLATE, stroke_width=3)
        mk.add_updater(lambda m: m.next_to(iv.n2p(min(max((pt.get_center()[2] - z0) / zu, 0), 4 * PI)), UP, buff=0.02))
        mkl.add_updater(lambda m: m.next_to(mk, UP, buff=0.04))
        self.add(tr, trs, pt, sh)
        self.at("9.76s")
        self.play(MoveAlongPath(pt, helix), run_time=3.5, rate_func=linear)
        mk.clear_updaters()
        mkl.clear_updaters()
        sh.clear_updaters()
        ht = T("helix", size=28, color=BLUE).move_to([2.0, 2.65, 0])
        self.add_fixed_in_frame_mobjects(ht)
        self.remove(ht)
        self.at("13.32s")
        self.play(FadeIn(ht), run_time=0.4)
        self.at("14.32s")
        self.play(trs.animate.set_stroke(AMBER, 4), run_time=0.5)
        ct = T("circle", size=28, color=AMBER).move_to([4.15, -1.05, 0])
        self.add_fixed_in_frame_mobjects(ct)
        self.remove(ct)
        self.at("15.52s")
        self.play(FadeIn(ct), run_time=0.4)

        # s2: the line through (1, 2, 0) with direction (2, 3, 4)
        lf = X(r"(1, 2, 0) + t\,(2, 3, 4)", color=INK, size=40).move_to([-4.3, -1.35, 0])
        self.add_fixed_in_frame_mobjects(lf)
        self.remove(lf)
        self.at("s2")
        self.play(tr.animate.set_stroke(opacity=0.25), trs.animate.set_stroke(opacity=0.25), pt.animate.set_opacity(0.25),
                  sh.animate.set_opacity(0.25), FadeOut(ht), FadeOut(ct), Write(lf), run_time=0.4)
        A = Dot3D(P(1, 2, 0), radius=0.09, color=AMBER)
        self.at("16.88s")
        self.play(FadeIn(A), run_time=0.4)
        d = Arrow3D(P(1, 2, 0), P(3, 5, 4), color=TEAL, thickness=0.02, height=0.25, base_radius=0.08)
        self.at("18.44s")
        self.play(Create(d), run_time=0.8)
        line = Line(P(1 - 2 * 0.25, 2 - 3 * 0.25, -1), P(1 + 2 * 1.15, 2 + 3 * 1.15, 4 * 1.15)).set_stroke(AMBER, 3.5)
        self.at("21.28s")
        self.play(Create(line), run_time=0.8)
        t0 = X("t = 0", color=AMBER, size=30).move_to(P(1, 2, 0) + world_offset(PHI, THETA, 0.65, -0.25))
        self.add_fixed_orientation_mobjects(t0)
        self.remove(t0)
        self.at("23.60s")
        self.play(FadeIn(t0), run_time=0.4)
        B = Dot3D(P(3, 5, 4), radius=0.09, color=AMBER)
        self.at("25.52s")
        self.play(FadeIn(B), run_time=0.4)
        t1 = X("t = 1", color=AMBER, size=30).move_to(P(3, 5, 4) + world_offset(PHI, THETA, -0.2, 0.45))
        self.add_fixed_orientation_mobjects(t1)
        self.remove(t1)
        self.at("27.52s")
        self.play(FadeIn(t1), run_time=0.35)
        self.finish()
