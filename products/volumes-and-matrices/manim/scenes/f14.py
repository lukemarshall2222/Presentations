import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

from fractions import Fraction
M_ = np.array(HERO_M)
MINORS = [6, -4, -11]
assert [round(np.linalg.det(np.delete(np.delete(M_, 0, 0), j, 1))) for j in range(3)] == MINORS
assert 1 * 6 - 2 * (-4) + 5 * (-11) == -41
assert Fraction(-41, 6) == Fraction(-41, 1) / 6


class F14(Base3D):
    """S5.3 The payoff: -41, -41/6, and the unit cube carried onto the parallelepiped (showpiece: ApplyMatrix)."""

    def construct(self):
        self.set_camera_orientation(phi=HERO_PHI, theta=HERO_THETA)
        ax = hero_axes(unit=0.46, top=(8.6, 7.6, 6.6))
        self.ax_to(ax, (0.3, -1.45))
        o = ax.c2p(0, 0, 0)
        ax.set_stroke(opacity=0.6)
        faces, near, far, P = hero(ax)
        offs = [np.array([-0.15, 0.4, 0]), np.array([0.62, 0.15, 0]), np.array([0.25, -0.38, 0])]
        labs = [self.fix(coord(h, size=22).move_to(self.proj(q) + d)) for h, q, d in zip(HERO, P, offs)]
        solid = VGroup(faces, near, far)
        self.add(ax)
        self.at("0.56s")
        self.play(FadeIn(solid), *[FadeIn(l) for l in labs], run_time=0.7)

        # the corner labels drop into the columns of a matrix at the left
        M = Matrix(HERO_M, element_to_mobject=lambda v: N(v, size=30, color=BLUE), v_buff=0.6, h_buff=0.8,
                   bracket_h_buff=0.18)
        M.get_brackets().set_color(SLATE)
        M.move_to([-4.55, 1.95, 0])
        ml = X("M =", size=40, color=INK).next_to(M, LEFT, buff=0.2)
        self.fix(M, ml)
        cols = M.get_columns()
        self.at("3.28s")
        tg = [col.copy() for col in cols]
        cps = [self.fcopy(l, to=t) for l, t in zip(labs, tg)]
        self.play(FadeIn(M.get_brackets()), FadeIn(ml), *[Transform(c, t) for c, t in zip(cps, tg)], run_time=0.8)
        self.remove(*cps)
        self.add_fixed_in_frame_mobjects(M)

        # s1: the first-row expansion, in plain form
        ex = X(r"\det M =", r"1 \cdot", r"6", r"-\,2 \cdot", r"(-4)", r"+\,5 \cdot", r"(-11)", size=38, color=INK)
        ex.move_to([-3.7, 0.45, 0]).align_to([-6.6, 0, 0], LEFT)
        for i in (1, 3, 5):
            ex[i].set_color(AMBER)
        self.fix(ex)
        ent = M.get_entries()
        self.at("s1")
        self.play(FadeIn(ex[0]), run_time=0.4)
        steps = [("5.68s", 1, 0), ("6.32s", 2, None), ("7.12s", 3, 1), ("8.56s", 4, None), ("9.40s", 5, 2), ("10.92s", 6, None)]
        for key, i, e in steps:
            self.at(key)
            anims = [FadeIn(ex[i], shift=0.12 * DOWN)]
            if e is not None:
                anims += [ent[k].animate.set_color(AMBER if k == e else BLUE) for k in range(3)]
            self.play(*anims, run_time=0.35)
        res = X(r"= -41", size=44, color=RED).next_to(ex[0], DOWN, buff=0.4).align_to(ex[0], LEFT).shift(1.6 * RIGHT)
        rb = boxed(res, color=GOLD)
        self.fix(res, rb)
        self.at("12.32s")
        self.play(FadeIn(res), Create(rb), ent[2].animate.set_color(BLUE), run_time=0.5)

        # s2: divided by 3!
        S1 = X(r"S = \tfrac{1}{3!}\,(-41)", size=40, color=INK).move_to([-3.7, -1.25, 0]).align_to([-6.6, 0, 0], LEFT)
        S2 = X(r"= -\tfrac{41}{6}", size=40, color=RED).next_to(S1, RIGHT, buff=0.2)
        vol = X(r"\text{volume} = \tfrac{41}{6}", size=38, color=INK).next_to(S1, DOWN, buff=0.35).align_to(S1, LEFT)
        neg = T("these corners, in this order: negative", size=24, color=RED).next_to(vol, DOWN, buff=0.25).align_to(S1, LEFT)
        self.fix(S1, S2, vol, neg)
        self.at("s2")
        self.play(FadeIn(S1), run_time=0.5)
        self.at("17.84s")
        self.play(FadeIn(S2), run_time=0.4)
        self.at("19.76s")
        self.play(FadeIn(vol), run_time=0.4)
        self.at("24.56s")
        self.play(faces.animate.set_fill(RED, 0.3), FadeIn(neg), run_time=0.6)

        # s3: the showpiece - the unit cube carried onto the box round the tetrahedron
        cube = Cube(side_length=ax.x_axis.get_unit_size(),
                    fill_color=GOLD, fill_opacity=0.3, stroke_color=GOLD, stroke_width=1.5)
        cube.move_to(ax.c2p(0.5, 0.5, 0.5))
        rd = VGroup(T("volume", size=26, color=GOLD), X("1", size=40, color=GOLD)).arrange(RIGHT, buff=0.18)
        rd.move_to([3.4, 2.3, 0])
        ill = note("illustration").next_to(rd, DOWN, buff=0.1)
        self.fix(rd, ill)
        self.at("26.40s")
        self.play(FadeIn(cube), FadeIn(rd), FadeIn(ill), run_time=0.5)
        self.at("26.96s")
        self.play(ApplyMatrix(HERO_M, cube, about_point=o), run_time=2.2)
        self.at("29.76s")
        self.play(cube.animate.set_fill(RED, 0.26).set_stroke(RED, 1.5), run_time=0.6)
        rd2 = VGroup(T("signed volume", size=26, color=RED), X("-41", size=40, color=RED)).arrange(RIGHT, buff=0.18)
        rd2.move_to(rd).align_to(rd, LEFT)
        self.fix(rd2)
        self.at("31.04s")
        self.play(FadeOut(rd), FadeIn(rd2), run_time=0.5)

        # s4: the plane: a triangle's area
        flat = VGroup(*labs, rd2, ill)
        self.at("s4")
        self.play(ax.animate.set_stroke(opacity=0.2), faces.animate.set_fill(opacity=0.09),
                  near.animate.set_stroke(opacity=0.3), far.animate.set_stroke(opacity=0.3),
                  cube.animate.set_fill(opacity=0.08).set_stroke(opacity=0.3), flat.animate.set_opacity(0.3), run_time=0.4)
        pl = plane((-0.5, 4), (-0.5, 3), unit=0.62, lines=True)
        U2, V2 = (3, 1), (1, 2.4)
        tri = Polygon(pl.c2p(0, 0), pl.c2p(*U2), pl.c2p(*V2)).set_stroke(BLUE, 2).set_fill(GOLD, 0)
        ua, va = pvec(pl, U2), pvec(pl, V2)
        ul = X("U", size=34, color=BLUE).next_to(ua.get_end(), RIGHT, buff=0.1)
        vlb = X("V", size=34, color=BLUE).next_to(va.get_end(), UP, buff=0.1)
        fig = VGroup(pl, tri, ua, va, ul, vlb)
        frm = X(r"\text{area} = \tfrac12", r"\big|", r"u_1v_2 - u_2v_1", r"\big|", size=40, color=INK)
        frm[2].set_color(AMBER)
        body = VGroup(fig, frm).arrange(DOWN, buff=0.35)
        panel = card(body, pad=0.3, color=SLATE, fill=BG, opacity=0.96)
        panel.move_to([3.6, -0.75, 0])
        self.fix(panel)
        frm[1:].set_opacity(0)
        self.at("32.64s")
        self.play(FadeIn(panel[0]), FadeIn(fig), run_time=0.6)
        self.at("34.56s")
        self.play(tri.animate.set_fill(GOLD, 0.35), run_time=0.5)
        self.add_fixed_in_frame_mobjects(frm)
        self.remove(frm)
        self.at("36.32s")
        self.play(FadeIn(frm[0]), run_time=0.35)
        self.at("36.72s")
        self.play(frm[1].animate.set_opacity(1), frm[3].animate.set_opacity(1), run_time=0.35)
        self.at("37.92s")
        self.play(frm[2].animate.set_opacity(1), run_time=0.5)
        self.finish()
