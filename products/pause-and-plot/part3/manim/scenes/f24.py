import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *

Xv, Yv = np.array([1, 3]), np.array([-3, 1])
Am = np.array([[0, 1], [-1, 0]])
AX = Am @ Xv
assert tuple(AX) == (3, -1) and Xv @ Yv == 0 and Yv @ AX == -10 == -(Xv @ Xv) and tuple(AX) == tuple(-Yv)


class F24(Base):
    """S12.2 W: rows dotted with columns (showpiece: ApplyMatrix with path_arc)."""

    def construct(self):
        self.add(strip("Four products: ", r"$AX,\ \ X\cdot Y,\ \ Y\cdot(AX),\ \ E_i\cdot BE_j$"))
        tk = tk_mat().mini()
        self.add(tk)
        # the four slots
        slots, fills = [], []
        for k, (lab, tex) in enumerate([("(a)", "AX"), ("(b)", r"X\cdot Y"), ("(c)", r"Y\cdot(AX)"), ("(d)", r"E_i\cdot BE_j")]):
            y = 1.75 - k * 0.85
            l = T(lab, size=24, color=SLATE).move_to([-6.2, y, 0])
            m = X(tex, "=", size=34, color=INK).next_to(l, RIGHT, buff=0.18)
            slot = DashedVMobject(RoundedRectangle(corner_radius=0.1, width=1.3, height=0.6), num_dashes=22).set_stroke(GREEN, 2)
            slot.move_to([-3.2, y, 0])
            qm = T("?", size=26, color=DIM).move_to(slot)
            self.add(l, m, slot, qm)
            slots.append((slot, qm))

        def fill(k, tex):
            slot, qm = slots[k]
            v = X(tex, size=30, color=GREEN).move_to(slot)
            return [FadeOut(qm), FadeIn(v), slot.animate.set_stroke(GREEN, 3)]

        # grid panel
        o = np.array([4.25, -0.95, 0])
        u = 0.4
        grid = NumberPlane(x_range=[-4, 4, 1], y_range=[-4, 4, 1], x_length=8 * u, y_length=8 * u,
                           background_line_style={"stroke_color": GRID, "stroke_width": 1.5, "stroke_opacity": 1},
                           axis_config={"stroke_color": AXIS, "stroke_width": 2, "include_ticks": False, "include_tip": False},
                           faded_line_ratio=1).move_to(o)
        sq = Polygon(grid.c2p(0, 0), grid.c2p(1, 0), grid.c2p(1, 1), grid.c2p(0, 1)).set_stroke(AMBER, 1.5).set_fill(AMBER, 0.3)
        xa = vec(grid.c2p(0, 0), grid.c2p(*Xv), color=BLUE, width=5, tip=0.18)
        xl = X("X", size=30, color=BLUE).next_to(grid.c2p(*Xv), RIGHT, buff=0.08)
        pres = note("tinted square: presentation", size=22).next_to(grid, UP, buff=0.1)
        panel = VGroup(grid, sq, xa)
        self.at("1.84s")
        self.play(FadeIn(grid), FadeIn(sq), GrowArrow(xa), FadeIn(xl), FadeIn(pres), tk.glow(TK_MAT["mv"]), run_time=0.8)
        # s1: rows of A laid across X
        wx = 0.3
        Am_ = mat([[0, 1], [-1, 0]], size=34).move_to([wx - 0.9, 1.4, 0])
        Xc = mat([[1], [3]], size=34, color=BLUE).next_to(Am_, RIGHT, buff=0.25)
        alab = X("A", size=34, color=LILAC).next_to(Am_, LEFT, buff=0.12)
        self.add(Am_, Xc, alab)
        self.remove(Am_, Xc, alab)
        self.play(FadeIn(VGroup(alab, Am_, Xc)), run_time=self.fit(0.4, "4.64s"))
        r1 = VGroup(Am_.get_rows()[0]).copy()
        self.at("4.64s")
        self.play(r1.animate.set_color(AMBER).rotate(-PI / 2).next_to(Xc, RIGHT, buff=0.3), run_time=0.7)
        e1 = X(r"0\cdot1 + 1\cdot3 = 3", size=34, color=INK).move_to([wx, 0.35, 0])
        self.play(FadeIn(e1), run_time=self.fit(0.5, "6.48s"))
        self.at("6.48s")
        self.play(Indicate(e1[0][-1], color=AMBER), run_time=0.4)
        r2 = VGroup(Am_.get_rows()[1]).copy()
        e2 = X(r"-1\cdot1 + 0\cdot3 = -1", size=34, color=INK).move_to([wx, -0.3, 0])
        self.at("7.12s")
        self.play(FadeOut(r1), r2.animate.set_color(AMBER).rotate(-PI / 2).next_to(Xc, RIGHT, buff=0.3), FadeIn(e2), run_time=0.6)
        self.play(*fill(0, "(3, -1)"), run_time=self.fit(0.5, "s2"))
        work1 = VGroup(Am_, Xc, alab, r2, e1, e2)
        # s2, s3
        f2 = X(r"X\cdot Y = -3 + 3", size=36, color=INK).move_to([wx, 1.1, 0])
        self.at("9.76s")
        self.play(FadeOut(work1), FadeIn(f2), run_time=0.6)
        self.at("11.60s")
        self.play(*fill(1, "0"), run_time=0.5)
        f3 = X(r"Y\cdot AX = (-3)(3) + (1)(-1)", r"= -9 - 1", size=36, color=INK).arrange(DOWN, aligned_edge=LEFT, buff=0.2)
        f3.move_to([wx, 0.05, 0])
        self.at("14.40s")
        self.play(FadeIn(f3), run_time=0.7)
        self.at("16.72s")
        self.play(*fill(2, "-10"), run_time=0.5)
        # s4: B
        Bm = mat([["b_{11}", "b_{12}"], ["b_{21}", "b_{22}"]], size=40).move_to([wx, -1.4, 0])
        blab = X("B =", size=40, color=INK).next_to(Bm, LEFT, buff=0.15)
        self.at("17.84s")
        self.play(FadeOut(f2), FadeOut(f3), FadeIn(VGroup(Bm, blab), scale=0.6), run_time=0.6)
        col = SurroundingRectangle(Bm.get_columns()[1], buff=0.08, corner_radius=0.06).set_stroke(LILAC, 2).set_fill(LILAC, 0.18)
        cl = X(r"BE_j", size=30, color=LILAC).next_to(col, DOWN, buff=0.1)
        fe = note("j = 2, i = 1: for example", size=22).move_to([wx, -2.5, 0])
        self.at("19.68s")
        self.play(FadeIn(col), FadeIn(cl), FadeIn(fe), run_time=0.5)
        row = SurroundingRectangle(Bm.get_rows()[0], buff=0.08, corner_radius=0.06).set_stroke(AMBER, 2).set_fill(AMBER, 0.15)
        rl = X(r"E_i\cdot", size=30, color=AMBER).next_to(row, UP, buff=0.1)
        self.at("20.96s")
        self.play(FadeIn(row), FadeIn(rl), Bm.get_entries()[1].animate.set_color(GOLD).scale(1.2), run_time=0.6)
        self.at("23.12s")
        self.play(*fill(3, "b_{ij}"), run_time=0.5)
        # s5: the showpiece
        ghost = DashedVMobject(xa.copy(), num_dashes=12).set_stroke(BLUE, 3, opacity=0.5)
        self.add(ghost)
        self.at("27.84s")
        self.play(ApplyMatrix(Am, panel, about_point=grid.c2p(0, 0), path_arc=-PI / 2), FadeOut(xl), run_time=1.4)
        axl = X("AX", size=30, color=BLUE).next_to(grid.c2p(*AX), DOWN, buff=0.1)
        self.play(FadeIn(axl), run_time=self.fit(0.3, "30.24s"))
        ya = vec(grid.c2p(0, 0), grid.c2p(*Yv), color=BLUE2, width=5, tip=0.18)
        yl = X("Y", size=30, color=BLUE2).next_to(grid.c2p(*Yv), UP, buff=0.08)
        self.at("30.24s")
        self.play(GrowArrow(ya), FadeIn(yl), run_time=0.6)
        ang = np.arctan2(Xv[1], Xv[0])
        r = np.linalg.norm(Xv) * u * 0.7
        turn = DashedVMobject(Arc(radius=r, start_angle=ang, angle=PI / 2, arc_center=grid.c2p(0, 0)), num_dashes=10).set_stroke(TEAL, 3)
        self.at("31.24s")
        self.play(Create(turn), run_time=0.6)
        fin = X(r"Y\cdot AX = -\|X\|^2 = -10", size=34, color=INK).move_to([wx - 0.15, 0.55, 0])
        ck = check().next_to(fin, RIGHT, buff=0.2)
        self.at("32.96s")
        self.play(FadeIn(fin), Create(ck), FadeOut(fe), run_time=0.6)
        bn = banner("$E_i\\cdot BE_j$", " reads off the entry in row ", "$i$", ", column ", "$j$", ".")
        self.at("34.48s")
        self.play(FadeIn(bn, shift=0.2 * UP), run_time=0.6)
        self.finish()
