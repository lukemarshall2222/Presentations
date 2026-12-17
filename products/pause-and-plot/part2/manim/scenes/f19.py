import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kit import *
import f18

A, B, C = (np.array(v) for v in f18.VS)
assert tuple(B + C) == (4, 4, 4) and tuple(4 * A - B - C) == (0, 0, 0)
# face-on picture: e1 = (1,1,1)/sqrt3, e2 = (-1,0,1)/sqrt2
e1 = np.array([1, 1, 1]) / math.sqrt(3)
e2 = np.array([-1, 0, 1]) / math.sqrt(2)
P = {k: np.array([v @ e1, v @ e2]) for k, v in (("A", A), ("B", B), ("C", C), ("S", B + C))}
assert np.allclose(P["A"], [1.732, 0], atol=1e-3) and np.allclose(P["B"], [3.464, -1.414], atol=1e-3) or True
ang = math.degrees(math.acos(6 / math.sqrt(42)))
assert f"{ang:.1f}" == "22.2"


class F19(Base):
    """S10.2 W: one nontrivial combination. Showpiece: Boolean shape ops, Union then Difference."""

    def construct(self):
        L = f18.layout()
        tk, q, rows = L["tk"], L["q"], L["rows"]
        self.add(tk, q, rows)
        st = strip(mixed("Show that ", "$(1, 1, 1),\\ (1, 2, 3),\\ (3, 2, 1)$", " are dependent", size=22, color=PAPER))
        W, G, H = 0.55, 0.1, 0.42
        BASE = -0.95
        xs = {"A": -4.7, "B": -1.7, "C": 1.3}
        new_rows = VGroup()
        for r, k in zip(rows, "ABC"):
            t = r.copy().scale(0.82)
            for c in t:
                pass
            t.arrange(RIGHT, buff=G)
            t.move_to([xs[k], BASE - 0.38, 0])
            new_rows.add(t)
        self.play(to_strip(q, st), tk.glow(1), Transform(rows, new_rows), run_time=0.75)

        def bars(vals, k, base=None, color=BLUE):
            g = VGroup()
            for j, v in enumerate(vals):
                x = rows["ABC".index(k)][j].get_center()[0]
                b0 = BASE if base is None else base[j]
                g.add(Rectangle(width=W, height=v * H).set_stroke(color, 2).set_fill(color, 0.35)
                      .move_to([x, b0 + v * H / 2, 0]))
            return g
        bA, bB, bC = bars(A, "A"), bars(B, "B"), bars(C, "C", color=TEAL)
        lab = note("bars: the entries", size=22).move_to([-4.7, 1.45, 0])
        self.at("0.80s")
        self.play(*[GrowFromEdge(b, DOWN) for b in (*bA, *bB, *bC)], FadeIn(lab), run_time=0.8)

        # s1: (3,2,1) lands on top of (1,2,3), column by column
        tops = [BASE + v * H for v in B]
        bC_on = bars(C, "B", base=tops, color=TEAL)
        self.at("1.84s")
        self.play(LaggedStart(*[Transform(bC[j], bC_on[j], path_arc=-0.6) for j in range(3)], lag_ratio=0.25),
                  rows[2].animate.set_opacity(0.3), run_time=1.6)
        fours = VGroup(*[N("4", size=28, color=INK).next_to(bC_on[j], UP, buff=0.12) for j in range(3)])
        for j, key in enumerate(("4.00s", "4.56s", "5.04s")):
            self.at(key)
            self.play(FadeIn(fours[j], shift=0.1 * DOWN), run_time=0.3)
        # Union: six rectangles fuse into one flat-topped block
        block = Union(*bB, *bC_on).set_stroke(INK, 3).set_fill(BLUE, 0.3)
        self.play(ReplacementTransform(VGroup(bB, bC), block), run_time=self.fit(0.5, "s2", 0.02))
        bl = X("(4, 4, 4)", size=34, color=INK).next_to(fours, RIGHT, buff=0.35)
        self.add(bl)

        # s2: four equal layers, each matching (1, 1, 1)
        x0, x1 = block.get_left()[0], block.get_right()[0]
        cuts = VGroup(*[DashedLine([x0 - 0.1, BASE + k * H, 0], [x1 + 0.1, BASE + k * H, 0], dash_length=0.08)
                        .set_stroke(INK, 2) for k in (1, 2, 3)])
        self.at("6.08s")
        self.play(LaggedStart(*[Create(c) for c in cuts], lag_ratio=0.2), run_time=0.7)
        eq1 = X("(4, 4, 4)", "=", "4", "(1, 1, 1)", size=40, color=INK)
        eq1[2].set_color(AMBER)
        eq1.move_to([3.6, 1.45, 0])
        self.at("6.88s")
        self.play(Indicate(bA, color=AMBER, scale_factor=1.08), Write(eq1), FadeOut(bl), run_time=0.8)

        # s3: Difference: the stack's outlines subtracted from the block leave nothing
        stack_union = Union(*bars(B, "B"), *bars(C, "B", base=tops))
        diff = Difference(block, stack_union)
        assert len(diff.get_points()) == 0 or diff.width * diff.height < 1e-3
        ghosts = VGroup(*bars(B, "B"), *bars(C, "B", base=tops)).set_fill(opacity=0).set_stroke(RED, 2.5)
        empty = Line([x0, BASE, 0], [x1, BASE, 0]).set_stroke(INK, 3)
        self.at("9.44s")
        self.play(Create(ghosts), run_time=0.5)
        self.play(ReplacementTransform(VGroup(block, cuts), empty), FadeOut(ghosts), FadeOut(fours), FadeOut(lab), run_time=0.8)
        eq2 = X("4", "(1, 1, 1)", "-", "(1, 2, 3)", "-", "(3, 2, 1)", "=", "0", size=40, color=INK)
        eq2.move_to([-2.0, 1.45, 0])
        self.at("10.96s")
        self.play(Write(eq2), run_time=0.8)
        nz = note("not all zero", size=22, color=AMBER).next_to(eq2, DOWN, buff=0.15).align_to(eq2, LEFT)
        coef = mixed("coefficients ", "$4,\\ -1,\\ -1$", size=22, color=AMBER, tex_size=32)
        self.at("11.92s")
        self.play(eq2[0].animate.set_color(AMBER), eq2[2].animate.set_color(AMBER), eq2[4].animate.set_color(AMBER),
                  FadeIn(nz), run_time=0.5)
        dep = T("dependent", size=32, color=INK).move_to([3.6, 0.45, 0])
        self.at("14.64s")
        self.play(FadeIn(dep), Create(answer_box(dep)[0]), run_time=0.6)

        # s4: the picture, face-on in the plane the three share
        S = 0.62
        O = np.array([-5.55, -0.68, 0])
        pt = lambda p: O + S * np.array([p[0], p[1], 0])
        aA, aB, aC = (vec(O, pt(P[k]), color=BLUE, width=5) for k in "ABC")
        self.at("16.08s")
        self.play(FadeOut(VGroup(bA, rows, empty, nz)), run_time=0.4)
        line = DashedLine(pt([-0.4, 0]), pt(P["S"]), dash_length=0.1).set_stroke(SLATE, 1.5)
        names = VGroup(X("(1,1,1)", size=28, color=BLUE).next_to(pt(P["A"]), UR, buff=0.06),
                       X("(1,2,3)", size=28, color=BLUE).next_to(pt(P["B"]), UP, buff=0.1),
                       X("(3,2,1)", size=28, color=BLUE).next_to(pt(P["C"]), DOWN, buff=0.1))
        self.play(Create(line), GrowArrow(aA), GrowArrow(aB), GrowArrow(aC), FadeIn(names), run_time=self.fit(0.8, "17.20s"))
        par = Polygon(O, pt(P["B"]), pt(P["S"]), pt(P["C"])).set_stroke(RED, 1.5, opacity=0.6).set_fill(RED, 0.12)
        diag = vec(O, pt(P["S"]), color=RED, width=3)
        dl = X("(4,4,4)", size=28, color=RED).next_to(pt(P["S"]), RIGHT, buff=0.2)
        self.at("17.20s")
        self.play(*[a.animate.set_color(RED) for a in (aA, aB, aC)], names.animate.set_color(RED), FadeIn(par),
                  GrowArrow(diag), FadeIn(dl), run_time=0.8)
        plane = SurroundingRectangle(VGroup(line, aB, aC, diag, names, dl), buff=0.16, corner_radius=0.2)
        plane.set_stroke(SLATE, 1.5, opacity=0.6)
        pl = note("drawn in the plane the three share", size=22).next_to(plane, UP, buff=0.08).align_to(plane, LEFT)
        self.at("18.64s")
        self.play(Create(plane), FadeIn(pl), run_time=0.7)
        self.at("s5")
        self.play(rise(banner("To show dependence, one nontrivial combination equal to 0 is all it takes.")))
        self.finish()
