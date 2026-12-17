import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

SIDE = 2.3
LC, RC = np.array([-3.4, -0.1, 0]), np.array([3.2, -0.1, 0])


def sq_edge(c, dotted, color=BLUE, width=3):
    s = Square(side_length=SIDE).move_to(c)
    if dotted:
        return DashedVMobject(s, num_dashes=48, dashed_ratio=0.4).set_stroke(color, width)
    return s.set_stroke(color, width)


class F24(Base):
    """S7.3 Open, boundary, closed. Showpiece: boolean Difference, a cookie cutter lifting a square out of a sheet."""

    def construct(self):
        lf = Square(side_length=SIDE).move_to(LC).set_stroke(width=0).set_fill(BLUE, 0.22)
        rf = Square(side_length=SIDE).move_to(RC).set_stroke(width=0).set_fill(BLUE, 0.22)
        le_solid = sq_edge(LC, False, color=SLATE)
        re_solid = sq_edge(RC, False, color=SLATE)
        self.at("0.56s")
        self.play(FadeIn(lf), FadeIn(rf), Create(le_solid), Create(re_solid), run_time=0.7)
        le = sq_edge(LC, True)
        self.at("2.16s")
        self.play(ReplacementTransform(le_solid, le), run_time=0.5)
        re = sq_edge(RC, False)
        self.at("3.68s")
        self.play(ReplacementTransform(re_solid, re), run_time=0.5)

        # s1: open
        ot = T("open", size=28, color=BLUE).next_to(lf, UP, buff=0.25)
        self.at("5.44s")
        self.play(FadeIn(ot), run_time=0.4)
        pts = [LC + np.array(v) for v in ((-0.5, 0.4, 0), (0.45, 0.1, 0), (-0.1, -0.6, 0))]
        balls = VGroup(*[Circle(radius=0.32).move_to(q).set_stroke(TEAL, 2.5).set_fill(TEAL, 0.15) for q in pts])
        pds = VGroup(*[dot(q, INK, 0.05) for q in pts])
        self.at("6.96s")
        self.add(pds)
        self.play(LaggedStart(*[GrowFromCenter(b) for b in balls], lag_ratio=0.3), run_time=0.9)

        # s2: a boundary point and its probe ball
        bp = LC + np.array([SIDE / 2, 0.25, 0])
        bpd = Circle(radius=0.07).move_to(bp).set_stroke(RED, 3).set_fill(BG, 1)
        self.at("10.04s")
        self.play(FadeOut(balls), FadeOut(pds), FadeIn(bpd), run_time=0.5)
        probe = hatched_half(bp, 0.55, inside=LEFT)
        self.at("11.76s")
        self.play(FadeIn(probe), run_time=0.5)
        self.add(bpd)
        self.at("12.72s")
        p2 = hatched_half(bp, 0.32, inside=LEFT, n=5)
        p3 = hatched_half(bp, 0.18, inside=LEFT, n=3)
        self.play(Transform(probe, p2), run_time=0.4)
        self.play(Transform(probe, p3), run_time=0.4)
        self.add(bpd)
        bd = sq_edge(LC, True, color=RED, width=4)
        bdl = X(r"\partial S", color=RED, size=34).next_to(lf, LEFT, buff=0.15)
        bdt = T("the boundary", size=22, color=RED).next_to(bdl, DOWN, buff=0.08)
        self.at("17.20s")
        self.play(FadeOut(probe), Create(bd), FadeIn(bdl), FadeIn(bdt), run_time=0.7)

        # the showpiece: the cookie cutter
        sheet = Rectangle(width=5.3, height=3.9).move_to(LC).set_stroke(width=0).set_fill(TEAL, 0.3)
        cut = Square(side_length=SIDE).move_to(LC)
        self.at("18.96s")
        self.play(FadeIn(sheet), FadeOut(bd), FadeOut(bdl), FadeOut(bdt), FadeOut(bpd), run_time=0.35)
        comp = Difference(sheet, cut, fill_color=TEAL, fill_opacity=0.3, stroke_width=0)
        piece = VGroup(Intersection(sheet, cut, fill_color=BLUE, fill_opacity=0.45, stroke_width=0), le)
        self.remove(sheet, lf)
        self.add(comp, piece)
        ct = T("complement", size=24, color=TEAL).next_to(sheet, DOWN, buff=0.12).align_to(sheet, LEFT)
        lift = 0.75 * UP + 1.55 * RIGHT
        self.play(piece.animate.shift(lift).scale(0.9), ot.animate.shift(lift), FadeIn(ct), run_time=0.85)
        hole_e = DashedVMobject(cut.copy(), num_dashes=40).set_stroke(RED, 4)
        piece_e = DashedVMobject(cut.copy().shift(lift).scale(0.9), num_dashes=40).set_stroke(RED, 4)
        ob = T("one boundary", size=24, color=RED).next_to(piece_e, UP, buff=0.12)
        self.at("20.28s")
        self.play(Create(hole_e), Create(piece_e), FadeIn(ob), run_time=0.8)

        # s3: closed
        self.at("s3")
        self.play(piece.animate.shift(-lift).scale(1 / 0.9), ot.animate.shift(-lift), FadeOut(piece_e), FadeOut(ob),
                  FadeOut(hole_e), run_time=0.6)
        clt = T("closed", size=28, color=BLUE).next_to(rf, UP, buff=0.25)
        self.at("22.68s")
        self.play(FadeIn(clt), run_time=0.4)
        cp = RC + np.array([SIDE / 2, -0.3, 0])
        cprobe = hatched_half(cp, 0.4, inside=LEFT, n=5)
        cpd = dot(cp, INK, 0.07)
        ck = check().next_to(cprobe, RIGHT, buff=0.12)
        self.at("23.52s")
        self.play(FadeIn(cprobe), FadeIn(cpd), Create(ck), run_time=0.6)
        le_new = sq_edge(LC, False)
        cf = mixed("closure ", r"$= S \cup \partial S$", size=24, color=INK, tex_size=34).next_to(sheet, UP, buff=0.12)
        self.at("30.08s")
        self.play(ReplacementTransform(le, le_new), FadeIn(cf), FadeOut(ot), run_time=0.6)

        # s4: mirror images, the cutter again on each square
        sheet_r = Rectangle(width=5.3, height=3.9).move_to(RC).set_stroke(width=0).set_fill(TEAL, 0.3)
        comp_r = Difference(sheet_r, Square(side_length=SIDE).move_to(RC), fill_color=TEAL, fill_opacity=0.3, stroke_width=0)
        hole_l = sq_edge(LC, False, color=TEAL, width=4)
        self.at("32.32s")
        self.play(FadeOut(piece[0]), FadeOut(le_new), FadeOut(cf), FadeOut(ct), Create(hole_l), run_time=0.7)
        tl = mixed("complement of the open square: ", "closed", size=22, color=TEAL).next_to(sheet, DOWN, buff=0.12)
        tl[1].set_color(INK)
        self.at("35.56s")
        self.play(FadeIn(tl), run_time=0.4)
        hole_r = sq_edge(RC, True, color=TEAL, width=4)
        tr = mixed("complement of the closed square: ", "open", size=22, color=TEAL).next_to(sheet_r, DOWN, buff=0.12)
        tr[1].set_color(INK)
        self.at("36.40s")
        self.play(FadeIn(comp_r), FadeOut(rf), FadeOut(re), FadeOut(cprobe), FadeOut(cpd), FadeOut(ck), FadeOut(clt),
                  Create(hole_r), run_time=0.8)
        self.at("38.28s")
        self.play(FadeIn(tr), run_time=0.4)
        self.finish()
