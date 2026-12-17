import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

# illustration: a point and two directions
U = np.array([1.2, 1.0, 1.4]); V1 = np.array([1.1, -0.3, 0.5]); V2 = np.array([-0.4, 1.2, 0.3])


class F22(Base3D):
    """S8.1 Lines and planes, by combinations: a point slid along a line, the line swept into a plane."""

    def construct(self):
        self.set_camera_orientation(phi=65 * DEGREES, theta=-55 * DEGREES)
        ax = ThreeDAxes(x_range=[-0.5, 4, 1], y_range=[-0.5, 4, 1], z_range=[-0.5, 3.5, 1], x_length=4.5 * 1.05,
                        y_length=4.5 * 1.05, z_length=4 * 1.05,
                        axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False, "include_tip": False})
        ax.shift(-ax.c2p(0, 0, 0))
        self.ax_to(ax, (2.2, -0.6), at=tuple(U))
        c = lambda v: ax.c2p(*v)
        self.at("0.00s")
        self.play(Create(ax), run_time=0.8)
        ud = Dot3D(c(U), radius=0.08, color=BLUE)
        ul = self.fix(X("U", size=36, color=BLUE).move_to(self.proj(c(U)) + np.array([-0.3, -0.25, 0])))
        ill = self.fix(note("illustration").move_to([4.6, -3.0, 0]))
        self.at("4.08s")
        self.play(FadeIn(ud, scale=2), FadeIn(ul), FadeIn(ill), run_time=0.45)

        # s1: a multiple of a direction - a line
        va = Arrow3D(c(U), c(U + V1), color=LBLUE, thickness=0.018, height=0.22, base_radius=0.07)
        vl = self.fix(X("V", size=34, color=LBLUE).move_to(self.proj(c(U + V1)) + np.array([0.3, -0.15, 0])))
        self.at("6.00s")
        self.play(Create(va), FadeIn(vl), run_time=0.5)
        rider = Dot3D(c(U), radius=0.07, color=AMBER)
        path = Line(c(U), c(U + 1.6 * V1))
        back = Line(c(U + 1.6 * V1), c(U - 1.6 * V1))
        trail = Line(c(U), c(U)).set_stroke(AMBER, 3)
        start = c(U)
        lo, hi = [c(U)], [c(U)]

        def upd(m):
            p = rider.get_center()
            s = np.dot(p - start, c(U + V1) - start)
            if s > 0:
                hi[0] = p if np.dot(p - start, c(U + V1) - start) > np.dot(hi[0] - start, c(U + V1) - start) else hi[0]
            else:
                lo[0] = p if np.dot(p - start, c(U + V1) - start) < np.dot(lo[0] - start, c(U + V1) - start) else lo[0]
            m.put_start_and_end_on(lo[0], hi[0] + 1e-4)
        trail.add_updater(upd)
        self.add(trail)
        self.at("6.64s")
        self.add(rider)
        self.play(MoveAlongPath(rider, path), run_time=0.6)
        self.play(MoveAlongPath(rider, back), run_time=self.fit(1.0, "8.32s"))
        trail.clear_updaters()
        line = DashedLine(c(U - 2.4 * V1), c(U + 2.4 * V1), dash_length=0.12).set_stroke(AMBER, 3)
        f1 = self.fix(X(r"U + cV", size=40, color=AMBER).move_to(self.proj(c(U + 2.2 * V1)) + np.array([0.5, 0.35, 0])))
        self.at("8.32s")
        self.play(FadeOut(rider), FadeIn(line), FadeOut(trail), FadeIn(f1), run_time=0.5)

        # s2: two directions - a plane
        vl1 = self.fix(X("V_1", size=34, color=LBLUE).move_to(vl))
        self.at("s2")
        self.play(ReplacementTransform(vl, vl1), run_time=0.4)
        wa = Arrow3D(c(U), c(U + V2), color=LBLUE, thickness=0.018, height=0.22, base_radius=0.07)
        wl = self.fix(X("V_2", size=34, color=LBLUE).move_to(self.proj(c(U + V2)) + np.array([-0.1, 0.3, 0])))
        self.at("10.40s")
        self.play(Create(wa), FadeIn(wl), run_time=0.5)
        copies = VGroup(*[Line(c(U - 2.0 * V1 + t * V2), c(U + 2.0 * V1 + t * V2)).set_stroke(AMBER, 1.8, opacity=0.7)
                          for t in (-1.5, -1.0, -0.5, 0.5, 1.0, 1.5)])
        self.at("11.40s")
        self.play(LaggedStart(*[TransformFromCopy(line, cp) for cp in copies], lag_ratio=0.15), run_time=self.fit(1.05, "12.48s"))
        cross = VGroup(*[Line(c(U + s * V1 - 1.5 * V2), c(U + s * V1 + 1.5 * V2)).set_stroke(AMBER, 1.8, opacity=0.7)
                         for s in (-2, -1, 0, 1, 2)])
        patch = Polygon(c(U - 2 * V1 - 1.5 * V2), c(U + 2 * V1 - 1.5 * V2), c(U + 2 * V1 + 1.5 * V2), c(U - 2 * V1 + 1.5 * V2))
        patch.set_stroke(width=0).set_fill(AMBER, 0.12)
        f2 = self.fix(X(r"U + sV_1 + tV_2", size=40, color=AMBER).move_to(self.proj(c(U - 2 * V1 + 1.5 * V2)) + np.array([-0.4, 0.45, 0])))
        self.at("12.48s")
        self.play(Create(cross), FadeIn(patch), FadeIn(f2), run_time=0.6)

        # s3: the formulas, in any number of dimensions
        fl = VGroup(X(r"\text{line: } U + cV", size=40, color=INK), X(r"\text{plane: } U + sV_1 + tV_2", size=40, color=INK))
        fl.arrange(DOWN, buff=0.3, aligned_edge=LEFT).move_to([-3.8, 1.8, 0]).align_to([-6.4, 0, 0], LEFT)
        self.fix(fl)
        self.at("13.76s")
        self.play(FadeIn(fl), run_time=0.45)
        lists = VGroup(X(r"U = (u_1, \dots, u_n)", size=36, color=BLUE), X(r"V_1 = (v_1, \dots, v_n)", size=36, color=LBLUE),
                       X(r"V_2 = (w_1, \dots, w_n)", size=36, color=LBLUE))
        lists.arrange(DOWN, buff=0.22, aligned_edge=LEFT).next_to(fl, DOWN, buff=0.5).align_to(fl, LEFT)
        self.fix(lists)
        self.at("14.84s")
        cps = [self.fcopy(m, to=b) for m, b in zip((ul, vl1, wl), lists)]
        self.play(*[Transform(a, b) for a, b in zip(cps, lists)], run_time=0.5)
        self.remove(*cps)
        self.add_fixed_in_frame_mobjects(lists)
        cap = self.fix(T("in any number of dimensions", size=28, color=GOLD).next_to(lists, DOWN, buff=0.4).align_to(fl, LEFT))
        self.at("15.44s")
        self.play(FadeIn(cap), run_time=0.45)
        self.finish()
