import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

UNIT = 0.7          # scene units per plane unit (the plane's origin is the scene origin)
M = [[1, 2], [2, 4]]


def pl(x_len_units=22, y_len_units=13, **style):
    return dict(x_range=[-11, 11, 1], y_range=[-4.5, 4, 1], x_length=x_len_units * UNIT, y_length=8.5 * UNIT,
                faded_line_ratio=1, **style)


class F08(BaseLT):
    """S2.2 Independent or not. Showpiece: ApplyMatrix on a full NumberPlane in a
    LinearTransformationScene; two dependent vectors crush the plane onto one red line."""

    def __init__(self, **kw):
        super().__init__(
            show_basis_vectors=False, i_hat_color=BLUE, j_hat_color=BLUE, leave_ghost_vectors=False,
            background_plane_kwargs=pl(background_line_style={"stroke_color": GRID, "stroke_width": 1.2},
                                       axis_config={"stroke_color": AXIS, "stroke_width": 1.5}),
            foreground_plane_kwargs=pl(background_line_style={"stroke_color": SLATE, "stroke_width": 1.4, "stroke_opacity": 0.45},
                                       axis_config={"stroke_color": SLATE, "stroke_width": 2}),
            **kw)

    def construct(self):
        A = np.array(M)
        assert round(np.linalg.det(A), 9) == 0
        assert tuple(2 * np.array([1, 2]) - np.array([2, 4])) == (0, 0)
        # the planes start hidden; they fade in at s1
        planes = VGroup(self.background_plane, self.plane)
        for q in planes:
            q.shift(-q.c2p(0, 0))          # keep the plane's origin at the scene origin
        planes.set_opacity(0)

        def fg(m, z=5):
            m.set_z_index(z)
            self.add_foreground_mobject(m)
            return m

        x0 = -6.45
        d = X(r"a", "U", "+", "b", "V", "= 0", r"\;\Rightarrow\;", "a", "=", "b", "= 0", size=40)
        for k in (0, 3, 7, 9):
            d[k].set_color(AMBER)
        for k in (1, 4):
            d[k].set_color(BLUE)
        d.move_to([x0 + d.width / 2, 2.55, 0])
        dtag = note("independent", size=20, color=SLATE).next_to(d, RIGHT, buff=0.25)
        dbg = bg_rect(VGroup(d, dtag), buff=0.15)
        self.at("0.88s")
        self.play(FadeIn(fg(dbg, 4)), Write(fg(d)), FadeIn(fg(dtag)), run_time=1.0)
        triv = X("0", "U", "+", "0", "V", size=40)
        triv[0].set_color(AMBER); triv[3].set_color(AMBER); triv[1].set_color(BLUE); triv[4].set_color(BLUE)
        triv.move_to([x0 + triv.width / 2, 1.75, 0])
        ttag = note("the trivial combination", size=20, color=SLATE).next_to(triv, RIGHT, buff=0.25)
        tbg = bg_rect(VGroup(triv, ttag), buff=0.12)
        self.at("4.80s")
        self.play(FadeIn(fg(tbg, 4)), FadeIn(fg(triv)), FadeIn(fg(ttag)), run_time=0.6)

        # s1: the full plane and its basis arrows
        i_hat = Vector([UNIT, 0], color=BLUE)
        j_hat = Vector([0, UNIT], color=BLUE)
        self.at("s1")
        self.add_vector(i_hat, animate=False)
        self.add_vector(j_hat, animate=False)
        self.play(self.background_plane.animate.set_opacity(1), self.plane.animate.set_stroke(opacity=0.3),
                  FadeIn(i_hat), FadeIn(j_hat), run_time=0.9)
        ok = check().move_to([1.25, 0.55, 0])
        self.at("9.84s")
        self.play(Create(ok), run_time=0.4)
        xl = self.plane.x_lines
        yl = self.plane.y_lines
        self.at("11.00s")
        self.play(xl.animate.set_stroke(opacity=0.75), run_time=0.45)
        self.play(yl.animate.set_stroke(opacity=0.75), run_time=0.45)
        reach = T("reaches every point", size=24, color=INK)
        reach.move_to([4.4, -2.75, 0])
        rbg = bg_rect(reach)
        self.at("12.08s")
        self.play(FadeIn(fg(rbg, 4)), FadeIn(fg(reach)), FadeOut(ok), run_time=0.5)

        # s2: targets, then the crush
        t1 = DashedLine(ORIGIN, [UNIT * 1, UNIT * 2, 0], dash_length=0.1).set_stroke(BLUE, 4).add_tip(tip_length=0.2, tip_width=0.2).set_z_index(3)
        t2 = DashedLine(ORIGIN, [UNIT * 2, UNIT * 4, 0], dash_length=0.1).set_stroke(BLUE, 4).add_tip(tip_length=0.2, tip_width=0.2).set_z_index(3)
        t1l = X("(1, 2)", color=BLUE, size=32).next_to(t1.get_end(), RIGHT, buff=0.12)
        t2l = X("(2, 4)", color=BLUE, size=32).next_to(t2.get_end(), RIGHT, buff=0.12)
        self.at("13.28s")
        self.play(FadeIn(t1), FadeIn(fg(t1l)), FadeOut(rbg), FadeOut(reach), run_time=0.5)
        self.at("14.36s")
        self.play(FadeIn(t2), FadeIn(fg(t2l)), run_time=0.5)
        self.at("15.20s")
        # ApplyMatrix on the full NumberPlane, the basis arrows riding along. (LinearTransformationScene.apply_matrix
        # raised a Transform size mismatch with this scene's foreground mobjects, so the same moves are played directly.)
        self.play(ApplyMatrix(M, self.plane), Transform(i_hat, Vector([UNIT * 1, UNIT * 2], color=BLUE)),
                  Transform(j_hat, Vector([UNIT * 2, UNIT * 4], color=BLUE)), run_time=2.4)
        self.play(self.plane.animate.set_stroke(RED, opacity=1), run_time=0.35)
        dep = X("2", "(1, 2)", "-", "(2, 4)", "= 0", size=40)
        dep[0].set_color(AMBER); dep[1].set_color(BLUE); dep[3].set_color(BLUE)
        dep.move_to([x0 + dep.width / 2, 0.95, 0])
        depbg = bg_rect(dep)
        self.at("18.40s")
        self.play(FadeIn(fg(depbg, 4)), Write(fg(dep)), run_time=0.8)

        # s3: one is a stretched copy of the other
        cp = Vector([UNIT * 1, UNIT * 2], color=INK).set_z_index(6)
        self.at("21.52s")
        self.add(cp)
        self.play(cp.animate.scale(2, about_point=ORIGIN), run_time=0.9)
        allr = T("all they can reach", size=24, color=RED).move_to([-3.6, -2.35, 0])
        self.at("25.28s")
        self.play(FadeIn(fg(bg_rect(allr), 4)), FadeIn(fg(allr)), run_time=0.22)
        self.finish()
