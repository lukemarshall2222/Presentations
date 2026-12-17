import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from kit import *


class F14(Base):
    """S7.1 Toolkit: signed volume. One sketch that halves, rises into a box, turns over, drops a height."""

    def construct(self):
        old = tk_det().mini()
        self.add(old)
        tk = tk_vol()
        tk.move_to([-SAFE_X + tk.width / 2, 0.0, 0])
        R = TK_VOL
        self.at("1.44s")
        self.play(FadeOut(old, shift=0.6 * UP), FadeIn(tk.box), FadeIn(tk.ttl), run_time=0.7)
        o = np.array([2.1, -1.4, 0])
        u, v = np.array([2.2, 0.4, 0]), np.array([0.8, 1.8, 0])
        par = signed_box(o, u, v, 1)
        lu = X("U", size=34, color=BLUE).next_to(o + u, DOWN, buff=0.1)
        lv = X("V", size=34, color=BLUE).next_to(o + v, LEFT, buff=0.1)
        il = note("illustration", size=24).move_to([4.9, -2.4, 0])
        self.at("3.84s")
        self.play(DrawBorderThenFill(par), FadeIn(lu), FadeIn(lv), FadeIn(il), run_time=0.8)
        self.at("6.88s")
        self.play(tk.build_row(R["area"], 0.6))
        diag = Line(o + u, o + v).set_stroke(GOLD, 3)
        tri = Polygon(o, o + u, o + v).set_stroke(GOLD, 2.5).set_fill(GOLD, 0.5)
        self.at("8.24s")
        self.play(Create(diag), par.animate.set_fill(opacity=0.08), FadeIn(tri), run_time=0.6)
        half = X(r"\tfrac12", size=40, color=GOLD).move_to(o + (u + v) / 3)
        self.at("9.12s")
        self.play(FadeIn(half), tk.build_row(R["tri"], 0.6), run_time=0.6)
        # s2: into a box
        a, b, c = (2.0, 0, 0), (0, 2.0, 0), (0.3, 0, 1.5)
        floor = Polygon(*[o + obl(q) for q in ((0, 0, 0), a, (2.0, 2.0, 0), b)]).set_stroke(GOLD, 2.5).set_fill(GOLD, 0.2)
        self.at("11.00s")
        self.play(ReplacementTransform(par, floor), FadeOut(tri), FadeOut(diag), FadeOut(half), FadeOut(lu), FadeOut(lv), run_time=0.7)
        box = oblique_box(o, a, b, c, 1)
        self.at("11.92s")
        self.play(FadeIn(box), FadeOut(floor), tk.build_row(R["vol"], 0.7), run_time=0.8)
        # s3: orientation
        par2 = signed_box(o, u, v, 1)
        lu = X("U", size=34, color=BLUE).next_to(o + u, DOWN, buff=0.1)
        lv = X("V", size=34, color=BLUE).next_to(o + v, LEFT, buff=0.1)
        ccw = CurvedArrow(o + 0.9 * u / np.linalg.norm(u), o + 0.9 * v / np.linalg.norm(v), angle=PI / 3, color=GOLD, stroke_width=4,
                          tip_length=0.18)
        self.at("14.16s")
        self.play(ReplacementTransform(box, par2), FadeIn(lu), FadeIn(lv), Create(ccw), run_time=0.7)
        cw = CurvedArrow(o + 0.9 * u / np.linalg.norm(u), o + 0.9 * v / np.linalg.norm(v), angle=PI / 3, color=RED, stroke_width=4,
                         tip_length=0.18)
        cw = CurvedArrow(o + 0.9 * v / np.linalg.norm(v), o + 0.9 * u / np.linalg.norm(u), angle=-PI / 3, color=RED, stroke_width=4,
                         tip_length=0.18)
        self.at("15.04s")
        self.play(lu.animate(path_arc=PI / 2).move_to(lv.get_center()), lv.animate(path_arc=PI / 2).move_to(lu.get_center()),
                  ReplacementTransform(ccw, cw), par2.animate.set_color(RED).set_fill(RED, 0.32), tk.build_row(R["sign"], 0.7), run_time=0.8)
        # s4: a height
        ln = Line(o + np.array([-0.4, -0.3, 0]), o + np.array([3.8, 0.4, 0])).set_stroke(INK, 3)
        pt_ = o + np.array([1.4, 2.0, 0])
        pt = dot(pt_, color=BLUE, r=0.09)
        self.at("16.64s")
        self.play(FadeOut(VGroup(par2, lu, lv, cw)), Create(ln), FadeIn(pt), run_time=0.7)
        d = ln.get_unit_vector()
        foot = ln.get_start() + np.dot(pt_ - ln.get_start(), d) * d
        perp = Line(pt_, foot).set_stroke(TEAL, 4)
        ra = RightAngle(Line(foot, foot + d), Line(foot, pt_), length=0.22, quadrant=(1, 1)).set_stroke(TEAL, 2.5)
        self.at("20.40s")
        self.play(Create(perp), Create(ra), tk.build_row(R["height"], 0.7), run_time=0.8)
        self.at("22.16s")
        self.play(FadeOut(VGroup(ln, pt, perp, ra, il)), tk.to_corner(0.9), run_time=0.9)
        self.finish()
